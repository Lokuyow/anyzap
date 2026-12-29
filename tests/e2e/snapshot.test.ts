import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { npubEncode } from "nostr-tools/nip19";
import type { Browser } from "playwright";
import { DEFAULT_RELAYS } from "../../src/config.ts";
import { canonicalSnapshotTarget, type ZapSnapshot } from "../../src/snapshot.ts";
import { parseTarget } from "../../src/target.ts";
import { now, person, profileEvent, receipt, sign } from "../fixtures.ts";
import { launch, World } from "./harness.ts";

const [DEFAULT] = DEFAULT_RELAYS as [string];
const PROFILES = "wss://purplepag.es";
const alice = person();
const bob = person();
const carol = person();
const wallet = person();
const npub = npubEncode(alice.pubkey);
const post = sign(alice, { kind: 1, content: "Post from snapshot" });

let browser: Browser;
before(async () => {
  browser = await launch();
});
after(() => browser.close());

const zap = (sats: number, more: Partial<Parameters<typeof receipt>[0]> = {}) =>
  receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: sats * 1000, ...more });

function makeSnapshot(overrides: Partial<ZapSnapshot> = {}): ZapSnapshot {
  return {
    version: 1,
    generatedAt: now(),
    target: canonicalSnapshotTarget(parseTarget(npub)),
    payee: { pubkey: alice.pubkey, signer: wallet.pubkey },
    relays: [DEFAULT],
    isDone: true,
    receipts: [],
    profiles: [profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }), profileEvent(bob, { name: "Bob" })],
    references: [],
    ...overrides,
  };
}

test("renders snapshot with zero relay and LNURL requests, including nameless sender and reference", async () => {
  const r1 = zap(500, { created_at: now() - 60, extraTags: [["e", post.id]] });
  const r2 = zap(21, { created_at: now() - 120, sender: carol });
  const w = new World(wallet, {
    [DEFAULT]: { events: [] },
    [PROFILES]: { events: [] },
  });
  w.documents["https://site.test/zaps.json"] = makeSnapshot({
    receipts: [r1, r2],
    references: [post],
  });

  const page = await w.page(browser, `<any-zap target="${npub}" snapshot="/zaps.json"></any-zap>`);
  await page.locator("any-zap .card").nth(1).waitFor();
  await page.locator("any-zap").getByText("Bob").waitFor();
  await page.locator("any-zap").getByText("Post from snapshot").waitFor();
  await page.locator("any-zap").getByText("nameless").waitFor();
  await page.waitForTimeout(400);
  assert.equal(w.asked.length, 0);
  assert.equal(w.lnurlRequests, 0);
  assert.equal(w.openSockets, 0);
});

test("ignores tampered receipts in snapshot JSON", async () => {
  const valid = zap(100, { created_at: now() - 60 });
  const tampered = { ...zap(9999, { created_at: now() - 30 }), id: "00".repeat(32) };
  const w = new World(wallet, { [DEFAULT]: { events: [] }, [PROFILES]: { events: [] } });
  w.documents["https://site.test/zaps.json"] = makeSnapshot({ receipts: [valid, tampered] });

  const page = await w.page(browser, `<any-zap target="${npub}" snapshot="/zaps.json"></any-zap>`);
  await page.locator("any-zap .card").first().waitFor();
  assert.deepEqual(await page.locator("any-zap .amount .number").allInnerTexts(), ["100"]);
  assert.equal(w.asked.length, 0);
});

test("falls back to relays when snapshot fails or targets another account", async () => {
  const relayZap = zap(777, { created_at: now() - 60 });
  const w = new World(wallet, {
    [DEFAULT]: { events: [relayZap] },
    [PROFILES]: {
      events: [profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }), profileEvent(bob, { name: "Bob" })],
    },
  });
  w.documents["https://site.test/wrong.json"] = makeSnapshot({
    target: canonicalSnapshotTarget(parseTarget(npubEncode(bob.pubkey))),
    receipts: [zap(111)],
  });

  for (const attr of ["https://missing.test/zaps.json", "/missing.json", "/wrong.json"]) {
    const page = await w.page(browser, `<any-zap target="${npub}" snapshot="${attr}"></any-zap>`);
    await page.locator("any-zap .card").getByText("777 sats").waitFor();
    await page.context().close();
  }
});

