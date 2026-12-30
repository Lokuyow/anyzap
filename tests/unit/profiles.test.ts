import assert from "node:assert/strict";
import { test } from "node:test";
import { PROFILE_RELAYS } from "../../src/config.ts";
import { parseProfile, ProfileStore, readRelays, supersedes, writeRelays } from "../../src/profiles.ts";
import type { NostrEvent } from "../../src/types.ts";
import { person, profileEvent, sign } from "../fixtures.ts";
import { fakeClient } from "./fake-client.ts";

const [fast, slow] = PROFILE_RELAYS as [string, string];

test("shows the first profile at once and swaps it when only a slow relay has the newest", async () => {
  const alice = person();
  const { client } = fakeClient({
    [fast]: { events: [profileEvent(alice, { name: "old" }, 1000)] },
    [slow]: { events: [profileEvent(alice, { name: "new" }, 2000)], delayMs: 700 },
  });
  const store = new ProfileStore(client);
  const seen: string[] = [];
  store.watch(alice.pubkey, ({ name }) => seen.push(name));

  const loaded = store.load(alice.pubkey, []);
  await new Promise((resolve) => setTimeout(resolve, 300));
  assert.deepEqual(seen, ["old"]);

  await loaded;
  assert.deepEqual(seen, ["old", "new"]);
  assert.equal(store.get(alice.pubkey)?.name, "new");
});

test("an older version that arrives later never replaces a newer one", async () => {
  const alice = person();
  const { client } = fakeClient({
    [fast]: { events: [profileEvent(alice, { name: "new" }, 2000)] },
    [slow]: { events: [profileEvent(alice, { name: "old" }, 1000)], delayMs: 50 },
  });
  const store = new ProfileStore(client);
  const seen: string[] = [];
  store.watch(alice.pubkey, ({ name }) => seen.push(name));
  await store.load(alice.pubkey, []);
  assert.deepEqual(seen, ["new"]);
});

test("asks the author's own write relays, and waits for them", async () => {
  const alice = person();
  const home = "wss://home.example.com";
  const relayList = sign(alice, { kind: 10002, tags: [["r", home, "write"], ["r", "wss://inbox.example.com", "read"]] });
  const { client, requests } = fakeClient({
    [fast]: { events: [profileEvent(alice, { name: "old" }, 1000), relayList] },
    [home]: { events: [profileEvent(alice, { name: "new" }, 2000)], delayMs: 400 },
  });
  const store = new ProfileStore(client);
  await store.load(alice.pubkey, []);
  assert.equal(store.get(alice.pubkey)?.name, "new");
  assert.equal(requests.filter(({ relay }) => relay === home).length, 1);
  assert.ok(!requests.some(({ relay }) => relay.includes("inbox")));
});

test("looks up several people in one request, and doesn't repeat it for a while", async () => {
  const people = [person(), person(), person()];
  const { client, requests } = fakeClient({ [fast]: { events: people.map((one) => profileEvent(one, { name: "x" })) } });
  const store = new ProfileStore(client);
  await Promise.all(people.map(({ pubkey }) => store.load(pubkey, [])));
  assert.equal(requests.filter(({ relay }) => relay === fast).length, 1);
  await store.load(people[0]!.pubkey, []);
  assert.equal(requests.filter(({ relay }) => relay === fast).length, 1);
  await store.load(people[0]!.pubkey, [], { force: true });
  assert.equal(requests.filter(({ relay }) => relay === fast).length, 2);
});

test("cuts a name that is too long, but no emoji in it", () => {
  const nameOf = (name: string) => parseProfile(profileEvent(person(), { name })).name!;
  assert.equal(nameOf(" two\n\nlines "), "two lines");
  assert.equal(nameOf("⚡".repeat(200)), "⚡".repeat(200));
  assert.equal(nameOf("🎄".repeat(200)), "🎄".repeat(200));
  assert.equal(nameOf("🎄".repeat(5000)), `${"🎄".repeat(199)}…`);
});

