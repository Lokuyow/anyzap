import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { bech32, hex } from "@scure/base";
import { beforeEach, test } from "node:test";
import { neventEncode, naddrEncode, noteEncode, npubEncode } from "nostr-tools/nip19";
import { verifyEvent } from "nostr-tools/pure";
import {
  encodeLnurl,
  fetchProvider,
  invoiceDescriptionHash,
  invoiceMsats,
  markStrictAddress,
  needsStrictAddress,
  payEndpoint,
  requestInvoice,
  type ZapProvider,
} from "../../src/lnurl.ts";
import { parseTarget } from "../../src/target.ts";
import { tagValue } from "../../src/types.ts";
import { KNOWN_WALLET_SIGNERS, WOS_NOSTR_PUBKEY } from "../../src/wallets.ts";
import { buildZapRequest, parseReceipt, signAnonymously, signAsSender, trustOf, zapReceivers } from "../../src/zap.ts";
import { fakeInvoice, invoiceWithHash, person, receipt, sign } from "../fixtures.ts";

const alice = person();
const bob = person();
const carol = person();
const wallet = person();
const profile = parseTarget(npubEncode(alice.pubkey));

beforeEach(() => {
  (globalThis as { window?: unknown }).window = {};
});

const mockFetch = (answer: unknown, calls: string[] = []) => {
  globalThis.fetch = (async (url: string) => {
    calls.push(url);
    return new Response(JSON.stringify(answer));
  }) as typeof fetch;
  return calls;
};

test("reads the amount of an invoice", () => {
  assert.equal(invoiceMsats("lnbc20m1pvjluezsp5"), 2_000_000_000);
  assert.equal(invoiceMsats("lnbc2500u1pvjluez"), 250_000_000);
  assert.equal(invoiceMsats("LNBC210N1PJX"), 21_000);
  assert.equal(invoiceMsats("lnbc9678785340p1pwmna7l"), 967_878_534);
  assert.equal(invoiceMsats("lnbc11pvjluez"), 100_000_000_000);
  assert.equal(invoiceMsats("lnbc1pvjluezsp5zyg3zyg3"), undefined);
  assert.equal(invoiceMsats("lntb20m1pvjluez"), undefined);
  // More than all the bitcoin there is.
  assert.equal(invoiceMsats("lnbc210000001pvjluez"), 2_100_000_000_000_000_000);
  assert.equal(invoiceMsats("lnbc210000011pvjluez"), undefined);
  assert.equal(invoiceMsats(`lnbc${"9".repeat(300)}1pvjluez`), undefined);
});

test("reads every supported identifier", () => {
  const id = "ab".repeat(32);
  assert.deepEqual(parseTarget(`nostr:${noteEncode(id)}`).receiptFilter, { kinds: [9735], "#e": [id] });
  const nevent = parseTarget(neventEncode({ id, author: alice.pubkey, kind: 1, relays: ["wss://r.test"] }));
  assert.deepEqual([nevent.pubkey, nevent.kind, nevent.relayHints], [alice.pubkey, 1, ["wss://r.test"]]);
  const naddr = parseTarget(naddrEncode({ kind: 30023, pubkey: alice.pubkey, identifier: "post" }));
  assert.equal(naddr.address, `30023:${alice.pubkey}:post`);
  assert.throws(() => parseTarget("npub1nonsense"));
});

test("accepts a sound receipt", () => {
  const event = receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: 21_000, comment: " hi " });
  const parsed = parseReceipt(event, profile);
  assert.equal(parsed?.sender, bob.pubkey);
  assert.equal(parsed?.signer, wallet.pubkey);
  assert.equal(parsed?.msats, 21_000);
  assert.equal(parsed?.comment, "hi");
});