test("lazily connects to relays only when Show more passes the snapshot items", async () => {
  const all = Array.from({ length: 45 }, (_, index) => zap(index + 1, { created_at: now() - 100 - index * 60 }));
  const w = new World(wallet, {
    [DEFAULT]: { events: all },
    [PROFILES]: {
      events: [profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }), profileEvent(bob, { name: "Bob" })],
    },
  });
  w.documents["https://site.test/zaps.json"] = makeSnapshot({
    isDone: false,
    until: all[19]!.created_at,
    receipts: all.slice(0, 20),
  });

  const page = await w.page(browser, `<any-zap target="${npub}" snapshot="/zaps.json"></any-zap>`);
  await page.locator("any-zap .card").nth(4).waitFor();
  assert.equal(w.asked.length, 0);

  // First Show more uses items 6-15 already in the snapshot.
  await page.locator("any-zap").getByRole("button", { name: "Show more" }).click();
  await page.locator("any-zap .card").nth(14).waitFor();
  assert.equal(w.asked.length, 0);

  // Second Show more reaches past 20 items and queries relays from `until`.
  await page.locator("any-zap").getByRole("button", { name: "Show more" }).click();
  await page.locator("any-zap .card").nth(24).waitFor();
  assert.ok(w.asked.length > 0);
});

test("sending from snapshot refreshes LNURL, shows the new Zap, and keeps it across reload with zero relay traffic", async () => {
  const existing = zap(500, { created_at: now() - 600 });
  const w = new World(wallet, {
    [DEFAULT]: { events: [existing] },
    [PROFILES]: {
      events: [
        profileEvent(alice, { name: "Alice", lud16: "alice@new.wallet.test" }, 2000),
        profileEvent(bob, { name: "Bob" }, 1000),
      ],
    },
  });
  w.documents["https://site.test/zaps.json"] = makeSnapshot({
    generatedAt: now() - 600,
    receipts: [existing],
    profiles: [profileEvent(alice, { name: "Alice", lud16: "alice@old.wallet.test" }, 1000), profileEvent(bob, { name: "Bob" }, 1000)],
  });

  const page = await w.page(browser, `<any-zap target="${npub}" snapshot="/zaps.json"></any-zap>`);
  await page.locator("any-zap .card").getByText("500 sats").waitFor();
  assert.equal(w.asked.length, 0);

  await page.locator("any-zap .zap-button").click();
  await page.getByText("alice@new.wallet.test").waitFor();
  await page.getByRole("radio", { name: "21 sats", exact: true }).check();
  await page.locator(".send-view .zap-button").click();
  await page.locator(".invoice-view").waitFor();
  assert.deepEqual(w.orders.map(({ host }) => host), ["new.wallet.test"]);
  w.payLastOrder(DEFAULT);
  await page.getByText("Your Zap has arrived").waitFor();
  await page.keyboard.press("Escape");
  await page.locator("any-zap .card").nth(1).waitFor();
  assert.deepEqual(await page.locator("any-zap .amount .number").allInnerTexts(), ["21", "500"]);

  // Reloading keeps the newly sent Zap from localStorage cache without touching relays.
  w.asked.length = 0;
  w.lnurlRequests = 0;
  await page.reload();
  await page.locator("any-zap .card").nth(1).waitFor();
  assert.deepEqual(await page.locator("any-zap .amount .number").allInnerTexts(), ["21", "500"]);
  await page.waitForTimeout(400);
  assert.equal(w.asked.length, 0);
  assert.equal(w.lnurlRequests, 0);
});