test("on the same date the lowest id wins (NIP-01)", () => {
  const event = (id: string, created_at: number) => ({ ...profileEvent(person(), {}), id, created_at });
  assert.equal(supersedes(event("aa", 5), event("bb", 5)), true);
  assert.equal(supersedes(event("bb", 5), event("aa", 5)), false);
  assert.equal(supersedes(event("aa", 4), event("bb", 5)), false);
});

test("takes only public wss relays from a relay list, and not too many", () => {
  const urls = ["wss://a.example.com/", "wss://a.example.com", "ws://plain.example.com", "wss://localhost:7777", "wss://192.168.0.2", "nonsense"];
  const more = Array.from({ length: 20 }, (_, index) => `wss://r${index}.example.com`);
  const list = sign(person(), { kind: 10002, tags: [...urls, ...more].map((url) => ["r", url]) });
  const relays = writeRelays(list);
  assert.equal(relays[0], "wss://a.example.com");
  assert.equal(relays[1], "wss://r0.example.com");
  assert.equal(relays.length, 5);
});

test("tells of the relay list, and of a newer one that only the author's own relay has", async () => {
  const alice = person();
  const list = (relay: string, created_at: number) =>
    sign(alice, { kind: 10002, created_at, tags: [["r", relay], ["r", "wss://home.example.com", "write"]] });
  const { client } = fakeClient({
    [fast]: { events: [list("wss://b.example.com", 2000)] },
    [slow]: { events: [list("wss://a.example.com", 1000)], delayMs: 30 },
    "wss://home.example.com": { events: [list("wss://c.example.com", 3000)] },
  });
  const store = new ProfileStore(client);
  const seen: string[][] = [];
  const unwatch = store.watchRelayList(alice.pubkey, (event) => seen.push(readRelays(event)));
  await store.load(alice.pubkey, []);
  assert.deepEqual(seen, [["wss://b.example.com"], ["wss://c.example.com"]]);
  unwatch();
  // Whoever asks later hears of the newest at once.
  store.watchRelayList(alice.pubkey, (event) => seen.push(readRelays(event)));
  assert.equal(seen.length, 3);
});

test("reads a list as NIP-65 says: without a mark it is for both", () => {
  const tags = [["r", "wss://both.example.com"], ["r", "wss://in.example.com", "read"], ["r", "wss://out.example.com", "write"]];
  const list = sign(person(), { kind: 10002, tags });
  assert.deepEqual(readRelays(list), ["wss://both.example.com", "wss://in.example.com"]);
  assert.deepEqual(writeRelays(list), ["wss://both.example.com", "wss://out.example.com"]);
  const many = Array.from({ length: 20 }, (_, index) => ["r", `wss://r${index}.example.com`]);
  assert.equal(readRelays(sign(person(), { kind: 10002, tags: many })).length, 4);
});

test("fast lookup skips write relays once kind 0 is found, settles early, and falls back when missing", async () => {
  const alice = person();
  const bob = person();
  const aliceHome = "wss://alice-home.example.com";
  const bobHome = "wss://bob-home.example.com";
  const { client, requests } = fakeClient({
    [fast]: {
      events: [
        profileEvent(alice, { name: "Alice" }, 1000),
        sign(alice, { kind: 10002, tags: [["r", aliceHome, "write"]] }),
        sign(bob, { kind: 10002, tags: [["r", bobHome, "write"]] }),
      ],
    },
    [slow]: { events: [profileEvent(alice, { name: "Alice newer" }, 2000)], delayMs: 1200 },
    [aliceHome]: { events: [profileEvent(alice, { name: "Alice home" }, 3000)] },
    [bobHome]: { events: [profileEvent(bob, { name: "Bob home" }, 1000)] },
  });
  const store = new ProfileStore(client);
  const startedAt = Date.now();
  await store.load(alice.pubkey, [], { fast: true });
  assert.ok(Date.now() - startedAt < 900);
  assert.equal(store.get(alice.pubkey)?.name, "Alice");
  assert.ok(!requests.some(({ relay }) => relay === aliceHome));

  // Missing kind 0 still falls back to write relays even with fast: true.
  await store.load(bob.pubkey, [], { fast: true });
  assert.equal(store.get(bob.pubkey)?.name, "Bob home");
  assert.ok(requests.some(({ relay }) => relay === bobHome));
});

