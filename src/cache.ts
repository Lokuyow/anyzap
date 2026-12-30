import { FEED_STALE_TTL_MS, PAGE_SIZE, ROW_ZAPS } from "./config.ts";
import type { ZapProvider } from "./lnurl.ts";
import type { Profile } from "./profiles.ts";
import type { Filter } from "./types.ts";
import type { Payee, ZapReceipt } from "./zap.ts";

export type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export interface CachedProfileEntry {
  profile?: { id: string; createdAt: number; value: Profile };
  list?: { id: string; createdAt: number; tags: string[][] };
  thorough?: boolean;
  cachedAt: number;
}

export interface CachedProviderEntry {
  provider: ZapProvider;
  cachedAt: number;
}

export interface CachedFeed {
  receipts: ZapReceipt[];
  isDone: boolean;
  until?: number;
  relays: string[];
  /** Some relays didn't answer, so that Zaps can be missing. */
  isPartial?: boolean;
  recipient?: string;
  /** Who the Zaps were checked against, so that they can be shown again before that is looked up. */
  payee?: Payee;
  /** Verified Zaps that the page showed and that are older than the newest `receipts`. */
  shown?: ZapReceipt[];
  /** When the newest of them were read from the relays. */
  cachedAt: number;
}

export interface CachedReference {
  text: string;
  url: string;
  id: string;
  createdAt: number;
  cachedAt: number;
}

const KEYS = {
  profiles: "anyzap:v2:profiles",
  providers: "anyzap:v2:providers",
  feeds: "anyzap:v2:feeds",
  refs: "anyzap:v2:refs",
} as const;

const LIMITS = {
  profiles: 200,
  providers: 50,
  feeds: 20,
  refs: 100,
} as const;

type Bucket = keyof typeof KEYS;
type Entry = { cachedAt: number };

const HEX_KEY = /^[0-9a-f]{64}$/i;

function defaultStorage(): StorageLike | undefined {
  try {
    return typeof localStorage !== "undefined" ? localStorage : undefined;
  } catch {
    return undefined;
  }
}

/** Persistent browser cache backed by localStorage with TTL, LRU caps and safe error handling. */
export class PersistentCache {
  readonly #storage: StorageLike | undefined;
  #profiles: Map<string, CachedProfileEntry> | undefined;
  #providers: Map<string, CachedProviderEntry> | undefined;
  #feeds: Map<string, CachedFeed> | undefined;
  #refs: Map<string, CachedReference> | undefined;

  constructor(storage: StorageLike | undefined = defaultStorage()) {
    this.#storage = storage;
  }

  getProfile(pubkey: string): CachedProfileEntry | undefined {
    return this.#profileMap().get(pubkey);
  }

  setProfile(pubkey: string, entry: CachedProfileEntry): void {
    this.setProfiles([[pubkey, entry]]);
  }

  /** Saves several profiles with a single write, because each write serializes all of them. */
  setProfiles(entries: ReadonlyArray<readonly [string, CachedProfileEntry]>): void {
    if (entries.length === 0) return;
    const map = this.#profileMap();
    for (const [pubkey, entry] of entries) map.set(pubkey, entry);
    this.#save("profiles", map);
  }

  getProvider(url: string, ttlMs: number): ZapProvider | undefined {
    const map = this.#providerMap();
    const entry = map.get(url);
    if (!entry) return undefined;
    if (Date.now() - entry.cachedAt >= ttlMs) {
      map.delete(url);
      this.#save("providers", map);
      return undefined;
    }
    return entry.provider;
  }

  setProvider(url: string, provider: ZapProvider): void {
    const map = this.#providerMap();
    map.set(url, { provider, cachedAt: Date.now() });
    this.#save("providers", map);
  }

  getFeed(key: string, maxAgeMs: number): CachedFeed | undefined {
    const map = this.#feedMap();
    const entry = map.get(key);
    if (!entry) return undefined;
    const age = Date.now() - entry.cachedAt;
    if (age < maxAgeMs) return entry;
    // Too old for this caller, but the list in the page can still show it while newer ones load.
    if (age >= FEED_STALE_TTL_MS) {
      map.delete(key);
      this.#save("feeds", map);
    }
    return undefined;
  }

