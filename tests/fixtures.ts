import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools/pure";
import type { NostrEvent } from "../src/types.ts";

export interface Person {
  secret: Uint8Array;
  pubkey: string;
}

export function person(): Person {
  const secret = generateSecretKey();
  return { secret, pubkey: getPublicKey(secret) };
}

export function sign(by: Person, event: { kind: number; tags?: string[][]; content?: string; created_at?: number }): NostrEvent {
  const { kind, tags = [], content = "", created_at = now() } = event;
  return finalizeEvent({ kind, tags, content, created_at }, by.secret);
}

export const now = (): number => Math.floor(Date.now() / 1000);

export const profileEvent = (by: Person, content: object, created_at?: number): NostrEvent =>
  sign(by, { kind: 0, content: JSON.stringify(content), created_at });

let invoices = 0;

/** Has a real amount but no real payment data, so nobody can pay it. */
export const fakeInvoice = (msats: number): string => `lnbc${msats * 10}p1${"q".repeat(60)}${"qpzry9x8".repeat(20)}${(invoices++).toString(2).replaceAll("1", "z").replaceAll("0", "q")}`;

export function receipt(options: {
  wallet: Person;
  sender: Person;
  recipient: string;
  msats: number;
  requestedMsats?: number;
  comment?: string;
  extraTags?: string[][];
  created_at?: number;
}): NostrEvent {
  const { wallet, sender, recipient, msats, requestedMsats = msats, comment, extraTags = [], created_at } = options;
  const targetTags = [["p", recipient], ...extraTags];
  const request = sign(sender, {
    kind: 9734,
    content: comment,
    tags: [["relays", "wss://one.test"], ["amount", String(requestedMsats)], ...targetTags],
    created_at,
  });
  return receiptFor(wallet, request, fakeInvoice(msats), created_at);
}

export const receiptFor = (wallet: Person, request: NostrEvent, invoice: string, created_at?: number): NostrEvent =>
  sign(wallet, {
    kind: 9735,
    tags: [
      ...request.tags.filter((tag) => ["p", "e", "a"].includes(tag[0]!)),
      ["bolt11", invoice],
      ["description", JSON.stringify(request)],
    ],
    created_at,
  });
