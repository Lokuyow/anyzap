import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { naddrEncode, neventEncode, noteEncode, nprofileEncode, npubEncode } from "nostr-tools/nip19";
import type { Browser, Page } from "playwright";
import { DEFAULT_RELAYS, PROFILE_RELAYS } from "../../src/config.ts";
import { now, person, profileEvent, receipt, sign } from "../fixtures.ts";
import { launch, World, type TestRelay } from "./harness.ts";

const [DEFAULT] = DEFAULT_RELAYS as [string];
const PROFILES = "wss://purplepag.es";
const SLOW_PROFILES = "wss://directory.yabu.me";
const IN = "wss://in.test";
const BOTH = "wss://both.test";
const OUT = "wss://out.test";

const alice = person();
const bob = person();
const wallet = person();
const npub = npubEncode(alice.pubkey);
const post = sign(alice, { kind: 1, content: "Only on the relay that Alice writes to" });

let browser: Browser;
before(async () => {
  browser = await launch();
});
after(() => browser.close());

const zap = (msats: number, more: Partial<Parameters<typeof receipt>[0]> = {}) =>
  receipt({ wallet, sender: bob, recipient: alice.pubkey, msats, ...more });

const relayList = (tags: string[][], created_at = 1000) => sign(alice, { kind: 10002, tags, created_at });
const LIST = relayList([["r", IN, "read"], ["r", BOTH], ["r", OUT, "write"]]);

function world(list = [LIST], relays: Record<string, TestRelay> = {}) {
  return new World(wallet, {
    ...Object.fromEntries(DEFAULT_RELAYS.map((relay) => [relay, { events: [] as TestRelay["events"] }])),
    [PROFILES]: { events: [profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }), profileEvent(bob, { name: "Bob" }), ...list] },
    [IN]: { events: [] },
    [BOTH]: { events: [] },
    [OUT]: { events: [post] },
    ...relays,
  });
}

const button = (attributes = "", target = npub) =>
  `<button id="open" data-anyzap-target="${target}" ${attributes}>Open</button>`;

/** Sends a Zap and says where its receipt was requested. */
async function send(page: Page, w: World): Promise<string[]> {
  if (await page.locator("dialog").count() === 0) await page.locator("#open").click();
  const toForm = page.locator(".footer .zap-button");
  if (await toForm.isVisible()) await toForm.click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.locator(".send-view .zap-button").click();
  await page.locator(".invoice-view").waitFor();
  return w.orders.at(-1)!.request.tags.find(([name]) => name === "relays")!.slice(1);
}

const amounts = (page: Page) => page.locator(".dialog-list .amount .number").allInnerTexts();

test("asks for the receipt where the recipient reads, and sees it arrive there", async () => {
  const w = world();
  const page = await w.page(browser, button());
  assert.deepEqual(await send(page, w), [IN, BOTH, ...DEFAULT_RELAYS]);
  w.payLastOrder(IN);
  await page.getByText("Your Zap has arrived").waitFor();
  assert.deepEqual(await amounts(page), ["1"]);
});

test("shows what the usual relays have at once, and adds the rest when the relay list arrives", async () => {
  const shared = zap(5_000, { created_at: now() - 50 });
  const old = Array.from({ length: 45 }, (_, index) => zap(1_000_000 + index * 1000, { created_at: now() - 1000 - index * 100 }));
  const w = world([], {
    [SLOW_PROFILES]: { events: [LIST], delayMs: 1500 },
    [DEFAULT]: { events: [shared, ...old.filter((_, index) => index % 2)] },
    [IN]: { events: [shared, zap(7_000, { created_at: now() - 40 }), ...old.filter((_, index) => index % 2 === 0)] },
    [BOTH]: { events: [zap(9_000, { created_at: now() - 60, extraTags: [["e", post.id]] })] },
  });
  const page = await w.page(browser, button('data-anyzap-view="list"'));
  await page.locator("#open").click();
  await page.locator(".amount").getByText("1,001").waitFor();
  assert.equal(await page.locator(".amount").getByText(/^7$/).count(), 0);
  await page.locator(".amount").getByText(/^7$/).waitFor();
  await page.locator(".amount").getByText(/^9$/).waitFor();
  assert.deepEqual((await amounts(page)).slice(0, 4), ["7", "5", "9", "1,000"]);
  // The zapped post is where its author writes.
  await page.getByText("Only on the relay that Alice writes to").waitFor();
  for (let count = 0; count < 48; ) {
    await page.locator(".dialog-list .card").last().scrollIntoViewIfNeeded();
    await page.waitForTimeout(50);
    count = await page.locator(".dialog-list .card").count();
  }
  const shown = await amounts(page);
  assert.equal(new Set(shown).size, 48);
  assert.deepEqual(shown.slice(3), old.map((_, index) => (1000 + index).toLocaleString("en-US")));
});

