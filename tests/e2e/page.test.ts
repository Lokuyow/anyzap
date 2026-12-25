// <any-zap> in somebody else's page: what it shows, how much room it takes, and its light or dark look.
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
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
/** The first one is the newest. */
const zaps = (count: number, more: Partial<Parameters<typeof receipt>[0]> = {}) =>
  Array.from({ length: count }, (_, index) => zap(index + 1, { created_at: now() - 1000 - index * 60, ...more }));

const world = (receipts: ReturnType<typeof receipt>[] = []) =>
  new World(wallet, {
    [ONE]: { events: [...receipts] },
    "wss://purplepag.es": {
      events: [profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }), profileEvent(bob, { name: "Bob" })],
    },
  });

const element = (attributes = "") => `<any-zap target="${npub}" relays="${ONE}" ${attributes}></any-zap>`;
const amounts = (page: Page) => page.locator("any-zap .amount .number").allInnerTexts();
const upTo = (count: number) => Array.from({ length: count }, (_, index) => String(index + 1));
const more = (page: Page) => page.locator("any-zap").getByRole("button", { name: "Show more" });
const focusedAmount = (page: Page) =>
  page.evaluate(() => {
    const { activeElement } = document.querySelector("any-zap")!.shadowRoot!;
    return activeElement?.closest(".card")?.querySelector(".number")?.textContent;
  });
const heightOf = async (page: Page, selector: string) => (await page.locator(selector).first().boundingBox())!.height;
const pagesAsked = (w: World) => w.asked.filter(({ filters }) => filters[0]!.limit === 20).length;

async function shoot(page: Page, name: string) {
  if (!process.env.SCREENSHOTS) return;
  await mkdir(process.env.SCREENSHOTS, { recursive: true });
  await page.screenshot({ path: `${process.env.SCREENSHOTS}/${name}.png`, animations: "disabled", fullPage: true });
}

test("lists the newest Zaps in the page, and loads older ones only when asked", async () => {
  const w = world(zaps(47));
  const page = await w.page(browser, element());
  await page.locator("any-zap .card").nth(4).waitFor();
  assert.deepEqual(await amounts(page), upTo(5));
  assert.equal(pagesAsked(w), 1);
  await shoot(page, "40-page-list");

  // The next ten were on the first page already.
  await more(page).click();
  assert.deepEqual(await amounts(page), upTo(15));
  assert.equal(pagesAsked(w), 1);
  await page.locator("any-zap").getByText("Showing 15 Zaps").waitFor({ state: "attached" });
  for (const count of [25, 35, 45]) {
    await more(page).click();
    await page.locator("any-zap .card").nth(count - 1).waitFor();
    assert.deepEqual(await amounts(page), upTo(count));
  }
  assert.equal(await page.locator("dialog").count(), 0);

  // At the end the button goes, and somebody on the keyboard isn't thrown back to the top.
  await more(page).focus();
  await page.keyboard.press("Enter");
  await page.locator("any-zap .card").nth(46).waitFor();
  await more(page).waitFor({ state: "hidden" });
  assert.deepEqual(await amounts(page), upTo(47));
  assert.equal(await focusedAmount(page), "46");

  // The same if a page has to be loaded first.
  const other = await world(zaps(22)).page(browser, element());
  await more(other).click();
  await other.locator("any-zap .card").nth(14).waitFor();
  await more(other).focus();
  await other.keyboard.press("Enter");
  await other.locator("any-zap .card").nth(21).waitFor();
  await more(other).waitFor({ state: "hidden" });
  assert.equal(await focusedAmount(other), "16");
});

test("goes past a page full of receipts that can't be verified, but not forever", async () => {
  const fake = zaps(70, { wallet: person() });
  const w = world([...fake.slice(0, 30), ...zaps(3, { created_at: now() - 90_000 })]);
  const page = await w.page(browser, element());
  await page.locator("any-zap .card").nth(2).waitFor();
  assert.equal((await amounts(page)).length, 3);
  assert.equal(await page.locator("any-zap .unverified:visible").count(), 0);

  const onlyFake = world(fake);
  const other = await onlyFake.page(browser, element());
  await other.locator("any-zap").getByText("No Zaps could be verified yet.").waitFor();
  assert.equal(pagesAsked(onlyFake), 3);
  assert.equal(await other.locator("any-zap .card, any-zap .waiting-bolt").count(), 0);
  await more(other).click();
  await other.locator("any-zap").getByRole("button", { name: "See the unverified Zaps" }).click();
  await other.locator(".dialog-list .unverified:visible").first().waitFor();
});

