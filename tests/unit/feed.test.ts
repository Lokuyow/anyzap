import assert from "node:assert/strict";
import { test } from "node:test";
import { npubEncode } from "nostr-tools/nip19";
import { PAGE_SIZE, STRAGGLER_MS } from "../../src/config.ts";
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

test("relays that are added later catch up, without gaps or doubles", async () => {
  const usual = Array.from({ length: PAGE_SIZE * 3 }, (_, index) => zapAt(3000 - index * 10));
  const inbox = Array.from({ length: PAGE_SIZE * 5 + 3 }, (_, index) => zapAt(3005 - index * 5));
  const { client } = fakeClient({
    "wss://usual.test": { events: [...usual, ...inbox.slice(0, 7)] },
    "wss://inbox.test": { events: [...inbox, ...usual.slice(3, 9)], delayMs: 5 },
  });
  const seen: number[] = [];
  const feed = new ZapFeed(client, target, ["wss://usual.test"], ({ createdAt }) => seen.push(createdAt));
  assert.equal(await feed.loadMore(), "more");
  assert.equal(await feed.loadMore(), "more");
  const reached = Math.min(...seen);
  assert.equal(feed.addRelays(["wss://inbox.test", "wss://usual.test"]), true);
  assert.equal(feed.addRelays(["wss://inbox.test"]), false);
  assert.equal(await feed.loadMore(), "more");
  // Everything down to where the list had been is there now, before anyone scrolls further.
  const all = [...usual, ...inbox].map(({ created_at }) => created_at);
  for (const date of all.filter((date) => date > reached)) assert.ok(seen.includes(date), String(date));
  while ((await feed.loadMore()) === "more");
  assert.deepEqual([...seen].sort(), [...all].sort());
});

test("doesn't wait for a slow relay to show what the added ones have", async () => {
  const { client } = fakeClient({
    "wss://slow.test": { events: [zapAt(100)], delayMs: 200 },
    "wss://inbox.test": { events: [zapAt(200)] },
  });
  const seen: number[] = [];
  const feed = new ZapFeed(client, target, ["wss://slow.test"], ({ createdAt }) => seen.push(createdAt));
  const loading = feed.loadMore();
  await new Promise((resolve) => setTimeout(resolve, 20));
  feed.addRelays(["wss://inbox.test"]);
  await new Promise((resolve) => setTimeout(resolve, 50));
  assert.deepEqual(seen, [200]);
  assert.equal(await loading, "end");
  assert.deepEqual(seen, [200, 100]);
});

test("leaves relays out that never answer, unless all of them are silent", async () => {
  const relays: Record<string, { events: NostrEvent[] }> = { "wss://up.test": { events: [zapAt(100)] } };
  const { client } = fakeClient(relays);
  const read = async (first: string, later: string) => {
    const feed = new ZapFeed(client, target, [first], () => {});
    const early = await feed.loadMore();
    feed.addRelays([later]);
    return [early, await feed.loadMore()];
  };
  assert.deepEqual(await read("wss://up.test", "wss://gone.test"), ["end", "end"]);
  assert.deepEqual(await read("wss://gone.test", "wss://up.test"), ["unreachable", "end"]);
  assert.deepEqual(await read("wss://gone.test", "wss://away.test"), ["unreachable", "unreachable"]);
});