test("uses the usual relays if the recipient names none to read from", async () => {
  const lists = {
    "no list": [],
    "only relays to write to": [relayList([["r", OUT, "write"]])],
    "only relays that aren't public": [relayList([["r", "wss://localhost:7777"], ["r", "ws://plain.test"]])],
  };
  for (const [name, list] of Object.entries(lists)) {
    const w = world(list);
    const page = await w.page(browser, button());
    assert.deepEqual(await send(page, w), DEFAULT_RELAYS, name);
    await page.context().close();
  }
});

test("uses the usual relays if the recipient's can't be reached, and soon if they are silent", async () => {
  for (const state of [{ down: true }, { silent: true }]) {
    const list = relayList([["r", IN, "read"], ["r", "wss://in2.test", "read"]]);
    const w = world([list], { [IN]: { events: [], ...state }, "wss://in2.test": { events: [], ...state } });
    const page = await w.page(browser, button());
    const startedAt = Date.now();
    assert.deepEqual(await send(page, w), DEFAULT_RELAYS);
    assert.ok(Date.now() - startedAt < 6000);
    w.payLastOrder(DEFAULT);
    await page.getByText("Your Zap has arrived").waitFor();
    await page.context().close();
  }
  // One that works is enough.
  const w = world([LIST], { [IN]: { events: [], down: true } });
  const page = await w.page(browser, button());
  assert.deepEqual(await send(page, w), [IN, BOTH, ...DEFAULT_RELAYS]);
});

test("waits for a newer relay list, as it does for a newer Lightning address", async () => {
  const w = world([LIST], {
    [SLOW_PROFILES]: { events: [relayList([["r", "wss://new.test"], ["r", DEFAULT]], 2000)], delayMs: 1500 },
    "wss://new.test": { events: [zap(3_000)] },
  });
  const page = await w.page(browser, button());
  // Pressed before the newer list is there.
  assert.deepEqual(await send(page, w), ["wss://new.test", ...DEFAULT_RELAYS]);
  w.payLastOrder("wss://new.test");
  await page.getByText("Your Zap has arrived").waitFor();
  await page.locator(".amount").getByText(/^3$/).waitFor();
});

test("uses only the relays that the page names, if it names any", async () => {
  const w = world([LIST], { "wss://own.test": { events: [zap(4_000, { created_at: now() - 60 })] }, [IN]: { events: [zap(6_000)] } });
  const page = await w.page(browser, button('data-anyzap-relays="wss://own.test"'));
  assert.deepEqual(await send(page, w), ["wss://own.test"]);
  w.payLastOrder("wss://own.test");
  await page.getByText("Your Zap has arrived").waitFor();
  await page.locator(".dialog-list .card").nth(1).waitFor();
  assert.deepEqual(await amounts(page), ["1", "4"]);
  assert.equal(w.connections[IN], undefined);
});

test("reads the relays of who gets the money, also for posts and pages", async () => {
  const other = sign(bob, { kind: 1, content: "By Bob, for Alice", tags: [["zap", alice.pubkey]] });
  const byAlice = sign(alice, { kind: 1, content: "By Alice" });
  const cases: Array<[string, string, string[][]]> = [
    ["the author", `target="${noteEncode(byAlice.id)}"`, [["e", byAlice.id]]],
    ["the receiver that a post names", `target="${noteEncode(other.id)}"`, [["e", other.id]]],
    ["who the page names", `target="page" to="${npub}"`, [["a", `39735:${alice.pubkey}:https://site.test`]]],
  ];
  for (const [name, attributes, extraTags] of cases) {
    const w = world([LIST], { [DEFAULT]: { events: [other, byAlice] }, [IN]: { events: [zap(6_000, { extraTags })] } });
    const page = await w.page(browser, `<any-zap ${attributes}></any-zap>`);
    await page.locator("any-zap .card").getByText("6 sats").waitFor().catch(() => assert.fail(name));
    await page.context().close();
  }
});

