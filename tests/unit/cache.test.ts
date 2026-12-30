import assert from "node:assert/strict";
import { test } from "node:test";
import { feedKey, PersistentCache, type StorageLike } from "../../src/cache.ts";
import { FEED_CACHE_TTL_MS, FEED_STALE_TTL_MS, PAGE_SIZE } from "../../src/config.ts";
import type { ZapProvider } from "../../src/lnurl.ts";
import type { ZapReceipt } from "../../src/zap.ts";

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map<string, string>(Object.entries(initial));
  const storage: StorageLike = {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    },
  };
  return { storage, data };
}

const receipt = (id: string, createdAt: number, invoice = `lnbc100n1${id}`): ZapReceipt => ({
  id,
  createdAt,
  signer: "11".repeat(32),
  recipient: "22".repeat(32),
  sender: "33".repeat(32),
  comment: `msg-${id}`,
  msats: 1000,
  invoice,
});

const provider = (overrides: Partial<ZapProvider> = {}): ZapProvider => ({
  label: "alice@example.com",
  lnurl: "lnurl1test",
  callback: "https://example.com/callback",
  nostrPubkey: "aa".repeat(32),
  minMsats: 1000,
  maxMsats: Infinity,
  commentAllowed: 100,
  ...overrides,
});

test("persists profiles, providers (including Infinity maxMsats), feeds and references with TTL", () => {
  const { storage } = memoryStorage();
  const writer = new PersistentCache(storage);
  const now = Date.now();

  writer.setProfile("pk1", {
    profile: { id: "e1", createdAt: 100, value: { name: "Alice", lud16: "alice@example.com" } },
    list: { id: "e2", createdAt: 101, tags: [["r", "wss://a.test", "read"]] },
    thorough: true,
    cachedAt: now,
  });
  writer.setProvider("https://example.com/.well-known/lnurlp/alice", provider({ metadataHash: "bb".repeat(32) }));
  const key = feedKey({ "#p": ["pk1"], kinds: [9735] }, ["wss://b.test", "wss://a.test"], "pk1");
  assert.equal(key, feedKey({ kinds: [9735], "#p": ["pk1"] }, ["wss://a.test", "wss://b.test"], "pk1"));
  writer.setFeed(key, { receipts: [receipt("r1", 200)], isDone: true, relays: ["wss://a.test"], recipient: "pk1" }, now);
  writer.setReference("ev1", { text: "Hello", url: "https://njump.me/ev1", id: "ev1", createdAt: 50 });

  const reader = new PersistentCache(storage);
  assert.equal(reader.getProfile("pk1")?.profile?.value.name, "Alice");
  assert.deepEqual(reader.getProfile("pk1")?.list?.tags, [["r", "wss://a.test", "read"]]);
  assert.equal(reader.getProfile("pk1")?.thorough, true);
  assert.equal(reader.getProvider("https://example.com/.well-known/lnurlp/alice", 60_000)?.maxMsats, Infinity);
  // Without this, a plain invoice couldn't be told from a Zap.
  assert.equal(reader.getProvider("https://example.com/.well-known/lnurlp/alice", 60_000)?.metadataHash, "bb".repeat(32));
  assert.equal(reader.getFeed(key, 60_000)?.receipts.length, 1);
  assert.equal(reader.getReference("ev1", 60_000)?.text, "Hello");

  // Expired entries are removed on read.
  assert.equal(reader.getProvider("https://example.com/.well-known/lnurlp/alice", 0), undefined);
  assert.equal(reader.getFeed(key, 0), undefined);
  assert.equal(reader.getReference("ev1", 0), undefined);
});