test("goes on with the other relays when some stop answering, but not when all do", async () => {
  const dates = (from: number) => Array.from({ length: PAGE_SIZE * 2 + 1 }, (_, index) => zapAt(from - index * 10));
  const relays: Record<string, { events: NostrEvent[] }> = {
    "wss://usual.test": { events: dates(1000) },
    "wss://inbox.test": { events: dates(1005) },
  };
  const { client } = fakeClient(relays);
  const seen: number[] = [];
  const feed = new ZapFeed(client, target, ["wss://usual.test"], ({ createdAt }) => seen.push(createdAt));
  feed.addRelays(["wss://inbox.test"]);
  assert.equal(await feed.loadMore(), "more");
  const { "wss://usual.test": usual, "wss://inbox.test": inbox } = relays;
  // Offline: nothing is given up.
  delete relays["wss://usual.test"];
  delete relays["wss://inbox.test"];
  assert.equal(await feed.loadMore(), "unreachable");
  relays["wss://usual.test"] = usual!;
  relays["wss://inbox.test"] = inbox!;
  assert.equal(await feed.loadMore(), "more");
  delete relays["wss://inbox.test"];
  while ((await feed.loadMore()) === "more");
  for (const { created_at } of usual!.events) assert.ok(seen.includes(created_at), String(created_at));
  assert.equal(new Set(seen).size, seen.length);
});

test("seeds a done feed without querying relays and catches up uncovered relays", async () => {
  const events = [zapAt(300), zapAt(200), zapAt(100)];
  const first = fakeClient({ "wss://a.test": { events } });
  const initial: import("../../src/zap.ts").ZapReceipt[] = [];
  const feed1 = new ZapFeed(first.client, target, ["wss://a.test"], (r) => initial.push(r));
  assert.equal(await feed1.loadMore(), "end");
  const snap = feed1.snapshot()!;
  assert.equal(snap.isDone, true);
  assert.equal(snap.receipts.length, 3);
  assert.deepEqual(snap.relays, ["wss://a.test"]);

  const extra = zapAt(250);
  const second = fakeClient({ "wss://a.test": { events }, "wss://b.test": { events: [extra] } });
  const seen: string[] = [];
  const feed2 = new ZapFeed(second.client, target, ["wss://a.test"], (r) => seen.push(r.id), { ...snap, cachedAt: Date.now() });
  assert.equal(await feed2.loadMore(), "end");
  assert.equal(second.requests.length, 0);

  // Adding a relay that was not in seed fetches from it.
  assert.equal(feed2.addRelays(["wss://b.test"]), true);
  assert.equal(await feed2.loadMore(), "end");
  assert.deepEqual(seen, [extra.id]);
});

test("snapshot trims beyond PAGE_SIZE and continues without gaps from a seed", async () => {
  const all = Array.from({ length: PAGE_SIZE * 2 + 3 }, (_, index) => zapAt(2000 - index * 10));
  const { client, requests } = fakeClient({ "wss://a.test": { events: all } });
  const seen1: string[] = [];
  const feed1 = new ZapFeed(client, target, ["wss://a.test"], (r) => seen1.push(r.id));
  assert.equal(await feed1.loadMore(), "more");
  assert.equal(await feed1.loadMore(), "more");
  const snap = feed1.snapshot()!;
  assert.equal(snap.receipts.length, PAGE_SIZE);
  assert.equal(snap.isDone, false);
  assert.equal(snap.until, all[PAGE_SIZE - 1]!.created_at);

  requests.length = 0;
  const rest: string[] = [];
  const feed2 = new ZapFeed(client, target, ["wss://a.test"], (r) => rest.push(r.id), { ...snap, cachedAt: Date.now() });
  while ((await feed2.loadMore()) === "more");
  const combined = [...snap.receipts.map((r) => r.id), ...rest];
  assert.equal(new Set(combined).size, all.length);
  assert.deepEqual([...combined].sort(), all.map(({ id }) => id).sort());
  assert.equal(requests[0]!.filter.until, snap.until);
});

