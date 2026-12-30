import assert from "node:assert/strict";
import { test } from "node:test";
import { decode } from "nostr-tools/nip19";
import { PersistentCache, type StorageLike } from "../../src/cache.ts";
import { PROFILE_CACHE_TTL_MS } from "../../src/config.ts";
import { type Reference, ReferenceLoader, referenceUrl } from "../../src/references.ts";
import type { RelayClient } from "../../src/relay.ts";
import type { NostrEvent } from "../../src/types.ts";
import { person, sign } from "../fixtures.ts";
import { type FakeRelay, fakeClient } from "./fake-client.ts";

const FAST = "wss://fast.example.com";
const SLOW = "wss://slow.example.com";
/** Never answers within a test. */
const silent: FakeRelay = { events: [], delayMs: 60_000 };

const wait = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

const post = (content: string, created_at = 1000, author = person()) =>
  sign(author, { kind: 1, content, created_at });
const article = (author: ReturnType<typeof person>, d: string, title: string, created_at = 1000) =>
  sign(author, { kind: 30023, created_at, tags: [["d", d], ["title", title]] });
const addressOf = (event: NostrEvent) => `${event.kind}:${event.pubkey}:${event.tags.find((tag) => tag[0] === "d")![1]}`;

function memoryStorage(): StorageLike & { writes: number } {
  const items = new Map<string, string>();
  return {
    writes: 0,
    getItem: (key) => items.get(key) ?? null,
    setItem(key, value) {
      this.writes++;
      items.set(key, value);
    },
    removeItem: (key) => void items.delete(key),
  };
}

function setup(relays: Record<string, FakeRelay>, urls = Object.keys(relays), storage = memoryStorage()) {
  const { client, requests } = fakeClient(relays);
  // Each call of collect: whether it has ended, and whether it was told to stop.
  const collects: Array<{ done: boolean; signal?: AbortSignal }> = [];
  const recording: RelayClient = {
    ...client,
    collect(urls, filter, onEvent, options) {
      const call = { done: false, signal: options.signal };
      collects.push(call);
      return client.collect(urls, filter, onEvent, options).finally(() => (call.done = true));
    },
  };
  const abort = new AbortController();
  const cache = new PersistentCache(storage);
  const loader = new ReferenceLoader(recording, urls, abort.signal, cache);
  const watch = (key: string) => {
    const seen: Reference[] = [];
    loader.watch(key, (reference) => seen.push(reference));
    return seen;
  };
  return { loader, requests, collects, abort, cache, storage, watch };
}

const texts = (seen: Reference[]) => seen.map(({ text }) => text);

test("looks up ids and addresses that are watched together in one request each", async () => {
  const author = person();
  const events = [post("one"), post("two")];
  const articles = [article(author, "a", "A"), article(author, "b", "B")];
  const { watch, requests } = setup({ [FAST]: { events: [...events, ...articles] } });
  const seen = [...events.map((event) => watch(event.id)), ...articles.map((event) => watch(addressOf(event)))];
  assert.equal(requests.length, 0);
  await wait();
  assert.deepEqual(seen.map(texts), [["one"], ["two"], ["A"], ["B"]]);
  assert.deepEqual(
    requests.map(({ filter }) => filter),
    [{ ids: events.map(({ id }) => id) }, { kinds: [30023], authors: [author.pubkey], "#d": ["a", "b"] }],
  );
});

test("asks nothing for a web page or a relay, and nothing for a key that is no reference", async () => {
  const { watch, requests } = setup({ [FAST]: { events: [] } });
  const seen = watch(`39735:${"a".repeat(64)}:https://example.com/page`);
  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.url, "https://example.com/page");
  watch("nonsense");
  await wait();
  assert.equal(requests.length, 0);
});

test("tells every listener, also one that comes later", async () => {
  const event = post("hello");
  const { watch, requests } = setup({ [FAST]: { events: [event] } });
  const first = watch(event.id);
  const second = watch(event.id);
  await wait();
  const third = watch(event.id);
  assert.deepEqual([first, second, third].map(texts), [["hello"], ["hello"], ["hello"]]);
  assert.equal(requests.length, 1);
});