test("trims feeds to PAGE_SIZE, deduplicates addReceipt, and preserves cachedAt", () => {
  const { storage } = memoryStorage();
  const cache = new PersistentCache(storage);
  const key = "feed-1";
  const cachedAt = Date.now() - 10_000;
  const many = Array.from({ length: PAGE_SIZE + 5 }, (_, index) => receipt(`r${index}`, 1000 + index));
  cache.setFeed(key, { receipts: many, isDone: true, relays: ["wss://one.test"] }, cachedAt);

  const stored = cache.getFeed(key, 60_000)!;
  assert.equal(stored.receipts.length, PAGE_SIZE);
  assert.equal(stored.isDone, false);
  assert.equal(stored.until, stored.receipts[PAGE_SIZE - 1]!.createdAt);
  assert.equal(stored.cachedAt, cachedAt);

  // Duplicate id and duplicate signer+invoice are ignored.
  const newest = stored.receipts[0]!;
  cache.addReceipt(key, newest);
  cache.addReceipt(key, receipt("dup-payment", newest.createdAt + 1, newest.invoice));
  assert.equal(cache.getFeed(key, 60_000)!.receipts.length, PAGE_SIZE);
  assert.equal(cache.getFeed(key, 60_000)!.receipts[0]!.id, newest.id);

  // New receipt is prepended, trimmed to PAGE_SIZE, and keeps cachedAt.
  const fresh = receipt("brand-new", 5000);
  cache.addReceipt(key, fresh);
  const updated = cache.getFeed(key, 60_000)!;
  assert.equal(updated.receipts.length, PAGE_SIZE);
  assert.equal(updated.receipts[0]!.id, "brand-new");
  assert.equal(updated.isDone, false);
  assert.equal(updated.until, updated.receipts[PAGE_SIZE - 1]!.createdAt);
  assert.equal(updated.cachedAt, cachedAt);
});

test("enforces LRU caps by cachedAt", () => {
  const { storage } = memoryStorage();
  const cache = new PersistentCache(storage);
  for (let i = 0; i < 25; i++) {
    cache.setFeed(`f${i}`, { receipts: [], isDone: true, relays: [] }, 1000 + i);
  }
  const reader = new PersistentCache(storage);
  assert.equal(reader.getFeed("f0", Infinity), undefined);
  assert.equal(reader.getFeed("f4", Infinity), undefined);
  assert.ok(reader.getFeed("f5", Infinity));
  assert.ok(reader.getFeed("f24", Infinity));
});

test("drops corrupted entries and survives SecurityError and QuotaExceededError", () => {
  const { storage } = memoryStorage({
    "anyzap:v2:profiles": "{not json",
    "anyzap:v2:providers": JSON.stringify({
      badHttp: { cachedAt: Date.now(), provider: provider({ callback: "http://evil.test/cb" }) },
      badKey: { cachedAt: Date.now(), provider: provider({ nostrPubkey: "xyz" }) },
      good: { cachedAt: Date.now(), provider: provider() },
    }),
    "anyzap:v2:feeds": JSON.stringify({
      bad: { cachedAt: Date.now(), isDone: true, relays: [], receipts: [{ id: 123 }] },
    }),
  });
  const cache = new PersistentCache(storage);
  assert.equal(cache.getProfile("any"), undefined);
  assert.equal(cache.getProvider("badHttp", 60_000), undefined);
  assert.equal(cache.getProvider("badKey", 60_000), undefined);
  assert.ok(cache.getProvider("good", 60_000));
  assert.equal(cache.getFeed("bad", 60_000), undefined);

  // SecurityError on every call must never throw.
  const broken: StorageLike = {
    getItem: () => {
      throw new Error("SecurityError");
    },
    setItem: () => {
      throw new Error("SecurityError");
    },
    removeItem: () => {
      throw new Error("SecurityError");
    },
  };
  const safe = new PersistentCache(broken);
  assert.equal(safe.getProfile("x"), undefined);
  safe.setFeed("x", { receipts: [], isDone: true, relays: [] });

  // QuotaExceededError trims entries in half and retries once.
  const { storage: seededStorage, data } = memoryStorage();
  const seeder = new PersistentCache(seededStorage);
  seeder.setReference("old", { text: "old", url: "https://a", id: "1", createdAt: 1 });
  seeder.setReference("new", { text: "new", url: "https://b", id: "2", createdAt: 2 });
  // Trigger QuotaExceededError on next insert.
  let failOnce = false;
  let saved = "";
  const quotaStorage: StorageLike = {
    getItem: (key) => data.get(key) ?? null,
    setItem: (_key, value) => {
      if (!failOnce) {
        failOnce = true;
        throw new Error("QuotaExceededError");
      }
      saved = value;
    },
    removeItem: () => {},
  };
  const retryCache = new PersistentCache(quotaStorage);
  retryCache.setReference("newest", { text: "newest", url: "https://c", id: "3", createdAt: 3 });
  assert.equal(Object.keys(JSON.parse(saved)).length, 1);
});