test("drops receipts that don't hold together", () => {
  const base = { wallet, sender: bob, recipient: alice.pubkey, msats: 21_000 };
  // The invoice is for less than the request says.
  assert.equal(parseReceipt(receipt({ ...base, msats: 1000, requestedMsats: 1_000_000 }), profile), undefined);
  // About somebody else.
  assert.equal(parseReceipt(receipt({ ...base, recipient: bob.pubkey }), profile), undefined);
  // The request inside was changed after it was signed.
  const event = receipt(base);
  const forged = JSON.parse(tagValue(event, "description")!) as { content: string };
  forged.content = "I never wrote this";
  const tags = event.tags.map((tag) => (tag[0] === "description" ? ["description", JSON.stringify(forged)] : tag));
  assert.equal(parseReceipt(sign(wallet, { kind: 9735, tags }), profile), undefined);
});

test("reads receipts whose request JSON a wallet damaged, if the signature still matches", () => {
  const event = receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: 1000, comment: "two\nlines" });
  const description = tagValue(event, "description")!;
  const withDescription = (value: string) =>
    sign(wallet, { kind: 9735, tags: event.tags.map((tag) => (tag[0] === "description" ? ["description", value] : tag)) });
  const rawLineBreak = description.replaceAll("\\n", "\n");
  assert.throws(() => JSON.parse(rawLineBreak));
  assert.equal(parseReceipt(withDescription(rawLineBreak), profile)?.comment, "two\nlines");
  assert.equal(parseReceipt(withDescription(JSON.stringify(description)), profile)?.comment, "two\nlines");
  assert.equal(parseReceipt(withDescription("{}"), profile), undefined);
});

test("finds the people a post asks to zap", () => {
  const post = (...tags: string[][]) => sign(alice, { kind: 1, tags });
  const names = (event: ReturnType<typeof post>) => zapReceivers(event).map(({ pubkey }) => pubkey);
  assert.deepEqual(names(post()), []);
  assert.deepEqual(names(post(["zap", bob.pubkey, "wss://r.test"], ["zap", wallet.pubkey, ""])), [bob.pubkey, wallet.pubkey]);
  // With weights, whoever has none gets nothing.
  assert.deepEqual(names(post(["zap", bob.pubkey, "", "1"], ["zap", wallet.pubkey, ""], ["zap", alice.pubkey, "", "0"])), [bob.pubkey]);
  assert.deepEqual(names(post(["zap", "nonsense"])), []);
});

test("doesn't name the throwaway key of an anonymous Zap", () => {
  const event = receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: 1000, extraTags: [["anon"]] });
  assert.equal(parseReceipt(event, profile)?.sender, undefined);
});

test("builds a request that follows NIP-57", () => {
  const id = "ab".repeat(32);
  const template = buildZapRequest({
    target: parseTarget(noteEncode(id)),
    recipient: alice.pubkey,
    kind: 1,
    msats: 21_000,
    comment: "hello",
    relays: ["wss://a.test", "wss://b.test"],
    lnurl: "lnurl1xyz",
  });
  assert.equal(template.kind, 9734);
  assert.deepEqual(template.tags, [
    ["relays", "wss://a.test", "wss://b.test"],
    ["amount", "21000"],
    ["lnurl", "lnurl1xyz"],
    ["p", alice.pubkey],
    ["e", id],
    ["k", "1"],
  ]);
  const one = signAnonymously(template);
  const two = signAnonymously(template);
  assert.ok(verifyEvent(one));
  assert.notEqual(one.pubkey, two.pubkey);
  assert.deepEqual(one.tags.at(-1), ["anon"]);
});

