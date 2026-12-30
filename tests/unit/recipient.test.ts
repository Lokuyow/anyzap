import assert from "node:assert/strict";
import { test } from "node:test";
import { neventEncode, noteEncode } from "nostr-tools/nip19";
import { DEFAULT_RELAYS, PROFILE_RELAYS } from "../../src/config.ts";
import { ProfileStore } from "../../src/profiles.ts";
import { Recipient } from "../../src/recipient.ts";
import { resolveTarget } from "../../src/target.ts";
import type { NostrEvent } from "../../src/types.ts";
import { person, profileEvent, sign, type Person } from "../fixtures.ts";
import { fakeClient, type FakeRelay } from "./fake-client.ts";

const [PROFILES, SLOW_PROFILES] = PROFILE_RELAYS as [string, string];
const [DEFAULT] = DEFAULT_RELAYS as [string];
const HOME = "wss://home.example.com";
const OLD_HOME = "wss://old-home.example.com";
const OWN = "wss://own.example.com";

const alice = person();
/** Has no Lightning address, so that no wallet is asked over the network. */
const profile = profileEvent(alice, { name: "Alice" });
const post = sign(alice, { kind: 1, content: "Only where Alice writes" });
const nevent = neventEncode({ id: post.id, author: alice.pubkey });
const listOf = (by: Person, relay: string, created_at?: number) =>
  sign(by, { kind: 10002, tags: [["r", relay, "write"]], created_at });
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

interface Setup {
  target: string;
  relays?: Record<string, FakeRelay>;
  configured?: string[];
  event?: NostrEvent;
  /** A relay list that the page already knows. */
  known?: NostrEvent;
  preferRelays?: boolean;
}

function lookUp({ target, relays = {}, configured = [], event, known, preferRelays }: Setup) {
  const { client, requests } = fakeClient(relays);
  const profiles = new ProfileStore(client);
  if (known) profiles.offer(known);
  const abort = new AbortController();
  const pubkeys: string[] = [];
  const recipient = new Recipient({
    client,
    profiles,
    target: resolveTarget(target),
    event,
    relays: configured,
    force: false,
    fast: preferRelays,
    preferRelays,
    signal: abort.signal,
    listener: { onPubkey: (pubkey) => pubkeys.push(pubkey), onProvider: () => {} },
  });
  const settled = recipient.settled().then(
    () => undefined,
    (error: { code?: string }) => error.code,
  );
  const askedFor = (id: string) => requests.filter(({ filter }) => filter.ids?.includes(id)).map(({ relay }) => relay);
  /** The look-ups of a relay list alone. Those for profiles ask for kind 0 along with it. */
  const listRequests = () => requests.filter(({ filter }) => filter.kinds?.length === 1 && filter.kinds[0] === 10002);
  return { recipient, requests, askedFor, listRequests, abort, pubkeys, settled };
}

const published = { [PROFILES]: { events: [profile, listOf(alice, HOME)] }, [HOME]: { events: [post] } };

test("finds a post that is only on the relays that the nevent's author writes to", async () => {
  const { recipient, pubkeys, settled } = lookUp({ target: nevent, relays: published });
  assert.equal(await settled, "noAddress");
  assert.equal(recipient.event?.id, post.id);
  assert.deepEqual(pubkeys, [alice.pubkey]);
});

test("finds the post although the known relay list is out of date", async () => {
  const { recipient, settled } = lookUp({
    target: nevent,
    known: listOf(alice, OLD_HOME, 1000),
    relays: { ...published, [OLD_HOME]: { events: [] } },
  });
  await settled;
  assert.equal(recipient.event?.id, post.id);
});

test("never takes the author that an nevent names without the signed post", async () => {
  const { pubkeys, settled } = lookUp({ target: nevent, relays: { [PROFILES]: { events: [profile] } } });
  assert.equal(await settled, "noPost");
  assert.deepEqual(pubkeys, []);

  // Somebody else can be named as the author, and writes to the relay that has the post.
  const mallory = person();
  const wrong = lookUp({
    target: neventEncode({ id: post.id, author: mallory.pubkey }),
    relays: { ...published, [PROFILES]: { events: [profile, listOf(mallory, HOME)] } },
  });
  await wrong.settled;
  assert.deepEqual(wrong.pubkeys, [alice.pubkey]);
});

test("stays on the page's relays when they have the post and the profile", async () => {
  const { requests, settled } = lookUp({
    target: nevent,
    configured: [OWN],
    preferRelays: true,
    relays: { [OWN]: { events: [post, profile] } },
  });
  await settled;
  assert.deepEqual([...new Set(requests.map(({ relay }) => relay))], [OWN]);
});

