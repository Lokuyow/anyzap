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
const carol = person();
const wallet = person();
const npub = npubEncode(alice.pubkey);
const ARTICLE = `39735:${alice.pubkey}:https://site.test/article`;
const RELAY = `39735:${alice.pubkey}:wss://relay.test`;

let browser: Browser;
before(async () => {
  browser = await launch();
});
after(() => browser.close());

const world = (receipts: ReturnType<typeof receipt>[] = []) =>
  new World(wallet, {
    [ONE]: { events: [...receipts] },
    "wss://purplepag.es": {
      events: [
        profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }),
        profileEvent(bob, { name: "Bob" }),
      ],
    },
  });

const zap = (msats: number, address?: string, more: Partial<Parameters<typeof receipt>[0]> = {}) =>
  receipt({ wallet, sender: bob, recipient: alice.pubkey, msats, extraTags: address ? [["a", address]] : [], ...more });

const element = (attributes: string, text = "") =>
  `<any-zap relays="${ONE}" ${attributes}>${text}</any-zap>`;

async function shoot(page: Page, name: string) {
  if (!process.env.SCREENSHOTS) return;
  await mkdir(process.env.SCREENSHOTS, { recursive: true });
  await page.screenshot({ path: `${process.env.SCREENSHOTS}/${name}.png`, animations: "disabled" });
}

const chips = (page: Page) => page.locator("any-zap .chip").allInnerTexts();
const targetTags = (w: World) =>
  w.orders.map(({ request }) => request.tags.filter(([name]) => ["p", "e", "a", "k"].includes(name!)));

async function pay21(page: Page) {
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "21", exact: true }).click();
  await page.locator(".send-view .primary-button").click();
  await page.locator(".invoice-view").waitFor();
}

test("one template covers every article, whatever the address bar holds", async () => {
  const w = world([zap(50_000, ARTICLE), zap(70_000, `39735:${alice.pubkey}:https://site.test/other`), zap(90_000)]);
  const template = element(`target="page" to="${npub}"`);
  const heads = {
    "article?utm_source=x#top": "",
    "article/": "",
    "?p=7": '<link rel="canonical" href="https://site.test/article">',
    "article?utm_medium=x": '<meta property="og:url" content="/broken">',
    "?p=8": '<meta property="og:url" content="https://site.test/article/">',
  };
  for (const [path, head] of Object.entries(heads)) {
    const page = await w.page(browser, template, { path, head });
    await page.locator(".chip").first().waitFor();
    assert.deepEqual(await chips(page), ["50 sats"], path);
    await page.context().close();
  }
});

test("shows supporters on the page, and a new one as soon as the Zap arrives", async () => {
  const w = world([
    zap(21_000, ARTICLE, { created_at: now() - 100 }),
    zap(10_000_000, ARTICLE, { sender: carol, created_at: now() - 50 }),
    // Anyone can publish a receipt. This one isn't from Alice's wallet.
    zap(9_000_000_000, ARTICLE, { wallet: person() }),
  ]);
  const page = await w.page(browser, `<h1>My article</h1>${element(`target="page" to="${npub}"`)}`, { path: "article" });
  await page.locator(".chip").nth(1).waitFor();
  assert.deepEqual(await chips(page), ["10,000 sats", "21 sats"]);
  await page.locator('.chip[title="Bob"]').waitFor();
  await shoot(page, "11-supporters");

  await page.locator(".supporters").click();
  await page.locator(".zap-list-item").nth(2).waitFor();
  await page.locator(".unverified:visible").waitFor();
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({ state: "detached" });

  await page.locator("any-zap .zap-button").click();
  await pay21(page);
  assert.deepEqual(targetTags(w), [[["p", alice.pubkey], ["a", ARTICLE]]]);
  w.payLastOrder(ONE);
  await page.getByText("Your Zap has arrived").waitFor();
  await page.keyboard.press("Escape");
  assert.deepEqual(await chips(page), ["21 sats", "10,000 sats", "21 sats"]);
});

test("sees the payment though the wallet leaves the address out of its receipt", async () => {
  const w = world();
  const page = await w.page(browser, element(`target="page" to="${npub}"`), { path: "article" });
  await page.locator(".zap-button").click();
  await pay21(page);
  const { request, invoice } = w.orders[0]!;
  w.publish(
    ONE,
    sign(wallet, { kind: 9735, tags: [["p", alice.pubkey], ["bolt11", invoice], ["description", JSON.stringify(request)]] }),
  );
  await page.getByText("Your Zap has arrived").waitFor();
});

