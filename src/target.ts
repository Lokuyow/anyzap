import { decode, npubEncode } from "nostr-tools/nip19";
import { LNURL_TIMEOUT_MS } from "./config.ts";
import { ZapError } from "./lnurl.ts";
import { shortenMiddle } from "./text.ts";
import type { Filter } from "./types.ts";

/** What is zapped: a person, one event, an addressable event, a web page, or a relay. */
export interface Target {
  type: "profile" | "event" | "address" | "page" | "relay";
  /** Shown as the title, and where that title leads. */
  label: string;
  link: string;
  /** Known for all but events, where it is only an unproven hint from the identifier. */
  pubkey?: string;
  eventId?: string;
  address?: string;
  /** Addressable fallback without extra ":" for wallets that reject them in "a" tags. */
  strictAddress?: string;
  kind?: number;
  /** The address of a web page or relay, spelled the one way that its Zaps use. */
  url?: string;
  /** The recipient is only the contact that a relay names, so the sender has to confirm them. */
  isContact?: boolean;
  relayHints: string[];
  /** Matches the Zap receipts of this target. */
  receiptFilter: Filter;
}

/**
 * The kind in the address of something that isn't on Nostr: "39735:<who receives>:<URL>".
 *
 * NIP-57 has wallets copy only "p", "e" and "a" tags into the receipt, so anything else needs an
 * "a" tag for relays to find its Zaps. No event of this kind has to exist. No NIP describes this,
 * but nostr-components (https://github.com/saiy2k/nostr-components) writes web pages the same way,
 * so the two can find each other's Zaps.
 */
const EXTERNAL_KIND = 39735;

/**
 * Reads what to zap. Who receives it is a separate matter: `recipient` is a pubkey that changes
 * how the Zaps for a person are told apart, and that a target without an owner on Nostr needs,
 * because its address has to name one.
 */
export function parseTarget(input: string, recipient?: string): Target {
  const identifier = input.trim().replace(/^nostr:/i, "");
  if (/^https?:/i.test(identifier)) {
    if (!recipient) throw new ZapError("noRecipient");
    return externalTarget("page", canonicalUrl(identifier), recipient);
  }
  if (/^wss?:/i.test(identifier)) {
    if (!recipient) throw new Error("The recipient of a relay has to be looked up first");
    return externalTarget("relay", canonicalRelay(identifier), recipient);
  }

  const decoded = decode(identifier);
  const common = { label: shorten(identifier), link: `https://njump.me/${identifier}` };
  const kinds = [9735];

  switch (decoded.type) {
    case "npub":
    case "nprofile": {
      const pubkey = decoded.type === "npub" ? decoded.data : decoded.data.pubkey;
      const relayHints = decoded.type === "npub" ? [] : (decoded.data.relays ?? []);
      const profile = { ...common, type: "profile", pubkey, relayHints } as const;
      if (!recipient || recipient === pubkey) return { ...profile, receiptFilter: { kinds, "#p": [pubkey] } };
      // The "p" tag has to name who is paid, so the account that the Zap is for needs another
      // place. This is the address of its profile (NIP-01), plus a kind-39735 fallback for wallets
      // that reject kinds outside 30000-39999 in "a" tags.
      const address = `0:${pubkey}:`;
      const strictAddress = `${EXTERNAL_KIND}:${recipient}:${npubEncode(pubkey)}`;
      return { ...profile, address, strictAddress, receiptFilter: { kinds, "#a": [address, strictAddress] } };
    }
    case "note":
      return {
        ...common,
        type: "event",
        eventId: decoded.data,
        relayHints: [],
        receiptFilter: { kinds, "#e": [decoded.data] },
      };
    case "nevent": {
      const { id, author, kind, relays = [] } = decoded.data;
      return {
        ...common,
        type: "event",
        eventId: id,
        pubkey: author,
        kind,
        relayHints: relays,
        receiptFilter: { kinds, "#e": [id] },
      };
    }
    case "naddr": {
      const { kind, pubkey, identifier: d, relays = [] } = decoded.data;
      const address = `${kind}:${pubkey}:${d}`;
      return {
        ...common,
        type: "address",
        pubkey,
        address,
        kind,
        relayHints: relays,
        receiptFilter: { kinds, "#a": [address] },
      };
    }
    default:
      throw new Error(`Unsupported identifier: ${decoded.type}`);
  }
}