test("refuses what an extension changed, and never falls back to anonymous by itself", async () => {
  const template = { kind: 9734, created_at: 1, content: "hello", tags: [["amount", "1000"]] };
  window.nostr = { signEvent: async (event) => sign(bob, event) };
  const { signal } = new AbortController();
  assert.equal((await signAsSender(template, undefined, signal)).pubkey, bob.pubkey);
  // Whoever is logged in to the page goes first, and nobody else can sign for them.
  const account = { pubkey: carol.pubkey, signEvent: async () => sign(carol, template), waiting: () => undefined };
  assert.equal((await signAsSender(template, account, signal)).pubkey, carol.pubkey);
  await assert.rejects(signAsSender(template, { ...account, pubkey: bob.pubkey }, signal), { code: "notSigned" });
  window.nostr = { signEvent: async (event) => sign(bob, { ...event, content: "other" }) };
  await assert.rejects(signAsSender(template, undefined, signal), { code: "badSignature" });
  window.nostr = { signEvent: async () => Promise.reject(new Error("no")) };
  await assert.rejects(signAsSender(template, undefined, signal), { code: "notSigned" });
});

test("validates host-supplied signer accounts with or without pubkey", async () => {
  const template = { kind: 9734, created_at: 1, content: "hello", tags: [["amount", "1000"]] };
  const { signal } = new AbortController();
  const withoutPubkey = { signEvent: async () => sign(bob, template) };
  assert.equal((await signAsSender(template, withoutPubkey, signal)).pubkey, bob.pubkey);
  const withPubkey = { pubkey: carol.pubkey, signEvent: async () => sign(carol, template) };
  assert.equal((await signAsSender(template, withPubkey, signal)).pubkey, carol.pubkey);
  await assert.rejects(signAsSender(template, { ...withPubkey, pubkey: bob.pubkey }, signal), { code: "notSigned" });
  await assert.rejects(signAsSender(template, { signEvent: async () => ({}) as never }, signal), { code: "badSignature" });
  await assert.rejects(signAsSender(template, { signEvent: async () => undefined as never }, signal), { code: "notSigned" });
});

test("finds the pay endpoint in lud16 or lud06", () => {
  assert.deepEqual(payEndpoint({ lud16: "Alice@wallet.test" }), {
    url: "https://wallet.test/.well-known/lnurlp/alice",
    label: "Alice@wallet.test",
  });
  assert.equal(payEndpoint({ lud06: encodeLnurl("https://wallet.test/pay/1") })?.url, "https://wallet.test/pay/1");
  assert.equal(payEndpoint({ lud06: encodeLnurl("http://wallet.test/pay/1") }), undefined);
  assert.equal(payEndpoint({ lud16: "alice@evil.test/path?x=@wallet.test" }), undefined);
  assert.equal(payEndpoint({}), undefined);
});

const endpoint = { url: "https://wallet.test/.well-known/lnurlp/alice", label: "alice@wallet.test" };
const lnurlAnswer = {
  callback: "https://wallet.test/cb?user=alice",
  allowsNostr: true,
  nostrPubkey: wallet.pubkey,
  minSendable: 1000,
  maxSendable: 100_000_000,
  commentAllowed: 5,
};

test("shows both ends of a very long address, and asks the right server", () => {
  const long = payEndpoint({ lud16: `${"a".repeat(300)}@wallet.test` })!;
  assert.match(long.label, /^a+…a+@wallet\.test$/);
  assert.equal(long.label.length, 90);
  assert.equal(long.url, `https://wallet.test/.well-known/lnurlp/${"a".repeat(300)}`);
  const npubAddress = `${npubEncode(alice.pubkey)}@npub.cash`;
  assert.equal(payEndpoint({ lud16: npubAddress })!.label, npubAddress);
});

test("refuses a wallet without Zap support or with an unsafe callback", async () => {
  mockFetch({ ...lnurlAnswer, allowsNostr: false });
  await assert.rejects(fetchProvider(endpoint), { code: "zapsUnsupported" });
  mockFetch({ ...lnurlAnswer, callback: "http://wallet.test/cb" });
  await assert.rejects(fetchProvider(endpoint), { code: "walletInvalid" });
  mockFetch({ status: "ERROR", reason: "no such user" });
  await assert.rejects(fetchProvider(endpoint), { code: "walletRefused", detail: "no such user" });
});

