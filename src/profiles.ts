import { verifyEvent } from "nostr-tools/pure";
import type { CachedProfileEntry, PersistentCache } from "./cache.ts";
import { PROFILE_CACHE_TTL_MS, PROFILE_RELAYS, PROFILE_SETTLE_MS, RELAY_TIMEOUT_MS } from "./config.ts";
import { cleanRelays, type RelayClient } from "./relay.ts";
import { shortenEnd } from "./text.ts";
import type { NostrEvent } from "./types.ts";

export interface Profile {
  name?: string;
  picture?: string;
  nip05?: string;
  lud16?: string;
  lud06?: string;
}

export interface ProfileLoadOptions {
  force?: boolean;
  /** Skip write-relay follow-ups when kind 0 is found, and stop waiting for slow relays shortly after. */
  fast?: boolean;
  /** Ask the passed relays first, and only fall back to PROFILE_RELAYS for missing or thorough authors. */
  preferRelays?: boolean;
}

type Listener<T> = (value: T) => void;

const BATCH_DELAY_MS = 50;
const WRITE_RELAY_DELAY_MS = 200;
/** Profiles that arrive this close together are saved together. */
const SAVE_DELAY_MS = 100;
const FRESH_MS = 5 * 60 * 1000;
/** Anyone can publish a name of any length. It also ends up in tooltips and for screen readers. */
const MAX_NAME_LENGTH = 200;
/** An author can list any number of relays, so limit what one list can make us open. */
const MAX_WRITE_RELAYS_PER_AUTHOR = 5;
const MAX_WRITE_RELAYS_PER_BATCH = 12;
const MAX_READ_RELAYS = 4;

/** NIP-01: the newest replaceable event wins, and on a tie the lowest id. */
export function supersedes(candidate: NostrEvent, current: NostrEvent | undefined): boolean {
  if (!current) return true;
  if (candidate.created_at !== current.created_at) return candidate.created_at > current.created_at;
  return candidate.id < current.id;
}

export function parseProfile(event: NostrEvent): Profile {
  let data: Record<string, unknown> = {};
  try {
    const parsed: unknown = JSON.parse(event.content);
    if (parsed && typeof parsed === "object") data = parsed as Record<string, unknown>;
  } catch {
    // A broken newest version still replaces the older one.
  }
  const text = (key: string) => {
    const value = data[key];
    return typeof value === "string" && value.trim() ? value.trim() : undefined;
  };
  const name = text("display_name") ?? text("name");
  return {
    name: name && shortenEnd(name.replace(/\s+/g, " "), MAX_NAME_LENGTH),
    picture: text("picture"),
    nip05: text("nip05"),
    lud16: text("lud16"),
    lud06: text("lud06"),
  };
}

/** The relays an author writes to, from a kind 10002 event (NIP-65). */
export const writeRelays = (list: NostrEvent): string[] =>
  listedRelays(list, "read").slice(0, MAX_WRITE_RELAYS_PER_AUTHOR);

/** The relays where an author looks for what others send them, such as Zap receipts. */
export const readRelays = (list: NostrEvent): string[] => listedRelays(list, "write").slice(0, MAX_READ_RELAYS);

const listedRelays = (list: NostrEvent, otherUse: "read" | "write"): string[] =>
  cleanRelays(
    list.tags.filter(([name, url, use]) => name === "r" && url && use !== otherUse).map(([, url]) => url!),
    { publicOnly: true },
  );

/** The newest relay list (kind 10002) that a person has published. */
export async function findRelayList(
  client: RelayClient,
  pubkey: string,
  relays: string[],
  options: { timeoutMs: number; signal?: AbortSignal },
): Promise<NostrEvent | undefined> {
  let newest: NostrEvent | undefined;
  await client.collect(
    cleanRelays(relays),
    { kinds: [10002], authors: [pubkey] },
    (event) => {
      if (supersedes(event, newest)) newest = event;
    },
    options,
  );
  return newest;
}

interface Batch {
  key: string;
  pubkeys: Set<string>;
  thorough: Set<string>;
  relays: Set<string>;
  preferRelays: boolean;
  started: boolean;
  /** Resolves to the people whose profile a relay sent. */
  settled: Promise<Set<string>>;
}