test("preferRelays stops at passed relays for fast lookups and falls back when missing or thorough", async () => {
  const alice = person();
  const bob = person();
  const own = "wss://own.example.com";
  const { client, requests } = fakeClient({
    [own]: { events: [profileEvent(alice, { name: "Alice own" }, 1000)] },
    [fast]: { events: [profileEvent(alice, { name: "Alice newer" }, 2000), profileEvent(bob, { name: "Bob profile" }, 1000)] },
  });
  const store = new ProfileStore(client);

  await store.load(alice.pubkey, [own], { fast: true, preferRelays: true });
  assert.equal(store.get(alice.pubkey)?.name, "Alice own");
  assert.ok(!requests.some(({ relay }) => PROFILE_RELAYS.includes(relay)));

  await store.load(bob.pubkey, [own], { fast: true, preferRelays: true });
  assert.equal(store.get(bob.pubkey)?.name, "Bob profile");
  assert.ok(requests.some(({ relay }) => relay === fast));

  await store.load(alice.pubkey, [own], { force: true, preferRelays: true });
  assert.equal(store.get(alice.pubkey)?.name, "Alice newer");
});

test("hydrates cached profiles and relay lists across ProfileStore instances", async () => {
  const { PersistentCache } = await import("../../src/cache.ts");
  const data = new Map<string, string>();
  const storage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
  };
  const alice = person();
  const list = sign(alice, { kind: 10002, tags: [["r", "wss://in.test", "read"]] });
  const first = fakeClient({ [fast]: { events: [profileEvent(alice, { name: "Alice" }, 1000), list] } });
  const store1 = new ProfileStore(first.client, new PersistentCache(storage));
  await store1.load(alice.pubkey, []);

  const second = fakeClient({});
  const store2 = new ProfileStore(second.client, new PersistentCache(storage));
  const seenLists: string[][] = [];
  store2.watchRelayList(alice.pubkey, (event) => seenLists.push(readRelays(event)));
  assert.equal(store2.get(alice.pubkey)?.name, "Alice");
  assert.deepEqual(seenLists, [["wss://in.test"]]);
  await store2.load(alice.pubkey, []);
  assert.equal(second.requests.length, 0);
});

test("accepts a verified externally supplied profile and rejects invalid or wrong-kind events", async () => {
  const alice = person();
  const { client } = fakeClient({
    [fast]: { events: [profileEvent(alice, { name: "fresh" }, 3000)] },
  });
  const store = new ProfileStore(client);
  assert.equal(store.offer(profileEvent(alice, { name: "cached", lud16: "cached@wallet.test" }, 1000)), true);
  assert.equal(store.get(alice.pubkey)?.name, "cached");
  // Older valid profile does not replace the cached one.
  assert.equal(store.offer(profileEvent(alice, { name: "older" }, 500)), true);
  assert.equal(store.get(alice.pubkey)?.name, "cached");
  // Tampered, wrong-kind, and malformed events are rejected.
  const tampered = { ...profileEvent(alice, { name: "fake" }, 2000), content: JSON.stringify({ name: "tampered" }) };
  assert.equal(store.offer(tampered), false);
  assert.equal(store.offer(sign(alice, { kind: 1, content: "not a profile" })), false);
  assert.equal(store.offer({} as never), false);
  assert.equal(store.get(alice.pubkey)?.name, "cached");
  // A newer event from a relay supersedes the supplied profile.
  await store.load(alice.pubkey, [], { force: true });
  assert.equal(store.get(alice.pubkey)?.name, "fresh");
});

test("the newer one wins between a cached profile and one that the page supplies", async () => {
  const { PersistentCache } = await import("../../src/cache.ts");
  const data = new Map<string, string>();
  const storage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
  };
  const alice = person();
  const { client } = fakeClient({ [fast]: { events: [profileEvent(alice, { name: "cached" }, 2000)] } });
  await new ProfileStore(client, new PersistentCache(storage)).load(alice.pubkey);
  for (const [created_at, expected] of [[1000, "cached"], [3000, "supplied"]] as const) {
    const store = new ProfileStore(client, new PersistentCache(storage));
    store.offer(profileEvent(alice, { name: "supplied" }, created_at));
    assert.equal(store.get(alice.pubkey)?.name, expected);
  }
});