const withoutColons = (url: string): string => url.replace(/^(https|wss):\/\//, "$1//").replaceAll(":", "%3A");

function externalTarget(type: "page" | "relay", url: string, recipient: string): Target {
  const address = `${EXTERNAL_KIND}:${recipient}:${url}`;
  const strictAddress = `${EXTERNAL_KIND}:${recipient}:${withoutColons(url)}`;
  return {
    ...describeExternal(url),
    type,
    pubkey: recipient,
    address,
    strictAddress,
    url,
    relayHints: [],
    receiptFilter: { kinds: [9735], "#a": [address, strictAddress] },
  };
}

/** The title is one line on a phone. It must not hide that "relay.example.com.other.test" belongs to other.test. */
const MAX_HOST_LENGTH = 36;
const HOST_END_LENGTH = 24;

const describeExternal = (url: string) => {
  const address = url.replace(/^\w+:\/\//, "");
  const [host] = address.split(/[/?#]/, 1) as [string];
  const label = shortenMiddle(host, MAX_HOST_LENGTH, HOST_END_LENGTH) + readable(address.slice(host.length));
  return { label, link: `https://${address}` };
};

/** Turns "%E8%A8%98" back into letters, unless that hides something or changes the direction of the text. */
function readable(address: string): string {
  try {
    const decoded = decodeURI(address);
    return /[\p{C}\p{Z}]/u.test(decoded) ? address : decoded;
  } catch {
    return address;
  }
}

/** The title and link of a target, which are known before its recipient is. */
export function describeTarget(input: string): Pick<Target, "type" | "label" | "link"> {
  if (/^wss?:/i.test(input.trim())) return { type: "relay", ...describeExternal(canonicalRelay(input.trim())) };
  return parseTarget(input, "0".repeat(64));
}

/**
 * Reads what to zap, and looks up who runs a relay if nobody was named to receive its Zaps.
 * NIP-11 calls that person an administrative contact, which is not the same as a payee.
 */
export async function resolveTarget(input: string, recipient?: string): Promise<Target> {
  if (recipient || !/^wss?:/i.test(input.trim())) return parseTarget(input, recipient);
  return { ...parseTarget(input, await fetchRelayContact(canonicalRelay(input.trim()))), isContact: true };
}

/** The contact in a relay's information document (NIP-11). */
export async function fetchRelayContact(relay: string, timeoutMs = LNURL_TIMEOUT_MS): Promise<string> {
  let info: { pubkey?: unknown } | null;
  try {
    const response = await fetch(relay.replace(/^wss:/, "https:"), {
      headers: { accept: "application/nostr+json" },
      signal: AbortSignal.timeout(timeoutMs),
      credentials: "omit",
    });
    info = (await response.json()) as typeof info;
  } catch {
    throw new ZapError("relayUnreachable");
  }
  const pubkey = info?.pubkey;
  if (typeof pubkey !== "string" || !/^[0-9a-f]{64}$/i.test(pubkey)) throw new ZapError("noRelayContact");
  return pubkey.toLowerCase();
}

export function parseNpub(input: string): string {
  const target = parseTarget(input);
  if (target.type !== "profile" || !target.pubkey) throw new Error("Not an npub");
  return target.pubkey;
}

/** The web page, relay, or account that the address of a Zap receipt names, if it names one. */
export function externalOf(address: string): { label: string; link: string } | undefined {
  const standard = address.match(/^39735:[0-9a-f]{64}:((?:https|wss):\/\/.+)$/)?.[1];
  if (standard) {
    try {
      // The parser encodes characters that could disguise the address.
      return describeExternal(new URL(standard).href.replace(/\/$/, ""));
    } catch {
      return undefined;
    }
  }
  const strict = address.match(/^39735:[0-9a-f]{64}:(https|wss)\/\/(.+)$/);
  if (strict) {
    const [, scheme, rest] = strict as unknown as [string, string, string];
    const restored = rest
      .replace(/^\[([0-9a-f.]|%3A)+\]/i, (bracketed) => bracketed.replace(/%3A/gi, ":"))
      .replace(/^([^/?#@\\]+)%3A(\d+)(?=[/?#\\]|$)/i, "$1:$2");
    try {
      const parsed = new URL(`${scheme}://${restored}`);
      parsed.pathname = parsed.pathname.replace(/%3A/gi, ":");
      return describeExternal(parsed.href.replace(/\/$/, ""));
    } catch {
      return undefined;
    }
  }
  const npub = address.match(/^39735:[0-9a-f]{64}:(npub1[02-9ac-hj-np-z]+)$/)?.[1];
  if (npub) {
    try {
      if (decode(npub).type === "npub") return { label: shorten(npub), link: `https://njump.me/${npub}` };
    } catch {
      return undefined;
    }
  }
  return undefined;
}

/** One spelling for every address of a relay, like that of a web page: no slash at the end. */
export function canonicalRelay(raw: string): string {
  const url = new URL(raw);
  if (url.protocol !== "wss:" && url.protocol !== "ws:") throw new Error("Not a relay");
  // A relay that answers on both ws: and wss: is one relay.
  return `wss://${url.host}${url.pathname.replace(/\/+/g, "/").replace(/\/$/, "")}`;
}

/**
 * One spelling for every address that leads to the same page. Relays match it letter for letter,
 * so this follows canonicalUrl of nostr-components (MIT, Copyright (c) 2025 saiy2k) exactly.
 */
export function canonicalUrl(raw: string): string {
  const url = new URL(raw);
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("Not a web page");

  if (/^((m|www|mobile)\.)?(x|twitter)\.com$/.test(url.hostname)) {
    const [, name, status] = url.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/) ?? [];
    if (name) return `https://x.com/${name.toLowerCase()}/status/${status}`;
  }
  const video = youtubeId(url);
  if (video && /^[\w-]{11}$/.test(video)) return `https://www.youtube.com/watch?v=${video}`;

  const host = url.hostname.replace(/^(?:(?:m|mobile)\.)+/, "") + (url.port && `:${url.port}`);
  const path = url.pathname.replace(/\/+/g, "/").replace(/\/$/, "");
  const query = new URLSearchParams(url.search);
  for (const name of [...query.keys()]) {
    if (/^(utm_.*|fbclid|gclid|mc_cid)$/i.test(name)) query.delete(name);
  }
  query.sort();
  const search = query.toString();
  return `https://${host}${path}${search && `?${search}`}`;
}

function youtubeId({ hostname, pathname, searchParams }: URL): string | null | undefined {
  if (hostname === "youtu.be") return pathname.split("/")[1];
  if (!/^((www|m)\.)?youtube\.com$/.test(hostname)) return undefined;
  if (pathname === "/watch") return searchParams.get("v");
  return pathname.startsWith("/shorts/") ? pathname.split("/")[2] : undefined;
}

/** "npub1a3pvwe...sgh3" */
export const shorten = (identifier: string): string =>
  identifier.length > 20 ? `${identifier.slice(0, 12)}...${identifier.slice(-4)}` : identifier;