  setFeed(key: string, feed: Omit<CachedFeed, "cachedAt">, cachedAt = Date.now()): void {
    const sorted = [...feed.receipts].sort((a, b) => b.createdAt - a.createdAt);
    const trimmed = sorted.length > PAGE_SIZE;
    const receipts = trimmed ? sorted.slice(0, PAGE_SIZE) : sorted;
    const isDone = trimmed ? false : feed.isDone;
    // Receipts that were only added can be older than what has been read without gaps.
    const readUntil = feed.isDone ? -Infinity : (feed.until ?? Infinity);
    const cutAt = trimmed ? Math.max(receipts[PAGE_SIZE - 1]!.createdAt, readUntil) : feed.until;
    const until = cutAt === Infinity ? undefined : cutAt;
    const entry: CachedFeed = {
      receipts,
      isDone,
      ...(until !== undefined ? { until } : {}),
      relays: [...new Set(feed.relays)],
      ...(feed.isPartial ? { isPartial: true } : {}),
      ...(feed.recipient !== undefined ? { recipient: feed.recipient } : {}),
      cachedAt,
    };
    const map = this.#feedMap();
    // Only the list in the page knows these, so whoever else saves the feed leaves them.
    const payee = feed.payee ?? map.get(key)?.payee;
    const shown = (feed.shown ?? map.get(key)?.shown ?? []).filter((old) => !receipts.some(({ id }) => id === old.id));
    if (payee) entry.payee = payee;
    if (shown.length > 0) entry.shown = shown.slice(0, ROW_ZAPS);
    map.set(key, entry);
    this.#save("feeds", map);
  }

  addReceipt(key: string, receipt: ZapReceipt): void {
    const map = this.#feedMap();
    const existing = map.get(key);
    if (!existing) return;
    const payment = `${receipt.signer} ${receipt.invoice}`;
    if (existing.receipts.some((item) => item.id === receipt.id || `${item.signer} ${item.invoice}` === payment)) {
      return;
    }
    if (wouldBeCutOff(existing, receipt)) return;
    this.setFeed(
      key,
      {
        receipts: [...existing.receipts, receipt],
        isDone: existing.isDone,
        until: existing.until,
        relays: existing.relays,
        isPartial: existing.isPartial,
        recipient: existing.recipient,
      },
      existing.cachedAt,
    );
  }

  getReference(key: string, ttlMs: number): CachedReference | undefined {
    const map = this.#refMap();
    const entry = map.get(key);
    if (!entry) return undefined;
    if (Date.now() - entry.cachedAt >= ttlMs) {
      map.delete(key);
      this.#save("refs", map);
      return undefined;
    }
    return entry;
  }

  setReference(key: string, ref: Omit<CachedReference, "cachedAt">): void {
    const map = this.#refMap();
    map.set(key, { ...ref, cachedAt: Date.now() });
    this.#save("refs", map);
  }

  #profileMap(): Map<string, CachedProfileEntry> {
    return (this.#profiles ??= this.#load("profiles", parseProfileEntry));
  }

  #providerMap(): Map<string, CachedProviderEntry> {
    return (this.#providers ??= this.#load("providers", parseProviderEntry));
  }

  #feedMap(): Map<string, CachedFeed> {
    return (this.#feeds ??= this.#load("feeds", parseFeedEntry));
  }

  #refMap(): Map<string, CachedReference> {
    return (this.#refs ??= this.#load("refs", parseReferenceEntry));
  }

  #load<T extends Entry>(bucket: Bucket, parse: (value: unknown) => T | undefined): Map<string, T> {
    const map = new Map<string, T>();
    if (!this.#storage) return map;
    try {
      const raw = this.#storage.getItem(KEYS[bucket]);
      if (!raw) return map;
      const parsed: unknown = JSON.parse(raw);
      if (!isRecord(parsed)) return map;
      for (const [key, value] of Object.entries(parsed)) {
        const entry = parse(value);
        if (entry) map.set(key, entry);
      }
    } catch {
      return new Map();
    }
    trimTo(map, LIMITS[bucket]);
    return map;
  }