test("asks for an invoice and checks its amount", async () => {
  mockFetch(lnurlAnswer);
  const provider: ZapProvider = await fetchProvider(endpoint);
  const request = sign(bob, { kind: 9734, content: "too long for the wallet" });

  const calls = mockFetch({ pr: fakeInvoice(21_000) });
  assert.match(await requestInvoice(provider, request, 21_000), /^lnbc210000p1/);
  const url = new URL(calls[0]!);
  assert.equal(url.searchParams.get("user"), "alice"); // the callback's own query is kept
  assert.equal(url.searchParams.get("amount"), "21000");
  assert.deepEqual(JSON.parse(url.searchParams.get("nostr")!).id, request.id);
  assert.equal(url.searchParams.get("comment"), null);

  mockFetch({ pr: fakeInvoice(2_100_000) });
  await assert.rejects(requestInvoice(provider, request, 21_000), { code: "wrongAmount" });
});

test("has every text in both languages", async () => {
  const { textFor, pickLanguage } = await import("../../src/text.ts");
  const keys = (value: object): string[] =>
    Object.entries(value).flatMap(([key, inner]) => (inner && typeof inner === "object" ? [key, ...keys(inner)] : [key]));
  assert.deepEqual(keys(textFor("ja")).sort(), keys(textFor("en")).sort());
  assert.equal(pickLanguage("ja-JP"), "ja");
  assert.equal(pickLanguage("fr"), "en");
});

test("reads the description hash of a BOLT 11 invoice", () => {
  const hash = createHash("sha256").update("hello").digest("hex");
  const invoice = invoiceWithHash(21_000, hash);
  assert.equal(invoiceDescriptionHash(invoice), hash);
  assert.equal(invoiceDescriptionHash(invoice.toUpperCase()), hash);
  assert.equal(invoiceDescriptionHash(fakeInvoice(21_000)), undefined);
  assert.equal(invoiceDescriptionHash("not-an-invoice"), undefined);

  // Preceding tagged fields (a "p" tag and a wrong-length "h" tag) are skipped to reach the real "h" tag.
  const hWords = bech32.toWords(hex.decode(hash));
  const withPreceding = bech32.encode(
    "lnbc210000p",
    [
      ...new Array<number>(7).fill(0),
      1, 0, 2, 0, 0,
      23, 0, 2, 0, 0,
      23, (hWords.length >> 5) & 31, hWords.length & 31, ...hWords,
      ...new Array<number>(104).fill(0),
    ],
    false,
  );
  assert.equal(invoiceDescriptionHash(withPreceding), hash);

  const truncated = bech32.encode(
    "lnbc210000p",
    [...new Array<number>(7).fill(0), 23, 0, 10, 0, 0, ...new Array<number>(104).fill(0)],
    false,
  );
  assert.equal(invoiceDescriptionHash(truncated), undefined);
  assert.equal(invoiceDescriptionHash(encodeLnurl("https://example.com/.well-known/lnurlp/alice")), undefined);
});

test("rejects an invoice whose description hash matches the LNURL metadata", async () => {
  const metadata = JSON.stringify([["text/plain", "wallet"]]);
  const metaHash = createHash("sha256").update(metadata).digest("hex");
  const otherHash = createHash("sha256").update("zap-request").digest("hex");
  mockFetch({ ...lnurlAnswer, metadata });
  const provider = await fetchProvider(endpoint);
  assert.equal(provider.metadataHash, metaHash);
  const request = sign(bob, { kind: 9734, content: "" });

  mockFetch({ pr: invoiceWithHash(21_000, metaHash) });
  await assert.rejects(requestInvoice(provider, request, 21_000), { code: "notAZap" });

  mockFetch({ pr: invoiceWithHash(21_000, otherHash) });
  assert.equal(await requestInvoice(provider, request, 21_000), invoiceWithHash(21_000, otherHash));

  mockFetch({ pr: fakeInvoice(21_000) });
  assert.match(await requestInvoice(provider, request, 21_000), /^lnbc210000p1/);

  const realDigest = globalThis.crypto.subtle.digest;
  globalThis.crypto.subtle.digest = () => Promise.reject(new Error("blocked"));
  try {
    mockFetch({ ...lnurlAnswer, metadata });
    const fallback = await fetchProvider(endpoint);
    assert.equal(fallback.metadataHash, undefined);
  } finally {
    globalThis.crypto.subtle.digest = realDigest;
  }
});