test("a snapshot goes no further than every relay has been read", async () => {
  // The newest page of this relay is full, but half of it can't be used, so it doesn't reach far.
  const broken = Array.from({ length: PAGE_SIZE / 2 }, (_, index) =>
    sign(wallet, { kind: 9735, tags: [["p", alice.pubkey]], created_at: 3000 - index }),
  );
  const busy = [...broken, ...Array.from({ length: PAGE_SIZE }, (_, index) => zapAt(2900 - index))];
  const sparse = Array.from({ length: PAGE_SIZE }, (_, index) => zapAt(2800 - index * 10));
  const relays = { "wss://busy.test": { events: busy }, "wss://sparse.test": { events: sparse } };
  const { client } = fakeClient(relays);
  const feed = new ZapFeed(client, target, ["wss://busy.test"], () => {});
  feed.addRelays(["wss://sparse.test"]);
  assert.equal(await feed.loadMore(), "more");
  const snap = feed.snapshot()!;

  const rest: string[] = [];
  const next = new ZapFeed(client, target, Object.keys(relays), ({ id }) => rest.push(id), { ...snap, cachedAt: Date.now() });
  while ((await next.loadMore()) === "more");
  const all = [...busy.slice(broken.length), ...sparse].map(({ id }) => id).sort();
  assert.deepEqual([...snap.receipts.map(({ id }) => id), ...rest].sort(), all);
});

test("a snapshot is as old as what was read from the relays, not as the last answer", async () => {
  const relays: Record<string, { events: NostrEvent[]; delayMs?: number }> = {
    "wss://a.test": { events: Array.from({ length: PAGE_SIZE + 5 }, (_, index) => zapAt(2000 - index)) },
  };
  const { client } = fakeClient(relays);
  const first = new ZapFeed(client, target, ["wss://a.test"], () => {});
  assert.equal(await first.loadMore(), "more");
  const snap = first.snapshot()!;
  assert.ok(Date.now() - snap.cachedAt < 1000);

  // An older page says nothing about newer Zaps, and nor does a relay that is gone.
  for (const isGone of [false, true]) {
    if (isGone) delete relays["wss://a.test"];
    const next = new ZapFeed(client, target, ["wss://a.test"], () => {}, { ...snap, cachedAt: 5000 });
    assert.equal(next.snapshot()!.cachedAt, 5000);
    assert.equal(await next.loadMore(), isGone ? "unreachable" : "end");
    assert.equal(next.snapshot()!.cachedAt, 5000);
  }
});

test("a snapshot names only the relays that answered, so that the others are read from the start later", async () => {
  const [a, b, c] = ["wss://a.test", "wss://b.test", "wss://c.test"] as const;
  const relays: Record<string, { events: NostrEvent[] }> = { [a]: { events: [zapAt(300)] } };
  const { client } = fakeClient(relays);
  const first = new ZapFeed(client, target, [a, b], () => {});
  first.addRelays([c]);
  assert.equal(await first.loadMore(), "end");
  const snap = first.snapshot()!;
  assert.deepEqual([snap.relays, snap.isPartial], [[a], true]);

  const missed = [zapAt(200), zapAt(100)];
  relays[b] = { events: [missed[0]!] };
  relays[c] = { events: [missed[1]!] };
  const seen: string[] = [];
  const next = new ZapFeed(client, target, [a, b], ({ id }) => seen.push(id), snap);
  next.addRelays([c]);
  assert.equal(await next.loadMore(), "end");
  assert.deepEqual(seen.sort(), missed.map(({ id }) => id).sort());
  assert.deepEqual([next.snapshot()!.relays.sort(), next.snapshot()!.isPartial], [[a, b, c], false]);
});

test("a relay that stops answering halfway is no longer named", async () => {
  const [a, b] = ["wss://a.test", "wss://b.test"] as const;
  const many = (from: number) => Array.from({ length: PAGE_SIZE * 2 }, (_, index) => zapAt(from - index * 2));
  const relays: Record<string, { events: NostrEvent[] }> = { [a]: { events: many(3000) }, [b]: { events: many(3001) } };
  const { client } = fakeClient(relays);
  const feed = new ZapFeed(client, target, [a, b], () => {});
  assert.equal(await feed.loadMore(), "more");
  assert.deepEqual(feed.snapshot()!.relays, [a, b]);
  delete relays[b];
  await feed.loadMore();
  assert.deepEqual([feed.snapshot()!.relays, feed.snapshot()!.isPartial], [[a], true]);
});

