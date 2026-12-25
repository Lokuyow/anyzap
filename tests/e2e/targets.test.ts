import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { after, before, test } from "node:test";
import { naddrEncode, neventEncode, npubEncode } from "nostr-tools/nip19";
import type { Browser, Page } from "playwright";
import { now, person, profileEvent, receipt, sign } from "../fixtures.ts";
import { assertNothingCutOff, launch, World } from "./harness.ts";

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

/** The amounts in the page. */
const shown = (page: Page) => page.locator("any-zap .amount .number").allInnerTexts();
const targetTags = (w: World) =>
  w.orders.map(({ request }) => request.tags.filter(([name]) => ["p", "e", "a", "k"].includes(name!)));

async function pay21(page: Page) {
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("radio", { name: "21 sats", exact: true }).check();
  await assertNothingCutOff(page);
  await page.locator(".send-view .zap-button").click();
  await page.locator(".invoice-view").waitFor();
  await assertNothingCutOff(page);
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
    await page.locator("any-zap .card").first().waitFor();
    assert.deepEqual(await shown(page), ["50"], path);
    await page.context().close();
  }
});

test("shows Zaps on the page, and a new one as soon as the Zap arrives", async () => {
  const w = world([
    zap(21_000, ARTICLE, { created_at: now() - 100 }),
    zap(10_000_000, ARTICLE, { sender: carol, created_at: now() - 50 }),
    // Anyone can publish a receipt. This one isn't from Alice's wallet.
    zap(9_000_000_000, ARTICLE, { wallet: person() }),
  ]);
  const page = await w.page(browser, `<h1>My article</h1>${element(`target="page" to="${npub}"`)}`, { path: "article" });
  await page.locator("any-zap .card").nth(1).waitFor();
  assert.deepEqual(await shown(page), ["10,000", "21"]);
  await page.locator("any-zap").getByText("Bob").waitFor();
  await shoot(page, "11-supporters");

  // The dialog has the one that can't be verified too.
  await page.locator("any-zap").getByRole("button", { name: "See the unverified Zaps" }).click();
  await page.locator(".dialog-list .card").nth(2).waitFor();
  await page.locator(".unverified:visible").waitFor();
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({ state: "detached" });

  await page.locator("any-zap .zap-button").click();
  await pay21(page);
  assert.deepEqual(targetTags(w), [[["p", alice.pubkey], ["a", ARTICLE]]]);
  w.payLastOrder(ONE);
  await page.getByText("Your Zap has arrived").waitFor();
  await page.keyboard.press("Escape");
  assert.deepEqual(await shown(page), ["21", "10,000", "21"]);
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
  await page.locator("any-zap .card").waitFor();
  assert.deepEqual(await shown(page), ["21"]);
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
  assert.deepEqual(await shown(page), ["70"]);
  assert.equal(await page.locator(".zap-button").innerText(), "Send a Zap");

  // A button alone asks the relays for nothing, and opens the list.
  await page.locator("any-zap").evaluate((node) => node.setAttribute("show", "button"));
  await page.locator("any-zap .card").waitFor({ state: "detached" });
  await page.locator(".zap-button").click();
  await page.locator(".dialog-list .card").waitFor();
});

test("zaps a relay's administrator without a question, if the page names them", async () => {
  const w = world([zap(50_000, RELAY)]);
  w.documents["https://relay.test/"] = { pubkey: alice.pubkey };
  const page = await w.page(browser, element(`target="wss://Relay.test/" to="${npub}"`));
  await page.getByText("50 sats").waitFor();
  await page.locator(".zap-button").click();
  await pay21(page);
  assert.equal(await page.getByRole("checkbox").count(), 0);
  assert.equal(await page.getByText("Whoever placed this button").count(), 0);
  assert.deepEqual(targetTags(w), [[["p", alice.pubkey], ["a", RELAY]]]);
});

const doubtful = {
  "is not the administrator": [{ pubkey: bob.pubkey }, "リレーが公開している管理者とは別の人に届きます"],
  "can't be compared, as the relay names nobody": [{ name: "No contact" }, "管理者かどうかを確かめられませんでした"],
  "can't be compared, as the relay is out of reach": [undefined, "管理者かどうかを確かめられませんでした"],
} as const;
for (const [index, [name, [document, message]]] of Object.entries(doubtful).entries()) {
  test(`asks before it zaps a relay to somebody who ${name}`, async () => {
    const w = world([zap(50_000, RELAY)]);
    if (document) w.documents["https://relay.test/"] = document;
    const page = await w.page(browser, element(`target="wss://relay.test" to="${npub}"`), { locale: "ja-JP", mobile: true });
    await page.locator(".zap-button").click();
    await page.locator(".consent").getByText(message).waitFor();
    await page.getByText("alice@good.wallet.test").waitFor();
    await page.getByRole("radio", { name: "21 sats", exact: true }).check();
    const submit = page.locator(".send-view .zap-button");
    assert.ok(await submit.isDisabled());
    await page.getByLabel("金額（sats）").press("Enter");
    assert.equal(w.orders.length, 0);
    // One warning is enough.
    assert.equal(await page.getByText("このボタンを置いた人が決めています").count(), 0);
    await shoot(page, `28-relay-doubt-${index}`);
    await page.getByLabel("このアカウントに送る").check();
    await submit.click();
    await page.locator(".invoice-view").waitFor();
    assert.deepEqual(targetTags(w), [[["p", alice.pubkey], ["a", RELAY]]]);
  });
}