test("asks for profiles and relay lists on the relays for those, and not on the usual ones", async () => {
  const own = "wss://own.test";
  const hint = "wss://hint.test";
  const nevent = neventEncode({ id: post.id, author: alice.pubkey });
  // Alice writes to these two, which the browser learns from her relay list.
  const cases: Array<[string, string, string, string[]]> = [
    ["an account", npub, "", [BOTH, OUT]],
    ["a post that is only where its author writes", nevent, "", [BOTH, OUT]],
    ["a relay in the identifier", nprofileEncode({ pubkey: alice.pubkey, relays: [hint] }), "", [BOTH, OUT, hint]],
    ["relays that the page names", npub, `relays="${own}"`, [BOTH, OUT, own]],
  ];
  for (const [name, target, attributes, more] of cases) {
    const zaps = [zap(6_000, { extraTags: target === nevent ? [["e", post.id]] : [] })];
    const w = world([LIST], {
      ...Object.fromEntries(PROFILE_RELAYS.filter((relay) => relay !== PROFILES).map((relay) => [relay, { events: [] }])),
      [DEFAULT]: { events: zaps },
      [own]: { events: zaps },
      [hint]: { events: [] },
    });
    const page = await w.page(browser, `<any-zap target="${target}" ${attributes}></any-zap><any-zap target="${target}" ${attributes} show="row"></any-zap>`);
    // The senders in the page and in the dialog.
    await page.locator("any-zap .card").getByText("Bob").waitFor();
    await page.locator("any-zap .chip").waitFor();
    await page.locator("any-zap .zap-button").first().click();
    await page.getByText("alice@good.wallet.test").waitFor();
    await page.locator(".list-button").click();
    await page.locator(".dialog-list").getByText("Bob").waitFor();
    // The cached list can be there before the relays that Alice writes to are asked.
    const expected = [...PROFILE_RELAYS, ...more].sort();
    for (let tries = 0; tries < 30 && w.askedForProfiles.length < expected.length; tries++) await page.waitForTimeout(100);
    assert.deepEqual(w.askedForProfiles, expected, name);
    await page.context().close();
  }
});

test("many elements for one person share the look-up and the connections", async () => {
  const w = world([LIST], { [IN]: { events: [zap(6_000)] } });
  const page = await w.page(browser, `<any-zap target="${npub}" show="row"></any-zap>`.repeat(12));
  await page.locator("any-zap .chip").nth(11).waitFor();
  for (const relay of [IN, BOTH, DEFAULT, PROFILES]) assert.equal(w.connections[relay], 1, relay);
  const lookups = w.asked.filter(({ relay, filters }) => relay === PROFILES && filters[0]!.kinds?.includes(10002));
  assert.equal(lookups.filter(({ filters }) => filters[0]!.authors!.includes(alice.pubkey)).length, 1);
});

test("reload renders cached cards, sender name and post reference with zero relay or LNURL requests", async () => {
  const w = world([LIST], {
    [DEFAULT]: { events: [zap(6_000, { created_at: now() - 60, extraTags: [["e", post.id]] })] },
  });
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  await page.locator("any-zap .card").getByText("6 sats").waitFor();
  await page.locator("any-zap .card").getByText("Bob").waitFor();
  await page.locator("any-zap .card").getByText("Only on the relay that Alice writes to").waitFor();
  await page.waitForTimeout(300);

  w.asked.length = 0;
  w.lnurlRequests = 0;
  await page.reload();
  await page.locator("any-zap .card").getByText("6 sats").waitFor();
  await page.locator("any-zap .card").getByText("Bob").waitFor();
  await page.locator("any-zap .card").getByText("Only on the relay that Alice writes to").waitFor();
  await page.waitForTimeout(400);
  assert.equal(w.asked.length, 0);
  assert.equal(w.lnurlRequests, 0);
});

test("does not connect to a sender's write relay when PROFILE_RELAYS already have their profile", async () => {
  const bobOut = "wss://bob-out.test";
  const w = world([LIST], {
    [DEFAULT]: { events: [zap(6_000)] },
    [bobOut]: { events: [profileEvent(bob, { name: "Bob Out" }, 2000)] },
  });
  w.relays[PROFILES]!.events.push(sign(bob, { kind: 10002, tags: [["r", bobOut, "write"]] }));
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  await page.locator("any-zap .card").getByText("Bob").waitFor();
  await page.waitForTimeout(400);
  assert.equal(w.connections[bobOut], undefined);
});

test("relays attribute avoids PROFILE_RELAYS when Zap and profiles are present on those relays", async () => {
  const own = "wss://own.test";
  const w = new World(wallet, {
    [own]: {
      events: [
        zap(6_000),
        profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }),
        profileEvent(bob, { name: "Bob" }),
      ],
    },
  });
  const page = await w.page(browser, `<any-zap target="${npub}" relays="${own}"></any-zap>`);
  await page.locator("any-zap .card").getByText("6 sats").waitFor();
  await page.locator("any-zap .card").getByText("Bob").waitFor();
  await page.waitForTimeout(300);
  for (const relay of PROFILE_RELAYS) assert.equal(w.connections[relay], undefined, relay);
});

test("opening the dialog after the widget loaded reuses the cached list without a limit: 20 query", async () => {
  const w = world([LIST], {
    [DEFAULT]: { events: [zap(6_000, { created_at: now() - 60 })] },
  });
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  await page.locator("any-zap .card").getByText("6 sats").waitFor();
  await page.locator("any-zap .card").getByText("Bob").waitFor();
  await page.waitForTimeout(300);

  w.asked.length = 0;
  await page.locator("any-zap").evaluate((node) => (node as any).open("list"));
  await page.locator(".dialog-list .card").getByText("6 sats").waitFor();
  await page.waitForTimeout(300);
  const pageQueries = w.asked.filter(({ filters }) => filters.some((filter) => filter.limit === 20));
  assert.equal(pageQueries.length, 0);
});