test("a saved profile gets no newer when no relay sends it", async () => {
  const { PersistentCache } = await import("../../src/cache.ts");
  const alice = person();
  const cachedAt = Date.now() - 60_000;
  const saved = { profile: { id: "aa", createdAt: 1000, value: { name: "Saved" } }, thorough: true, cachedAt };
  const answers: Array<[Record<string, { events: NostrEvent[] }>, boolean]> = [
    [{}, false],
    // An answer without the profile is no better than none.
    [{ [fast]: { events: [] } }, false],
    [{ [fast]: { events: [profileEvent(alice, { name: "Older" }, 500)] } }, true],
  ];
  for (const [relays, isFound] of answers) {
    const cache = new PersistentCache(undefined);
    cache.setProfile(alice.pubkey, saved);
    const store = new ProfileStore(fakeClient(relays).client, cache);
    assert.equal(await store.load(alice.pubkey, [], { force: true }), isFound);
    // It can be shown all the same.
    assert.equal(store.get(alice.pubkey)?.name, "Saved");
    assert.equal(cache.getProfile(alice.pubkey)!.cachedAt > cachedAt, isFound);
  }
});

test("doesn't ask again at once for a profile that no relay has", async () => {
  const alice = person();
  const { client, requests } = fakeClient({ [fast]: { events: [] } });
  const store = new ProfileStore(client);
  assert.equal(await store.load(alice.pubkey), false);
  const count = requests.length;
  assert.equal(await store.load(alice.pubkey), false);
  assert.equal(await store.load(alice.pubkey, [], { fast: true }), false);
  assert.equal(requests.length, count);
  assert.equal(await store.load(alice.pubkey, [], { force: true }), false);
  assert.ok(requests.length > count);
});

test("saves a profile as it arrives, though another relay keeps the lookup going", async () => {
  const { PersistentCache } = await import("../../src/cache.ts");
  const alice = person();
  const cache = new PersistentCache(undefined);
  const { client } = fakeClient({
    [fast]: { events: [profileEvent(alice, { name: "Alice" }, 1000)] },
    [PROFILE_RELAYS[1]!]: { events: [], delayMs: 1000 },
  });
  let isDone = false;
  const loading = new ProfileStore(client, cache).load(alice.pubkey).then(() => (isDone = true));
  await new Promise((resolve) => setTimeout(resolve, 400));
  assert.equal(isDone, false);
  assert.equal(cache.getProfile(alice.pubkey)?.profile?.value.name, "Alice");
  assert.equal(cache.getProfile(alice.pubkey)?.thorough, false);
  await loading;
  assert.equal(cache.getProfile(alice.pubkey)?.thorough, true);
});

test("saves everyone of a batch, and copes with a storage that refuses to save", async () => {
  const { PersistentCache } = await import("../../src/cache.ts");
  const people = Array.from({ length: 20 }, () => person());
  const events = people.map((one, index) => profileEvent(one, { name: `name ${index}` }, 1000));
  const data = new Map<string, string>();
  const storage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
  };
  const refusing = {
    ...storage,
    setItem: () => {
      throw new Error("QuotaExceededError");
    },
  };

  for (const target of [storage, refusing]) {
    const { client } = fakeClient({ [fast]: { events } });
    const store = new ProfileStore(client, new PersistentCache(target));
    const found = await Promise.all(people.map(({ pubkey }) => store.load(pubkey)));
    assert.ok(found.every(Boolean));
    assert.ok(people.every(({ pubkey }, index) => store.get(pubkey)?.name === `name ${index}`));
  }
  const reader = new PersistentCache(storage);
  people.forEach(({ pubkey }, index) => {
    const entry = reader.getProfile(pubkey);
    assert.equal(entry?.profile?.value.name, `name ${index}`);
    assert.equal(entry?.thorough, true);
  });
});

