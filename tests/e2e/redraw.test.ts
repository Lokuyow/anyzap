// <any-zap> redraws only what has changed, and doesn't lose the relays that turn up late.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { npubEncode } from "nostr-tools/nip19";
import type { Browser, Page } from "playwright";
import { now, person, profileEvent, receipt, sign } from "../fixtures.ts";
import { launch, World } from "./harness.ts";

const ONE = "wss://one.test";
const alice = person();
const bob = person();
const wallet = person();
const npub = npubEncode(alice.pubkey);

let browser: Browser;
before(async () => {
  browser = await launch();
});
after(() => browser.close());

const zap = (sats: number, more: Partial<Parameters<typeof receipt>[0]> = {}) =>
  receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: sats * 1000, ...more });
/** The first one is the newest. `age` is that of the newest, in seconds. */
const zaps = (count: number, age = 1000, more: Partial<Parameters<typeof receipt>[0]> = {}) =>
  Array.from({ length: count }, (_, index) => zap(index + 1, { created_at: now() - age - index * 60, ...more }));
const profiles = () => [profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }), profileEvent(bob, { name: "Bob" })];
const world = (events: ReturnType<typeof receipt>[]) =>
  new World(wallet, { [ONE]: { events: [...events] }, "wss://purplepag.es": { events: profiles() } });
const element = (attributes = "") => `<any-zap target="${npub}" relays="${ONE}" ${attributes}></any-zap>`;
const pagesAsked = (w: World) => w.asked.filter(({ filters }) => filters[0]!.limit === 20).length;

/** Counts from now on how often children are added to or removed from one element of the widget. */
const watchChildren = (page: Page, selector: string) =>
  page.locator(`any-zap ${selector}`).evaluate((node) => {
    const seen = { changes: 0 };
    new MutationObserver((records) => (seen.changes += records.length)).observe(node, { childList: true });
    Object.assign(window, { seen });
  });
const changes = (page: Page) => page.evaluate(() => (window as unknown as { seen: { changes: number } }).seen.changes);

test("setting an attribute to the value that it has changes nothing", async () => {
  const w = world(zaps(30));
  const page = await w.page(browser, element('color="#ff0"'));
  const cards = page.locator("any-zap .card");
  await cards.nth(4).waitFor();
  await page.locator("any-zap").getByRole("button", { name: "Show more" }).click();
  await cards.nth(14).waitFor();
  const asked = pagesAsked(w);
  const isSame = () =>
    page.evaluate(() => (window as unknown as { card: Element }).card === document.querySelector("any-zap")!.shadowRoot!.querySelector(".card"));
  await page.locator("any-zap").evaluate((node) => {
    Object.assign(window, { card: node.shadowRoot!.querySelector(".card") });
    for (const name of node.getAttributeNames()) node.setAttribute(name, node.getAttribute(name)!);
  });
  // Long enough to have been drawn anew, and to have asked again.
  await page.waitForTimeout(500);
  assert.ok(await isSame());
  assert.equal(await cards.count(), 15);
  assert.equal(pagesAsked(w), asked);

  // A new value still draws it anew.
  await page.locator("any-zap").evaluate((node) => node.setAttribute("color", "#00f"));
  await page.waitForFunction(() => (window as unknown as { card: Element }).card.isConnected === false);
  await cards.nth(4).waitFor();
});

test("the row keeps its chips in place while the newest ten stay the same", async () => {
  // Further relays answer after the row is shown: first with an older Zap and one that can't be
  // verified, then with a newer one.
  const w = world(zaps(10));
  w.relays["wss://two.test"] = { events: [zap(11, { created_at: now() - 5000 }), zap(12, { wallet: person(), created_at: now() })], delayMs: 2500 };
  w.relays["wss://three.test"] = { events: [zap(500, { created_at: now() })], delayMs: 4500 };
  const page = await w.page(browser, element('show="row"').replace(ONE, `${ONE},wss://two.test,wss://three.test`));
  await page.locator(".chip").nth(9).waitFor();
  await watchChildren(page, ".supporters");

  await page.waitForTimeout(1800);
  assert.equal(await changes(page), 0);

  await page.locator(".chip").first().getByText("500").waitFor();
  assert.equal(await page.locator(".chip").count(), 10);
  assert.equal(await page.locator(".supporters > :last-child.said").count(), 1);
  assert.equal(await page.locator(".supporters > .said").count(), 1);
});

test("the list draws what stands for it while loading only once", async () => {
  // Three pages for the first look, and more that nobody can verify.
  const w = world(zaps(100, 1000, { wallet: person() }));
  const page = await w.page(browser, element());
  await page.locator("any-zap").getByText("No Zaps could be verified yet.").waitFor();
  w.relays[ONE]!.delayMs = 200;
  await watchChildren(page, ".message");
  await page.locator("any-zap").getByRole("button", { name: "Show more" }).click();
  await page.locator("any-zap").getByText("No Zaps could be verified yet.").waitFor({ state: "detached" });
  await page.locator("any-zap").getByText("No Zaps could be verified yet.").waitFor();
  // The message gives way to the placeholders, and they to the message again.
  assert.equal(await changes(page), 2);
});

test("reads the recipient's relays that turn up while the last page is on its way", async () => {
  const INBOX = "wss://inbox.test";
  for (const show of ["row", "list"]) {
    // Twenty to a page, so the three pages of the first look are all of receipts that can't be verified.
    const fake = zaps(70, 1000, { wallet: person() });
    const list = sign(alice, { kind: 10002, content: "", tags: [["r", INBOX, "read"]] });
    const w = new World(wallet, {
      "wss://relay.damus.io": { events: fake, delayMs: 500 },
      "wss://nos.lol": { events: [] },
      "wss://relay.ditto.pub": { events: [] },
      [INBOX]: { events: [zap(21)] },
      "wss://purplepag.es": { events: profiles() },
      // In the middle of the third page.
      "wss://directory.yabu.me": { events: [list], delayMs: 1200 },
    });
    const page = await w.page(browser, `<any-zap target="${npub}" show="${show}"></any-zap>`);
    await page.locator(show === "row" ? "any-zap .chip" : "any-zap .card").waitFor();
    const order = w.asked.filter(({ filters }) => filters[0]!.kinds?.includes(9735) && filters[0]!.limit === 20);
    // It came late: the relay was first asked after all three pages had been.
    assert.equal(order.findIndex(({ relay }) => relay === INBOX), 9, show);
    // And not so late that the list was done: then it would have gone on with another page.
    await page.waitForTimeout(1000);
    assert.equal(w.asked.filter(({ relay, filters }) => relay === "wss://relay.damus.io" && filters[0]!.limit === 20).length, 3, show);
    await page.context().close();
  }
});