test("closes idle relay WebSockets after IDLE_DISCONNECT_MS", async () => {
  const own = "wss://own.test";
  const w = new World(wallet, {
    [own]: {
      events: [
        zap(6_000),
        profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }),
        profileEvent(bob, { name: "Bob" }),
      ],
    },
  });
  const page = await w.page(browser, `<any-zap target="${npub}" relays="${own}"></any-zap>`);
  await page.locator("any-zap .card").getByText("Bob").waitFor();
  assert.ok(w.openSockets > 0);
  await page.waitForTimeout(6000);
  assert.equal(w.openSockets, 0);
});

test("sending from a cached revisit still refreshes profile and LNURL and pays the new address", async () => {
  const own = "wss://own.test";
  const w = new World(wallet, {
    [own]: {
      events: [
        zap(6_000),
        profileEvent(alice, { name: "Alice", lud16: "alice@old.wallet.test" }, 1000),
        profileEvent(bob, { name: "Bob" }),
      ],
    },
    [PROFILES]: { events: [] },
  });
  const page = await w.page(browser, `<any-zap target="${npub}" relays="${own}"></any-zap>`);
  await page.locator("any-zap .card").getByText("Bob").waitFor();
  await page.waitForTimeout(300);

  // Alice changes her Lightning address after the widget cached the old one.
  w.relays[own]!.events.push(profileEvent(alice, { name: "Alice", lud16: "alice@new.wallet.test" }, 2000));
  await page.reload();
  await page.locator("any-zap .card").getByText("Bob").waitFor();
  await page.locator("any-zap .zap-button").click();
  await page.getByText("alice@new.wallet.test").waitFor();
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.locator(".send-view .zap-button").click();
  await page.locator(".invoice-view").waitFor();
  assert.deepEqual(w.orders.map(({ host }) => host), ["new.wallet.test"]);
});

test("goes on with the recipient's own relays when only the wallet had to be looked up again", async () => {
  const old = Array.from({ length: 30 }, (_, index) => zap(1_000_000 + index * 1000, { created_at: now() - 100 - index * 100 }));
  const w = world([LIST], { [IN]: { events: old } });
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  const cards = page.locator("any-zap .cards .card");
  await cards.nth(4).waitFor();
  await page.locator("any-zap .more").getByText("Show more").waitFor();
  await page.evaluate(() => localStorage.removeItem("anyzap:v2:providers"));
  await page.reload();
  for (const count of [5, 15, 25]) {
    await cards.nth(count - 1).waitFor();
    if (count < 25) await page.locator("any-zap .more").getByText("Show more").click();
  }
});

test("shows a payment once, though the cached receipt and the one on the relay differ", async () => {
  const first = zap(6_000, { created_at: now() - 60 });
  const w = world([LIST], { [DEFAULT]: { events: [first] } });
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  await page.locator("any-zap .card").getByText("6 sats").waitFor();
  await page.waitForTimeout(300);
  // The cached list is old by the next visit, and another relay answers first.
  await page.evaluate(() => {
    const feeds = JSON.parse(localStorage.getItem("anyzap:v2:feeds")!);
    for (const feed of Object.values<any>(feeds)) feed.cachedAt -= 10 * 60 * 1000;
    localStorage.setItem("anyzap:v2:feeds", JSON.stringify(feeds));
  });
  w.relays[DEFAULT]!.events = [sign(wallet, { kind: 9735, tags: first.tags, created_at: first.created_at + 1 }), zap(7_000, { created_at: now() - 50 })];
  await page.reload();
  await page.locator("any-zap .card").getByText("7 sats").waitFor();
  assert.equal(await page.locator("any-zap .card").getByText("6 sats").count(), 1);
});

test("loads receipts from NIP-65 inbox relays when switching from send to list", async () => {
  const w = world([LIST], { [IN]: { events: [zap(42_000)] } });
  const page = await w.page(browser, button());
  await page.click("#open");
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.waitForTimeout(200);
  // receiptRelays() may send a limit: 1 probe to inbox relays, but the list itself must not load yet.
  assert.equal(
    w.asked.some(({ relay, filters }) => relay === IN && filters.some((f) => f.kinds?.includes(9735) && f.limit !== 1)),
    false,
  );
  await page.locator(".list-button").click();
  await page.locator(".dialog-list").getByText("42").waitFor();
});

const cachedFeeds = (page: Page) =>
  page.evaluate(() => Object.values<{ cachedAt: number; relays: string[] }>(JSON.parse(localStorage.getItem("anyzap:v2:feeds")!)));