test("writes a batch of profiles at once, early and again when a slow relay is done", async () => {
  const { PersistentCache } = await import("../../src/cache.ts");
  const people = Array.from({ length: 20 }, () => person());
  const events = people.map((one, index) => profileEvent(one, { name: `name ${index}` }, 1000));
  const cases: Array<[Record<string, { events: NostrEvent[]; delayMs?: number }>, number]> = [
    [{ [fast]: { events } }, 1],
    // What has arrived is saved while the other relay is still waited for.
    [{ [fast]: { events }, [slow]: { events: [], delayMs: 250 } }, 2],
  ];

  for (const [relays, expected] of cases) {
    const data = new Map<string, string>();
    let writes = 0;
    const storage = {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => {
        writes++;
        data.set(key, value);
      },
      removeItem: (key: string) => void data.delete(key),
    };
    const store = new ProfileStore(fakeClient(relays).client, new PersistentCache(storage));
    await Promise.all(people.map(({ pubkey }) => store.load(pubkey)));
    assert.equal(writes, expected);

    const reader = new PersistentCache(storage);
    people.forEach(({ pubkey }, index) => {
      const entry = reader.getProfile(pubkey);
      assert.equal(entry?.profile?.value.name, `name ${index}`);
      assert.equal(entry?.thorough, true);
    });
  }
});

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
/** Long enough for a batch to have sent its requests. */
const STARTED_MS = 120;

test("a forced lookup joins one that hasn't asked any relay yet", async () => {
  const alice = person();
  const { client, requests } = fakeClient({ [fast]: { events: [profileEvent(alice, { name: "Alice" })] } });
  const store = new ProfileStore(client);
  const found = await Promise.all([store.load(alice.pubkey), store.load(alice.pubkey, [], { force: true })]);
  assert.deepEqual(found, [true, true]);
  assert.equal(requests.length, PROFILE_RELAYS.length);
});

test("forced lookups that wait for a running one ask the relays again only once between them", async () => {
  const alice = person();
  const { client, requests } = fakeClient({ [fast]: { events: [profileEvent(alice, { name: "Alice" })], delayMs: 300 } });
  const store = new ProfileStore(client);
  const first = store.load(alice.pubkey);
  await sleep(STARTED_MS);
  // Such as a dialog that is opened, closed and opened again while a relay is slow.
  const forced = [1, 2, 3].map(() => store.load(alice.pubkey, [], { force: true }));
  assert.deepEqual(await Promise.all([first, ...forced]), [true, true, true, true]);
  assert.equal(requests.length, 2 * PROFILE_RELAYS.length);
});

test("a forced lookup after the requests were sent still finds what was published since", async () => {
  const alice = person();
  const events = [profileEvent(alice, { name: "old" }, 1000)];
  const relays = { [fast]: { events }, [slow]: { events: [], delayMs: 400 } };
  const store = new ProfileStore(fakeClient(relays).client);
  const first = store.load(alice.pubkey);
  await sleep(STARTED_MS);
  events.push(profileEvent(alice, { name: "new" }, 2000));
  await store.load(alice.pubkey, [], { force: true });
  assert.equal(store.get(alice.pubkey)?.name, "new");
  await first;
});

for (const isFast of [true, false]) {
  const kind = isFast ? "fast" : "thorough";
  const extra = "wss://extra.example.com";

  test(`a ${kind} lookup that joins before the requests go out adds its relays`, async () => {
    const alice = person();
    const { client } = fakeClient({ [extra]: { events: [profileEvent(alice, { name: "Alice" })] } });
    const store = new ProfileStore(client);
    const first = store.load(alice.pubkey, [], { fast: isFast });
    assert.equal(await store.load(alice.pubkey, [extra], { fast: isFast }), true);
    assert.equal(await first, true);
    assert.equal(store.get(alice.pubkey)?.name, "Alice");
  });

  test(`a ${kind} lookup with another relay asks it, though one is already running`, async () => {
    const alice = person();
    const { client } = fakeClient({
      [fast]: { events: [], delayMs: 300 },
      [extra]: { events: [profileEvent(alice, { name: "Alice" })] },
    });
    const store = new ProfileStore(client);
    const first = store.load(alice.pubkey, [], { fast: isFast });
    await sleep(STARTED_MS);
    assert.equal(await store.load(alice.pubkey, [extra], { fast: isFast }), true);
    assert.equal(await first, false);
    assert.equal(store.get(alice.pubkey)?.name, "Alice");
  });

  test(`a ${kind} lookup shares a running one that asks its relays already`, async () => {
    const alice = person();
    const { client, requests } = fakeClient({ [extra]: { events: [profileEvent(alice, { name: "Alice" })], delayMs: 300 } });
    const store = new ProfileStore(client);
    const first = store.load(alice.pubkey, [extra], { fast: isFast });
    await sleep(STARTED_MS);
    // The same relay written another way, and one that is always asked.
    assert.equal(store.load(alice.pubkey, [`${extra}/`, fast], { fast: isFast }), first);
    await first;
    assert.equal(requests.length, PROFILE_RELAYS.length + 1);
  });
}