test("keeps its place in the page while it loads", async () => {
  const w = world();
  w.relays[ONE]!.delayMs = 800;
  const page = await w.page(browser, `${element()}<p id="below">Below</p>`);
  const top = async () => (await page.locator("#below").boundingBox())!.y;
  await page.locator("any-zap .waiting").waitFor();
  // The README names this height, for pages that keep the room free before the script has loaded.
  assert.equal(await heightOf(page, "any-zap"), 162);
  const before = await top();
  await page.locator("any-zap").getByText("No Zaps yet!").waitFor();
  assert.equal(await top(), before);
  await page.context().close();

  // Zaps from two relays, names and posts that come in later: the page moves once.
  const post = sign(alice, { kind: 1, content: "A post" });
  const busy = world(zaps(3, { comment: "Thanks", extraTags: [["e", post.id]] }));
  busy.relays["wss://two.test"] = { events: [post, zap(500, { created_at: now() - 10 })], delayMs: 900 };
  busy.relays["wss://purplepag.es"]!.delayMs = 300;
  const other = await busy.page(browser, `${element().replace(ONE, `${ONE},wss://two.test`)}<p id="below">Below</p>`);
  await other.evaluate(() => {
    const seen = new Set<number>();
    Object.assign(window, { seen });
    const look = () => {
      seen.add(document.querySelector("#below")!.getBoundingClientRect().top);
      requestAnimationFrame(look);
    };
    look();
  });
  await other.locator("any-zap .card").nth(3).waitFor();
  await other.locator("any-zap").getByText("A post").first().waitFor();
  await other.locator("any-zap").getByText("Bob").first().waitFor();
  assert.ok((await other.evaluate(() => (window as unknown as { seen: Set<number> }).seen.size)) <= 2);
});

test("says when no relay answers, and tries again", async () => {
  const w = world(zaps(2));
  w.relays[ONE]!.down = true;
  const page = await w.page(browser, element());
  await page.locator("any-zap").getByText("Couldn't reach the relays.").waitFor();
  assert.equal(await page.locator(".waiting-bolt").count(), 0);
  w.relays[ONE]!.down = false;
  await page.locator("any-zap").getByRole("button", { name: "Try again" }).click();
  await page.locator("any-zap .card").nth(1).waitFor();
  assert.equal(await page.locator("any-zap").getByText("Couldn't reach the relays.").count(), 0);

  // The button also works if the dialog has found more than enough in the meantime.
  const busy = world(zaps(8));
  busy.relays[ONE]!.down = true;
  const other = await busy.page(browser, element());
  await other.locator("any-zap").getByText("Couldn't reach the relays.").waitFor();
  busy.relays[ONE]!.down = false;
  await other.locator("any-zap").evaluate((node) => (node as any).open("list"));
  await other.locator(".dialog-list .card").nth(7).waitFor();
  await other.keyboard.press("Escape");
  await other.locator("any-zap").getByRole("button", { name: "Try again" }).click();
  await more(other).click();
  await other.locator("any-zap .card").nth(7).waitFor();
  assert.equal(await other.locator("any-zap").getByText("Couldn't reach the relays.").count(), 0);
});

test("a little bolt waits for the first Zap, stands still for those who want that, and leaves when it arrives", async () => {
  const w = world();
  const page = await w.page(browser, element());
  await page.locator("any-zap .waiting-bolt").waitFor();
  // The same height as while it loads, so that the page stays in place.
  assert.equal(await heightOf(page, "any-zap .empty"), 110);
  await shoot(page, "46-empty");
  await page.locator("any-zap").evaluate((node) => (node as any).open("list"));
  const bolt = page.locator(".dialog-list .waiting-bolt");
  await bolt.waitFor();
  assert.equal(await bolt.getAttribute("aria-hidden"), "true");
  const moves = () => bolt.evaluate((svg) => svg.getAnimations({ subtree: true }).length);
  assert.ok((await moves()) > 0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(await moves(), 0);

  w.publish(ONE, zap(21));
  await page.locator(".dialog-list .card").waitFor();
  await page.locator("any-zap .card").first().waitFor();
  assert.equal(await page.locator(".waiting-bolt").count(), 0);
});

test("the row stays one line, however many Zaps there are, and opens the list", async () => {
  const w = world(zaps(15));
  const page = await w.page(browser, `<div style="width: 300px">${element('show="row"')}</div>`);
  await page.locator(".chip").first().waitFor();
  assert.equal(await page.locator(".chip").count(), 10);
  assert.ok((await heightOf(page, "any-zap")) <= 40);
  assert.equal(await page.locator(".zap-button").innerText(), "Zap");
  await page.locator('.chip[title="Bob"]').first().waitFor();
  await page.locator(".supporters").click();
  await page.locator(".dialog-list .card").nth(14).waitFor();
});

test("in a narrow place, keeps the name next to the picture and puts the amount below them", async () => {
  const sizes = [2_100_000_000, 10_000, 1000, 21];
  const events = sizes.map((sats, index) => zap(sats, { created_at: now() - 1000 - index * 60, comment: "Thanks a lot" }));
  const w = world([...events, zap(10_000, { created_at: now() - 5000, sender: alice })]);
  w.relays["wss://purplepag.es"]!.events.push(profileEvent(bob, { name: "A rather long name ".repeat(4) }, now() + 1));
  for (const width of [180, 240, 270, 300, 600]) {
    const page = await w.page(browser, `<div style="width: ${width}px">${element()}</div>`);
    await page.locator("any-zap .card").nth(4).waitFor();
    await page.locator("any-zap").getByText("A rather long name").first().waitFor();
    const cards = await page.locator("any-zap .card").evaluateAll((nodes) =>
      nodes.map((node) => {
        const box = (selector: string) => node.querySelector(selector)!.getBoundingClientRect();
        const [card, avatar, sender, amount] = [node.getBoundingClientRect(), box(".avatar"), box(".sender"), box(".amount")];
        return {
          isBeside: sender.left >= avatar.right && sender.top < avatar.bottom && sender.bottom > avatar.top && sender.width >= 60,
          isBelow: amount.top >= sender.bottom,
          fits: [avatar, sender, amount].every((part) => part.left >= card.left && part.right <= card.right) && node.scrollWidth <= node.clientWidth,
        };
      }),
    );
    for (const [index, card] of cards.entries()) {
      assert.ok(card.isBeside && card.fits, `${width}px, card ${index}: ${JSON.stringify(card)}`);
    }
    if (width <= 240) assert.ok(cards.slice(0, 2).every(({ isBelow }) => isBelow));
    if (width === 600) assert.ok(cards.every(({ isBelow }) => !isBelow));
    await shoot(page, `42-narrow-${width}`);
    await page.context().close();
  }
});

test("follows the look of the page, not the setting of the visitor's system", async () => {
  const w = world(zaps(1));
  const look = (page: Page, selector: string) =>
    page.locator(selector).evaluate((node) => (node.classList.contains("dark") ? "dark" : "light"));
  const plain = `<button id="open" data-anyzap-target="${npub}" data-anyzap-relays="${ONE}" style="color: #fff; background: #333">Open</button>`;
  const cases: Array<[string, "light" | "dark", string, string, "light" | "dark"]> = [
    ["a dark page", "light", "body { background: #111; color: #eee }", element(), "dark"],
    ["a light page", "dark", "body { background: #fff; color: #222 }", element(), "light"],
    ["a page without colors", "dark", "", element(), "light"],
    ["a page that goes by the system", "dark", ":root { color-scheme: light dark }", element(), "dark"],
    ["gray text on white", "dark", "body { color: #949494 }", element(), "light"],
    ["gray text on a dark page", "light", "body { background: #111; color: #888 }", element(), "dark"],
    ["gray text on a light part of a dark page", "light", "body { background: #111; color: #888 }", `<div style="background: #fff">${element()}</div>`, "light"],
    ["a color in another notation", "light", "body { background: #000; color: oklch(0.9 0.02 250) }", element(), "dark"],
    ["a dark part of a light page", "light", "", `<div style="background: #111; color: #eee">${element()}</div>`, "dark"],
    ["a page whose text color doesn't tell", "light", "body { background: #111 }", element('theme="dark"'), "dark"],
  ];
  for (const [name, system, css, body, expected] of cases) {
    const page = await w.page(browser, body, { head: `<style>${css}</style>` });
    await page.emulateMedia({ colorScheme: system });
    await page.locator("any-zap .card").waitFor();
    assert.equal(await look(page, "any-zap .look"), expected, name);
    await page.locator("any-zap .zap-button").click();
    assert.equal(await look(page, "dialog"), expected, `${name}: dialog`);
    await page.context().close();
  }
  // The text of a button of the page's own says nothing about the page.
  const page = await w.page(browser, plain);
  await page.click("#open");
  assert.equal(await look(page, "dialog"), "light");
});

test("changes along when the visitor switches the page to dark", async () => {
  const page = await world(zaps(1)).page(browser, element(), {
    head: "<style>body { background: #fff; color: #111; transition: color 0.2s } .night { background: #111; color: #eee }</style>",
  });
  const button = page.locator("any-zap .zap-button");
  const color = () => button.evaluate((node) => getComputedStyle(node).backgroundColor);
  assert.equal(await color(), "rgb(15, 15, 15)");
  await page.evaluate(() => document.body.classList.add("night"));
  await page.locator("any-zap .look.dark").waitFor();
  assert.equal(await color(), "rgb(255, 255, 255)");
  await page.evaluate(() => document.body.classList.remove("night"));
  await page.locator("any-zap .look.light").waitFor();
});

test("gives the button a color of the page's own, with text that can be read on it", async () => {
  const page = await world().page(browser, `${element('show="button" color="#ff0"')}`);
  const button = page.locator(".zap-button").first();
  const colors = () => button.evaluate((node) => [getComputedStyle(node).backgroundColor, getComputedStyle(node).color]);
  assert.deepEqual(await colors(), ["rgb(255, 255, 0)", "rgb(0, 0, 0)"]);
  await page.locator("any-zap").evaluate((node) => node.setAttribute("color", "red;x"));
  await page.locator(".look:not([style])").waitFor();
  assert.deepEqual(await colors(), ["rgb(15, 15, 15)", "rgb(255, 255, 255)"]);
});