test("waits for a slow relay to name its administrator, but shows its Zaps meanwhile", async () => {
  const w = world([zap(50_000, RELAY)]);
  w.documents["https://relay.test/"] = { pubkey: bob.pubkey };
  w.documentDelayMs = 1500;
  const page = await w.page(browser, element(`target="wss://relay.test" to="${npub}"`));
  await page.locator("any-zap").getByText("50 sats").waitFor();
  await page.locator("any-zap").evaluate((node) => (node as any).open("list"));
  await page.locator(".dialog-list").getByText("50 sats").waitFor();
  await page.locator(".footer .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("radio", { name: "21 sats", exact: true }).check();
  const submit = page.locator(".send-view .zap-button");
  assert.equal(await submit.innerText(), "Checking the recipient...");
  assert.ok(await submit.isDisabled());
  await page.getByLabel("Amount in sats").press("Enter");
  assert.equal(w.orders.length, 0);
  await page.getByText("somebody other than the administrator").waitFor();
  assert.equal(await submit.innerText(), "Send 21 sats");
  assert.ok(await submit.isDisabled());
  await page.getByLabel("Zap this account").check();
  assert.ok(await submit.isEnabled());
});

test("a heading of the page's own can't hide which relay is zapped", async () => {
  const w = world();
  w.documents["https://relay.test/"] = { pubkey: alice.pubkey };
  const page = await w.page(browser, element(`target="wss://relay.test" to="${npub}" heading="Zap relay.famous.example"`), { mobile: true });
  await page.locator(".zap-button").click();
  await page.locator("dialog .about").getByText("To relay.test", { exact: true }).waitFor();
  await assertNothingCutOff(page);
  await shoot(page, "33-heading");
});

test("a relay that never answers can still be zapped, once that is confirmed", async () => {
  const w = world();
  w.documents["https://relay.test/"] = { pubkey: alice.pubkey };
  w.documentDelayMs = 20_000;
  const page = await w.page(browser, element(`target="wss://relay.test" to="${npub}"`));
  await page.locator(".zap-button").click();
  await page.getByText("couldn't be checked whether this account runs the relay").waitFor();
  await page.getByLabel("Zap this account").check();
  await pay21(page);
  assert.equal(w.orders.length, 1);
});

test("says that whoever placed the button chose the recipient, unless that is the owner", async () => {
  const NOTE = "Whoever placed this button chose the recipient";
  const w = world();
  const post = sign(alice, { kind: 1, content: "A post" });
  const other = sign(carol, { kind: 1, content: "Somebody else's post" });
  const shared = sign(carol, { kind: 1, content: "For Alice", tags: [["zap", alice.pubkey, "", "1"]] });
  const article = sign(alice, { kind: 30023, content: "An article", tags: [["d", "x"]] });
  const elsewhere = sign(alice, { kind: 1, content: "Only on Alice's own relay" });
  // A relay can send anything, but only a valid signature shows who wrote it.
  const forged = { ...sign(carol, { kind: 1, content: "Not by Alice" }), pubkey: alice.pubkey };
  w.relays[ONE]!.events.push(post, other, shared, article, forged);
  w.relays["wss://purplepag.es"]!.events.push(sign(alice, { kind: 10002, tags: [["r", "wss://home.test"]] }));
  w.relays["wss://home.test"] = { events: [elsewhere] };
  const event = ({ id }: { id: string }, author?: string) => neventEncode({ id, author });
  const cases: Array<[string, string, boolean]> = [
    ["a web page", "page", true],
    ["somebody else's account", npubEncode(carol.pubkey), true],
    ["somebody else's post", event(other), true],
    // The identifier can name any author, so it proves nothing.
    ["somebody else's post under a wrong name", event(other, alice.pubkey), true],
    ["a post with a forged author", event(forged), true],
    ["a post that isn't found", event({ id: "ab".repeat(32) }), true],
    ["the account itself", npub, false],
    ["the author's post", event(post), false],
    ["the author's post on the author's own relay", event(elsewhere, alice.pubkey), false],
    ["the receiver whom a post names", event(shared), false],
    ["the author's article", naddrEncode({ kind: 30023, pubkey: alice.pubkey, identifier: "x" }), false],
  ];
  for (const [name, id, isShown] of cases) {
    const page = await w.page(browser, element(`target="${id}" to="${npub}"`));
    await page.locator(".zap-button").click();
    await pay21(page);
    assert.equal(await page.getByRole("checkbox").count(), 0, name);
    assert.equal(await page.getByText(NOTE).count(), isShown ? 1 : 0, name);
    await page.context().close();
  }
  // Without "to", the page chose nobody.
  const page = await w.page(browser, element(`target="${event(other)}"`));
  await page.locator(".zap-button").click();
  await page.locator(".error").getByText("profile").waitFor();
  assert.equal(await page.getByText(NOTE).count(), 0);
});

test("zaps a relay's contact only after the person has agreed to them", async () => {
  const w = world();
  w.documents["https://relay.test/"] = { name: "My relay", pubkey: alice.pubkey };
  const page = await w.page(browser, element('target="wss://relay.test"'), { locale: "ja-JP" });
  await page.locator(".zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("radio", { name: "21 sats", exact: true }).check();
  const submit = page.locator(".send-view .zap-button");
  assert.ok(await submit.isDisabled());
  assert.equal(await page.getByRole("link", { name: "Alice" }).getAttribute("href"), `https://njump.me/${npub}`);
  await page.getByLabel("金額（sats）").press("Enter");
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
    assert.ok(await page.locator(".send-view .zap-button").isDisabled());
    await page.getByRole("button", { name: "Back" }).click();
    await page.locator(".dialog-list").getByText(message).waitFor();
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
