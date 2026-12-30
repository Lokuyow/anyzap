import assert from "node:assert/strict";
import { test } from "node:test";
import { decode } from "nostr-tools/nip19";
import { PersistentCache, type StorageLike } from "../../src/cache.ts";
import { PROFILE_CACHE_TTL_MS } from "../../src/config.ts";
import { type Reference, ReferenceLoader, referenceUrl } from "../../src/references.ts";
import type { NostrEvent } from "../../src/types.ts";
import { person, sign } from "../fixtures.ts";
import { type FakeRelay, fakeClient } from "./fake-client.ts";

const FAST = "wss://fast.example.com";
const SLOW = "wss://slow.example.com";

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
  const abort = new AbortController();
  const cache = new PersistentCache(storage);
  const loader = new ReferenceLoader(client, urls, abort.signal, cache);
  const watch = (key: string) => {
    const seen: Reference[] = [];
    loader.watch(key, (reference) => seen.push(reference));
    return seen;
  };
  return { loader, requests, abort, cache, storage, watch };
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

test("aborts slow relay collect as soon as all requested ids arrive", async () => {
  const events = [post("one"), post("two")];
  const abort = new AbortController();
  let signal: AbortSignal | undefined;
  let settledMs = Infinity;
  let slowTimer: ReturnType<typeof setTimeout> | undefined;
  let fastTimer: ReturnType<typeof setTimeout> | undefined;
  const seen: [Reference[], Reference[]] = [[], []];
  let finished!: () => void;
  const done = new Promise<void>((resolve) => {
    finished = resolve;
  });
  const loader = new ReferenceLoader(
    {
      collect: (urls, _filter, onEvent, options) => {
        signal = options?.signal;
        const started = performance.now();
        return new Promise<boolean>((finish) => {
          const settle = (value: boolean) => {
            clearTimeout(fastTimer);
            clearTimeout(slowTimer);
            settledMs = performance.now() - started;
            finish(value);
            finished();
          };
          options?.signal?.addEventListener("abort", () => settle(true), { once: true });
          if (urls.includes(FAST)) {
            fastTimer = setTimeout(() => {
              events.forEach(onEvent);
              options?.onAnswer?.(FAST);
            }, 10);
          }
          if (urls.includes(SLOW)) {
            slowTimer = setTimeout(() => settle(true), 800);
          }
        });
      },
      subscribe: () => () => {},
      disconnect: () => {},
    },
    [FAST, SLOW],
    abort.signal,
  );
  events.forEach((event, index) => loader.watch(event.id, (ref) => seen[index]!.push(ref)));
  await done;
  assert.deepEqual(seen.map(texts), [["one"], ["two"]]);
  assert.equal(signal?.aborted, true);
  assert.equal(abort.signal.aborted, false);
  assert.ok(settledMs < 250, `expected slow relay collect to abort in <250ms, got ${settledMs.toFixed(1)}ms`);
});

test("aborts overlapping ids requests across addRelays once all ids are known", async () => {
  const [first, second] = [post("first"), post("second")];
  const abort = new AbortController();
  const signals: Array<AbortSignal | undefined> = [];
  const settled: Array<Promise<number>> = [];
  const timers: Array<ReturnType<typeof setTimeout>> = [];
  const seen: [Reference[], Reference[]] = [[], []];
  const loader = new ReferenceLoader(
    {
      collect: (urls, _filter, onEvent, options) => {
        signals.push(options?.signal);
        const started = performance.now();
        const promise = new Promise<number>((finish) => {
          const hangTimer = setTimeout(() => finish(performance.now() - started), 2000);
          timers.push(hangTimer);
          options?.signal?.addEventListener(
            "abort",
            () => {
              clearTimeout(hangTimer);
              finish(performance.now() - started);
            },
            { once: true },
          );
          if (urls.includes(FAST)) {
            timers.push(setTimeout(() => onEvent(first), 50));
          }
          if (urls.includes(SLOW)) {
            timers.push(setTimeout(() => onEvent(second), 20));
          }
        });
        settled.push(promise);
        return promise.then(() => true);
      },
      subscribe: () => () => {},
      disconnect: () => {},
    },
    [FAST, "wss://hang1.example.com"],
    abort.signal,
  );
  loader.watch(first.id, (ref) => seen[0].push(ref));
  loader.watch(second.id, (ref) => seen[1].push(ref));
  await wait(120);
  loader.addRelays([SLOW, "wss://hang2.example.com"]);
  const durations = await Promise.all(settled);
  timers.forEach(clearTimeout);
  assert.equal(signals.length, 2);
  assert.equal(signals[0]?.aborted, true);
  assert.equal(signals[1]?.aborted, true);
  assert.equal(abort.signal.aborted, false);
  assert.deepEqual(seen.map(texts), [["first"], ["second"]]);
  for (const ms of durations) {
    assert.ok(ms < 500, `expected overlapping request to abort before hanging timeout, got ${ms.toFixed(1)}ms`);
  }
});

test("does not abort addressable requests early when a fast relay answers", async () => {
  const author = person();
  const older = article(author, "x", "first", 1000);
  const newer = article(author, "x", "second", 2000);
  const abort = new AbortController();
  let signal: AbortSignal | undefined;
  let abortedAfterFast = false;
  const seen: Reference[] = [];
  let finished!: () => void;
  const done = new Promise<void>((resolve) => {
    finished = resolve;
  });
  const loader = new ReferenceLoader(
    {
      collect: (_urls, _filter, onEvent, options) => {
        signal = options?.signal;
        return new Promise<boolean>((resolve) => {
          setTimeout(() => {
            onEvent(older);
            options?.onAnswer?.(FAST);
            abortedAfterFast = Boolean(options?.signal?.aborted);
          }, 10);
          setTimeout(() => {
            onEvent(newer);
            options?.onAnswer?.(SLOW);
            resolve(true);
            finished();
          }, 80);
        });
      },
      subscribe: () => () => {},
      disconnect: () => {},
    },
    [FAST, SLOW],
    abort.signal,
  );
  loader.watch(addressOf(older), (ref) => seen.push(ref));
  await done;
  assert.equal(abortedAfterFast, false);
  assert.equal(signal?.aborted, false);
  assert.equal(abort.signal.aborted, false);
  assert.deepEqual(texts(seen), ["first", "second"]);
});

