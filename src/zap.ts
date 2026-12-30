import { finalizeEvent, generateSecretKey, verifyEvent } from "nostr-tools/pure";
import { invoiceMsats, ZapError } from "./lnurl.ts";
import type { Target } from "./target.ts";
import { tagValue, type EventTemplate, type NostrEvent } from "./types.ts";
import { KNOWN_WALLET_SIGNERS } from "./wallets.ts";

/** Someone who can sign a Zap request: a logged-in account or a client-provided signer. */
export interface SignerAccount {
  pubkey?: string;
  signEvent(template: EventTemplate, signal: AbortSignal): Promise<NostrEvent>;
  waiting?(): string | undefined;
}

/** Generous, because with a visitor whose clock is slow, every new receipt has a date in the future. */
const MAX_CLOCK_ERROR_SECONDS = 24 * 60 * 60;

export interface ZapReceipt {
  id: string;
  createdAt: number;
  /** Who signed the receipt: normally the recipient's wallet provider. */
  signer: string;
  /** Who the sender meant to pay. */
  recipient?: string;
  /** Who sent the Zap, or undefined if they sent it anonymously. */
  sender?: string;
  comment: string;
  msats: number;
  invoice: string;
  /** The event that was zapped, when it wasn't the profile itself. */
  zappedEventId?: string;
  zappedAddress?: string;
}

/** Who receives the Zaps, and the key that their wallet provider signs receipts with. */
export interface Payee {
  pubkey: string;
  signer: string;
}

/**
 * Whether a receipt comes from the payee's provider and is about them. Many people share one
 * provider, so its signature alone could also belong to a Zap that somebody sent to themselves.
 */
export const isVerified = ({ signer, recipient }: ZapReceipt, payee: Payee): boolean =>
  signer === payee.signer && recipient === payee.pubkey;

export type Trust = "verified" | "knownWallet" | "unverified";

/**
 * A receipt about the payee from a well-known wallet service isn't marked, because it is most
 * likely from a wallet that they used before. It still isn't verified: see `isVerified`.
 */
export function trustOf(receipt: ZapReceipt, payee: Payee): Trust {
  if (isVerified(receipt, payee)) return "verified";
  const isKnown = receipt.recipient === payee.pubkey && KNOWN_WALLET_SIGNERS.has(receipt.signer);
  return isKnown ? "knownWallet" : "unverified";
}

export function buildZapRequest(params: {
  target: Target;
  recipient: string;
  address?: string;
  kind?: number;
  msats: number;
  comment: string;
  relays: string[];
  lnurl: string;
}): EventTemplate {
  const { target, recipient, address = target.address, kind, msats, comment, relays, lnurl } = params;
  const tags = [
    ["relays", ...relays],
    ["amount", String(msats)],
    ["lnurl", lnurl],
    ["p", recipient],
  ];
  if (target.eventId) tags.push(["e", target.eventId]);
  if (address) tags.push(["a", address]);
  if (kind !== undefined) tags.push(["k", String(kind)]);
  return { kind: 9734, created_at: Math.floor(Date.now() / 1000), content: comment, tags };
}

/** Signs with a throwaway key, so nothing links the Zap to the sender's Nostr account. */
export function signAnonymously(template: EventTemplate): NostrEvent {
  return finalizeEvent({ ...template, tags: [...template.tags, ["anon"]] }, generateSecretKey());
}

/** Signs with the provided signer or logged-in account, or else with the sender's NIP-07 extension. */
export async function signAsSender(
  template: EventTemplate,
  account: SignerAccount | undefined,
  signal: AbortSignal,
): Promise<NostrEvent> {
  let signed: NostrEvent | undefined;
  try {
    signed = await (account ? account.signEvent(template, signal) : window.nostr?.signEvent(template));
  } catch {
    // Most often the person declined.
  }
  if (!signed || typeof signed !== "object") throw new ZapError("notSigned");
  const { id, pubkey, created_at, kind, tags, content, sig } = signed;
  const event = { id, pubkey, created_at, kind, tags, content, sig };
  let valid = false;
  try {
    const unchanged =
      kind === template.kind && content === template.content && JSON.stringify(tags) === JSON.stringify(template.tags);
    valid = unchanged && verifyEvent(event);
  } catch {
    // Malformed event returned by the signer.
  }
  if (!valid) throw new ZapError("badSignature");
  // The form named the account that is logged in or provided.
  if (account?.pubkey && pubkey !== account.pubkey) throw new ZapError("notSigned");
  return event;
}

/**
 * Reads a Zap receipt (NIP-57), or returns undefined if it doesn't hold together: the Zap
 * request inside must be signed, be about the same target, and name the invoice's amount.
 *
 * This doesn't show who issued the receipt. That is what `isVerified` is for.
 */
export function parseReceipt(event: NostrEvent, target: Target): ZapReceipt | undefined {
  if (event.kind !== 9735) return undefined;
  // A date in the future would keep a receipt at the top of the list for good.
  if (event.created_at > Date.now() / 1000 + MAX_CLOCK_ERROR_SECONDS) return undefined;
  const invoice = tagValue(event, "bolt11");
  const description = tagValue(event, "description");
  if (!invoice || !description) return undefined;

  const request = parseRequest(description);
  if (!request) return undefined;

  const msats = invoiceMsats(invoice);
  const requested = tagValue(request, "amount");
  if (!msats || (requested !== undefined && Number(requested) !== msats)) return undefined;

  const zappedEventId = tagValue(request, "e");
  const zappedAddress = tagValue(request, "a");
  const matchesAddress =
    zappedAddress !== undefined && (zappedAddress === target.address || zappedAddress === target.strictAddress);
  const aboutTarget =
    (target.type === "profile" && target.address === undefined && tagValue(request, "p") === target.pubkey) ||
    (target.type === "event" && zappedEventId === target.eventId) ||
    matchesAddress;
  if (!aboutTarget) return undefined;

  return {
    id: event.id,
    createdAt: event.created_at,
    signer: event.pubkey,
    recipient: tagValue(request, "p"),
    sender: request.tags.some((tag) => tag[0] === "anon") ? undefined : request.pubkey,
    comment: request.content.trim(),
    msats,
    invoice: invoice.toLowerCase(),
    zappedEventId,
    zappedAddress,
  };
}

/**
 * Some wallets damage the JSON of the Zap request: they leave line breaks in a comment unescaped,
 * or encode the whole request twice. Undo that. The signature still has to match in the end.
 */
function parseRequest(description: string): NostrEvent | undefined {
  const escaped = description.replace(
    /[\u0000-\u001f]/g,
    (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, "0")}`,
  );
  for (const candidate of new Set([description, escaped])) {
    try {
      const parsed: unknown = JSON.parse(candidate);
      const request = (typeof parsed === "string" ? JSON.parse(parsed) : parsed) as NostrEvent;
      if (request.kind === 9734 && verifyEvent(request)) return request;
    } catch {
      // Try the next one.
    }
  }
  return undefined;
}

export interface ZapReceiver {
  pubkey: string;
  relay?: string;
}

/** The people that a post asks to zap instead of its author (NIP-57, appendix G). */
export function zapReceivers(event: NostrEvent): ZapReceiver[] {
  const tags = event.tags.filter((tag) => tag[0] === "zap" && /^[0-9a-f]{64}$/.test(tag[1] ?? ""));
  const weighted = tags.some((tag) => tag[3]);
  return tags
    .filter((tag) => !weighted || Number(tag[3]) > 0)
    .map((tag) => ({ pubkey: tag[1]!, relay: tag[2] || undefined }));
}