test("adding receipts doesn't claim that more has been read than before", () => {
  const { storage } = memoryStorage();
  const cache = new PersistentCache(storage);
  const some = Array.from({ length: PAGE_SIZE - 5 }, (_, index) => receipt(`r${index}`, 1000 - index));
  cache.setFeed("read", { receipts: some, isDone: false, until: 980, relays: [] });
  cache.setFeed("unread", { receipts: some, isDone: false, relays: [] });
  for (let index = 0; index < 10; index++) {
    cache.addReceipt("read", receipt(`old${index}`, 900 - index));
    cache.addReceipt("unread", receipt(`old${index}`, 900 - index));
  }
  assert.equal(cache.getFeed("read", 60_000)!.receipts.length, PAGE_SIZE);
  assert.equal(cache.getFeed("read", 60_000)!.until, 980);
  // Nothing has been read for certain, so the next visit starts from the newest.
  assert.equal(cache.getFeed("unread", 60_000)!.until, undefined);
});

test("remembers that some relays didn't answer, also when a receipt is added", () => {
  const { storage } = memoryStorage();
  new PersistentCache(storage).setFeed("some", { receipts: [receipt("a", 2)], isDone: true, relays: [], isPartial: true }, Date.now() - 1000);
  const cache = new PersistentCache(storage);
  const { cachedAt } = cache.getFeed("some", 60_000)!;
  cache.addReceipt("some", receipt("b", 3));
  const { isPartial, cachedAt: after, receipts } = new PersistentCache(storage).getFeed("some", 60_000)!;
  assert.deepEqual([isPartial, after, receipts.length], [true, cachedAt, 2]);
});

test("keeps whom a list was checked against, and the older Zaps it showed, when others save the list", () => {
  const { storage } = memoryStorage();
  const payee = { pubkey: "22".repeat(32), signer: "11".repeat(32) };
  const newest = Array.from({ length: PAGE_SIZE }, (_, index) => receipt(`r${index}`, 1000 - index));
  const older = receipt("old", 10);
  new PersistentCache(storage).setFeed("some", { receipts: newest, isDone: false, relays: [], payee, shown: [newest[0]!, older] });
  const cache = new PersistentCache(storage);
  cache.setFeed("some", { receipts: newest, isDone: false, relays: [] });
  cache.addReceipt("some", receipt("fresh", 2000));
  const stored = new PersistentCache(storage).getFeed("some", 60_000)!;
  assert.deepEqual(stored.payee, payee);
  assert.deepEqual(stored.shown?.map(({ id }) => id), ["old"]);
});

/** PAGE_SIZE receipts, created at 1000 and every second before it. */
const fullPage = () => Array.from({ length: PAGE_SIZE }, (_, index) => receipt(`r${index}`, 1000 - index));
const oldest = 1000 - (PAGE_SIZE - 1);

