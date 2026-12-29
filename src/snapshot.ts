import { verifyEvent } from "nostr-tools/pure";
import { SNAPSHOT_TIMEOUT_MS } from "./config.ts";
import { cleanRelays } from "./relay.ts";
import type { Target } from "./target.ts";
import type { NostrEvent } from "./types.ts";
import { parseReceipt, type Payee, type ZapReceipt } from "./zap.ts";

/** Pre-built snapshot JSON produced by `anyzap snapshot` (version 1). */
export interface ZapSnapshot {
  version: 1;
  /** UNIX timestamp in seconds when the snapshot was generated. */
  generatedAt: number;
  /** Canonical identifier matching canonicalSnapshotTarget(target). */
  target: string;
  /** Recipient and current wallet signer for display-only verification. Never used for sending. */
  payee?: Payee;
  /** Relays that were queried when generating this snapshot. */
  relays: string[];
  /** Whether no older receipts remained when the snapshot was generated. */
  isDone: boolean;
  /** Pagination cursor for loading older receipts from relays. */
  until?: number;
  /** Signed kind 9735 events, newest first. */
  receipts: NostrEvent[];
  /** Signed kind 0 (or kind 10002) events for the recipient and senders. */
  profiles?: NostrEvent[];
  /** Signed referenced events for profile targets. */
  references?: NostrEvent[];
}

/** Verified snapshot ready to hydrate the widget without touching relays. */
export interface LoadedSnapshot {
  generatedAt: number;
  payee?: Payee;
  relays: string[];
  isDone: boolean;
  until?: number;
  receipts: ZapReceipt[];
  profiles: NostrEvent[];
  references: NostrEvent[];
}

const HEX_KEY = /^[0-9a-f]{64}$/i;
const inFlight = new Map<string, Promise<unknown>>();

/** Canonical string used to ensure a snapshot JSON belongs to the requested target. */
export function canonicalSnapshotTarget(target: Target): string {
  if (target.address) return `a:${target.address}`;
  if (target.eventId) return `e:${target.eventId}`;
  return `p:${target.pubkey}`;
}