test("detects Wallet of Satoshi and remembers strict callbacks", () => {
  const wosPubkey = "be1d89794bf92de5dd64c1e60f6a2c70c140abac9932418fee30c5c637fe9479";
  assert.equal(needsStrictAddress({ callback: "https://other.test/cb", nostrPubkey: wosPubkey }), true);
  assert.equal(needsStrictAddress({ callback: "https://other.test/cb", nostrPubkey: wosPubkey.toUpperCase() }), true);
  assert.equal(needsStrictAddress({ callback: "https://walletofsatoshi.com/cb", nostrPubkey: wallet.pubkey }), true);
  assert.equal(needsStrictAddress({ callback: "https://livingroomofsatoshi.com/cb", nostrPubkey: wallet.pubkey }), true);
  assert.equal(needsStrictAddress({ callback: "https://evilwalletofsatoshi.com/cb", nostrPubkey: wallet.pubkey }), false);
  assert.equal(needsStrictAddress({ callback: "https://walletofsatoshi.com.evil.test/cb", nostrPubkey: wallet.pubkey }), false);

  const custom = { callback: "https://unique-strict.test/cb", nostrPubkey: wallet.pubkey };
  assert.equal(needsStrictAddress(custom), false);
  markStrictAddress(custom);
  assert.equal(needsStrictAddress(custom), true);
});

test("accepts standard and strict addresses in receipts, and overrides address in buildZapRequest", () => {
  const cases = [
    parseTarget("https://example.com/post", alice.pubkey),
    parseTarget("wss://relay.example.com", alice.pubkey),
    parseTarget(npubEncode(carol.pubkey), alice.pubkey),
  ];
  for (const target of cases) {
    assert.ok(target.address && target.strictAddress);
    const std = receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: 1000, extraTags: [["a", target.address]] });
    const strict = receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: 1000, extraTags: [["a", target.strictAddress]] });
    assert.ok(parseReceipt(std, target), target.address);
    assert.ok(parseReceipt(strict, target), target.strictAddress);

    const template = buildZapRequest({
      target,
      recipient: alice.pubkey,
      address: target.strictAddress,
      msats: 1000,
      comment: "",
      relays: ["wss://a.test"],
      lnurl: "lnurl1xyz",
    });
    assert.equal(tagValue(template, "a"), target.strictAddress);
  }

  // A plain profile zap must not match when the target profile is routed to someone else.
  const routedProfile = parseTarget(npubEncode(carol.pubkey), alice.pubkey);
  const plainForCarol = receipt({ wallet, sender: bob, recipient: carol.pubkey, msats: 1000 });
  assert.equal(parseReceipt(plainForCarol, routedProfile), undefined);
});

test("doesn't mark a receipt about the recipient from a well-known wallet, but doesn't verify it", () => {
  const payee = { pubkey: alice.pubkey, signer: wallet.pubkey };
  const parsed = parseReceipt(receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: 1000 }), profile)!;
  const signedBy = (signer: string, recipient = alice.pubkey) => trustOf({ ...parsed, signer, recipient }, payee);
  assert.equal(signedBy(wallet.pubkey), "verified");
  assert.equal(signedBy(WOS_NOSTR_PUBKEY), "knownWallet");
  assert.equal(signedBy(carol.pubkey), "unverified");
  assert.equal(signedBy(WOS_NOSTR_PUBKEY, carol.pubkey), "unverified");
  for (const key of KNOWN_WALLET_SIGNERS) assert.match(key, /^[0-9a-f]{64}$/);
});