test("an older receipt leaves a full list as it is when nothing about it changes", () => {
  const states = [
    { isDone: false },
    { isDone: false, until: oldest },
    { isDone: false, until: oldest + 5 },
  ];
  for (const state of states) {
    const { storage } = memoryStorage();
    const cache = new PersistentCache(storage);
    cache.setFeed("some", { receipts: fullPage(), relays: ["wss://a.test"], isPartial: true, ...state });
    const before = new PersistentCache(storage).getFeed("some", 60_000);
    for (let index = 0; index < PAGE_SIZE; index++) cache.addReceipt("some", receipt(`old${index}`, 500 - index));
    // From the same second as the oldest one that is kept.
    cache.addReceipt("some", receipt("tie", oldest));
    assert.deepEqual(new PersistentCache(storage).getFeed("some", 60_000), before);
    assert.deepEqual(cache.getFeed("some", 60_000), before);
  }
});

test("an older receipt still marks a full list that was done or read further as having more", () => {
  for (const state of [{ isDone: true }, { isDone: false, until: oldest - 100 }]) {
    const { storage } = memoryStorage();
    const cache = new PersistentCache(storage);
    cache.setFeed("some", { receipts: fullPage(), relays: [], ...state });
    cache.addReceipt("some", receipt("older", 10));
    const stored = new PersistentCache(storage).getFeed("some", 60_000)!;
    assert.deepEqual([stored.isDone, stored.until, stored.receipts.length], [false, oldest, PAGE_SIZE]);
    assert.ok(!stored.receipts.some(({ id }) => id === "older"));
  }
});

test("a receipt newer than the oldest of a full list takes its place at once", () => {
  const { storage } = memoryStorage();
  const cache = new PersistentCache(storage);
  cache.setFeed("some", { receipts: fullPage(), isDone: false, relays: [] });
  cache.addReceipt("some", receipt("between", oldest + 1));
  const ids = new PersistentCache(storage).getFeed("some", 60_000)!.receipts.map(({ id }) => id);
  assert.ok(ids.includes("between"));
  assert.ok(!ids.includes(`r${PAGE_SIZE - 1}`));
});

test("adding a known receipt, or one for a list that isn't saved, writes nothing", () => {
  const { storage } = memoryStorage();
  let writes = 0;
  const counting: StorageLike = {
    ...storage,
    setItem: (key, value) => {
      writes++;
      storage.setItem(key, value);
    },
  };
  const cache = new PersistentCache(counting);
  cache.addReceipt("unknown", receipt("a", 1));
  cache.setFeed("some", { receipts: [receipt("a", 1)], isDone: true, relays: [] });
  writes = 0;
  cache.addReceipt("some", receipt("a", 1));
  cache.addReceipt("some", receipt("same-payment", 2, receipt("a", 1).invoice));
  assert.equal(writes, 0);
});

test("asking for a fresh list keeps an older one that can still be shown", () => {
  const { storage } = memoryStorage();
  const cachedAt = Date.now() - FEED_CACHE_TTL_MS - 1000;
  new PersistentCache(storage).setFeed("some", { receipts: [receipt("a", 1)], isDone: true, relays: [] }, cachedAt);
  const cache = new PersistentCache(storage);
  assert.equal(cache.getFeed("some", FEED_CACHE_TTL_MS), undefined);
  assert.equal(cache.getFeed("some", FEED_STALE_TTL_MS)?.receipts.length, 1);
  assert.equal(new PersistentCache(storage).getFeed("some", FEED_STALE_TTL_MS)?.receipts.length, 1);
});

test("removes a list that is too old to be shown", () => {
  const { storage, data } = memoryStorage();
  const cachedAt = Date.now() - FEED_STALE_TTL_MS - 1000;
  new PersistentCache(storage).setFeed("some", { receipts: [], isDone: true, relays: [] }, cachedAt);
  assert.equal(new PersistentCache(storage).getFeed("some", FEED_CACHE_TTL_MS), undefined);
  assert.equal(data.get("anyzap:v2:feeds"), "{}");
});

