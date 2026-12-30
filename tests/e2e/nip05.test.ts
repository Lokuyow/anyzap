import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { npubEncode } from "nostr-tools/nip19";
import type { Browser, Page } from "playwright";
import { now, person, profileEvent, receipt } from "../fixtures.ts";
import { launch, World } from "./harness.ts";

const ONE = "wss://one.test";
const PROFILES = "wss://purplepag.es";
const SLOW = "wss://directory.yabu.me";

const bob = person();
const wallet = person();
const npub = npubEncode(bob.pubkey);
const carol = person();
const json = (name: string) => `https://domain.test/.well-known/nostr.json?name=${name}`;

let browser: Browser;
before(async () => {
  browser = await launch();
});
after(() => browser.close());

/**
 * Bob zaps himself. As the recipient, every relay is heard out about him, so a newer profile that
 * only a slow relay has reaches his card after the first one.
 */
function world(first: object, newer?: object) {
  const w = new World(wallet, {
    [ONE]: { events: [receipt({ wallet, sender: bob, recipient: bob.pubkey, msats: 21_000, created_at: now() - 100 })] },
    [PROFILES]: { events: [profileEvent(bob, { lud16: "bob@good.wallet.test", ...first }, 1000)] },
    ...(newer && { [SLOW]: { events: [profileEvent(bob, { lud16: "bob@good.wallet.test", ...newer }, 2000)], delayMs: 1500 } }),
  });
  for (const name of ["bob", "robert", "_"]) w.documents[json(name)] = { names: { [name]: bob.pubkey } };
  return w;
}

async function open(w: World): Promise<{ page: Page; asked: string[] }> {
  const page = await w.page(
    browser,
    `<button id="open" data-anyzap-target="${npub}" data-anyzap-view="list" data-anyzap-relays="${ONE}">Open</button>`,
  );
  const asked: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("/.well-known/nostr.json")) asked.push(request.url());
  });
  await page.click("#open");
  return { page, asked };
}

const id = (page: Page) => page.locator(".dialog-list .sender-id");
const shows = (page: Page, value: string) => id(page).getByText(value, { exact: true }).waitFor();

test("shows the verified name of a sender", async () => {
  const { page } = await open(world({ name: "Bob", nip05: "_@domain.test" }));
  await shows(page, "@domain.test");
  await page.context().close();
});

test("shows no name that the domain gives to somebody else", async () => {
  const w = world({ name: "Bob", nip05: "bob@domain.test" });
  w.documents[json("bob")] = { names: { bob: carol.pubkey } };
  const { page } = await open(w);
  const answered = page.waitForResponse(json("bob"));
  await answered;
  await page.waitForTimeout(100);
  assert.equal(await id(page).innerText(), "");
  await page.context().close();
});

test("keeps the verified name, without asking again, when a newer profile has the same one", async () => {
  const { page, asked } = await open(world({ name: "Bob", nip05: "bob@domain.test" }, { name: "Robert", nip05: "bob@domain.test" }));
  await shows(page, "bob@domain.test");
  await page.locator(".dialog-list .sender-name").getByText("Robert").waitFor();
  assert.equal(await id(page).innerText(), "bob@domain.test");
  assert.deepEqual(asked, [json("bob")]);
  await page.context().close();
});

test("shows the verified name rather than the npub of a sender who drops their name", async () => {
  const { page } = await open(world({ name: "Bob", nip05: "bob@domain.test" }, { nip05: "bob@domain.test" }));
  await page.locator(".dialog-list .sender-name").getByText("nameless").waitFor();
  assert.equal(await id(page).innerText(), "bob@domain.test");
  await page.context().close();
});

test("replaces the name when a newer profile has another one", async () => {
  const { page } = await open(world({ name: "Bob", nip05: "bob@domain.test" }, { name: "Robert", nip05: "robert@domain.test" }));
  await shows(page, "bob@domain.test");
  await shows(page, "robert@domain.test");
  await page.context().close();
});

test("removes the name when a newer profile has none", async () => {
  const { page } = await open(world({ name: "Bob", nip05: "bob@domain.test" }, { name: "Robert" }));
  await shows(page, "bob@domain.test");
  await page.locator(".dialog-list .sender-name").getByText("Robert").waitFor();
  assert.equal(await id(page).innerText(), "");
  await page.context().close();
});

test("keeps an answer about an old name from replacing the new one", async () => {
  const w = world({ name: "Bob", nip05: "bob@domain.test" }, { name: "Robert", nip05: "robert@domain.test" });
  const { page } = await open(w);
  // The first name is only answered after the second.
  await page.route(json("bob"), async (route) => {
    await page.waitForResponse(json("robert"));
    await route.fallback();
  });
  await shows(page, "robert@domain.test");
  await page.waitForTimeout(200);
  assert.equal(await id(page).innerText(), "robert@domain.test");
  await page.context().close();
});

test("asks no domain for the names in a card in the page", async () => {
  const w = world({ name: "Bob", nip05: "bob@domain.test" });
  const page = await w.page(browser, `<any-zap target="${npub}" relays="${ONE}"></any-zap>`);
  const asked: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("/.well-known/nostr.json")) asked.push(request.url());
  });
  await page.locator(".card .sender-name").getByText("Bob").waitFor();
  await page.waitForTimeout(300);
  assert.deepEqual(asked, []);
  await page.context().close();
});

test("asks the domain once across multiple cards from the same sender and after reopening the dialog", async () => {
  const events = Array.from({ length: 4 }, (_, i) =>
    receipt({ wallet, sender: bob, recipient: bob.pubkey, msats: 21_000 + i * 1000, created_at: now() - 100 - i * 10 }),
  );
  const w = new World(wallet, {
    [ONE]: { events },
    [PROFILES]: { events: [profileEvent(bob, { lud16: "bob@good.wallet.test", name: "Bob", nip05: "bob@domain.test" }, 1000)] },
  });
  w.documents[json("bob")] = { names: { bob: bob.pubkey } };
  const { page, asked } = await open(w);
  await id(page).nth(3).getByText("bob@domain.test", { exact: true }).waitFor();
  assert.deepEqual(asked, [json("bob")]);

  await page.keyboard.press("Escape");
  await page.locator(".dialog-list").waitFor({ state: "hidden" });
  await page.click("#open");
  await id(page).nth(3).getByText("bob@domain.test", { exact: true }).waitFor();
  await page.waitForTimeout(200);
  assert.deepEqual(asked, [json("bob")]);
  await page.context().close();
});
