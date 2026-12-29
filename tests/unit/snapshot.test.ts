import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { npubEncode } from "nostr-tools/nip19";
import { DEFAULT_RELAYS, PROFILE_RELAYS } from "../../src/config.ts";
import { canonicalSnapshotTarget, parseSnapshot, resolveSnapshotUrl, type ZapSnapshot } from "../../src/snapshot.ts";
import { generateSnapshot } from "../../src/snapshot-generator.ts";
import { parseTarget } from "../../src/target.ts";
import { now, person, profileEvent, receipt, sign } from "../fixtures.ts";
import { fakeClient } from "./fake-client.ts";

const [DEFAULT] = DEFAULT_RELAYS as [string];
const [PROFILES] = PROFILE_RELAYS as [string];
const alice = person();
const bob = person();
const wallet = person();
const npub = npubEncode(alice.pubkey);

const mockProvider = async (endpoint: { url: string; label: string }) => ({
  label: endpoint.label,
  lnurl: "lnurl1test",
  callback: "https://wallet.test/callback",
  nostrPubkey: wallet.pubkey,
  minMsats: 1000,
  maxMsats: 1_000_000_000,
  commentAllowed: 100,
});

test("resolveSnapshotUrl accepts http/https and relative paths, and rejects other schemes", () => {
  assert.equal(resolveSnapshotUrl("/zaps.json", "https://example.com/blog/"), "https://example.com/zaps.json");
  assert.equal(resolveSnapshotUrl("https://cdn.example.com/zaps.json"), "https://cdn.example.com/zaps.json");
  assert.equal(resolveSnapshotUrl("http://localhost:8000/zaps.json"), "http://localhost:8000/zaps.json");
  assert.equal(resolveSnapshotUrl("javascript:alert(1)", "https://example.com/"), undefined);
  assert.equal(resolveSnapshotUrl("data:application/json,{}", "https://example.com/"), undefined);
  assert.equal(resolveSnapshotUrl("file:///etc/passwd", "https://example.com/"), undefined);
  assert.equal(resolveSnapshotUrl("/zaps.json"), undefined);
  assert.equal(resolveSnapshotUrl("   ", "https://example.com/"), undefined);
});

test("parseSnapshot validates signatures, target, version, and payee", () => {
  const target = parseTarget(npub);
  const validReceipt = receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: 21_000, created_at: now() - 60 });
  const forgedReceipt = { ...validReceipt, id: "00".repeat(32) };
  const validProfile = profileEvent(bob, { name: "Bob" }, 1000);
  const forgedProfile = { ...validProfile, content: JSON.stringify({ name: "Evil" }) };
  const validRef = sign(alice, { kind: 1, content: "Hello post" });
  const forgedRef = { ...validRef, content: "Tampered" };

  const raw: ZapSnapshot = {
    version: 1,
    generatedAt: 1_700_000_000,
    target: canonicalSnapshotTarget(target),
    payee: { pubkey: alice.pubkey, signer: wallet.pubkey },
    relays: [DEFAULT],
    isDone: true,
    receipts: [validReceipt, forgedReceipt],
    profiles: [validProfile, forgedProfile],
    references: [validRef, forgedRef],
  };

  const parsed = parseSnapshot(raw, target, alice.pubkey)!;
  assert.equal(parsed.receipts.length, 1);
  assert.equal(parsed.receipts[0]!.id, validReceipt.id);
  assert.deepEqual(parsed.payee, { pubkey: alice.pubkey, signer: wallet.pubkey });
  assert.equal(parsed.profiles.length, 1);
  assert.equal(parsed.profiles[0]!.id, validProfile.id);
  assert.equal(parsed.references.length, 1);
  assert.equal(parsed.references[0]!.id, validRef.id);

  // Version or target mismatch returns undefined.
  assert.equal(parseSnapshot({ ...raw, version: 2 }, target), undefined);
  assert.equal(parseSnapshot({ ...raw, target: `p:${bob.pubkey}` }, target), undefined);

  // Payee pubkey mismatch drops payee while keeping verified events.
  const wrongPayee = parseSnapshot({ ...raw, payee: { pubkey: bob.pubkey, signer: wallet.pubkey } }, target, alice.pubkey)!;
  assert.equal(wrongPayee.payee, undefined);
  assert.equal(wrongPayee.receipts.length, 1);
});