test("skips setItem for older and tied receipts on an unchanged full feed, and writes when state changes", () => {
  const unchangedStates = [
    { isDone: false },
    { isDone: false, until: oldest },
    { isDone: false, until: oldest + 5 },
  ];
  for (const state of unchangedStates) {
    const { storage } = memoryStorage();
    let writes = 0;
    const counting: StorageLike = {
      ...storage,
      setItem: (key, value) => {
        writes++;
        storage.setItem(key, value);
      },
    };
    const cache = new PersistentCache(counting);
    cache.setFeed("some", { receipts: fullPage(), relays: ["wss://a.test"], isPartial: true, ...state });
    writes = 0;
    for (let index = 0; index < 20; index++) cache.addReceipt("some", receipt(`old${index}`, 500 - index));
    cache.addReceipt("some", receipt("tie", oldest));
    assert.equal(writes, 0);
  }

  for (const state of [{ isDone: true }, { isDone: false, until: oldest - 100 }]) {
    const { storage } = memoryStorage();
    let writes = 0;
    const counting: StorageLike = {
      ...storage,
      setItem: (key, value) => {
        writes++;
        storage.setItem(key, value);
      },
    };
    const cache = new PersistentCache(counting);
    cache.setFeed("some", { receipts: fullPage(), relays: [], ...state });
    writes = 0;
    cache.addReceipt("some", receipt("older", 10));
    assert.equal(writes, 1);
    const stored = new PersistentCache(storage).getFeed("some", 60_000)!;
    assert.deepEqual([stored.isDone, stored.until], [false, oldest]);
  }

  const { storage } = memoryStorage();
  let writes = 0;
  const counting: StorageLike = {
    ...storage,
    setItem: (key, value) => {
      writes++;
      storage.setItem(key, value);
    },
  };
  const cache = new PersistentCache(counting);
  cache.setFeed("some", { receipts: fullPage(), isDone: false, relays: [] });
  writes = 0;
  cache.addReceipt("some", receipt("newer", oldest + 1));
  assert.equal(writes, 1);
  assert.ok(new PersistentCache(storage).getFeed("some", 60_000)!.receipts.some(({ id }) => id === "newer"));
});

test("setProfiles writes once for 20 entries, skips empty input, and survives QuotaExceededError", () => {
  const { storage } = memoryStorage();
  let writes = 0;
  const counting: StorageLike = {
    ...storage,
    setItem: (key, value) => {
      writes++;
      storage.setItem(key, value);
    },
  };
  const now = Date.now();
  const entries = Array.from({ length: 20 }, (_, index): [string, Parameters<PersistentCache["setProfile"]>[1]] => [
    `pk${index}`,
    {
      profile: { id: `e${index}`, createdAt: 1000 + index, value: { name: `User ${index}` } },
      thorough: index % 2 === 0,
      cachedAt: now + index,
    },
  ]);

  const cache = new PersistentCache(counting);
  cache.setProfiles([]);
  assert.equal(writes, 0);

  cache.setProfiles(entries);
  assert.equal(writes, 1);
  const reader = new PersistentCache(storage);
  for (let index = 0; index < 20; index++) {
    assert.equal(reader.getProfile(`pk${index}`)?.profile?.value.name, `User ${index}`);
    assert.equal(reader.getProfile(`pk${index}`)?.thorough, index % 2 === 0);
  }

  // QuotaExceededError trims entries in half and retries once.
  let failedOnce = false;
  let saved = "";
  const quotaStorage: StorageLike = {
    getItem: () => null,
    setItem: (_key, value) => {
      if (!failedOnce) {
        failedOnce = true;
        throw new Error("QuotaExceededError");
      }
      saved = value;
    },
    removeItem: () => {},
  };
  const quotaCache = new PersistentCache(quotaStorage);
  quotaCache.setProfiles(entries);
  assert.equal(Object.keys(JSON.parse(saved)).length, 10);
});