/** Resolves a snapshot URL (including relative paths) and accepts only http/https. */
export function resolveSnapshotUrl(value: string | undefined, base?: string): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  try {
    const url = new URL(trimmed, base);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

/** Copies the 7 Nostr event fields into a plain object and verifies its signature. */
export function verifyPlainEvent(raw: unknown): NostrEvent | undefined {
  if (!isRecord(raw)) return undefined;
  const { id, pubkey, created_at, kind, tags, content, sig } = raw;
  if (
    typeof id !== "string" ||
    typeof pubkey !== "string" ||
    typeof created_at !== "number" ||
    !Number.isFinite(created_at) ||
    typeof kind !== "number" ||
    !Number.isInteger(kind) ||
    !Array.isArray(tags) ||
    typeof content !== "string" ||
    typeof sig !== "string"
  ) {
    return undefined;
  }
  const copiedTags: string[][] = [];
  for (const tag of tags) {
    if (!Array.isArray(tag) || !tag.every((item) => typeof item === "string")) return undefined;
    copiedTags.push([...tag]);
  }
  const plain: NostrEvent = { id, pubkey, created_at, kind, tags: copiedTags, content, sig };
  try {
    return verifyEvent(plain) ? plain : undefined;
  } catch {
    return undefined;
  }
}

/** Validates and parses a snapshot JSON payload for `target`. */
export function parseSnapshot(
  data: unknown,
  target: Target,
  explicitRecipient?: string,
): LoadedSnapshot | undefined {
  if (!isRecord(data)) return undefined;
  if (data.version !== 1) return undefined;
  if (typeof data.generatedAt !== "number" || !Number.isFinite(data.generatedAt) || data.generatedAt <= 0) {
    return undefined;
  }
  if (typeof data.target !== "string" || data.target !== canonicalSnapshotTarget(target)) return undefined;
  if (typeof data.isDone !== "boolean") return undefined;
  if (!Array.isArray(data.receipts) || !Array.isArray(data.relays)) return undefined;

  const seenIds = new Set<string>();
  const seenPayments = new Set<string>();
  const receipts: ZapReceipt[] = [];
  for (const item of data.receipts) {
    const event = verifyPlainEvent(item);
    if (!event || seenIds.has(event.id)) continue;
    seenIds.add(event.id);
    const parsed = parseReceipt(event, target);
    if (!parsed) continue;
    const payment = `${parsed.signer} ${parsed.invoice}`;
    if (seenPayments.has(payment)) continue;
    seenPayments.add(payment);
    receipts.push(parsed);
  }
  receipts.sort((a, b) => b.createdAt - a.createdAt);

  let payee: Payee | undefined;
  if (isRecord(data.payee) && typeof data.payee.pubkey === "string" && typeof data.payee.signer === "string") {
    if (HEX_KEY.test(data.payee.pubkey) && HEX_KEY.test(data.payee.signer)) {
      const pubkey = data.payee.pubkey.toLowerCase();
      const signer = data.payee.signer.toLowerCase();
      const expected = (explicitRecipient ?? (target.type !== "event" ? target.pubkey : undefined))?.toLowerCase();
      if (!expected || pubkey === expected) payee = { pubkey, signer };
    }
  }

  const profiles: NostrEvent[] = [];
  if (Array.isArray(data.profiles)) {
    for (const item of data.profiles) {
      const event = verifyPlainEvent(item);
      if (event && (event.kind === 0 || event.kind === 10002)) profiles.push(event);
    }
  }

  const references: NostrEvent[] = [];
  if (Array.isArray(data.references)) {
    for (const item of data.references) {
      const event = verifyPlainEvent(item);
      if (event) references.push(event);
    }
  }

  const relays = cleanRelays(data.relays.filter((item): item is string => typeof item === "string"));
  const until = typeof data.until === "number" && Number.isFinite(data.until) ? data.until : undefined;

  return {
    generatedAt: data.generatedAt,
    ...(payee ? { payee } : {}),
    relays,
    isDone: data.isDone,
    ...(until !== undefined ? { until } : {}),
    receipts,
    profiles,
    references,
  };
}

/** Fetches and validates a snapshot JSON file, sharing concurrent fetches for the same URL. */
export async function fetchSnapshot(
  url: string,
  target: Target,
  explicitRecipient: string | undefined,
  signal: AbortSignal,
): Promise<LoadedSnapshot | undefined> {
  if (signal.aborted) return undefined;
  let pending = inFlight.get(url);
  if (!pending) {
    pending = fetchSnapshotJson(url).finally(() => inFlight.delete(url));
    inFlight.set(url, pending);
  }
  const data = await raceWithAbort(pending, signal);
  if (signal.aborted || data === undefined) return undefined;
  return parseSnapshot(data, target, explicitRecipient);
}

async function fetchSnapshotJson(url: string): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SNAPSHOT_TIMEOUT_MS);
  try {
    const response = await fetch(url, { signal: controller.signal, credentials: "omit" });
    if (!response.ok) return undefined;
    return await response.json();
  } catch {
    return undefined;
  } finally {
    clearTimeout(timer);
  }
}

function raceWithAbort<T>(promise: Promise<T>, signal: AbortSignal): Promise<T | undefined> {
  if (signal.aborted) return Promise.resolve(undefined);
  return new Promise((resolve) => {
    const onAbort = () => resolve(undefined);
    signal.addEventListener("abort", onAbort, { once: true });
    promise.then(
      (value) => {
        signal.removeEventListener("abort", onAbort);
        resolve(value);
      },
      () => {
        signal.removeEventListener("abort", onAbort);
        resolve(undefined);
      },
    );
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