test("finds an id that only a slow relay has, when a fast one has the others", async () => {
  const events = [post("fast"), post("slow")];
  const { watch, requests } = setup({
    [FAST]: { events: [events[0]!] },
    [SLOW]: { events: [events[1]!], delayMs: 100 },
  });
  const seen = events.map((event) => watch(event.id));
  await wait(400);
  assert.deepEqual(seen.map(texts), [["fast"], ["slow"]]);
  assert.equal(requests.length, 2);
});

test("replaces an article with a newer version from a slower relay, never with an older one", async () => {
  const author = person();
  const versions = [article(author, "x", "first", 1000), article(author, "x", "second", 2000)];
  const { watch, cache } = setup({
    [FAST]: { events: [versions[0]!] },
    [SLOW]: { events: [versions[1]!], delayMs: 50 },
    "wss://stale.example.com": { events: [versions[0]!], delayMs: 100 },
  });
  const seen = watch(addressOf(versions[0]!));
  await wait(400);
  assert.deepEqual(texts(seen), ["first", "second"]);
  assert.equal(cache.getReference(addressOf(versions[0]!), PROFILE_CACHE_TTL_MS)?.text, "second");
});

test("neither keeps nor saves an address that the request only found by chance", async () => {
  const [alice, bob] = [person(), person()];
  const wanted = [article(alice, "a", "A"), article(bob, "b", "B")];
  const unwanted = article(alice, "b", "not asked for");
  const { watch, cache, storage, requests } = setup({ [FAST]: { events: [...wanted, unwanted] } });
  wanted.forEach((event) => watch(addressOf(event)));
  await wait();
  assert.equal(cache.getReference(addressOf(unwanted), PROFILE_CACHE_TTL_MS), undefined);
  assert.equal(storage.writes, 2);
  // Watched later, it is looked up like any other.
  const seen = watch(addressOf(unwanted));
  await wait();
  assert.deepEqual(texts(seen), ["not asked for"]);
  assert.equal(requests.length, 2);
});

test("shows what is cached without asking the relays, also after the cache has dropped it", async () => {
  const key = "1".repeat(64);
  const { watch, cache, requests, loader } = setup({ [FAST]: { events: [] } });
  cache.setReference(key, { text: "cached", url: "https://example.com", id: key, createdAt: 1 });
  const first = watch(key);
  for (let i = 0; i < 100; i++) {
    cache.setReference(`other${i}`, { text: "x", url: "x", id: "x", createdAt: 1 });
    await wait(1);
  }
  assert.equal(cache.getReference(key, PROFILE_CACHE_TTL_MS), undefined);
  const second = watch(key);
  loader.addRelays([SLOW]);
  await wait();
  assert.deepEqual([first, second].map(texts), [["cached"], ["cached"]]);
  assert.equal(requests.length, 0);
});

test("a cached article is not replaced by an older version that another request finds", async () => {
  const [alice, bob] = [person(), person()];
  const old = article(alice, "b", "old", 1000);
  const key = addressOf(old);
  const { watch, cache } = setup({ [FAST]: { events: [old] } });
  cache.setReference(key, { text: "newer", url: "https://example.com", id: "f".repeat(64), createdAt: 2000 });
  const seen = watch(key);
  // Together these two ask for alice's "b" too.
  watch(addressOf(article(alice, "a", "A")));
  watch(addressOf(article(bob, "b", "B")));
  await wait();
  assert.deepEqual(texts(seen), ["newer"]);
  assert.equal(cache.getReference(key, PROFILE_CACHE_TTL_MS)?.text, "newer");
});

test("asks added relays only for what hasn't been found", async () => {
  const [found, missing] = [post("found"), post("missing")];
  const { watch, loader, requests } = setup({ [FAST]: { events: [found] }, [SLOW]: { events: [missing] } }, [FAST]);
  const seen = [watch(found.id), watch(missing.id)];
  await wait();
  loader.addRelays([SLOW, FAST]);
  loader.addRelays([SLOW]);
  await wait();
  assert.deepEqual(seen.map(texts), [["found"], ["missing"]]);
  assert.deepEqual(requests.map(({ relay, filter }) => [relay, filter.ids]), [
    [FAST, [found.id, missing.id]],
    [SLOW, [missing.id]],
  ]);
});

