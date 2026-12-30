import { naddrEncode, neventEncode } from "nostr-tools/nip19";
import type { CachedReference, PersistentCache } from "./cache.ts";
import { PROFILE_CACHE_TTL_MS, RELAY_TIMEOUT_MS } from "./config.ts";
import { supersedes } from "./profiles.ts";
import type { RelayClient } from "./relay.ts";
import { externalOf } from "./target.ts";
import { shortenEnd } from "./text.ts";
import { tagValue, type NostrEvent } from "./types.ts";

/** What a Zap to a person was for. */
export interface Reference {
  text: string;
  url: string;
}

const BATCH_DELAY_MS = 100;
const MAX_EXCERPT_LENGTH = 300;

/** Looks up the events that were zapped, several at a time. */
export class ReferenceLoader {
  readonly #client: RelayClient;
  readonly #cache: PersistentCache | undefined;
  #relays: string[];
  readonly #signal: AbortSignal;
  readonly #newest = new Map<string, NostrEvent>();
  /** What the persistent cache knew. Kept, because the cache can drop it while this is in use. */
  readonly #cached = new Map<string, CachedReference>();
  readonly #listeners = new Map<string, Array<(reference: Reference) => void>>();
  readonly #queue = new Set<string>();
  /** The running requests for ids, each with what it asked for. */
  readonly #idRequests = new Map<AbortController, string[]>();
  #timer: ReturnType<typeof setTimeout> | undefined;

  constructor(client: RelayClient, relays: string[], signal: AbortSignal, cache?: PersistentCache) {
    this.#client = client;
    this.#cache = cache;
    this.#relays = relays;
    this.#signal = signal;
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(this.#timer);
        for (const request of this.#idRequests.keys()) request.abort();
      },
      { once: true },
    );
  }

  /** `key` is an event id or an address ("30023:<pubkey>:<d>"). */
  watch(key: string, listener: (reference: Reference) => void): void {
    const external = externalOf(key);
    if (external) {
      listener({ text: external.label, url: external.link });
      return;
    }
    const listeners = this.#listeners.get(key);
    if (listeners) {
      listeners.push(listener);
      const known = this.#newest.get(key);
      const hit = this.#cached.get(key);
      if (known) listener(toReference(known));
      else if (hit) listener({ text: hit.text, url: hit.url });
      return;
    }
    this.#listeners.set(key, [listener]);
    const hit = this.#cache?.getReference(key, PROFILE_CACHE_TTL_MS);
    if (hit) {
      this.#cached.set(key, hit);
      listener({ text: hit.text, url: hit.url });
      return;
    }
    if (this.#signal.aborted) return;
    if (this.#queue.size === 0) this.#timer = setTimeout(() => this.#flush(), BATCH_DELAY_MS);
    this.#queue.add(key);
  }

  /** Looks on these relays too, also for what hasn't been found so far. */
  addRelays(relays: string[]): void {
    const added = relays.filter((relay) => !this.#relays.includes(relay));
    if (added.length === 0 || this.#signal.aborted) return;
    this.#relays = [...this.#relays, ...added];
    const missing = [...this.#listeners.keys()].filter(
      (key) => !this.#newest.has(key) && !this.#cached.has(key) && !this.#queue.has(key),
    );
    this.#request(missing, added);
  }

  #flush(): void {
    if (this.#signal.aborted) return;
    const keys = [...this.#queue];
    this.#queue.clear();
    this.#request(keys, this.#relays);
  }

  #request(keys: string[], relays: string[]): void {
    const options = { timeoutMs: RELAY_TIMEOUT_MS, signal: this.#signal };

    const ids = keys.filter((key) => /^[0-9a-f]{64}$/.test(key));
    if (ids.length > 0) this.#requestIds(ids, relays);

    const addresses = keys.map((key) => key.match(/^(\d+):([0-9a-f]{64}):(.*)$/s)).filter((match) => match !== null);
    if (addresses.length > 0) {
      const column = (index: number) => [...new Set(addresses.map((match) => match[index]!))];
      // One request for all of them. It can also match other combinations, which nobody watches.
      const filter = { kinds: column(1).map(Number), authors: column(2), "#d": column(3) };
      const offer = (event: NostrEvent) =>
        this.#offer(`${event.kind}:${event.pubkey}:${tagValue(event, "d") ?? ""}`, event);
      void this.#client.collect(relays, filter, offer, options);
    }
  }

  /**
   * An id names one event that never changes, so a request for ids ends once all of them are known, whichever
   * request found them. An address can have a newer version elsewhere, so those requests wait for every relay.
   */
  #requestIds(ids: string[], relays: string[]): void {
    const request = new AbortController();
    this.#idRequests.set(request, ids);
    const options = { timeoutMs: RELAY_TIMEOUT_MS, signal: request.signal };
    void this.#client
      .collect(relays, { ids }, (event) => this.#offer(event.id, event), options)
      .finally(() => this.#idRequests.delete(request));
  }

  #endFulfilledIdRequests(): void {
    for (const [request, ids] of this.#idRequests) {
      if (ids.every((id) => this.#newest.has(id))) request.abort();
    }
  }

  #offer(key: string, event: NostrEvent): void {
    // A request for several addresses can also find some that nobody watches.
    if (this.#signal.aborted || !this.#listeners.has(key)) return;
    let current = this.#newest.get(key);
    const hit = this.#cached.get(key);
    // What was cached is only replaced by a newer version of it.
    if (!current && hit) current = { ...event, id: hit.id, created_at: hit.createdAt };
    if (!supersedes(event, current)) return;
    this.#newest.set(key, event);
    this.#endFulfilledIdRequests();
    const ref = toReference(event);
    this.#cache?.setReference(key, { ...ref, id: event.id, createdAt: event.created_at });
    for (const listener of this.#listeners.get(key) ?? []) listener(ref);
  }
}

/** A page for what was zapped, before it has been found. Undefined if the receipt names nothing valid. */
export function referenceUrl(key: string): string | undefined {
  const [kind, pubkey, ...identifier] = key.split(":");
  try {
    const code = pubkey
      ? naddrEncode({ kind: Number(kind), pubkey, identifier: identifier.join(":") })
      : neventEncode({ id: key });
    return `https://njump.me/${code}`;
  } catch {
    return undefined;
  }
}

function toReference(event: NostrEvent): Reference {
  const { id, kind, pubkey } = event;
  const d = tagValue(event, "d");
  const addressable = kind >= 30000 && kind < 40000 && d !== undefined;
  // An address can't hold an identifier of more than 255 bytes. Then link to this version of it.
  const code =
    addressable && new TextEncoder().encode(d).length <= 255
      ? naddrEncode({ kind, pubkey, identifier: d })
      : neventEncode({ id, kind, author: pubkey });
  return { text: describe(event), url: `https://njump.me/${code}` };
}

function describe(event: NostrEvent): string {
  if (event.kind === 40) {
    try {
      const { name } = JSON.parse(event.content) as { name?: unknown };
      if (typeof name === "string") return shortenEnd(name, MAX_EXCERPT_LENGTH);
    } catch {
      // Fall through to the raw content.
    }
  }
  const title = event.kind === 1 ? undefined : (tagValue(event, "title") ?? tagValue(event, "name") ?? tagValue(event, "alt"));
  return shortenEnd(title || event.content, MAX_EXCERPT_LENGTH) || `kind ${event.kind}`;
}