test("goes on without a slow relay once the page is full, and still takes what it sends later", async () => {
  const full = Array.from({ length: PAGE_SIZE }, (_, index) => zapAt(1000 - index));
  const late = zapAt(2000);
  const { client } = fakeClient({
    "wss://fast.test": { events: full },
    "wss://slow.test": { events: [late], delayMs: STRAGGLER_MS + 500 },
  });
  const seen: string[] = [];
  const feed = new ZapFeed(client, target, ["wss://fast.test", "wss://slow.test"], ({ id }) => seen.push(id));
  assert.equal(await feed.loadMore(), "more");
  assert.equal(seen.includes(late.id), false);
  const { relays, isPartial } = feed.snapshot()!;
  assert.deepEqual([relays, isPartial], [["wss://fast.test"], true]);
  await new Promise((resolve) => setTimeout(resolve, 700));
  assert.ok(seen.includes(late.id));
  // It isn't counted as read, so that the next visit asks it again.
  assert.deepEqual(feed.snapshot()!.relays, ["wss://fast.test"]);
  feed.close();
});

test("waits for a slow relay while the page isn't full", async () => {
  const { client } = fakeClient({
    "wss://fast.test": { events: [zapAt(1000)] },
    "wss://slow.test": { events: [zapAt(900)], delayMs: STRAGGLER_MS + 300 },
  });
  const seen: string[] = [];
  const feed = new ZapFeed(client, target, ["wss://fast.test", "wss://slow.test"], ({ id }) => seen.push(id));
  assert.equal(await feed.loadMore(), "end");
  assert.equal(seen.length, 2);
});

test("expectFrom closes live subscription when keepListening is false and cancels pending listen", async () => {
  const subs: Array<{ filter: import("../../src/types.ts").Filter; closed: number }> = [];
  const { client: base } = fakeClient({});
  const client = {
    ...base,
    subscribe(_urls: string[], filter: import("../../src/types.ts").Filter) {
      const entry = { filter, closed: 0 };
      subs.push(entry);
      return () => {
        entry.closed++;
      };
    },
  };
  const feed = new ZapFeed(client, target, ["wss://a.test"], () => {});
  await target;

  feed.expectFrom(alice.pubkey, { keepListening: false });
  assert.equal(subs.length, 1);
  assert.equal(subs[0]!.closed, 0);

  feed.expectFrom(undefined, { keepListening: false });
  assert.equal(subs.length, 1);
  assert.equal(subs[0]!.closed, 1);

  // Adding a relay while stopped must not re-open the live subscription.
  feed.addRelays(["wss://b.test"]);
  assert.equal(subs.length, 1);

  // Requesting a payment again re-opens the live subscription.
  feed.expectFrom(alice.pubkey, { keepListening: false });
  assert.equal(subs.length, 2);
  assert.equal(subs[1]!.closed, 0);
  feed.close();
  assert.equal(subs[1]!.closed, 1);

  // Stopping before target resolves prevents the deferred listen from subscribing.
  const pendingSubs: number[] = [];
  let resolveTarget!: (value: import("../../src/target.ts").Target) => void;
  const deferred = new Promise<import("../../src/target.ts").Target>((resolve) => (resolveTarget = resolve));
  const deferredFeed = new ZapFeed(
    { ...base, subscribe: () => (pendingSubs.push(1), () => {}) },
    deferred,
    ["wss://a.test"],
    () => {},
  );
  deferredFeed.listen();
  deferredFeed.expectFrom(undefined, { keepListening: false });
  resolveTarget(await target);
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.equal(pendingSubs.length, 0);
});