test("a thorough lookup during a fast one asks the write relays all the same", async () => {
  const alice = person();
  const home = "wss://home.example.com";
  const relayList = sign(alice, { kind: 10002, tags: [["r", home, "write"]] });
  const { client } = fakeClient({
    [fast]: { events: [profileEvent(alice, { name: "old" }, 1000), relayList] },
    [slow]: { events: [], delayMs: 600 },
    [home]: { events: [profileEvent(alice, { name: "new" }, 2000)] },
  });
  const store = new ProfileStore(client);
  const first = store.load(alice.pubkey, [], { fast: true });
  await sleep(STARTED_MS);
  assert.equal(await store.load(alice.pubkey), true);
  assert.equal(store.get(alice.pubkey)?.name, "new");
  await first;
});

test("a relay list known from before is used though no relay sends it again", async () => {
  const alice = person();
  const home = "wss://home.example.com";
  const { client } = fakeClient({ [fast]: { events: [] }, [home]: { events: [profileEvent(alice, { name: "home" })] } });
  const store = new ProfileStore(client);
  store.offer(sign(alice, { kind: 10002, tags: [["r", home, "write"]] }));
  assert.equal(await store.load(alice.pubkey), true);
  assert.equal(store.get(alice.pubkey)?.name, "home");
});

test("a thorough lookup during a slow started fast batch runs in parallel", async () => {
  const alice = person();
  const home = "wss://home.example.com";
  const relayList = sign(alice, { kind: 10002, tags: [["r", home, "write"]] });
  const { client } = fakeClient({
    [fast]: { events: [profileEvent(alice, { name: "old" }, 1000), relayList], delayMs: 500 },
    [slow]: { events: [], delayMs: 500 },
    [home]: { events: [profileEvent(alice, { name: "new" }, 2000)] },
  });
  const store = new ProfileStore(client);
  const first = store.load(alice.pubkey, [], { fast: true });
  await sleep(STARTED_MS);
  const startedAt = Date.now();
  assert.equal(await store.load(alice.pubkey), true);
  const elapsed = Date.now() - startedAt;
  assert.ok(elapsed < 750, `expected parallel thorough lookup < 750ms, got ${elapsed}ms`);
  assert.equal(store.get(alice.pubkey)?.name, "new");
  await first;
});

test("a burst of forced lookups during a slow started thorough batch runs in parallel as one batch", async () => {
  const alice = person();
  const { client, requests } = fakeClient({
    [fast]: { events: [profileEvent(alice, { name: "Alice" }, 1000)], delayMs: 500 },
    [slow]: { events: [], delayMs: 500 },
  });
  const store = new ProfileStore(client);
  const first = store.load(alice.pubkey);
  await sleep(STARTED_MS);
  const startedAt = Date.now();
  const forced = [1, 2, 3].map(() => store.load(alice.pubkey, [], { force: true }));
  assert.deepEqual(await Promise.all([first, ...forced]), [true, true, true, true]);
  const elapsed = Date.now() - startedAt;
  assert.ok(elapsed < 800, `expected parallel forced burst < 800ms, got ${elapsed}ms`);
  assert.equal(requests.length, 2 * PROFILE_RELAYS.length);
});