  #save<T extends Entry>(bucket: Bucket, map: Map<string, T>): void {
    trimTo(map, LIMITS[bucket]);
    if (!this.#storage) return;
    const serialize = () => {
      const record: Record<string, unknown> = {};
      for (const [key, value] of map) {
        if (bucket === "providers") {
          const entry = value as unknown as CachedProviderEntry;
          record[key] = {
            ...entry,
            provider: {
              ...entry.provider,
              maxMsats: Number.isFinite(entry.provider.maxMsats) ? entry.provider.maxMsats : null,
            },
          };
        } else {
          record[key] = value;
        }
      }
      return JSON.stringify(record);
    };
    try {
      this.#storage.setItem(KEYS[bucket], serialize());
    } catch {
      trimTo(map, Math.floor(map.size / 2));
      try {
        this.#storage.setItem(KEYS[bucket], serialize());
      } catch {
        // Ignore storage failures so the widget keeps working without persistence.
      }
    }
  }
}

/** Deterministic cache key for a Zap feed. */
export function feedKey(filter: Filter, ownRelays: string[], explicitRecipient?: string): string {
  const normalized: Record<string, unknown> = {};
  for (const key of Object.keys(filter).sort()) {
    const value = filter[key as keyof Filter];
    if (value !== undefined) normalized[key] = value;
  }
  const relays = [...new Set(ownRelays)].sort().join(",");
  return `${JSON.stringify(normalized)}|${relays}|${explicitRecipient ?? ""}`;
}

/**
 * Whether adding the receipt would leave the feed as it is, since `setFeed` would cut it off again.
 * A feed that is done, or that has been read further than its oldest receipt, changes all the same.
 */
function wouldBeCutOff({ receipts, isDone, until }: CachedFeed, receipt: ZapReceipt): boolean {
  if (isDone || receipts.length !== PAGE_SIZE) return false;
  const oldest = receipts[PAGE_SIZE - 1]!.createdAt;
  return receipt.createdAt <= oldest && (until === undefined || until >= oldest);
}