/** The latest lookup of one person that hasn't ended yet. An earlier one can still be running. */
interface InFlight {
  promise: Promise<boolean>;
  batch: Batch;
}

/** Calls every listener of a key, and tells when nobody listens any more. */
class Listeners<T> {
  readonly #byKey = new Map<string, Set<Listener<T>>>();

  add(key: string, listener: Listener<T>): () => void {
    const listeners = this.#byKey.get(key) ?? new Set();
    this.#byKey.set(key, listeners.add(listener));
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0 && this.#byKey.get(key) === listeners) this.#byKey.delete(key);
    };
  }

  call(key: string, value: T): void {
    for (const listener of [...(this.#byKey.get(key) ?? [])]) listener(value);
  }
}

/**
 * Finds the newest kind 0 of each person, and the newest list of their relays (kind 10002).
 *
 * Any relay can hold an old version, so the first answer is only shown, never trusted to be
 * the newest: every relay is heard out, the author's own write relays are asked as well, and
 * whoever watches a profile is told each time a newer version arrives.
 */
export class ProfileStore {
  readonly #client: RelayClient;
  readonly #cache: PersistentCache | undefined;
  readonly #newest = new Map<string, { event: NostrEvent; profile: Profile }>();
  readonly #lists = new Map<string, NostrEvent>();
  readonly #hydrated = new Set<string>();
  readonly #profileListeners = new Listeners<Profile>();
  readonly #listListeners = new Listeners<NostrEvent>();
  readonly #loading = new Map<string, InFlight>();
  readonly #loadedAt = new Map<string, number>();
  readonly #thoroughLoadedAt = new Map<string, number>();
  /** When no relay sent the profile. That says nothing about the one that is known already. */
  readonly #missed = new Map<string, { at: number; thorough: boolean }>();
  readonly #batches = new Map<string, Batch>();

  constructor(client: RelayClient, cache?: PersistentCache) {
    this.#client = client;
    this.#cache = cache;
  }

  get(pubkey: string): Profile | undefined {
    this.#hydrate(pubkey);
    return this.#newest.get(pubkey)?.profile;
  }

  /** Calls back now if the profile is known, and again whenever a newer version arrives. */
  watch(pubkey: string, listener: Listener<Profile>): () => void {
    const unwatch = this.#profileListeners.add(pubkey, listener);
    const known = this.get(pubkey);
    if (known) listener(known);
    return unwatch;
  }

  /** Does the same for the relay list, which `load` looks up along with the profile. */
  watchRelayList(pubkey: string, listener: Listener<NostrEvent>): () => void {
    const unwatch = this.#listListeners.add(pubkey, listener);
    const known = this.relayList(pubkey);
    if (known) listener(known);
    return unwatch;
  }

  /** The newest relay list (kind 10002) known for this person, from memory or cache. */
  relayList(pubkey: string): NostrEvent | undefined {
    this.#hydrate(pubkey);
    return this.#lists.get(pubkey);
  }

  /**
   * Looks the profile up. Resolves once every relay asked has answered or timed out, so
   * `get` then returns the newest version that any of them holds. `relays` are asked next to
   * the usual ones for profiles (or first when `preferRelays` is set).
   *
   * Resolves to false if no relay sent any version. What `get` returns then can be out of date.
   */
  load(pubkey: string, relays: string[] = [], options: ProfileLoadOptions = {}): Promise<boolean> {
    const { force = false, fast = false, preferRelays = false } = options;
    this.#hydrate(pubkey);

    const running = this.#loading.get(pubkey);
    if (running) {
      const shared = this.#join(running, pubkey, relays, force, fast);
      if (shared) return shared;
      // Otherwise it is looked up once more, next to the running lookup rather than after it.
    } else if (!force) {
      const known = this.#recentAnswer(pubkey, fast);
      if (known !== undefined) return Promise.resolve(known);
    }
    return this.#enqueue(pubkey, relays, fast, preferRelays);
  }

  /** The promise of a running lookup, if that one answers this call too. */
  #join(
    { promise, batch }: InFlight,
    pubkey: string,
    relays: string[],
    force: boolean,
    fast: boolean,
  ): Promise<boolean> | undefined {
    // No relay has been asked yet, so this is as new as a lookup of its own, even a forced one.
    if (!batch.started) {
      if (!fast) batch.thorough.add(pubkey);
      for (const relay of relays) batch.relays.add(relay);
      return promise;
    }
    const thorough = batch.thorough.has(pubkey);
    // Answers that are in already can be older than what a forced lookup is after.
    if (force || (!fast && !thorough)) return undefined;
    // A fast lookup with preferred relays asks PROFILE_RELAYS only if those don't have the profile.
    const usual = batch.preferRelays && !thorough ? [] : PROFILE_RELAYS;
    const asked = new Set(cleanRelays([...usual, ...batch.relays]));
    return cleanRelays(relays).every((relay) => asked.has(relay)) ? promise : undefined;
  }

  /** Whether the profile was found, if that was asked so recently that it isn't asked again. */
  #recentAnswer(pubkey: string, fast: boolean): boolean | undefined {
    const hasData = this.#newest.has(pubkey) || this.#lists.has(pubkey);
    const ttl = this.#cache && hasData ? PROFILE_CACHE_TTL_MS : FRESH_MS;
    const checkedAt = fast
      ? Math.max(this.#loadedAt.get(pubkey) ?? -Infinity, this.#thoroughLoadedAt.get(pubkey) ?? -Infinity)
      : (this.#thoroughLoadedAt.get(pubkey) ?? -Infinity);
    if (Date.now() - checkedAt < ttl) return true;
    const missed = this.#missed.get(pubkey);
    if (missed && (fast || missed.thorough) && Date.now() - missed.at < FRESH_MS) return false;
    return undefined;
  }

  /** Adds the person to the next batch of lookups. */
  #enqueue(pubkey: string, relays: string[], fast: boolean, preferRelays: boolean): Promise<boolean> {
    const usePreferred = preferRelays && relays.length > 0;
    const preferKey = usePreferred ? cleanRelays(relays).sort().join(",") : "";
    const batch = this.#getBatch(preferKey, usePreferred);
    batch.pubkeys.add(pubkey);
    if (!fast) batch.thorough.add(pubkey);
    for (const relay of relays) batch.relays.add(relay);

    const settled = batch.settled
      .finally(() => {
        if (this.#loading.get(pubkey)?.batch === batch) this.#loading.delete(pubkey);
      })
      .then((found) => {
        const thorough = batch.thorough.has(pubkey);
        if (!found.has(pubkey)) {
          this.#recordMiss(pubkey, thorough);
          return false;
        }
        const now = Date.now();
        this.#loadedAt.set(pubkey, now);
        if (thorough) this.#thoroughLoadedAt.set(pubkey, now);
        return true;
      });
    this.#loading.set(pubkey, { promise: settled, batch });
    return settled;
  }

  #recordMiss(pubkey: string, thorough: boolean): void {
    const at = Date.now();
    const previous = this.#missed.get(pubkey);
    // A fast lookup that ends late must not replace what a thorough one has just found out.
    if (!thorough && previous?.thorough && at - previous.at < FRESH_MS) return;
    this.#missed.set(pubkey, { at, thorough });
  }

  #hydrate(pubkey: string): void {
    if (this.#hydrated.has(pubkey)) return;
    this.#hydrated.add(pubkey);
    const entry = this.#cache?.getProfile(pubkey);
    if (!entry || Date.now() - entry.cachedAt >= PROFILE_CACHE_TTL_MS) return;

    if (entry.profile) {
      const synthetic: NostrEvent = {
        id: entry.profile.id,
        pubkey,
        created_at: entry.profile.createdAt,
        kind: 0,
        tags: [],
        content: "",
        sig: "",
      };
      if (supersedes(synthetic, this.#newest.get(pubkey)?.event)) {
        this.#newest.set(pubkey, { event: synthetic, profile: entry.profile.value });
      }
    }
    if (entry.list) {
      const synthetic: NostrEvent = {
        id: entry.list.id,
        pubkey,
        created_at: entry.list.createdAt,
        kind: 10002,
        tags: entry.list.tags,
        content: "",
        sig: "",
      };
      if (supersedes(synthetic, this.#lists.get(pubkey))) {
        this.#lists.set(pubkey, synthetic);
      }
    }
    this.#loadedAt.set(pubkey, entry.cachedAt);
    if (entry.thorough) this.#thoroughLoadedAt.set(pubkey, entry.cachedAt);
  }

  #getBatch(key: string, preferRelays: boolean): Batch {
    const existing = this.#batches.get(key);
    if (existing) return existing;
    const batch: Batch = {
      key,
      pubkeys: new Set(),
      thorough: new Set(),
      relays: new Set(),
      preferRelays,
      started: false,
      settled: Promise.resolve(new Set()),
    };
    batch.settled = new Promise<void>((resolve) => setTimeout(resolve, BATCH_DELAY_MS)).then(() => {
      batch.started = true;
      if (this.#batches.get(key) === batch) this.#batches.delete(key);
      return this.#query([...batch.pubkeys], new Set(batch.thorough), [...batch.relays], batch.preferRelays);
    });
    this.#batches.set(key, batch);
    return batch;
  }

  async #query(
    authors: string[],
    thoroughAuthors: Set<string>,
    extraRelaysInput: string[],
    preferRelays: boolean,
  ): Promise<Set<string>> {
    const asked = new Set<string>(); // "relay pubkey"
    const found = new Set<string>();
    const lists = new Set<string>();
    // Saved as they arrive, because a relay that doesn't answer keeps the lookup going for
    // seconds, and the visitor can be gone by then. They don't count as looked up thoroughly yet.
    const unsaved = new Set<string>();
    let saving: ReturnType<typeof setTimeout> | undefined;
    const take = (event: NostrEvent) => {
      if (event.kind === 0) found.add(event.pubkey);
      if (event.kind === 10002) lists.add(event.pubkey);
      this.#offer(event);
      // A list alone isn't saved early: it would pass for a profile that was looked for and not found.
      if (!found.has(event.pubkey)) return;
      unsaved.add(event.pubkey);
      saving ??= setTimeout(() => {
        saving = undefined;
        this.#persist([...unsaved], new Set());
        unsaved.clear();
      }, SAVE_DELAY_MS);
    };
    const finish = () => {
      clearTimeout(saving);
      this.#persist(
        authors.filter((author) => found.has(author) || (lists.has(author) && !this.#newest.has(author))),
        thoroughAuthors,
      );
      return found;
    };
    const extraRelays = new Set<string>();
    const followUps: Promise<unknown>[] = [];
    let targetAuthors = authors;
    let relays = cleanRelays([...PROFILE_RELAYS, ...extraRelaysInput]);

    if (preferRelays && extraRelaysInput.length > 0) {
      const preferred = cleanRelays(extraRelaysInput);
      const hasThorough = authors.some((author) => thoroughAuthors.has(author));
      await this.#collectWithSettle(preferred, authors, !hasThorough, take);
      for (const relay of preferred) {
        for (const author of authors) asked.add(`${relay} ${author}`);
      }
      targetAuthors = authors.filter((author) => !this.#newest.has(author) || thoroughAuthors.has(author));
      if (targetAuthors.length === 0) {
        return finish();
      }
      relays = cleanRelays(PROFILE_RELAYS.filter((relay) => !preferred.includes(relay)));
    }

    // A fast lookup is done with the people whose profile is known.
    const needsWriteRelays = (author: string) => thoroughAuthors.has(author) || !this.#newest.has(author);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const askWriteRelays = () => {
      timer = undefined;
      const authorsByRelay = new Map<string, string[]>();
      for (const author of targetAuthors) {
        if (!needsWriteRelays(author)) continue;
        const list = this.#lists.get(author);
        for (const relay of list ? writeRelays(list) : []) {
          if (relays.includes(relay) || asked.has(`${relay} ${author}`)) continue;
          authorsByRelay.set(relay, [...(authorsByRelay.get(relay) ?? []), author]);
        }
      }
      // Relays that cover the most people come first, in case the limit is reached.
      const ordered = [...authorsByRelay].sort((a, b) => b[1].length - a[1].length);
      for (const [relay, pubkeys] of ordered) {
        if (!extraRelays.has(relay) && extraRelays.size >= MAX_WRITE_RELAYS_PER_BATCH) continue;
        extraRelays.add(relay);
        for (const pubkey of pubkeys) asked.add(`${relay} ${pubkey}`);
        followUps.push(
          this.#client.collect([relay], { kinds: [0, 10002], authors: pubkeys }, take, {
            timeoutMs: RELAY_TIMEOUT_MS,
          }),
        );
      }
    };

    // Don't wait for the slowest relay before asking the write relays.
    const askWriteRelaysSoon = () => (timer ??= setTimeout(askWriteRelays, WRITE_RELAY_DELAY_MS));
    // Some people's lists are known from before.
    if (targetAuthors.some((author) => this.#lists.has(author) && needsWriteRelays(author))) askWriteRelaysSoon();

    const hasThorough = targetAuthors.some((author) => thoroughAuthors.has(author));
    await this.#collectWithSettle(relays, targetAuthors, !hasThorough, (event) => {
      take(event);
      if (event.kind === 10002 && needsWriteRelays(event.pubkey)) askWriteRelaysSoon();
    });

    clearTimeout(timer);
    askWriteRelays();
    await Promise.all(followUps);
    return finish();
  }

  async #collectWithSettle(
    relays: string[],
    authors: string[],
    canSettle: boolean,
    onEvent: (event: NostrEvent) => void,
  ): Promise<void> {
    if (relays.length === 0 || authors.length === 0) return;
    const abort = canSettle ? new AbortController() : undefined;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    const maybeSettle = () => {
      if (!abort || settleTimer || !authors.every((author) => this.#newest.has(author))) return;
      settleTimer = setTimeout(() => abort.abort(), PROFILE_SETTLE_MS);
    };
    try {
      await this.#client.collect(
        relays,
        { kinds: [0, 10002], authors },
        (event) => {
          onEvent(event);
          maybeSettle();
        },
        { timeoutMs: RELAY_TIMEOUT_MS, signal: abort?.signal },
      );
    } finally {
      clearTimeout(settleTimer);
    }
  }

  #persist(authors: string[], thoroughAuthors: Set<string>): void {
    if (!this.#cache) return;
    const now = Date.now();
    const entries: Array<[string, CachedProfileEntry]> = [];
    for (const author of authors) {
      const profile = this.#newest.get(author);
      const list = this.#lists.get(author);
      if (!profile && !list) continue;
      const freshPrevThorough = now - (this.#thoroughLoadedAt.get(author) ?? -Infinity) < PROFILE_CACHE_TTL_MS;
      entries.push([
        author,
        {
          ...(profile ? { profile: { id: profile.event.id, createdAt: profile.event.created_at, value: profile.profile } } : {}),
          ...(list ? { list: { id: list.id, createdAt: list.created_at, tags: list.tags.filter((tag) => tag[0] === "r") } } : {}),
          thorough: thoroughAuthors.has(author) || freshPrevThorough,
          cachedAt: now,
        },
      ]);
    }
    this.#cache.setProfiles(entries);
  }

  /** The id of the event that `get` returns the profile from. */
  idOf(pubkey: string): string | undefined {
    this.#hydrate(pubkey);
    return this.#newest.get(pubkey)?.event.id;
  }

  /** Offers an externally supplied kind 0 or kind 10002 event if its signature is valid. */
  offer(event: NostrEvent): boolean {
    if (!event || typeof event !== "object" || (event.kind !== 0 && event.kind !== 10002)) return false;
    const { id, pubkey, created_at, kind, tags, content, sig } = event;
    const plain = { id, pubkey, created_at, kind, tags, content, sig };
    try {
      if (!verifyEvent(plain)) return false;
    } catch {
      return false;
    }
    this.#offer(plain);
    return true;
  }

  #offer(event: NostrEvent): void {
    if (event.kind === 10002) {
      if (!supersedes(event, this.#lists.get(event.pubkey))) return;
      this.#lists.set(event.pubkey, event);
      this.#listListeners.call(event.pubkey, event);
      return;
    }
    if (event.kind !== 0 || !supersedes(event, this.#newest.get(event.pubkey)?.event)) return;
    const profile = parseProfile(event);
    this.#newest.set(event.pubkey, { event, profile });
    this.#profileListeners.call(event.pubkey, profile);
  }
}
