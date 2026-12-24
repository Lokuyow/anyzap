import assert from "node:assert/strict";
import { test } from "node:test";
import { npubEncode } from "nostr-tools/nip19";
import { PAGE_SIZE } from "../../src/config.ts";
import { ZapFeed } from "../../src/feed.ts";
import { parseTarget } from "../../src/target.ts";
import type { NostrEvent } from "../../src/types.ts";
import { now, person, receipt, sign } from "../fixtures.ts";
import { fakeClient } from "./fake-client.ts";

const alice = person();
const wallet = person();
const sender = person();
const target = Promise.resolve(parseTarget(npubEncode(alice.pubkey)));
const zapAt = (created_at: number) => receipt({ wallet, sender, recipient: alice.pubkey, msats: 1000, created_at });

async function readAll(relays: Record<string, { events: NostrEvent[] }>) {
  const { client } = fakeClient(relays);
  const seen: string[] = [];
  const feed = new ZapFeed(client, target, Object.keys(relays), ({ id }) => seen.push(id));
  let pages = 1;
  while ((await feed.loadMore()) === "more") assert.ok(++pages < 20, "never reaches the end");
  return seen;
}

test("reads every receipt once, though the relays hold different ones", async () => {
  const busy = Array.from({ length: PAGE_SIZE * 2 + 5 }, (_, index) => zapAt(1000 - index));
  const sparse = Array.from({ length: PAGE_SIZE }, (_, index) => zapAt(990 - index * 40));
  const seen = await readAll({ "wss://busy.test": { events: busy }, "wss://sparse.test": { events: [...sparse, busy[3]!] } });
  assert.equal(new Set(seen).size, seen.length);
  assert.deepEqual([...seen].sort(), [...busy, ...sparse].map(({ id }) => id).sort());
});

test("gets past a second that holds a full page", async () => {
  const sameSecond = Array.from({ length: PAGE_SIZE }, () => zapAt(500));
  const older = zapAt(400);
  const seen = await readAll({ "wss://one.test": { events: [...sameSecond, older] } });
  assert.equal(seen.length, PAGE_SIZE + 1);
});

test("says when no relay can be reached", async () => {
  const { client } = fakeClient({});
  assert.equal(await new ZapFeed(client, target, ["wss://gone.test"], () => {}).loadMore(), "unreachable");
});

test("counts a payment once, though the wallet published two receipts, and drops dates in the future", async () => {
  const first = zapAt(500);
  const again = sign(wallet, { kind: 9735, tags: first.tags, created_at: 501 });
  const forged = sign(sender, { kind: 9735, tags: first.tags, created_at: 502 });
  const future = [zapAt(now() + 100_000), zapAt(9e15)];
  // For a visitor whose clock is slow, a Zap from just now is hours ahead.
  const recent = zapAt(now() + 5 * 3600);
  const seen = await readAll({ "wss://one.test": { events: [first, again, forged, recent, ...future] } });
  assert.deepEqual([...seen].sort(), [again.id, forged.id, recent.id].sort());
});