test("a known relay list schedules write relays in parallel with slow PROFILE_RELAYS, while fast still skips them once kind 0 is found", async () => {
  const alice = person();
  const bob = person();
  const aliceHome = "wss://alice-home.example.com";
  const bobHome = "wss://bob-home.example.com";
  const { client, requests } = fakeClient({
    [fast]: { events: [profileEvent(bob, { name: "Bob" }, 1000)], delayMs: 600 },
    [slow]: { events: [], delayMs: 600 },
    [aliceHome]: { events: [profileEvent(alice, { name: "Alice home" }, 1000)], delayMs: 400 },
    [bobHome]: { events: [profileEvent(bob, { name: "Bob home" }, 2000)] },
  });
  const store = new ProfileStore(client);
  store.offer(sign(alice, { kind: 10002, tags: [["r", aliceHome, "write"]] }));
  const startedAt = Date.now();
  assert.equal(await store.load(alice.pubkey), true);
  const elapsed = Date.now() - startedAt;
  assert.ok(elapsed < 850, `expected early write relay scheduling < 850ms, got ${elapsed}ms`);
  assert.equal(store.get(alice.pubkey)?.name, "Alice home");
  assert.equal(requests.filter(({ relay }) => relay === aliceHome).length, 1);

  store.offer(sign(bob, { kind: 10002, tags: [["r", bobHome, "write"]] }));
  store.offer(profileEvent(bob, { name: "Bob cached" }, 500));
  assert.equal(await store.load(bob.pubkey, [], { fast: true, force: true }), true);
  assert.ok(!requests.some(({ relay }) => relay === bobHome));
});

test("a started fast preferRelays batch does not swallow a lookup needing a relay outside batch.relays", async () => {
  const alice = person();
  const own = "wss://own.example.com";
  const { client, requests } = fakeClient({
    [own]: { events: [profileEvent(alice, { name: "own" }, 1000)], delayMs: 500 },
    [fast]: { events: [profileEvent(alice, { name: "pub" }, 2000)] },
  });
  const store = new ProfileStore(client);
  const first = store.load(alice.pubkey, [own], { fast: true, preferRelays: true });
  await sleep(STARTED_MS);
  assert.equal(await store.load(alice.pubkey, [fast], { fast: true }), true);
  assert.ok(requests.some(({ relay }) => relay === fast));
  assert.equal(store.get(alice.pubkey)?.name, "pub");
  await first;
});

test("a slower fast miss does not downgrade a fresh thorough miss", async () => {
  const alice = person();
  const own = "wss://own.example.com";
  const { client, requests } = fakeClient({
    [own]: { events: [], delayMs: 400 },
    [fast]: { events: [] },
  });
  const store = new ProfileStore(client);
  const first = store.load(alice.pubkey, [own], { fast: true, preferRelays: true });
  await sleep(STARTED_MS);
  // Thorough misses first while the started fast batch is still running.
  assert.equal(await store.load(alice.pubkey), false);
  assert.equal(await first, false);
  const count = requests.length;
  // A subsequent thorough lookup must still hit the cached thorough miss.
  assert.equal(await store.load(alice.pubkey), false);
  assert.equal(requests.length, count);
});

test("a lookup that ends after a newer one changes neither the profile nor what is saved", async () => {
  const { PersistentCache } = await import("../../src/cache.ts");
  const alice = person();
  const cache = new PersistentCache(undefined);
  const events = [profileEvent(alice, { name: "old" }, 1000)];
  const slowRelay = { events: [...events], delayMs: 500 };
  const relays = { [fast]: { events }, [slow]: slowRelay };
  const store = new ProfileStore(fakeClient(relays).client, cache);
  const first = store.load(alice.pubkey, [], { fast: true });
  await sleep(STARTED_MS);
  events.push(profileEvent(alice, { name: "new" }, 2000));
  slowRelay.delayMs = 0;
  await store.load(alice.pubkey, [], { force: true });
  await first;
  assert.equal(store.get(alice.pubkey)?.name, "new");
  assert.equal(cache.getProfile(alice.pubkey)?.profile?.value.name, "new");
  assert.equal(cache.getProfile(alice.pubkey)?.thorough, true);
});
