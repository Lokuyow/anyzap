import { bech32, hex } from "@scure/base";
import type { PersistentCache } from "./cache.ts";
import { LNURL_TIMEOUT_MS, PROFILE_CACHE_TTL_MS } from "./config.ts";
import type { Profile } from "./profiles.ts";
import { shortenMiddle } from "./text.ts";
import type { NostrEvent } from "./types.ts";

export type ZapErrorCode =
  | "noPost"
  | "noRecipient"
  | "relayUnreachable"
  | "noRelayContact"
  | "noProfile"
  | "noAddress"
  | "walletUnreachable"
  | "zapsUnsupported"
  | "walletInvalid"
  | "walletRefused"
  | "wrongAmount"
  | "notAZap"
  | "notSigned"
  | "badSignature";

/** A failure that the widget can explain to the person using it. */
export class ZapError extends Error {
  readonly code: ZapErrorCode;
  /** The wallet's own words, if it gave any. */
  readonly detail: string | undefined;

  constructor(code: ZapErrorCode, detail?: string) {
    super(detail ? `${code}: ${detail}` : code);
    this.code = code;
    this.detail = detail;
  }
}

/** What the recipient's Lightning address server answered. */
export interface ZapProvider {
  /** The Lightning address, or the server's host when there is only a lud06. Only to be shown. */
  label: string;
  lnurl: string;
  callback: string;
  /** Signs the Zap receipts of this provider. */
  nostrPubkey: string;
  minMsats: number;
  maxMsats: number;
  commentAllowed: number;
  /** SHA-256 hex of the LNURL metadata string, used to detect silent fallback to a plain invoice. */
  metadataHash?: string;
}