function trimTo<T extends Entry>(map: Map<string, T>, maxSize: number): void {
  if (map.size <= maxSize) return;
  const ordered = [...map.entries()].sort((a, b) => a[1].cachedAt - b[1].cachedAt);
  const removeCount = ordered.length - maxSize;
  for (let index = 0; index < removeCount; index++) map.delete(ordered[index]![0]);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isHttpsUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function parseProfileEntry(value: unknown): CachedProfileEntry | undefined {
  if (!isRecord(value) || !isFiniteNumber(value.cachedAt)) return undefined;
  let profile: CachedProfileEntry["profile"];
  if (isRecord(value.profile)) {
    const { id, createdAt, value: data } = value.profile;
    if (typeof id === "string" && isFiniteNumber(createdAt) && isRecord(data)) {
      const cleaned: Profile = {};
      for (const field of ["name", "picture", "nip05", "lud16", "lud06"] as const) {
        const text = optionalString(data[field]);
        if (text !== undefined) cleaned[field] = text;
      }
      profile = { id, createdAt, value: cleaned };
    }
  }
  let list: CachedProfileEntry["list"];
  if (isRecord(value.list)) {
    const { id, createdAt, tags } = value.list;
    if (typeof id === "string" && isFiniteNumber(createdAt) && Array.isArray(tags)) {
      const rTags = tags.filter(
        (tag): tag is string[] => Array.isArray(tag) && tag[0] === "r" && tag.every((item) => typeof item === "string"),
      );
      list = { id, createdAt, tags: rTags };
    }
  }
  if (!profile && !list) return undefined;
  return {
    ...(profile ? { profile } : {}),
    ...(list ? { list } : {}),
    ...(typeof value.thorough === "boolean" ? { thorough: value.thorough } : {}),
    cachedAt: value.cachedAt,
  };
}

function parseProviderEntry(value: unknown): CachedProviderEntry | undefined {
  if (!isRecord(value) || !isFiniteNumber(value.cachedAt) || !isRecord(value.provider)) return undefined;
  const { label, lnurl, callback, nostrPubkey, minMsats, maxMsats, commentAllowed, metadataHash } = value.provider;
  if (
    typeof label !== "string" ||
    typeof lnurl !== "string" ||
    !isHttpsUrl(callback) ||
    typeof nostrPubkey !== "string" ||
    !HEX_KEY.test(nostrPubkey) ||
    !isFiniteNumber(minMsats) ||
    !isFiniteNumber(commentAllowed)
  ) {
    return undefined;
  }
  const max = maxMsats === null ? Infinity : isFiniteNumber(maxMsats) ? maxMsats : undefined;
  if (max === undefined || max <= 0) return undefined;
  return {
    provider: {
      label,
      lnurl,
      callback,
      nostrPubkey: nostrPubkey.toLowerCase(),
      minMsats,
      maxMsats: max,
      commentAllowed,
      ...(typeof metadataHash === "string" ? { metadataHash } : {}),
    },
    cachedAt: value.cachedAt,
  };
}

function parseReceiptEntry(value: unknown): ZapReceipt | undefined {
  if (!isRecord(value)) return undefined;
  const { id, createdAt, signer, recipient, sender, comment, msats, invoice, zappedEventId, zappedAddress } = value;
  if (
    typeof id !== "string" ||
    !isFiniteNumber(createdAt) ||
    typeof signer !== "string" ||
    typeof comment !== "string" ||
    !isFiniteNumber(msats) ||
    msats <= 0 ||
    typeof invoice !== "string"
  ) {
    return undefined;
  }
  if (recipient !== undefined && typeof recipient !== "string") return undefined;
  if (sender !== undefined && typeof sender !== "string") return undefined;
  if (zappedEventId !== undefined && typeof zappedEventId !== "string") return undefined;
  if (zappedAddress !== undefined && typeof zappedAddress !== "string") return undefined;
  return {
    id,
    createdAt,
    signer,
    ...(recipient !== undefined ? { recipient } : {}),
    ...(sender !== undefined ? { sender } : {}),
    comment,
    msats,
    invoice,
    ...(zappedEventId !== undefined ? { zappedEventId } : {}),
    ...(zappedAddress !== undefined ? { zappedAddress } : {}),
  };
}

function parsePayee(value: unknown): Payee | undefined {
  if (!isRecord(value)) return undefined;
  const { pubkey, signer } = value;
  if (typeof pubkey !== "string" || !HEX_KEY.test(pubkey)) return undefined;
  if (typeof signer !== "string" || !HEX_KEY.test(signer)) return undefined;
  return { pubkey, signer };
}

function parseFeedEntry(value: unknown): CachedFeed | undefined {
  if (!isRecord(value) || !isFiniteNumber(value.cachedAt) || typeof value.isDone !== "boolean") return undefined;
  if (!Array.isArray(value.receipts) || !Array.isArray(value.relays)) return undefined;
  const relays = value.relays.filter((relay): relay is string => typeof relay === "string");
  const receipts = value.receipts.map(parseReceiptEntry).filter((item): item is ZapReceipt => item !== undefined);
  if (receipts.length !== value.receipts.length) return undefined;
  if (value.until !== undefined && !isFiniteNumber(value.until)) return undefined;
  if (value.recipient !== undefined && typeof value.recipient !== "string") return undefined;
  const shown = Array.isArray(value.shown)
    ? value.shown.map(parseReceiptEntry).filter((item): item is ZapReceipt => item !== undefined)
    : [];
  const payee = parsePayee(value.payee);
  return {
    receipts,
    ...(payee ? { payee } : {}),
    ...(shown.length > 0 ? { shown } : {}),
    isDone: value.isDone,
    ...(value.until !== undefined ? { until: value.until } : {}),
    relays,
    ...(value.isPartial === true ? { isPartial: true } : {}),
    ...(value.recipient !== undefined ? { recipient: value.recipient } : {}),
    cachedAt: value.cachedAt,
  };
}

function parseReferenceEntry(value: unknown): CachedReference | undefined {
  if (!isRecord(value) || !isFiniteNumber(value.cachedAt)) return undefined;
  const { text, url, id, createdAt } = value;
  if (typeof text !== "string" || typeof url !== "string" || typeof id !== "string" || !isFiniteNumber(createdAt)) {
    return undefined;
  }
  return { text, url, id, createdAt, cachedAt: value.cachedAt };
}