test("generateSnapshot builds valid round-trippable snapshots for npub and web page targets", async () => {
  const post = sign(alice, { kind: 1, content: "Referenced post" });
  const zap1 = receipt({
    wallet,
    sender: bob,
    recipient: alice.pubkey,
    msats: 50_000,
    created_at: now() - 60,
    extraTags: [["e", post.id]],
  });
  const pageUrl = "https://example.com";
  const pageAddress = `39735:${alice.pubkey}:${pageUrl}`;
  const pageZap = receipt({
    wallet,
    sender: bob,
    recipient: alice.pubkey,
    msats: 21_000,
    created_at: now() - 30,
    extraTags: [["a", pageAddress]],
  });

  const { client } = fakeClient({
    [PROFILES]: {
      events: [
        profileEvent(alice, { name: "Alice", lud16: "alice@wallet.test" }, 1000),
        profileEvent(bob, { name: "Bob" }, 1000),
      ],
    },
    [DEFAULT]: { events: [zap1, pageZap, post] },
  });

  const profileSnap = await generateSnapshot(
    { target: npub },
    { client, fetchProvider: mockProvider, now: () => 1_700_000_000 },
  );
  assert.equal(profileSnap.version, 1);
  assert.equal(profileSnap.isDone, true);
  assert.equal(profileSnap.receipts.length, 2);
  assert.equal(profileSnap.profiles?.length, 2);
  assert.equal(profileSnap.references?.length, 1);
  const parsedProfile = parseSnapshot(profileSnap, parseTarget(npub))!;
  assert.equal(parsedProfile.receipts.length, 2);
  assert.equal(parsedProfile.references.length, 1);
  assert.deepEqual(parsedProfile.payee, { pubkey: alice.pubkey, signer: wallet.pubkey });

  const pageTarget = parseTarget(pageUrl, alice.pubkey);
  const pageSnap = await generateSnapshot(
    { target: pageUrl, to: npub },
    { client, fetchProvider: mockProvider, now: () => 1_700_000_000 },
  );
  assert.equal(pageSnap.target, canonicalSnapshotTarget(pageTarget));
  assert.equal(pageSnap.receipts.length, 1);
  assert.equal(pageSnap.references, undefined);
  const parsedPage = parseSnapshot(pageSnap, pageTarget, alice.pubkey)!;
  assert.equal(parsedPage.receipts.length, 1);
  assert.equal(parsedPage.receipts[0]!.id, pageZap.id);
});

test("generateSnapshot sets isDone: false and until when limit is reached, and throws if relays fail", async () => {
  const zaps = Array.from({ length: 5 }, (_, index) =>
    receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: 1000, created_at: now() - 100 - index * 10 }),
  );
  const { client } = fakeClient({
    [PROFILES]: { events: [profileEvent(alice, { name: "Alice", lud16: "alice@wallet.test" })] },
    [DEFAULT]: { events: zaps },
  });

  const snap = await generateSnapshot({ target: npub, limit: 3 }, { client, fetchProvider: mockProvider });
  assert.equal(snap.isDone, false);
  assert.equal(snap.receipts.length, 3);
  assert.equal(snap.until, zaps[2]!.created_at);

  const offline = fakeClient({
    [PROFILES]: { events: [profileEvent(alice, { name: "Alice", lud16: "alice@wallet.test" })] },
  });
  await assert.rejects(
    () => generateSnapshot({ target: npub }, { client: offline.client, fetchProvider: mockProvider }),
    /Could not reach any relay/,
  );
});

test("dist/cli.js prints help and version cleanly", () => {
  const pkg = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8")) as { version: string };
  const cli = new URL("../../dist/cli.js", import.meta.url).pathname;
  const help = execFileSync(process.execPath, [cli, "--help"], { encoding: "utf8" });
  assert.match(help, /anyzap snapshot/);
  const version = execFileSync(process.execPath, [cli, "--version"], { encoding: "utf8" });
  assert.equal(version.trim(), pkg.version);
});