test("sees the payment for an account whose Zaps somebody else receives", async () => {
  const w = world([zap(5_000_000)]);
  const attributes = element(`target="${npubEncode(carol.pubkey)}" to="${npub}"`);
  const page = await w.page(browser, attributes);
  await page.locator(".zap-button").click();
  await pay21(page);
  assert.deepEqual(targetTags(w), [[["p", alice.pubkey], ["a", `0:${carol.pubkey}:`]]]);
  w.payLastOrder(ONE);
  await page.getByText("Your Zap has arrived").waitFor();
  await page.reload();
  await page.locator("any-zap .chip").waitFor();
  assert.deepEqual(await chips(page), ["21 sats"]);
});

test("follows changes to the element, and takes its text for the button", async () => {
  const w = world([zap(50_000, ARTICLE), zap(70_000, `39735:${alice.pubkey}:https://site.test/other`)]);
  const page = await w.page(browser, "", { path: "article" });
  await page.evaluate((html) => (document.body.innerHTML = html), element(`target="page" to="${npub}"`, "Support <b>me</b>"));
  await page.getByText("50 sats").waitFor();
  assert.match(await page.locator(".zap-button").innerText(), /^\s*$/);
  assert.ok(await page.getByText("Support me").isVisible());
  await page.locator("any-zap").evaluate((node) => {
    node.setAttribute("target", "https://site.test/other");
    node.textContent = " ";
  });
  await page.getByText("70 sats").waitFor();
  assert.deepEqual(await chips(page), ["70 sats"]);
  assert.equal(await page.locator(".zap-button").innerText(), "⚡ Zap");

  // A button alone asks the relays for nothing, and opens the list.
  await page.locator("any-zap").evaluate((node) => node.setAttribute("show", "button"));
  await page.locator(".chip").waitFor({ state: "detached" });
  await page.locator(".zap-button").click();
  await page.locator(".zap-list-item").waitFor();
});

test("zaps a relay to the person that the page names, without a question", async () => {
  const w = world([zap(50_000, RELAY)]);
  const page = await w.page(browser, element(`target="wss://Relay.test/" to="${npub}"`));
  await page.getByText("50 sats").waitFor();
  await page.locator(".zap-button").click();
  await pay21(page);
  assert.deepEqual(targetTags(w), [[["p", alice.pubkey], ["a", RELAY]]]);
});

test("zaps a relay's contact only after the person has agreed to them", async () => {
  const w = world();
  w.documents["https://relay.test/"] = { name: "My relay", pubkey: alice.pubkey };
  const page = await w.page(browser, element('target="wss://relay.test"'), { locale: "ja-JP" });
  await page.locator(".zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "21", exact: true }).click();
  const submit = page.locator(".send-view .primary-button");
  assert.ok(await submit.isDisabled());
  assert.equal(await page.getByRole("link", { name: "Alice" }).getAttribute("href"), `https://njump.me/${npub}`);
  await page.getByPlaceholder("コメント").press("Enter");
  assert.equal(w.orders.length, 0);
  await shoot(page, "12-relay-contact");
  await page.getByLabel("このアカウントに送る").check();
  await submit.click();
  await page.locator(".invoice-view").waitFor();
  assert.deepEqual(targetTags(w), [[["p", alice.pubkey], ["a", RELAY]]]);
});

test("says why a relay or page has nobody to zap", async () => {
  const w = world();
  w.documents["https://quiet.test/"] = { name: "No contact" };
  const cases = {
    "wss://quiet.test": "The relay doesn't say whose it is",
    "wss://gone.test": "Couldn't read the relay's information",
    page: "This page doesn't say who receives its Zaps",
  };
  for (const [id, message] of Object.entries(cases)) {
    const page = await w.page(browser, element(`target="${id}"`));
    await page.locator(".zap-button").click();
    await page.locator(".error").getByText(message).waitFor();
    assert.ok(await page.locator(".send-view .primary-button").isDisabled());
    await page.getByRole("button", { name: "Back" }).click();
    await page.locator(".dialog-zap-list").getByText(message).waitFor();
    await page.context().close();
  }
});

test("says before sending what everyone will see", async () => {
  const w = world();
  const page = await w.page(browser, element(`target="${npub}"`), {
    init: () => {
      window.nostr = { getPublicKey: async () => "", signEvent: () => Promise.reject(new Error("not asked for")) };
    },
  });
  await page.locator(".zap-button").click();
  await page.getByText("see your name, the amount and your comment").waitFor();
  await page.getByLabel("Zap anonymously").check();
  await page.getByText("Your name won't be shown").waitFor();
  await shoot(page, "13-public");
  await pay21(page);
  assert.ok(w.orders[0]!.request.tags.some(([name]) => name === "anon"));
});