test("expectFrom skips redundant re-subscription for matching profile filters and re-subscribes when filter differs", async () => {
  const { naddrEncode, noteEncode } = await import("nostr-tools/nip19");
  const bob = person();
  const track = () => {
    const subs: Array<{ filter: import("../../src/types.ts").Filter; closed: number }> = [];
    const { client: base } = fakeClient({});
    const client = {
      ...base,
      subscribe(_urls: string[], filter: import("../../src/types.ts").Filter) {
        const entry = { filter, closed: 0 };
        subs.push(entry);
        return () => {
          entry.closed++;
        };
      },
    };
    return { client, subs };
  };

  // Profile target: matching recipient skips CLOSE + REQ both ways.
  {
    const { client, subs } = track();
    const feed = new ZapFeed(client, target, ["wss://a.test"], () => {});
    await target;
    feed.listen();
    assert.equal(subs.length, 1);

    feed.expectFrom(alice.pubkey, { keepListening: true });
    assert.equal(subs.length, 1);
    assert.equal(subs[0]!.closed, 0);

    feed.expectFrom(undefined, { keepListening: true });
    assert.equal(subs.length, 1);
    assert.equal(subs[0]!.closed, 0);

    // A different recipient still widens and narrows back.
    feed.expectFrom(bob.pubkey, { keepListening: true });
    assert.equal(subs.length, 2);
    assert.equal(subs[0]!.closed, 1);
    assert.deepEqual(subs[1]!.filter["#p"], [bob.pubkey]);

    feed.expectFrom(undefined, { keepListening: true });
    assert.equal(subs.length, 3);
    assert.equal(subs[1]!.closed, 1);
    assert.deepEqual(subs[2]!.filter["#p"], [alice.pubkey]);
    feed.close();
  }

  // Event target: widens to #p on invoice and narrows back to #e afterwards.
  {
    const eventId = "a".repeat(64);
    const eventTarget = parseTarget(noteEncode(eventId));
    const { client, subs } = track();
    const feed = new ZapFeed(client, Promise.resolve(eventTarget), ["wss://a.test"], () => {});
    await new Promise((resolve) => setTimeout(resolve, 0));
    feed.listen();
    assert.equal(subs.length, 1);
    assert.deepEqual(subs[0]!.filter["#e"], [eventId]);

    feed.expectFrom(alice.pubkey, { keepListening: true });
    assert.equal(subs.length, 2);
    assert.equal(subs[0]!.closed, 1);
    assert.deepEqual(subs[1]!.filter["#p"], [alice.pubkey]);
    assert.equal(subs[1]!.filter["#e"], undefined);

    feed.expectFrom(undefined, { keepListening: true });
    assert.equal(subs.length, 3);
    assert.equal(subs[1]!.closed, 1);
    assert.deepEqual(subs[2]!.filter["#e"], [eventId]);
    assert.equal(subs[2]!.filter["#p"], undefined);
    feed.close();
  }

  // Addressable article target: widens to #p and narrows back to #a.
  {
    const address = `30023:${alice.pubkey}:hello`;
    const addrTarget = parseTarget(naddrEncode({ kind: 30023, pubkey: alice.pubkey, identifier: "hello" }));
    const { client, subs } = track();
    const feed = new ZapFeed(client, Promise.resolve(addrTarget), ["wss://a.test"], () => {});
    await new Promise((resolve) => setTimeout(resolve, 0));
    feed.listen();
    assert.equal(subs.length, 1);
    assert.deepEqual(subs[0]!.filter["#a"], [address]);

    feed.expectFrom(alice.pubkey, { keepListening: true });
    assert.equal(subs.length, 2);
    assert.equal(subs[0]!.closed, 1);
    assert.deepEqual(subs[1]!.filter["#p"], [alice.pubkey]);

    feed.expectFrom(undefined, { keepListening: true });
    assert.equal(subs.length, 3);
    assert.equal(subs[1]!.closed, 1);
    assert.deepEqual(subs[2]!.filter["#a"], [address]);
    feed.close();
  }
});