test("doesn't ask for a post that the page supplies, unless it isn't the one that is zapped", async () => {
  const good = lookUp({ target: noteEncode(post.id), event: post, relays: { [PROFILES]: { events: [profile] } } });
  assert.equal(await good.settled, "noAddress");
  assert.deepEqual(good.askedFor(post.id), []);

  for (const event of [{ ...post, content: "Tampered" }, sign(alice, { kind: 1, content: "Another post" })]) {
    const bad = lookUp({ target: noteEncode(post.id), event });
    assert.equal(await bad.settled, "noPost");
    assert.deepEqual(bad.askedFor(post.id), DEFAULT_RELAYS);
  }
});

test("asks for nothing when it is closed before the target is known", async () => {
  const { requests, abort, settled } = lookUp({ target: nevent, relays: published });
  abort.abort();
  await settled;
  assert.deepEqual(requests, []);
});

test("asks no further relays when it is closed while it looks for the relay list", async () => {
  // The list is there at once, but another relay keeps the look-up going.
  const { requests, listRequests, abort, settled } = lookUp({
    target: nevent,
    relays: { ...published, [SLOW_PROFILES]: { events: [], delayMs: 1000 }, [DEFAULT]: { events: [] } },
  });
  while (listRequests().length === 0) await wait(10);
  await wait(50);
  abort.abort();
  await settled;
  await wait(50);
  assert.ok(!requests.some(({ relay }) => relay === HOME));
});

// The goal of issue #53. Remove `todo` once a known list is used.
test("asks for no relay list that is known already", async () => {
  const { recipient, listRequests, settled } = lookUp({ target: nevent, known: listOf(alice, HOME), relays: published });
  await settled;
  assert.equal(recipient.event?.id, post.id);
  assert.deepEqual(listRequests(), []);
});

test("uses a relay list hydrated from PersistentCache without asking for kind 10002 alone", async () => {
  const { PersistentCache } = await import("../../src/cache.ts");
  const data = new Map<string, string>();
  const storage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
  };
  const savedList = listOf(alice, HOME, 1000);
  const seedCache = new PersistentCache(storage);
  seedCache.setProfile(alice.pubkey, {
    list: { id: savedList.id, createdAt: savedList.created_at, tags: savedList.tags },
    thorough: true,
    cachedAt: Date.now(),
  });

  const { client, requests } = fakeClient(published);
  const profiles = new ProfileStore(client, new PersistentCache(storage));
  const recipient = new Recipient({
    client,
    profiles,
    target: resolveTarget(nevent),
    relays: [],
    force: false,
    signal: new AbortController().signal,
    listener: { onProvider: () => {} },
  });
  await recipient.settled().catch(() => {});
  assert.equal(recipient.event?.id, post.id);
  assert.deepEqual(
    requests.filter(({ filter }) => filter.kinds?.length === 1 && filter.kinds[0] === 10002),
    [],
  );
  // The hydrated entry has an empty signature, so it must stay usable without re-offering.
  assert.equal(profiles.relayList(alice.pubkey)?.sig, "");
});

test("offers a relay list fetched as a fallback into ProfileStore in memory only", async () => {
  const { PersistentCache } = await import("../../src/cache.ts");
  const cache = new PersistentCache(undefined);
  // Keep the profile fresh and thorough so profiles.load skips the network; only #findEvent fetches kind 10002.
  cache.setProfile(alice.pubkey, {
    profile: { id: profile.id, createdAt: profile.created_at, value: { name: "Alice" } },
    thorough: true,
    cachedAt: Date.now(),
  });
  const freshList = listOf(alice, HOME, 2000);
  const { client, requests } = fakeClient({
    [PROFILES]: { events: [freshList] },
    [HOME]: { events: [post] },
  });
  const profiles = new ProfileStore(client, cache);
  const recipient = new Recipient({
    client,
    profiles,
    target: resolveTarget(nevent),
    relays: [],
    force: false,
    signal: new AbortController().signal,
    listener: { onProvider: () => {} },
  });
  assert.equal(
    await recipient.settled().then(
      () => undefined,
      (error: { code?: string }) => error.code,
    ),
    "noAddress",
  );
  assert.equal(recipient.event?.id, post.id);
  assert.ok(requests.some(({ filter }) => filter.kinds?.length === 1 && filter.kinds[0] === 10002));
  assert.equal(profiles.relayList(alice.pubkey)?.id, freshList.id);
  assert.equal(profiles.relayList(alice.pubkey)?.sig, freshList.sig);
  assert.equal(cache.getProfile(alice.pubkey)?.list, undefined);
});
