import { PROFILE_RELAYS, RELAY_TIMEOUT_MS } from "./config.ts";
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

type Listener = (profile: Profile) => void;

const BATCH_DELAY_MS = 50;
const WRITE_RELAY_DELAY_MS = 200;
const FRESH_MS = 5 * 60 * 1000;
/** Anyone can publish a name of any length. It also ends up in tooltips and for screen readers. */
const MAX_NAME_LENGTH = 200;
/** An author can list any number of relays, so limit what one list can make us open. */
const MAX_WRITE_RELAYS_PER_AUTHOR = 5;
const MAX_WRITE_RELAYS_PER_BATCH = 12;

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
export const readRelays = (list: NostrEvent): string[] => listedRelays(list, "write");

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
  pubkeys: Set<string>;
  relays: Set<string>;
  settled: Promise<void>;
}

/**
 * Finds the newest kind 0 of each person.
 *
 * Any relay can hold an old version, so the first answer is only shown, never trusted to be
 * the newest: every relay is heard out, the author's own write relays are asked as well, and
 * whoever watches a profile is told each time a newer version arrives.
 */
export class ProfileStore {
  readonly #client: RelayClient;
  readonly #newest = new Map<string, { event: NostrEvent; profile: Profile }>();
  readonly #listeners = new Map<string, Set<Listener>>();
  readonly #loading = new Map<string, Promise<void>>();
  readonly #loadedAt = new Map<string, number>();
  #batch: Batch | undefined;

  constructor(client: RelayClient) {
    this.#client = client;
  }

  get(pubkey: string): Profile | undefined {
    return this.#newest.get(pubkey)?.profile;
  }

  /** Calls back now if the profile is known, and again whenever a newer version arrives. */
  watch(pubkey: string, listener: Listener): () => void {
    const listeners = this.#listeners.get(pubkey) ?? new Set();
    this.#listeners.set(pubkey, listeners.add(listener));
    const known = this.get(pubkey);
    if (known) listener(known);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0 && this.#listeners.get(pubkey) === listeners) this.#listeners.delete(pubkey);
    };
  }

  /**
   * Looks the profile up. Resolves once every relay asked has answered or timed out, so
   * `get` then returns the newest version that any of them holds.
   */
  load(pubkey: string, relays: string[], { force = false } = {}): Promise<void> {
    const loading = this.#loading.get(pubkey);
    if (loading) return loading;
    if (!force && Date.now() - (this.#loadedAt.get(pubkey) ?? -Infinity) < FRESH_MS) return Promise.resolve();

    const batch = (this.#batch ??= this.#startBatch());
    batch.pubkeys.add(pubkey);
    for (const relay of relays) batch.relays.add(relay);

    const settled = batch.settled.finally(() => {
      this.#loading.delete(pubkey);
      this.#loadedAt.set(pubkey, Date.now());
    });
    this.#loading.set(pubkey, settled);
    return settled;
  }

  #startBatch(): Batch {
    const batch: Batch = { pubkeys: new Set(), relays: new Set(), settled: Promise.resolve() };
    batch.settled = new Promise<void>((resolve) => setTimeout(resolve, BATCH_DELAY_MS)).then(() => {
      this.#batch = undefined;
      return this.#query([...batch.pubkeys], cleanRelays([...PROFILE_RELAYS, ...batch.relays]));
    });
    return batch;
  }

  async #query(authors: string[], relays: string[]): Promise<void> {
    const relayLists = new Map<string, NostrEvent>();
    const asked = new Set<string>(); // "relay pubkey"
    const extraRelays = new Set<string>();
    const followUps: Promise<unknown>[] = [];
    let timer: ReturnType<typeof setTimeout> | undefined;

    const askWriteRelays = () => {
      timer = undefined;
      const authorsByRelay = new Map<string, string[]>();
      for (const list of relayLists.values()) {
        for (const relay of writeRelays(list)) {
          if (relays.includes(relay) || asked.has(`${relay} ${list.pubkey}`)) continue;
          authorsByRelay.set(relay, [...(authorsByRelay.get(relay) ?? []), list.pubkey]);
        }
      }
      // Relays that cover the most people come first, in case the limit is reached.
      const ordered = [...authorsByRelay].sort((a, b) => b[1].length - a[1].length);
      for (const [relay, pubkeys] of ordered) {
        if (!extraRelays.has(relay) && extraRelays.size >= MAX_WRITE_RELAYS_PER_BATCH) continue;
        extraRelays.add(relay);
        for (const pubkey of pubkeys) asked.add(`${relay} ${pubkey}`);
        followUps.push(
          this.#client.collect([relay], { kinds: [0], authors: pubkeys }, (event) => this.#offer(event), {
            timeoutMs: RELAY_TIMEOUT_MS,
          }),
        );
      }
    };

    await this.#client.collect(
      relays,
      { kinds: [0, 10002], authors },
      (event) => {
        if (event.kind === 0) {
          this.#offer(event);
        } else if (event.kind === 10002 && supersedes(event, relayLists.get(event.pubkey))) {
          relayLists.set(event.pubkey, event);
          // Don't wait for the slowest relay before asking the write relays.
          timer ??= setTimeout(askWriteRelays, WRITE_RELAY_DELAY_MS);
        }
      },
      { timeoutMs: RELAY_TIMEOUT_MS },
    );

    if (timer !== undefined) {
      clearTimeout(timer);
      askWriteRelays();
    }
    await Promise.all(followUps);
  }

  #offer(event: NostrEvent): void {
    if (event.kind !== 0 || !supersedes(event, this.#newest.get(event.pubkey)?.event)) return;
    const profile = parseProfile(event);
    this.#newest.set(event.pubkey, { event, profile });
    for (const listener of [...(this.#listeners.get(event.pubkey) ?? [])]) listener(profile);
  }
}