test("keeps the cached list aside while the form is open, and shows it without gaps or doubles afterwards", async () => {
  const w = world([LIST], {
    [DEFAULT]: { events: [zap(6_000, { created_at: now() - 60 })] },
    [IN]: { events: [zap(7_000, { created_at: now() - 50 })] },
  });
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  await page.locator("any-zap .card").getByText("6 sats").waitFor();
  await page.locator("any-zap .card").getByText("7 sats").waitFor();
  await page.waitForTimeout(400);
  const before = await cachedFeeds(page);

  // These arrive after the list was cached.
  w.relays[IN]!.events.push(zap(8_000, { created_at: now() - 5 }));
  w.asked.length = 0;
  w.lnurlRequests = 0;
  await page.locator("any-zap .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.waitForTimeout(400);
  const receipts = () => w.asked.filter(({ filters }) => filters.some((filter) => filter.kinds?.includes(9735) && filter.limit !== 1));
  assert.deepEqual(receipts(), []);
  assert.equal(await page.locator(".dialog-list .card").count(), 0);
  // Nothing was read, so the cache is as old as before.
  assert.deepEqual(await cachedFeeds(page), before);
  // Who is paid is always looked up anew.
  assert.equal(w.lnurlRequests, 1);
  assert.ok(w.asked.some(({ relay, filters }) => relay === PROFILES && filters[0]!.authors?.includes(alice.pubkey)));

  await page.locator(".list-button").click();
  await page.locator(".dialog-list .amount").getByText(/^8$/).waitFor();
  assert.deepEqual(await amounts(page), ["8", "7", "6"]);
  assert.equal(receipts().some(({ filters }) => filters.some(({ limit }) => limit === 20)), false);
  await page.locator(".footer .zap-button").click();
  await page.locator(".list-button").click();
  assert.deepEqual(await amounts(page), ["8", "7", "6"]);
});

test("reads a relay that the cache doesn't cover, though it was named while the form was open", async () => {
  const w = world([LIST], { [DEFAULT]: { events: [zap(6_000, { created_at: now() - 60 })] } });
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  await page.locator("any-zap .card").getByText("6 sats").waitFor();
  await page.waitForTimeout(400);

  // Older than what live updates would bring.
  const added = "wss://added.test";
  w.relays[added] = { events: [zap(9_000, { created_at: now() - 86_400 })] };
  w.relays[PROFILES]!.events.push(relayList([["r", added, "read"]], 2000));
  await page.locator("any-zap .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.waitForTimeout(400);
  await page.locator(".list-button").click();
  await page.locator(".dialog-list .amount").getByText(/^9$/).waitFor();
  assert.deepEqual(await amounts(page), ["6", "9"]);
});

test("adds a payment to the cached list once, when it is made before the list was shown", async () => {
  const w = world([LIST], { [DEFAULT]: { events: [zap(6_000, { created_at: now() - 60 })] } });
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  await page.locator("any-zap .card").getByText("6 sats").waitFor();
  await page.waitForTimeout(400);
  await page.locator("any-zap .zap-button").click();
  await send(page, w);
  w.payLastOrder(IN);
  await page.getByText("Your Zap has arrived").waitFor();
  assert.deepEqual(await amounts(page), ["1", "6"]);
  await page.locator(".close-button").click();
  await page.reload();
  await page.locator("any-zap .card").getByText("1 sat", { exact: true }).waitFor();
  assert.equal(await page.locator("any-zap .card").count(), 2);
});

/** Makes what the browser has saved older than the time for which it isn't read again. */
const ageFeeds = (page: Page) =>
  page.evaluate(() => {
    const feeds = JSON.parse(localStorage.getItem("anyzap:v2:feeds")!);
    for (const feed of Object.values<any>(feeds)) feed.cachedAt -= 10 * 60 * 1000;
    localStorage.setItem("anyzap:v2:feeds", JSON.stringify(feeds));
  });

const allDown = (w: World, down: boolean) => Object.values(w.relays).forEach((relay) => (relay.down = down));

const pressSend = async (page: Page) => {
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.locator(".send-view .zap-button").click();
};

test("doesn't pay the saved address when no relay sends the recipient's profile", async () => {
  const w = world([LIST], { [DEFAULT]: { events: [zap(6_000, { created_at: now() - 60 })] } });
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  await page.locator("any-zap .card").getByText("6 sats").waitFor();
  await page.waitForTimeout(400);
  const zapButton = page.locator("any-zap .zap-button");
  const refuses = async () => {
    await zapButton.click();
    await page.getByText("Couldn't find the recipient's profile").waitFor();
    // The saved profile can still be shown.
    await page.locator(".recipient-name").getByText("Alice").waitFor();
    assert.equal(await page.getByText("alice@good.wallet.test").count(), 0);
    assert.equal(await page.locator(".send-view .zap-button").isDisabled(), true);
    assert.equal(w.orders.length, 0);
    await page.locator(".close-button").click();
  };

  allDown(w, true);
  await page.reload();
  await page.locator("any-zap .card").getByText("6 sats").waitFor();
  await refuses();

  // Relays that answer, but don't have the profile, say nothing about it either.
  allDown(w, false);
  const { events } = w.relays[PROFILES]!;
  w.relays[PROFILES]!.events = [];
  await refuses();

  w.relays[PROFILES]!.events = events;

  // The saved address is there at once, and can be pressed before it is known that no relay answers.
  w.relays[PROFILES]!.silent = true;
  await zapButton.click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await pressSend(page);
  await page.getByText("Couldn't find the recipient's profile").waitFor();
  assert.equal(w.orders.length, 0);
  await page.locator(".close-button").click();

  w.relays[PROFILES]!.silent = false;
  await zapButton.click();
  await send(page, w);
  assert.equal(w.orders.length, 1);
});

test("pays the saved address when the relays only have older profiles", async () => {
  const w = world();
  const page = await w.page(browser, button());
  await page.locator("#open").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.waitForTimeout(400);
  w.relays[PROFILES]!.events = [profileEvent(alice, { name: "Alice", lud16: "alice@old.wallet.test" }, 1)];
  await page.reload();
  await send(page, w);
  assert.deepEqual(w.orders.map(({ host }) => host), ["good.wallet.test"]);
});

test("pays a profile that the page supplies without a relay, unless a newer one is saved", async () => {
  const w = world();
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  await page.waitForTimeout(600);
  allDown(w, true);
  await page.reload();
  const open = (created_at: number, lud16: string) =>
    page.evaluate(
      (options) => (window as any).anyzap.openZapDialog(options),
      { target: npub, view: "send", profile: profileEvent(alice, { name: "Alice", lud16 }, created_at) },
    );
  await open(1, "alice@old.wallet.test");
  await page.getByText("Couldn't find the recipient's profile").waitFor();
  assert.equal(await page.locator(".send-view .zap-button").isDisabled(), true);
  await page.locator(".close-button").click();

  // On the same date the lowest id would win.
  await open(now() + 10, "alice@new.wallet.test");
  await page.getByText("alice@new.wallet.test").waitFor();
  await pressSend(page);
  await page.locator(".invoice-view").waitFor();
  assert.deepEqual(w.orders.map(({ host }) => host), ["new.wallet.test"]);
});

test("doesn't use the saved answer of a wallet that can't be reached to pay", async () => {
  const w = world();
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  await page.waitForTimeout(600);
  assert.equal(w.lnurlRequests, 1);
  await page.route(/lnurlp/, (route) => route.abort());
  await page.reload();
  await page.locator("any-zap .zap-button").click();
  await page.getByText("Couldn't reach the recipient's Lightning wallet").waitFor();
  assert.equal(await page.locator(".send-view .zap-button").isDisabled(), true);
  assert.equal(w.orders.length, 0);
});

test("the saved list gets no newer when no relay answers", async () => {
  const w = world([LIST], { [DEFAULT]: { events: [zap(6_000, { created_at: now() - 60 })] } });
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  await page.locator("any-zap .card").getByText("6 sats").waitFor();
  await page.waitForTimeout(400);
  const before = await cachedFeeds(page);
  const dates = async () => (await cachedFeeds(page)).map(({ cachedAt }) => cachedAt);

  allDown(w, true);
  await page.locator("any-zap").evaluate((node) => (node as any).open("list"));
  await page.locator(".dialog-list .amount").getByText(/^6$/).waitFor();
  await page.waitForTimeout(800);
  assert.deepEqual(await dates(), before.map(({ cachedAt }) => cachedAt));

  // The same for the list in the page, once it is old enough to be read again.
  await ageFeeds(page);
  await page.reload();
  await page.locator("any-zap .card").getByText("6 sats").waitFor();
  await page.waitForTimeout(800);
  assert.deepEqual(await dates(), before.map(({ cachedAt }) => cachedAt - 10 * 60 * 1000));
});

for (const place of ["page", "dialog"]) {
  test(`reads a relay that didn't answer before, though the saved list is new (${place})`, async () => {
    const newest = Array.from({ length: 8 }, (_, index) => zap(10_000 + index * 1000, { created_at: now() - 5000 - index }));
    for (const events of [[], newest]) {
      const missed = zap(9_000, { created_at: now() - 3000 });
      for (const relay of [DEFAULT_RELAYS[1]!, IN]) {
        const w = world([LIST], { [DEFAULT]: { events }, [relay]: { events: [missed], down: true } });
        const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
        await page.waitForTimeout(1200);
        assert.equal(await page.locator("any-zap .card").getByText("9 sats").count(), 0);
        assert.equal((await cachedFeeds(page)).length, 1);

        w.relays[relay]!.down = false;
        if (place === "page") {
          await page.reload();
          await page.locator("any-zap .card").getByText("9 sats").waitFor();
        } else {
          await page.locator("any-zap").evaluate((node) => (node as any).open("list"));
          await page.locator(".dialog-list .amount").getByText(/^9$/).waitFor();
        }
        // Now all of them have answered, so the next visit asks nobody.
        await page.waitForTimeout(400);
        w.asked.length = 0;
        await page.reload();
        await page.locator("any-zap .card").getByText("9 sats").waitFor();
        await page.waitForTimeout(400);
        assert.deepEqual(w.asked, []);
        await page.context().close();
      }
    }
  });
}

test("adds new Zaps to a saved list that is old, though it has more than the page shows", async () => {
  const w = world([LIST], {
    [DEFAULT]: { events: Array.from({ length: 8 }, (_, index) => zap(10_000 + index * 1000, { created_at: now() - 100 - index })) },
  });
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  await page.locator("any-zap .card").getByText("10 sats").waitFor();
  await page.waitForTimeout(400);
  await ageFeeds(page);
  w.relays[DEFAULT]!.events.push(zap(9_000, { created_at: now() - 5 }));
  await page.reload();
  await page.locator("any-zap .card").getByText("9 sats").waitFor();
});

test("keeps a payment in the saved list when the page loads older Zaps afterwards", async () => {
  const old = Array.from({ length: 100 }, (_, index) => zap(1_000_000 + index * 1000, { created_at: now() - 100 - index * 100 }));
  const w = world([LIST], { [DEFAULT]: { events: old } });
  const page = await w.page(browser, `<any-zap target="${npub}"></any-zap>`);
  const cards = page.locator("any-zap .cards .card");
  await cards.nth(4).waitFor();
  await page.waitForTimeout(400);
  await page.locator("any-zap .zap-button").click();
  await send(page, w);
  w.payLastOrder(IN);
  await page.getByText("Your Zap has arrived").waitFor();
  await page.locator(".close-button").click();
  for (const count of [15, 25, 35, 45, 55, 65, 75]) {
    await page.locator("any-zap .more").getByText("Show more").click();
    await cards.nth(count - 1).waitFor();
  }
  await page.waitForTimeout(400);
  await page.reload();
  await cards.nth(4).waitFor();
  assert.deepEqual((await cards.locator(".amount .number").allInnerTexts()).slice(0, 2), ["1", "1,000"]);
});

test("shows the older Zaps of the row at once on the next visit, though only the list is still saved", async () => {
  // Newer ones signed by a wallet that Alice has left fill the first page, and aren't shown in the page.
  const left = person();
  const others = Array.from({ length: 30 }, (_, index) => zap(1_000, { wallet: left, created_at: now() - 100 - index }));
  const older = [1, 2, 3].map((index) => zap(index * 1_000_000, { created_at: now() - 10_000 - index }));
  const w = world([LIST], { [DEFAULT]: { events: [...others, ...older] } });
  const page = await w.page(browser, `<any-zap target="${npub}" show="row"></any-zap>`);
  await page.locator("any-zap .chip").nth(2).waitFor();
  await page.waitForTimeout(400);
  await ageFeeds(page);
  await page.evaluate(() => ["providers", "profiles"].forEach((name) => localStorage.removeItem(`anyzap:v2:${name}`)));
  allDown(w, true);
  await page.reload();
  await page.locator("any-zap .chip").nth(2).waitFor({ timeout: 2000 });
  assert.equal(await page.locator("any-zap .chip").count(), 3);
});

const walletOf = (name: string, created_at: number) =>
  profileEvent(alice, { name: "Alice", lud16: `${name}@good.wallet.test` }, created_at);

test("opening the dialog from the element looks for the newest version of an article again", async () => {
  const carol = person();
  const article = (created_at: number, tags: string[][] = []) =>
    sign(alice, { kind: 30023, created_at, tags: [["d", "post"], ...tags] });
  const w = world([LIST], { [DEFAULT]: { events: [article(1000), zap(6_000, { extraTags: [["a", `30023:${alice.pubkey}:post`]] })] } });
  w.relays[PROFILES]!.events.push(walletOf("alice", now()), profileEvent(carol, { name: "Carol", lud16: "carol@good.wallet.test" }));
  const naddr = naddrEncode({ kind: 30023, pubkey: alice.pubkey, identifier: "post" });
  const page = await w.page(browser, `<any-zap target="${naddr}"></any-zap>`);
  await page.locator("any-zap .card").waitFor();

  // Now the article says that somebody else gets the Zaps.
  w.relays[DEFAULT]!.events.push(article(2000, [["zap", carol.pubkey]]));
  await page.locator("any-zap .zap-button").click();
  await page.getByText("carol@good.wallet.test").waitFor();
});

// The goal of issue #53. Remove `todo` once the element hands its post to the dialog.
test("opening the dialog from the element doesn't ask for the post again", async () => {
  const w = world([LIST], {
    [DEFAULT]: { events: [post, zap(6_000, { extraTags: [["e", post.id]] })] },
  });
  w.relays[PROFILES]!.events.push(walletOf("alice", now()));
  for (const target of [noteEncode(post.id), neventEncode({ id: post.id, author: alice.pubkey })]) {
    const page = await w.page(browser, `<any-zap target="${target}"></any-zap>`);
    await page.locator("any-zap .card").waitFor();
    w.asked.length = 0;
    await page.locator("any-zap .zap-button").click();
    await page.getByText("alice@good.wallet.test").waitFor();
    assert.equal(w.asked.filter(({ filters }) => filters.some(({ ids }) => ids?.includes(post.id))).length, 0);
    await page.context().close();
  }
});

/** The relays that were asked whether they answer, before a receipt is requested there. */
const probed = (w: World) =>
  w.asked.filter(({ filters }) => filters.some((f) => f.kinds?.includes(9735) && f.limit === 1)).map(({ relay }) => relay);

test("asks for the receipt where the recipient reads when the form is reached from the list", async () => {
  const w = world([LIST], { [IN]: { events: [zap(42_000)] } });
  const page = await w.page(browser, button('data-anyzap-view="list"'));
  await page.locator("#open").click();
  await page.locator(".dialog-list").getByText("42").waitFor();
  assert.deepEqual(await send(page, w), [IN, BOTH, ...DEFAULT_RELAYS]);
});

test("takes the relay list that arrived while only the list was shown", async () => {
  const added = "wss://added.test";
  const w = world([LIST], {
    [SLOW_PROFILES]: { events: [relayList([["r", added, "read"]], 2000)], delayMs: 1000 },
    [added]: { events: [zap(3_000)] },
  });
  const page = await w.page(browser, button('data-anyzap-view="list"'));
  await page.locator("#open").click();
  await page.locator(".dialog-list").getByText("3", { exact: true }).waitFor();
  assert.deepEqual(await send(page, w), [added, ...DEFAULT_RELAYS]);
});

test("takes a newer relay list though the older one's relays are still silent", async () => {
  const older = relayList([["r", IN, "read"]]);
  const newer = relayList([["r", "wss://new.test", "read"]], 2000);
  const w = world([older], {
    [IN]: { events: [], silent: true },
    [SLOW_PROFILES]: { events: [newer], delayMs: 500 },
    "wss://new.test": { events: [] },
  });
  const page = await w.page(browser, button());
  assert.deepEqual(await send(page, w), ["wss://new.test", ...DEFAULT_RELAYS]);
});

test("asks for the receipt in the same place after a newer list that only changes where the recipient writes", async () => {
  const newer = relayList([["r", IN, "read"], ["r", BOTH], ["r", "wss://out2.test", "write"]], 2000);
  const w = world([LIST], {
    [SLOW_PROFILES]: { events: [newer], delayMs: 500 },
    "wss://out2.test": { events: [] },
  });
  const page = await w.page(browser, button());
  assert.deepEqual(await send(page, w), [IN, BOTH, ...DEFAULT_RELAYS]);
});

test("doesn't try the recipient's relays when the page names its own", async () => {
  const w = world([LIST], { "wss://own.test": { events: [] } });
  const page = await w.page(browser, button('data-anyzap-relays="wss://own.test"'));
  await send(page, w);
  assert.deepEqual(probed(w), []);
});

test("doesn't try the recipient's relays while only the list is shown", async () => {
  const w = world([LIST], { [IN]: { events: [zap(42_000)] } });
  const page = await w.page(browser, button('data-anyzap-view="list"'));
  await page.locator("#open").click();
  await page.locator(".dialog-list").getByText("42").waitFor();
  await page.waitForTimeout(500);
  assert.deepEqual(probed(w), []);
  await page.locator(".footer .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  for (let tries = 0; tries < 30 && probed(w).length < 2; tries++) await page.waitForTimeout(100);
  assert.deepEqual(probed(w).sort(), [BOTH, IN]);
  await page.context().close();
});

test("tries the recipient's relays once when a newer list leaves them as they were", async () => {
  const newer = relayList([["r", IN, "read"], ["r", BOTH], ["r", "wss://out2.test", "write"]], 2000);
  const w = world([LIST], {
    [SLOW_PROFILES]: { events: [newer], delayMs: 500 },
    "wss://out2.test": { events: [] },
  });
  const page = await w.page(browser, button());
  await send(page, w);
  await page.waitForTimeout(500);
  assert.deepEqual(probed(w).sort(), [BOTH, IN]);
  await page.context().close();
});
