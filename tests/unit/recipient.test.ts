import assert from "node:assert/strict";
import { test } from "node:test";
import { naddrEncode, neventEncode, noteEncode } from "nostr-tools/nip19";
import { PersistentCache } from "../../src/cache.ts";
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
  cache?: PersistentCache;
}

function lookUp({ target, relays = {}, configured = [], event, known, preferRelays, cache }: Setup) {
  const { client, requests } = fakeClient(relays);
  const profiles = new ProfileStore(client, cache);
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
  return { recipient, profiles, requests, askedFor, listRequests, abort, pubkeys, settled };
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

test("asks for no relay list that is known already", async () => {
  const { recipient, listRequests, settled } = lookUp({ target: nevent, known: listOf(alice, HOME), relays: published });
  await settled;
  assert.equal(recipient.event?.id, post.id);
  assert.deepEqual(listRequests(), []);
});


test("asks for no relay list that was saved on an earlier visit", async () => {
  const cache = new PersistentCache(undefined);
  const { id, created_at: createdAt, tags } = listOf(alice, HOME);
  cache.setProfile(alice.pubkey, { list: { id, createdAt, tags }, thorough: true, cachedAt: Date.now() });
  const { recipient, listRequests, settled } = lookUp({ target: nevent, cache, relays: published });
  await settled;
  assert.equal(recipient.event?.id, post.id);
  assert.deepEqual(listRequests(), []);
});

test("keeps a relay list that it had to ask for in memory, and doesn't save it alone", async () => {
  const cache = new PersistentCache(undefined);
  // The profile was looked up a moment ago, so only the search for the post asks for the list.
  const saved = { id: profile.id, createdAt: profile.created_at, value: { name: "Alice" } };
  cache.setProfile(alice.pubkey, { profile: saved, thorough: true, cachedAt: Date.now() });
  const list = listOf(alice, HOME);
  const { profiles, settled } = lookUp({
    target: nevent,
    cache,
    relays: { [PROFILES]: { events: [list] }, [HOME]: { events: [post] } },
  });
  assert.equal(await settled, "noAddress");
  assert.equal(profiles.relayList(alice.pubkey)?.id, list.id);
  assert.equal(cache.getProfile(alice.pubkey)?.list, undefined);
});

test("takes the newest article, although an outdated relay list leads to an older version", async () => {
  const article = (created_at: number) => sign(alice, { kind: 30023, created_at, tags: [["d", "post"]] });
  const older = article(1000);
  const newer = article(2000);
  const { recipient, settled } = lookUp({
    target: naddrEncode({ kind: 30023, pubkey: alice.pubkey, identifier: "post" }),
    known: listOf(alice, OLD_HOME, 1000),
    relays: {
      [PROFILES]: { events: [profile, listOf(alice, HOME, 2000)] },
      [OLD_HOME]: { events: [older] },
      [HOME]: { events: [newer] },
    },
  });
  await settled;
  assert.equal(recipient.event?.id, newer.id);
});