test("asks a relay that is added before the request went out only once", async () => {
  const event = post("hello");
  const { watch, loader, requests } = setup({ [FAST]: { events: [] }, [SLOW]: { events: [event] } }, [FAST]);
  const seen = watch(event.id);
  loader.addRelays([SLOW]);
  await wait();
  assert.deepEqual(texts(seen), ["hello"]);
  assert.deepEqual(requests.map(({ relay }) => relay), [FAST, SLOW]);
});

test("asks and tells nothing after it has been stopped", async () => {
  let calls = 0;
  const abort = new AbortController();
  const loader = new ReferenceLoader(
    { collect: async () => (calls++, true), subscribe: () => () => {}, disconnect: () => {} },
    [FAST],
    abort.signal,
  );
  loader.watch("1".repeat(64), () => assert.fail());
  abort.abort();
  loader.watch("2".repeat(64), () => assert.fail());
  loader.addRelays([SLOW]);
  await wait();
  assert.equal(calls, 0);
});

test("links an article whose identifier is too long for an address by its id", async () => {
  const event = article(person(), "é".repeat(128), "long");
  const { watch } = setup({ [FAST]: { events: [event] } });
  const seen = watch(addressOf(event));
  await wait();
  assert.deepEqual(texts(seen), ["long"]);
  assert.equal(decode(seen[0]!.url.split("/").at(-1)!).type, "nevent");
  assert.equal(referenceUrl(addressOf(event)), undefined);
});

test("names a channel, and falls back to the kind when there is no text", async () => {
  const events = [
    sign(person(), { kind: 40, content: JSON.stringify({ name: "Channel" }) }),
    sign(person(), { kind: 40, content: "null" }),
    sign(person(), { kind: 1, content: "" }),
  ];
  const { watch } = setup({ [FAST]: { events } });
  const seen = events.map((event) => watch(event.id));
  await wait();
  assert.deepEqual(seen.map(texts), [["Channel"], ["null"], ["kind 1"]]);
});

const ended = (collects: Array<{ done: boolean }>) => collects.map(({ done }) => done);

test("stops waiting for slow relays once every id has arrived", async () => {
  const events = [post("one"), post("two")];
  const { watch, collects, abort } = setup({ [FAST]: { events }, [SLOW]: silent });
  const seen = events.map((event) => watch(event.id));
  await wait();
  assert.deepEqual(seen.map(texts), [["one"], ["two"]]);
  assert.deepEqual(ended(collects), [true]);
  assert.equal(abort.signal.aborted, false);
});

test("stops every request for ids once they are all known, whichever one found them", async () => {
  const [first, second] = [post("first"), post("second")];
  const { watch, loader, collects } = setup(
    {
      [FAST]: { events: [first] },
      "wss://hang.example.com": silent,
      [SLOW]: { events: [second] },
      "wss://hang2.example.com": silent,
    },
    [FAST, "wss://hang.example.com"],
  );
  const seen = [watch(first.id), watch(second.id)];
  await wait();
  assert.deepEqual(ended(collects), [false]);
  loader.addRelays([SLOW, "wss://hang2.example.com"]);
  await wait();
  assert.deepEqual(seen.map(texts), [["first"], ["second"]]);
  assert.deepEqual(ended(collects), [true, true]);
});

test("still waits for a newer article after every id has arrived", async () => {
  const author = person();
  const event = post("post");
  const versions = [article(author, "x", "first", 1000), article(author, "x", "second", 2000)];
  const { watch, collects } = setup({
    [FAST]: { events: [event, versions[0]!] },
    [SLOW]: { events: [versions[1]!], delayMs: 400 },
  });
  watch(event.id);
  const seen = watch(addressOf(versions[0]!));
  await wait();
  assert.deepEqual(ended(collects), [true, false]);
  await wait(400);
  assert.deepEqual(texts(seen), ["first", "second"]);
});

test("stops a running request for ids when the loader is stopped", async () => {
  const { watch, collects, abort } = setup({ [SLOW]: silent });
  watch("1".repeat(64));
  await wait();
  assert.deepEqual(ended(collects), [false]);
  abort.abort();
  await wait(0);
  assert.equal(collects[0]!.signal!.aborted, true);
  assert.deepEqual(ended(collects), [true]);
});