const HEX_KEY = /^[0-9a-f]{64}$/i;
const LIGHTNING_ADDRESS = /^([a-z0-9._+-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?)$/i;

/** Wallet of Satoshi's Zap signer pubkey. Its LNURL server silently ignores `a` tags with extra ":" or kinds outside 30000-39999. */
const WOS_NOSTR_PUBKEY = "be1d89794bf92de5dd64c1e60f6a2c70c140abac9932418fee30c5c637fe9479";
const WOS_HOST = /(?:^|\.)(?:wallet|livingroom)ofsatoshi\.com$/i;
const strictCallbacks = new Set<string>();

export function needsStrictAddress(provider: Pick<ZapProvider, "callback" | "nostrPubkey">): boolean {
  if (strictCallbacks.has(provider.callback) || provider.nostrPubkey.toLowerCase() === WOS_NOSTR_PUBKEY) return true;
  try {
    return WOS_HOST.test(new URL(provider.callback).hostname);
  } catch {
    return false;
  }
}

export function markStrictAddress(provider: Pick<ZapProvider, "callback">): void {
  strictCallbacks.add(provider.callback);
}

/** An address of an npub with its domain still fits. */
const MAX_LABEL_LENGTH = 90;
const LABEL_END_LENGTH = 50;

const shortenAddress = (address: string): string => shortenMiddle(address, MAX_LABEL_LENGTH, LABEL_END_LENGTH);

/** Returns the LNURL-pay address of a profile, or undefined if it has no valid one. */
export function payEndpoint(profile: Pick<Profile, "lud16" | "lud06">): { url: string; label: string } | undefined {
  const address = profile.lud16?.match(LIGHTNING_ADDRESS);
  if (address) {
    const [label, name, domain] = address as unknown as [string, string, string];
    return {
      url: `https://${domain}/.well-known/lnurlp/${encodeURIComponent(name.toLowerCase())}`,
      label: shortenAddress(label),
    };
  }
  if (profile.lud06) {
    try {
      const { prefix, words } = bech32.decode(profile.lud06.toLowerCase() as `${string}1${string}`, 2000);
      const url = new URL(new TextDecoder().decode(bech32.fromWords(words)));
      if (prefix === "lnurl" && url.protocol === "https:") return { url: url.href, label: shortenAddress(url.host) };
    } catch {
      // Not a valid LNURL.
    }
  }
  return undefined;
}

export const encodeLnurl = (url: string): string =>
  bech32.encode("lnurl", bech32.toWords(new TextEncoder().encode(url)), 2000);

const PROVIDER_LIFETIME_MS = 5 * 60 * 1000;
const providers = new Map<string, { provider: Promise<ZapProvider>; expiresAt: number }>();
const resolvedProviders = new Map<string, { provider: ZapProvider; expiresAt: number }>();

/** Returns a cached ZapProvider synchronously when one is fresh in memory or persistent cache. */
export function getCachedProvider(endpoint: { url: string; label: string }, cache?: PersistentCache): ZapProvider | undefined {
  const known = resolvedProviders.get(endpoint.url);
  if (known && known.expiresAt > Date.now()) return known.provider;
  const cached = cache?.getProvider(endpoint.url, PROFILE_CACHE_TTL_MS);
  if (cached) {
    resolvedProviders.set(endpoint.url, { provider: cached, expiresAt: Date.now() + PROVIDER_LIFETIME_MS });
  }
  return cached;
}

/** Asks a Lightning address server how to zap. An answer is used again for a few minutes. */
export function findProvider(
  endpoint: { url: string; label: string },
  options: { force?: boolean; cache?: PersistentCache } = {},
): Promise<ZapProvider> {
  const { force = false, cache } = options;
  if (!force) {
    const known = providers.get(endpoint.url);
    if (known && known.expiresAt > Date.now()) return known.provider;
    const cached = cache?.getProvider(endpoint.url, PROFILE_CACHE_TTL_MS);
    if (cached) {
      const promise = Promise.resolve(cached);
      const expiresAt = Date.now() + PROVIDER_LIFETIME_MS;
      providers.set(endpoint.url, { provider: promise, expiresAt });
      resolvedProviders.set(endpoint.url, { provider: cached, expiresAt });
      return promise;
    }
  }
  const provider = fetchProvider(endpoint);
  const expiresAt = Date.now() + PROVIDER_LIFETIME_MS;
  providers.set(endpoint.url, { provider, expiresAt });
  provider.then(
    (value) => {
      resolvedProviders.set(endpoint.url, { provider: value, expiresAt: Date.now() + PROVIDER_LIFETIME_MS });
      cache?.setProvider(endpoint.url, value);
    },
    () => {
      if (providers.get(endpoint.url)?.provider === provider) providers.delete(endpoint.url);
    },
  );
  return provider;
}

export async function fetchProvider(endpoint: { url: string; label: string }): Promise<ZapProvider> {
  const data = await fetchJson(endpoint.url);
  const { callback, allowsNostr, nostrPubkey, minSendable, maxSendable, commentAllowed, metadata } = data;

  if (allowsNostr !== true || typeof nostrPubkey !== "string" || !HEX_KEY.test(nostrPubkey)) {
    throw new ZapError("zapsUnsupported");
  }
  if (typeof callback !== "string" || !isHttpsUrl(callback)) {
    throw new ZapError("walletInvalid");
  }
  return {
    label: endpoint.label,
    lnurl: encodeLnurl(endpoint.url),
    callback,
    nostrPubkey: nostrPubkey.toLowerCase(),
    minMsats: Number(minSendable) || 1000,
    maxMsats: Number(maxSendable) || Infinity,
    commentAllowed: Number(commentAllowed) || 0,
    metadataHash: typeof metadata === "string" ? await sha256Hex(metadata) : undefined,
  };
}

/** Asks for the invoice of a signed Zap request and checks that it is for the right amount and is a Zap. */
export async function requestInvoice(provider: ZapProvider, request: NostrEvent, msats: number): Promise<string> {
  const url = new URL(provider.callback);
  url.searchParams.set("amount", String(msats));
  url.searchParams.set("nostr", JSON.stringify(request));
  url.searchParams.set("lnurl", provider.lnurl);
  const comment = request.content;
  if (comment && comment.length <= provider.commentAllowed) url.searchParams.set("comment", comment);

  const { pr } = await fetchJson(url.href);
  if (typeof pr !== "string") throw new ZapError("walletInvalid");
  if (invoiceMsats(pr) !== msats) throw new ZapError("wrongAmount");
  if (provider.metadataHash && invoiceDescriptionHash(pr) === provider.metadataHash) throw new ZapError("notAZap");
  return pr;
}

/** All the bitcoin there will ever be. */
const MAX_MSATS = 21_000_000 * 100_000_000 * 1000;

/** The amount in the readable part of a BOLT 11 mainnet invoice, or undefined if it has no possible one. */
export function invoiceMsats(invoice: string): number | undefined {
  const msats = readMsats(invoice);
  return msats !== undefined && msats <= MAX_MSATS ? msats : undefined;
}

/** The description hash ("h" tag) of a BOLT 11 invoice as lowercase hex, if present and valid. */
export function invoiceDescriptionHash(invoice: string): string | undefined {
  const lower = invoice.toLowerCase();
  if (!lower.includes("1")) return undefined;
  const decoded = bech32.decodeUnsafe(lower as `${string}1${string}`, false);
  if (!decoded || !/^ln(?:bc|tb|bcrt)/.test(decoded.prefix)) return undefined;
  const { words } = decoded;
  const end = words.length - 104;
  for (let i = 7; i + 3 <= end; ) {
    const type = words[i]!;
    const length = (words[i + 1]! << 5) | words[i + 2]!;
    const start = i + 3;
    i = start + length;
    if (i > end) return undefined;
    if (type === 23 && length === 52) {
      const bytes = bech32.fromWordsUnsafe(words.slice(start, i));
      return bytes?.length === 32 ? hex.encode(bytes) : undefined;
    }
  }
  return undefined;
}

async function sha256Hex(text: string): Promise<string | undefined> {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) return undefined;
  try {
    const digest = await subtle.digest("SHA-256", new TextEncoder().encode(text));
    return hex.encode(new Uint8Array(digest));
  } catch {
    return undefined;
  }
}

function readMsats(invoice: string): number | undefined {
  const match = invoice.match(/^lnbc(\d+)([munp]?)1[02-9ac-hj-np-z]+$/i);
  if (!match) return undefined;
  const amount = BigInt(match[1]!);
  switch (match[2]!.toLowerCase()) {
    case "m":
      return Number(amount * 100_000_000n);
    case "u":
      return Number(amount * 100_000n);
    case "n":
      return Number(amount * 100n);
    case "p":
      return amount % 10n === 0n ? Number(amount / 10n) : undefined;
    default:
      return Number(amount * 100_000_000_000n);
  }
}

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

async function fetchJson(url: string): Promise<Record<string, unknown>> {
  let data: unknown;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(LNURL_TIMEOUT_MS), credentials: "omit" });
    // LNURL servers also describe errors in JSON when the HTTP status is an error.
    data = await response.json();
  } catch {
    throw new ZapError("walletUnreachable");
  }
  if (!data || typeof data !== "object") throw new ZapError("walletInvalid");
  const answer = data as Record<string, unknown>;
  if (answer.status === "ERROR") {
    throw new ZapError("walletRefused", typeof answer.reason === "string" ? answer.reason.slice(0, 200) : undefined);
  }
  return answer;
}
