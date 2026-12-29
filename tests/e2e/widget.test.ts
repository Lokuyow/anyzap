import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { after, before, test } from "node:test";
import { naddrEncode, neventEncode, noteEncode, npubEncode } from "nostr-tools/nip19";
import type { Browser, Page } from "playwright";
import { person, profileEvent, receipt, sign, now } from "../fixtures.ts";
import { launch, World } from "./harness.ts";

const ONE = "wss://one.test";
const TWO = "wss://two.test";
const PROFILES = "wss://purplepag.es";
const SLOW_PROFILES = "wss://directory.yabu.me";

const alice = person();
const bob = person();
const carol = person();
const wallet = person();
const npub = npubEncode(alice.pubkey);
const post = sign(alice, { kind: 1, content: "Good morning, this is the post", created_at: 1000 });
const article = sign(alice, { kind: 30023, content: "...", tags: [["d", "my-post"], ["title", "My article"]] });

let browser: Browser;
before(async () => {
  browser = await launch();
});
after(() => browser.close());

function world(receipts = [] as ReturnType<typeof receipt>[]) {
  return new World(wallet, {
    [ONE]: { events: [...receipts, post, article] },
    [TWO]: { events: [] },
    [PROFILES]: {
      events: [
        profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }, 1000),
        profileEvent(bob, { name: "Bob <img src=x onerror=alert(1)>" }, 1000),
      ],
    },
  });
}

const zap = (msats: number, more: Partial<Parameters<typeof receipt>[0]> = {}) =>
  receipt({ wallet, sender: bob, recipient: alice.pubkey, msats, ...more });

const button = (attributes: string) => `<button id="open" ${attributes}>Open</button>`;
const sendButton = button(`data-anyzap-target="${npub}" data-anyzap-relays="${ONE},${TWO}"`);
const listButton = button(`data-anyzap-target="${npub}" data-anyzap-view="list" data-anyzap-relays="${ONE},${TWO}"`);

async function shoot(page: Page, name: string) {
  if (!process.env.SCREENSHOTS) return;
  await mkdir(process.env.SCREENSHOTS, { recursive: true });
  await page.screenshot({ path: `${process.env.SCREENSHOTS}/${name}.png`, animations: "disabled" });
}

const text = (page: Page, selector: string) => page.locator(selector).innerText();

test("lists received Zaps with comments and what they were for", async () => {
  const w = world([
    zap(21_000, { comment: "<b>nice</b>", extraTags: [["e", post.id]], created_at: now() - 100 }),
    zap(10_000_000, { comment: "Merry Christmas! 🎄", extraTags: [["a", `30023:${alice.pubkey}:my-post`]], created_at: now() - 200 }),
    zap(500_000, { sender: carol, extraTags: [["anon"]], created_at: 2000 }),
  ]);
  const page = await w.page(browser, listButton);
  await page.click("#open");
  await page.getByText("Good morning, this is the post").waitFor();
  await page.getByText("My article").waitFor();
  assert.equal(await page.locator(".dialog-list .card").count(), 3);
  assert.deepEqual(await page.locator(".dialog-list .amount .number").allInnerTexts(), ["21", "10,000", "500"]);
  assert.equal(await text(page, ".dialog-list .card:first-child .comment"), "<b>nice</b>");
  await page.getByText("Bob <img").first().waitFor();
  assert.equal(await page.locator(".dialog-list .card:nth-child(3) .sender-name").innerText(), "anonymous");
  await shoot(page, "1-list");
});

test("sends a Zap and shows it in the list as soon as the receipt arrives", async () => {
  const w = world([zap(100_000, { created_at: now() - 100 })]);
  const page = await w.page(browser, listButton);
  await page.click("#open");
  await page.locator(".footer .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByText("Your name won't be shown").waitFor();
  await page.getByRole("radio", { name: "500 sats", exact: true }).check();
  await page.getByPlaceholder("Comment (optional)").fill("ありがとう！");
  await shoot(page, "2-send");
  await page.getByRole("button", { name: "Send 500 sats" }).click();
  await page.getByText("Waiting for the payment...").waitFor();
  await shoot(page, "3-invoice");

  const { request, invoice } = w.orders[0]!;
  assert.equal(request.content, "ありがとう！");
  assert.deepEqual(request.tags.find((tag) => tag[0] === "relays"), ["relays", ONE, TWO]);
  assert.ok(request.tags.some((tag) => tag[0] === "anon"));
  assert.equal(await page.locator(".invoice-view a.zap-button").getAttribute("href"), `lightning:${invoice}`);
  await page.getByRole("button", { name: "Copy invoice" }).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), invoice);

  // Somebody else's receipt for another invoice must not count as our payment.
  w.publish(TWO, zap(500_000));
  await page.waitForTimeout(300);
  assert.ok(await page.locator(".invoice-view").isVisible());

  w.payLastOrder(TWO);
  await page.getByText("Your Zap has arrived").waitFor();
  assert.match(await text(page, ".dialog-list .card.just-arrived"), /ありがとう！/);
  assert.equal(await page.locator(".dialog-list .card").count(), 3);
  await shoot(page, "4-arrived");
});

test("marks a receipt that the recipient's wallet didn't sign, and gives it no color", async () => {
  const stranger = person();
  const w = world([zap(1000), zap(9_000_000_000, { wallet: stranger })]);
  const page = await w.page(browser, listButton);
  await page.click("#open");
  await page.locator(".unverified:visible").waitFor();
  assert.equal(await page.locator(".unverified:visible").count(), 1);
  assert.equal(await page.locator(".card.zap-amount-10k").count(), 0);
  await shoot(page, "5-unverified");
});

test("signs with the extension, and pays with WebLN", async () => {
  const w = world();
  const page = await w.page(browser, listButton, {
    init: () => {
      window.webln = {
        enable: async () => {},
        sendPayment: async (invoice) => ((window as unknown as { paid: string }).paid = invoice),
      };
    },
  });
  await page.exposeFunction("signAsBob", (event: { kind: number; created_at: number; tags: string[][]; content: string }) => sign(bob, event));
  await page.evaluate(() => {
    window.nostr = { signEvent: (event) => (window as any).signAsBob(event) };
  });
  await page.click("#open");
  await page.getByText("No Zaps yet!").waitFor();
  await shoot(page, "6-empty");
  await page.locator(".footer .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  assert.ok(await page.getByLabel("Zap anonymously").isVisible());
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await payButton(page).click();
  await page.getByText("Payment sent.").waitFor();
  assert.equal(w.orders[0]!.request.pubkey, bob.pubkey);
  assert.equal(await page.evaluate(() => (window as unknown as { paid: string }).paid), w.orders[0]!.invoice);
  w.payLastOrder(ONE);
  await page.getByText("Your Zap has arrived").waitFor();
  await page.locator(".just-arrived").getByText("Bob").waitFor();
});

/** A browser wallet that, like Alby, also pays when a "lightning:" link is clicked, and shows an alert if that fails. */
function linkPayingWallet(): void {
  const state = { enabled: 0, asked: [] as string[], answer: (_isPaid: boolean): void => {} };
  const webln = {
    enable: async () => void state.enabled++,
    sendPayment: (invoice: string) => {
      state.asked.push(invoice);
      return new Promise((resolve, reject) => {
        state.answer = (isPaid) => (isPaid ? resolve({}) : reject(new Error("refused")));
      });
    },
  };
  const start = () => {
    window.webln = webln;
    window.addEventListener(
      "click",
      (event) => {
        const link = (event.composedPath()[0] as Element).closest?.('[href^="lightning:" i]');
        if (!link) return;
        event.preventDefault();
        webln.sendPayment(link.getAttribute("href")!.slice("lightning:".length)).catch((error) => alert(`Error: ${error.message}`));
      },
      { capture: true },
    );
  };
  Object.assign(window, { wallet: state, startWallet: start });
}

const asked = (page: Page) => page.evaluate(() => (window as any).wallet.asked as string[]);
const answer = (page: Page, isPaid: boolean) => page.evaluate((value) => (window as any).wallet.answer(value), isPaid);

async function openInvoice(page: Page): Promise<void> {
  await page.click("#open");
  await page.locator(".footer .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await page.getByText("Waiting for the payment...").waitFor();
}

const payButton = (page: Page) => page.getByRole("button", { name: "Pay with the browser wallet" });

test("asks the browser wallet only when its button is pressed, once at a time, and again after a refusal", async () => {
  const w = world();
  const page = await w.page(browser, listButton, { mobile: true });
  const alerts: string[] = [];
  page.on("dialog", (dialog) => {
    alerts.push(dialog.message());
    void dialog.accept();
  });
  await page.evaluate(linkPayingWallet);
  await page.evaluate(() => (window as any).startWallet());
  await openInvoice(page);
  const { invoice } = w.orders[0]!;
  // The wallet may pay without asking, so it must not even be woken up by the invoice alone.
  await page.locator(".invoice-view .qr").click();
  await page.waitForTimeout(500);
  assert.deepEqual(await asked(page), []);
  assert.equal(await page.evaluate(() => (window as any).wallet.enabled), 0);
  // It would also pay if this link were pressed.
  const open = page.locator(".pay-row a:visible");
  assert.equal(await open.count(), 0);
  await shoot(page, "3-invoice-browser-wallet");

  await payButton(page).dblclick();
  assert.ok(await payButton(page).isDisabled());
  assert.deepEqual(await asked(page), [invoice]);
  await answer(page, false);
  await page.getByText("The browser wallet didn't pay.").waitFor();

  // Another wallet has a link next to it.
  await page.getByLabel("Lightning wallet").selectOption({ label: "Alby Go" });
  assert.equal(await open.getAttribute("href"), `alby:lightning:${invoice}`);
  await shoot(page, "3-invoice-another-wallet");
  await page.getByLabel("Lightning wallet").selectOption({ label: "Another wallet" });
  assert.equal(await open.count(), 0);

  await payButton(page).click();
  await page.getByText("Waiting for the payment...").waitFor();
  assert.deepEqual(await asked(page), [invoice, invoice]);
  await answer(page, true);
  await page.getByText("Payment sent.").waitFor();
  assert.deepEqual(alerts, []);
});

for (const how of ["mouse", "keyboard"]) {
  test(`has no link that a browser wallet would pay as well, once one has started late (${how})`, async () => {
    const w = world();
    const page = await w.page(browser, listButton, { mobile: true });
    await page.evaluate(linkPayingWallet);
    await openInvoice(page);
    const { invoice } = w.orders[0]!;
    const open = page.locator(".pay-row a");
    assert.equal(await open.getAttribute("href"), `lightning:${invoice}`);
    assert.equal(await payButton(page).count(), 0);
    await page.evaluate(() => (window as any).startWallet());

    if (how === "mouse") {
      const box = (await open.boundingBox())!;
      await page.mouse.move(box.x + 20, box.y + 20);
      assert.equal(await open.isVisible(), false);
      assert.deepEqual(await asked(page), []);
      await payButton(page).click();
    } else {
      await page.getByLabel("Lightning wallet").focus();
      await page.keyboard.press("Tab");
      assert.deepEqual(await asked(page), []);
      await page.keyboard.press("Enter");
    }
    assert.deepEqual(await asked(page), [invoice]);
    await answer(page, true);
    await page.getByText("Payment sent.").waitFor();
  });
}

test("doesn't pay a Zap that the person backed out of", async () => {
  const w = world();
  w.relays[SLOW_PROFILES] = { events: [], delayMs: 1500 };
  const page = await w.page(browser, listButton, {
    init: () => {
      window.webln = { enable: async () => {}, sendPayment: async () => ((window as unknown as { paid: boolean }).paid = true) };
    },
  });
  await page.click("#open");
  await page.locator(".footer .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByLabel("Amount in sats").fill("1.5");
  await page.keyboard.press("Enter");
  await page.getByText("Enter a whole number").waitFor();
  await page.getByRole("radio", { name: "10,000 sats", exact: true }).check();
  await page.getByRole("button", { name: "Send 10,000 sats" }).click();
  await page.getByText("Getting an invoice...").waitFor();
  await page.getByRole("button", { name: "See received Zaps" }).click();
  await page.waitForTimeout(2000);
  assert.equal(w.orders.length, 0);
  assert.equal(await page.evaluate(() => "paid" in window), false);
  assert.ok(await page.locator(".dialog-list").isVisible());
});

test("remembers the chosen wallet, and goes back to the default one if it is no longer offered", async () => {
  const w = world();
  const page = await w.page(browser, sendButton, { mobile: true });
  const chosen = async (saved: string) => {
    await page.evaluate((value) => localStorage.setItem("anyzap.wallet", value), saved);
    await page.click("#open");
    await page.getByText("alice@good.wallet.test").waitFor();
    await page.getByRole("button", { name: "Send 100 sats" }).click();
    await page.locator(".invoice-view").waitFor();
    const name = await page.getByLabel("Lightning wallet").evaluate((node: HTMLSelectElement) => node.selectedOptions[0]!.text);
    const href = await page.getByRole("link", { name: "Open wallet" }).getAttribute("href");
    await page.locator(".close-button").click();
    await page.locator("dialog").waitFor({ state: "detached" });
    return [name, href!.slice(0, href!.indexOf("lnbc"))];
  };
  assert.deepEqual(await chosen("walletofsatoshi:lightning:"), ["Wallet of Satoshi", "walletofsatoshi:lightning:"]);
  assert.deepEqual(await chosen("bluewallet:lightning:"), ["Default wallet", "lightning:"]);
});

test("offers wallets for phones only where there is a touch screen", async () => {
  const w = world();
  const page = await w.page(browser, sendButton);
  const views = page.locator(".invoice-view");
  await page.evaluate(linkPayingWallet);
  await page.click("#open");
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "Send 100 sats" }).click();
  await views.waitFor();
  const { invoice } = w.orders[0]!;
  const copy = page.getByRole("button", { name: "Copy invoice" });
  assert.deepEqual(await views.locator("button:visible, a:visible, select:visible").allInnerTexts(), ["Copy invoice"]);
  assert.equal(await copy.getAttribute("class"), "zap-button");
  await shoot(page, "3-invoice-computer");

  // A browser wallet that starts late moves the button that was there. A click in that moment does nothing.
  const box = (await copy.boundingBox())!;
  await page.evaluate(() => (window as any).startWallet());
  await payButton(page).waitFor();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  assert.deepEqual(await asked(page), []);
  assert.equal(await copy.getAttribute("class"), "secondary-button");
  await payButton(page).click();
  assert.deepEqual(await asked(page), [invoice]);
  await answer(page, true);
  await page.getByText("Payment sent.").waitFor();
});

test("a wallet that is a website opens in a tab of its own", async () => {
  const w = world();
  const page = await w.page(browser, sendButton, { mobile: true });
  await page.click("#open");
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "Send 100 sats" }).click();
  await page.locator(".invoice-view").waitFor();
  const link = page.getByRole("link", { name: "Open wallet" });
  const look = () => link.evaluate((node: HTMLAnchorElement) => [node.href, node.target, node.rel]);
  const { invoice } = w.orders[0]!;
  await page.getByLabel("Lightning wallet").selectOption({ label: "Coinos" });
  assert.deepEqual(await look(), [`https://coinos.io/send/lightning/${invoice}`, "_blank", "noopener noreferrer"]);
  await page.getByLabel("Lightning wallet").selectOption({ label: "Coinos v3" });
  assert.deepEqual(await look(), [`https://v3.coinos.io/?u=lightning:${invoice}`, "_blank", "noopener noreferrer"]);
  const [tab] = await Promise.all([page.context().waitForEvent("page"), link.click()]);
  await tab.close();
  await page.getByText("Waiting for the payment...").waitFor();
  await page.getByLabel("Lightning wallet").selectOption({ label: "Blink" });
  assert.deepEqual(await look(), [`blink:${invoice}`, "", "noopener noreferrer"]);
});

test("doesn't pay when the person goes back before the browser wallet is ready", async () => {
  const w = world();
  const page = await w.page(browser, listButton, {
    init: () => {
      const enable = () => new Promise((resolve) => setTimeout(resolve, 800));
      window.webln = { enable, sendPayment: async () => ((window as unknown as { paid: boolean }).paid = true) };
    },
  });
  await page.click("#open");
  await page.locator(".footer .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await payButton(page).click();
  await page.getByRole("button", { name: "Back" }).click();
  await page.waitForTimeout(1200);
  assert.equal(await page.evaluate(() => "paid" in window), false);
});

test("pays the address in the newest profile, though only a slow relay has it", async () => {
  const w = world();
  w.relays[SLOW_PROFILES] = {
    delayMs: 2500,
    events: [profileEvent(alice, { name: "Alice (new)", lud16: "alice@new.wallet.test" }, 2000)],
  };
  const page = await w.page(browser, listButton);
  await page.click("#open");
  await page.locator(".footer .zap-button").click();
  // The old profile shows first, and the person is quick.
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await page.getByText("Waiting for the payment...").waitFor();
  assert.deepEqual(w.orders.map(({ host }) => host), ["new.wallet.test"]);
  await page.getByText("to alice@new.wallet.test").waitFor();
});

test("finds the receipt after a trip to a wallet app that cut the connections", async () => {
  const w = world();
  const page = await w.page(browser, sendButton);
  await page.click("#open");
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await page.getByText("Waiting for the payment...").waitFor();
  w.dropConnections();
  w.payLastOrder(ONE);
  await page.waitForTimeout(500);
  assert.ok(await page.locator(".invoice-view").isVisible());
  await page.evaluate(() => {
    const change = (state: string) => {
      Object.defineProperty(document, "visibilityState", { value: state, configurable: true });
      document.dispatchEvent(new Event("visibilitychange"));
    };
    const { now } = Date;
    change("hidden");
    Date.now = () => now() + 10_000;
    change("visible");
  });
  await page.getByText("Your Zap has arrived").waitFor({ timeout: 5000 });
});

test("works on buttons added later, picks a readable color, and finds a post's author", async () => {
  const w = world();
  const page = await w.page(browser, "");
  const add = (html: string) => page.evaluate((markup) => (document.body.innerHTML = markup), html);

  await add(button(`data-anyzap-target="${noteEncode(post.id)}" data-anyzap-to="${npub}" data-anyzap-view="send" data-anyzap-relays="${ONE}" data-anyzap-color="#ff0"`));
  await page.click("#open");
  await page.getByText("alice@good.wallet.test").waitFor();
  assert.equal(await page.locator(".send-view .zap-button").evaluate((node) => getComputedStyle(node).color), "rgb(0, 0, 0)");
  await page.getByRole("button", { name: "Close" }).click();
  await page.locator("dialog").waitFor({ state: "detached" });

  const naddr = naddrEncode({ kind: 30023, pubkey: alice.pubkey, identifier: "my-post" });
  for (const id of [noteEncode(post.id), naddr]) {
    await add(button(`data-anyzap-target="${id}" data-anyzap-view="send" data-anyzap-relays="${ONE}"`));
    await page.click("#open");
    await page.getByText("alice@good.wallet.test").waitFor();
    await page.getByLabel("Amount in sats").fill("7");
    await page.keyboard.press("Enter");
    await page.getByText("Waiting for the payment...").waitFor();
    await page.keyboard.press("Escape");
  }
  const tags = w.orders.map(({ request }) => request.tags.filter(([name]) => ["p", "e", "a", "k"].includes(name!)));
  assert.deepEqual(tags, [
    [["p", alice.pubkey], ["e", post.id], ["k", "1"]],
    [["p", alice.pubkey], ["a", `30023:${alice.pubkey}:my-post`], ["k", "30023"]],
  ]);
});

test("uses a button's heading and amount-colors attributes", async () => {
  const w = world([zap(50_000), zap(10_000_000)]);
  const attrs = `data-anyzap-heading="My Zaps" data-anyzap-target="${npub}" data-anyzap-view="list" data-anyzap-amount-colors="false" data-anyzap-relays="${ONE}"`;
  const page = await w.page(browser, button(attrs));
  await page.click("#open");
  await page.locator(".dialog-list .card").nth(1).waitFor();
  assert.equal(await text(page, "h2"), "My Zaps");
  assert.equal(await page.locator(".card.zap-amount-10k").count(), 0);
  await page.locator(".footer .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
});

test("ignores data-npub and data-nzv-id attributes and opens only on data-anyzap-target", async () => {
  const page = await world().page(
    browser,
    button(`data-npub="${npub}"`) +
      `<button id="one" data-nzv-id="${npub}">1</button><button id="own" data-anyzap-target="${npub}">own</button>`,
  );
  await page.locator("#open").evaluate((node) => {
    node.addEventListener("click", (event) => (node.dataset.prevented = String(event.defaultPrevented)));
  });
  await page.click("#open");
  assert.equal(await page.locator("#open").getAttribute("data-prevented"), "false");
  await page.click("#one");
  await page.waitForTimeout(200);
  assert.equal(await page.locator("dialog").count(), 0);
  await page.click("#own");
  await page.locator("dialog").waitFor();
});

test("says so when the recipient can't receive Zaps, or no relay answers", async () => {
  const w = world();
  w.relays[PROFILES]!.events = [profileEvent(alice, { name: "Alice" })];
  const page = await w.page(browser, button(`data-anyzap-target="${npub}" data-anyzap-view="list" data-anyzap-relays="wss://gone.test"`));
  await page.click("#open");
  await page.getByText("Couldn't reach the relays.").waitFor();
  assert.equal(await page.locator(".waiting-bolt").count(), 0);
  w.relays["wss://gone.test"] = { events: [zap(21_000)] };
  await page.getByRole("button", { name: "Try again" }).click();
  await page.locator(".dialog-list .card").waitFor();
  await page.locator(".footer .zap-button").click();
  await page.getByText("they can't receive Zaps").waitFor();
  assert.ok(await page.locator(".send-view .zap-button").isDisabled());
});

test("loads older Zaps on scroll, and fits a phone", async () => {
  const w = world(Array.from({ length: 65 }, (_, index) => zap((index + 1) * 1000, { created_at: 5000 - index })));
  const page = await w.page(browser, listButton, { mobile: true });
  await page.click("#open");
  await page.locator(".dialog-list .card").nth(10).waitFor();
  await shoot(page, "7-phone-list");
  for (let i = 0; i < 20 && (await page.locator(".list-end").isVisible()); i++) {
    await page.locator(".dialog-list").evaluate((list) => (list.scrollTop = list.scrollHeight));
    await page.waitForTimeout(100);
  }
  assert.equal(await page.locator(".dialog-list .card").count(), 65);
  const order = await page.locator(".dialog-list .card .amount .number").allInnerTexts();
  assert.deepEqual(order, Array.from({ length: 65 }, (_, index) => String(index + 1)));

  await page.locator(".footer .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await page.getByText("Waiting for the payment...").waitFor();
  await shoot(page, "8-phone-invoice");
  const overflow = await page.locator("dialog").evaluate((node) => node.scrollWidth > node.clientWidth);
  assert.equal(overflow, false);
});

test("speaks the visitor's language, or the one that the button names", async () => {
  const w = world([zap(1000, { sender: carol, extraTags: [["anon"]] })]);
  const page = await w.page(browser, listButton, { locale: "ja-JP" });
  await page.click("#open");
  await page.locator(".dialog-list").getByText("匿名", { exact: true }).waitFor();
  await page.locator(".footer .zap-button").click();
  await page.getByText("名前は出ません").waitFor();
  await page.getByRole("radio", { name: "500 sats", exact: true }).check();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "500 satsを送る" }).click();
  await page.getByText("支払いを待っています...").waitFor();
  await shoot(page, "9-ja-invoice");
  await page.getByRole("button", { name: "閉じる" }).click();
  await page.locator("dialog").waitFor({ state: "detached" });
  await page.locator("#open").evaluate((node) => node.setAttribute("data-anyzap-lang", "en"));
  await page.click("#open");
  await page.locator(".dialog-list").getByText("anonymous", { exact: true }).waitFor();
});

test("follows a post that names one other receiver, and says when it asks for a split", async () => {
  const w = world();
  w.relays[PROFILES]!.events.push(profileEvent(bob, { name: "Bob", lud16: "bob@other.wallet.test" }, 3000));
  const toBob = sign(alice, { kind: 1, content: "for Bob", tags: [["zap", bob.pubkey, "", "1"]] });
  const shared = sign(alice, { kind: 1, content: "for us", tags: [["zap", bob.pubkey, "", "1"], ["zap", alice.pubkey, "", "1"]] });
  w.relays[ONE]!.events.push(toBob, shared);
  const send = (id: string) => button(`data-anyzap-target="${id}" data-anyzap-view="send" data-anyzap-relays="${ONE}"`);

  const page = await w.page(browser, send(noteEncode(toBob.id)));
  await page.click("#open");
  await page.getByText("bob@other.wallet.test").waitFor();
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({ state: "detached" });
  await page.evaluate((html) => (document.body.innerHTML = html), send(noteEncode(shared.id)));
  await page.click("#open");
  await page.getByText("between 2 people").waitFor();
  await page.getByText("alice@good.wallet.test").waitFor();
});

test("can be used with the keyboard alone, and gives the focus back", async () => {
  const w = world([zap(1000)]);
  const page = await w.page(browser, listButton);
  await page.locator("#open").focus();
  await page.keyboard.press("Enter");
  const focused = () =>
    page.evaluate(() => {
      const inner = document.activeElement?.shadowRoot?.activeElement;
      return inner?.getAttribute("name") ?? inner?.className ?? document.activeElement?.id;
    });
  await page.locator(".footer .zap-button").focus();
  await page.keyboard.press("Enter");
  await page.getByText("alice@good.wallet.test").waitFor();
  assert.equal(await focused(), "amount");
  await page.keyboard.type("2100");
  assert.equal(await page.getByLabel("Amount in sats").inputValue(), "2,100");
  // Past the comment to the scale, which takes one stop with each arrow key.
  for (const name of ["comment", "scale"]) {
    await page.keyboard.press("Tab");
    assert.equal(await focused(), name);
  }
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowRight");
  await page.getByRole("button", { name: "Send 21 sats" }).waitFor();
  await page.keyboard.press("ArrowLeft");
  await page.getByRole("button", { name: "Send 1 sat" }).waitFor();

  // The way to the list is the last thing in the form. What was entered is still there afterwards.
  for (const name of ["zap-button wide", "wide list-button"]) {
    await page.keyboard.press("Tab");
    assert.equal(await focused(), name);
  }
  assert.equal(await page.locator(".back-button").isVisible(), false);
  await page.keyboard.press("Enter");
  await page.locator(".dialog-list .card").waitFor();
  assert.equal(await focused(), "cards dialog-list");
  await page.locator(".footer .zap-button").focus();
  await page.keyboard.press("Enter");
  assert.equal(await focused(), "amount");
  await page.getByRole("button", { name: "Send 1 sat" }).focus();
  await page.keyboard.press("Enter");
  await page.getByText("Waiting for the payment...").waitFor();
  await page.keyboard.press("Tab");
  // Without a touch screen no other wallets are offered, so copying is next.
  assert.equal(await focused(), "zap-button");
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({ state: "detached" });
  assert.equal(await focused(), "open");
});

test("shows the Zap as it will look while it is written, whatever the amount", async () => {
  const w = world();
  const page = await w.page(browser, sendButton);
  await page.click("#open");
  await page.getByText("alice@good.wallet.test").waitFor();
  const card = page.locator(".draft");
  const amount = page.getByLabel("Amount in sats");
  const look = () =>
    card.evaluate((node) => ({
      top: getComputedStyle(node.querySelector(".card-top")!).backgroundColor,
      knob: getComputedStyle(node.getRootNode() instanceof ShadowRoot ? (node.getRootNode() as ShadowRoot).querySelector(".knob")! : node).borderTopColor,
      isBig: node.classList.contains("big"),
    }));
  const chosen = () => page.locator(".scale input:checked").evaluateAll((nodes) => nodes.map((node) => (node as HTMLInputElement).value));

  await page.getByRole("radio", { name: "500 sats", exact: true }).check();
  assert.equal(await amount.inputValue(), "500");
  assert.deepEqual(await look(), { top: "rgb(0, 191, 165)", knob: "rgb(0, 191, 165)", isBig: false });
  // An amount between two stops has the color of the lower one, and chooses neither.
  await amount.fill("4999");
  assert.deepEqual(await look(), { top: "rgb(230, 81, 0)", knob: "rgb(230, 81, 0)", isBig: false });
  assert.deepEqual(await chosen(), []);
  await amount.fill("５０００");
  assert.equal(await amount.inputValue(), "5,000");
  assert.deepEqual(await look(), { top: "rgb(194, 24, 91)", knob: "rgb(194, 24, 91)", isBig: true });
  assert.deepEqual(await chosen(), ["5000"]);

  // The card grows with the comment, also when a larger amount makes that larger.
  const comment = page.getByLabel("Comment (optional)");
  const isCut = () => comment.evaluate((node) => node.scrollHeight > node.clientHeight + 1);
  await amount.fill("100");
  await comment.fill("Thanks a lot for writing all of this down. ".repeat(3).trim());
  assert.equal(await isCut(), false);
  await amount.fill("5000");
  assert.equal(await isCut(), false);

  // The cursor stays behind the digit that was typed.
  await amount.evaluate((node: HTMLInputElement) => node.setSelectionRange(1, 1));
  await page.keyboard.type("12");
  assert.equal(await amount.inputValue(), "512,000");
  assert.equal(await amount.evaluate((node: HTMLInputElement) => node.selectionStart), 3);

  for (const wrong of ["", "1.5", "-3", "0", "ten"]) {
    await amount.fill(wrong);
    await page.getByRole("button", { name: "Send a Zap" }).click();
    await page.getByText("Enter a whole number").waitFor();
    assert.equal((await look()).top, "rgba(0, 0, 0, 0)", wrong);
  }
  assert.equal(w.orders.length, 0);
});

test("the scale changes on a tap or a pull to the side, but not when a finger scrolls past", async () => {
  const w = world();
  const page = await w.page(browser, sendButton, { mobile: true });
  await page.setViewportSize({ width: 375, height: 420 });
  await page.click("#open");
  await page.getByText("alice@good.wallet.test").waitFor();
  const amount = page.getByLabel("Amount in sats");
  await page.locator(".scale").scrollIntoViewIfNeeded();
  const box = (await page.locator(".scale").boundingBox())!;
  const at = (stop: number) => box.x + (box.width * (stop + 0.5)) / 9;
  const y = box.y + 20;
  const touch = await page.context().newCDPSession(page);
  const send = (type: string, points: Array<[number, number]>) =>
    touch.send("Input.dispatchTouchEvent", { type: type as "touchStart", touchPoints: points.map(([x, y]) => ({ x, y })) });

  const scrolled = () => page.locator(".send-view").evaluate((node) => node.scrollTop);
  const before = await scrolled();
  await send("touchStart", [[at(7), y]]);
  for (let step = 1; step <= 10; step++) await send("touchMove", [[at(7) + step, y - step * 9]]);
  await send("touchEnd", []);
  assert.equal(await amount.inputValue(), "100");
  await page.waitForTimeout(200);
  assert.notEqual(await scrolled(), before);
  await page.locator(".send-view").evaluate((node, top) => (node.scrollTop = top), before);

  await send("touchStart", [[at(2), y]]);
  for (let step = 1; step <= 8; step++) await send("touchMove", [[at(2) + ((at(6) - at(2)) * step) / 8, y]]);
  await send("touchEnd", []);
  assert.equal(await amount.inputValue(), "2,000");
  await page.getByRole("radio", { name: "2,000 sats" }).focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await amount.inputValue(), "5,000");
  await page.keyboard.press("ArrowLeft");

  // The mouse works the same way, and where a pull ends isn't a click on that stop.
  await page.mouse.move(at(6), y);
  await page.mouse.down();
  assert.equal(await amount.inputValue(), "2,000");
  await page.mouse.move(at(8) + 200, y + 30, { steps: 5 });
  await page.mouse.up();
  assert.equal(await amount.inputValue(), "10,000");
  await page.mouse.click(at(4), y);
  assert.equal(await amount.inputValue(), "500");

  // Let go just outside, and then only passing over it.
  await page.mouse.move(at(4), box.y + 2);
  await page.mouse.down();
  await page.mouse.move(at(4), box.y - 6);
  await page.mouse.up();
  await page.mouse.move(at(4), y);
  await page.mouse.move(at(8), y, { steps: 5 });
  assert.equal(await amount.inputValue(), "500");
});

test("every stop of the scale can be read and hit on a narrow phone", async () => {
  const w = world();
  const page = await w.page(browser, sendButton, { mobile: true });
  await page.click("#open");
  await page.getByText("alice@good.wallet.test").waitFor();
  const amount = page.getByLabel("Amount in sats");
  for (const width of [320, 375]) {
    await page.setViewportSize({ width, height: 667 });
    await page.locator(".scale").scrollIntoViewIfNeeded();
    const stops = await page.locator(".stop").evaluateAll((nodes) =>
      nodes.map((node) => {
        const [stop, label] = [node.getBoundingClientRect(), node.querySelector("span")!.firstChild!];
        const range = document.createRange();
        range.selectNodeContents(label);
        const text = range.getBoundingClientRect();
        return { x: stop.x + stop.width / 2, y: stop.y + 16, width: stop.width, left: text.left, right: text.right };
      }),
    );
    // A finger needs 24px, and numbers that touch read as one.
    for (const [index, stop] of stops.entries()) {
      assert.ok(stop.width >= 24, `${width}: ${stop.width}`);
      if (index > 0) assert.ok(stop.left - stops[index - 1]!.right >= 4, `${width}: ${index}`);
    }
    const expected = ["1", "21", "100", "200", "500", "1,000", "2,000", "5,000", "10,000"];
    for (const [index, stop] of stops.entries()) {
      await page.mouse.click(stop.x, stop.y);
      assert.equal(await amount.inputValue(), expected[index]);
    }
    await page.mouse.move(stops.at(-1)!.x, stops[0]!.y);
    await page.mouse.down();
    for (const [index, stop] of [...stops.entries()].reverse()) {
      await page.mouse.move(stop.x, stop.y, { steps: 3 });
      assert.equal(await amount.inputValue(), expected[index]);
    }
    await page.mouse.up();
  }
});

test("what is on its way can't be changed any more", async () => {
  const w = world();
  w.relays[SLOW_PROFILES] = { events: [], delayMs: 1500 };
  const page = await w.page(browser, sendButton);
  await page.click("#open");
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "Send 100 sats" }).click();
  await page.getByText("Getting an invoice...").waitFor();
  await page.locator(".stop").nth(7).click({ force: true });
  await page.locator(".invoice-view").waitFor();
  assert.equal(await page.locator(".due .number").innerText(), "100");
  assert.equal(w.orders[0]!.request.tags.find(([name]) => name === "amount")![1], "100000");
});

test("fits small screens, and survives a double click", async () => {
  const w = world([zap(21_000_000_000, { comment: "x".repeat(200) })]);
  const page = await w.page(browser, listButton, { locale: "ja-JP", mobile: true });
  for (const [width, height, name] of [[320, 568, "portrait"], [667, 375, "landscape"]] as const) {
    await page.setViewportSize({ width, height });
    await page.dblclick("#open");
    await page.locator(".dialog-list .card").waitFor();
    const fits = () =>
      page.locator("dialog").evaluate((node) => {
        const box = node.getBoundingClientRect();
        return box.left >= 0 && box.top >= 0 && box.right <= innerWidth && box.bottom <= innerHeight && node.scrollWidth <= node.clientWidth;
      });
    assert.ok(await fits());
    await shoot(page, `10-${name}-list`);
    await page.locator(".footer .zap-button").click();
    await page.getByText("alice@good.wallet.test").waitFor();
    await page.getByRole("radio", { name: "10,000 sats", exact: true }).check();
    await page.locator(".send-view .zap-button").click();
    await page.locator(".invoice-view a.zap-button").scrollIntoViewIfNeeded();
    assert.ok(await fits());
    // Safari on some iPhones takes a basis of 0% for 0px, and cuts the dialog down to its header.
    // Chromium doesn't, so look at the basis itself.
    const bases = await page.locator(".view, .view > :not(.footer)").evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).flexBasis));
    assert.deepEqual(bases, Array(6).fill("auto"));
    await shoot(page, `10-${name}-invoice`);
    await page.locator(".close-button").click();
    await page.locator("dialog").waitFor({ state: "detached" });
  }
});

test("marks a Zap that somebody sent to themselves, though the same provider signed it", async () => {
  const w = world([
    zap(21_000, { extraTags: [["e", post.id]] }),
    // Carol's wallet is with Alice's provider. She names Alice's post, but pays herself.
    receipt({ wallet, sender: carol, recipient: carol.pubkey, msats: 9_000_000_000, extraTags: [["e", post.id]] }),
  ]);
  const page = await w.page(browser, button(`data-anyzap-target="${noteEncode(post.id)}" data-anyzap-view="list" data-anyzap-relays="${ONE}"`));
  await page.click("#open");
  await page.locator(".unverified:visible").waitFor();
  assert.match(await text(page, ".dialog-list .card:has(.unverified:not([hidden]))"), /9,000,000/);
  assert.equal(await page.locator(".unverified:visible").count(), 1);
  assert.equal(await page.locator(".card.zap-amount-10k").count(), 0);
});

test("shows no receipt as verified when the recipient's wallet can't be asked", async () => {
  const w = world([zap(10_000_000)]);
  w.relays[PROFILES]!.events = [profileEvent(alice, { name: "Alice", lud16: "alice@gone.test" })];
  const page = await w.page(browser, listButton);
  await page.click("#open");
  await page.locator(".unverified:visible").waitFor();
  assert.equal(await page.locator(".card.zap-amount-10k").count(), 0);
});

/** Opens the form, and adds an extension only when told to. */
async function openWithLateExtension(w: World) {
  const page = await w.page(browser, sendButton);
  await page.exposeFunction("signAsBob", (event: { kind: number; created_at: number; tags: string[][]; content: string }) => sign(bob, event));
  await page.click("#open");
  await page.getByText("Your name won't be shown").waitFor();
  await page.getByText("alice@good.wallet.test").waitFor();
  const addExtension = () =>
    page.evaluate(() => {
      window.nostr = { getPublicKey: async () => "", signEvent: (event) => (window as any).signAsBob(event) };
    });
  return { page, addExtension };
}

test("finds an extension that loads after the form has opened", async () => {
  const w = world();
  const { page, addExtension } = await openWithLateExtension(w);
  await addExtension();
  await page.getByText("Anyone will be able to see your name").waitFor();
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await page.locator(".invoice-view").waitFor();
  assert.equal(w.orders[0]!.request.pubkey, bob.pubkey);
});

test("keeps its word about the name when an extension appears while the form is filled in", async () => {
  const w = world();
  const { page, addExtension } = await openWithLateExtension(w);
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await addExtension();
  const anonymous = page.getByRole("checkbox", { name: "Zap anonymously" });
  await anonymous.waitFor();
  assert.ok(await anonymous.isChecked());
  assert.ok(await page.getByText("Your name won't be shown").isVisible());
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await page.locator(".invoice-view").waitFor();
  assert.notEqual(w.orders[0]!.request.pubkey, bob.pubkey);
  assert.ok(w.orders[0]!.request.tags.some(([name]) => name === "anon"));
});

test("shows who the Zap will be from once a button is pressed, and never asks the extension by itself", async () => {
  const w = world();
  w.relays[PROFILES]!.events.push(profileEvent(carol, { name: "寿".repeat(3000) }));
  const nobody = person();
  const open = async () => {
    const page = await w.page(browser, sendButton);
    await page.setViewportSize({ width: 320, height: 568 });
    await page.exposeFunction("signAsCarol", (event: { kind: number; created_at: number; tags: string[][]; content: string }) => sign(carol, event));
    await page.evaluate(() => {
      const extension = { asked: 0, answer: undefined as string | undefined };
      Object.assign(window, { extension });
      window.nostr = {
        getPublicKey: async () => {
          extension.asked++;
          if (!extension.answer) throw new Error("declined");
          return extension.answer;
        },
        signEvent: (event) => (window as any).signAsCarol(event),
      };
    });
    await page.click("#open");
    await page.getByText("alice@good.wallet.test").waitFor();
    return page;
  };
  const accept = (page: Page, pubkey: string) => page.evaluate((key) => ((window as any).extension.answer = key), pubkey);
  const timesAsked = (page: Page) => page.evaluate(() => (window as any).extension.asked as number);
  const sender = (page: Page) => page.locator(".draft .sender");

  const page = await open();
  assert.match(await sender(page).innerText(), /You\s+Extension account/);
  assert.equal(await timesAsked(page), 0);
  await page.getByRole("radio", { name: "500 sats", exact: true }).check();
  await page.getByLabel("Comment (optional)").fill("Nice post");
  await shoot(page, "12-sender-start");

  // Declined: the form stays as it is, and works.
  await page.getByRole("button", { name: "Show my name" }).click();
  await page.getByRole("button", { name: "Try again" }).waitFor();
  assert.match(await sender(page).innerText(), /You/);
  assert.ok(await page.getByRole("button", { name: "Send 500 sats" }).isEnabled());

  await accept(page, bob.pubkey);
  await page.getByRole("button", { name: "Try again" }).press("Enter");
  await sender(page).getByText("Bob <img").waitFor();
  // The same button now leads to the login, for another account.
  assert.equal(await page.getByRole("button", { name: "Change the account" }).isVisible(), true);
  assert.match(await page.evaluate(() => document.querySelector("body > div:last-child")!.shadowRoot!.activeElement!.textContent!), /^Bob/);
  assert.equal(await page.getByLabel("Comment (optional)").inputValue(), "Nice post");
  await page.getByLabel("Zap anonymously").check();
  assert.match(await sender(page).innerText(), /anonymous/);
  assert.equal(await page.locator(".show-me").isVisible(), false);
  await page.getByLabel("Zap anonymously").uncheck();
  assert.match(await sender(page).innerText(), /Bob/);

  // It is remembered while the page is open. When another account signs, the form follows.
  await page.locator(".close-button").click();
  await page.click("#open");
  await sender(page).getByText("Bob <img").waitFor();
  assert.equal(await timesAsked(page), 2);
  await page.getByRole("button", { name: "Send 100 sats" }).click();
  await page.locator(".invoice-view").waitFor();
  assert.equal(w.orders[0]!.request.pubkey, carol.pubkey);
  await page.locator(".back-button").click();
  await sender(page).getByText("寿寿寿").waitFor();
  assert.equal(await timesAsked(page), 2);
  assert.ok((await page.locator(".draft .sender-name").boundingBox())!.height < 25);
  assert.ok(await page.locator(".send-view").evaluate((node) => node.scrollWidth <= node.clientWidth));
  await shoot(page, "12-sender-long");

  // Without a profile, it is still clear which account it is.
  const other = await open();
  await accept(other, nobody.pubkey);
  await other.getByRole("button", { name: "Show my name" }).click();
  await sender(other).getByText("nameless").waitFor();
  assert.match(await sender(other).innerText(), /npub1/);
});

test("finds a post on its author's own relays, and pays only who signed it", async () => {
  const OUTBOX = "wss://outbox.test";
  const w = world();
  const hidden = sign(alice, { kind: 1, content: "Only on my own relay" });
  w.relays[OUTBOX] = { events: [hidden] };
  w.relays[PROFILES]!.events.push(
    ...[alice, carol].map((by) => sign(by, { kind: 10002, tags: [["r", OUTBOX]] })),
    profileEvent(carol, { name: "Carol", lud16: "carol@good.wallet.test" }),
  );
  for (const author of [alice, carol]) {
    const target = neventEncode({ id: hidden.id, author: author.pubkey });
    const page = await w.page(browser, button(`data-anyzap-target="${target}" data-anyzap-relays="${ONE}" data-anyzap-view="send"`));
    await page.click("#open");
    await page.getByText("alice@good.wallet.test").waitFor();
  }
});

test("looks for the post again after it wasn't found", async () => {
  const w = world();
  const late = sign(alice, { kind: 1, content: "Not there yet" });
  const page = await w.page(browser, button(`data-anyzap-target="${noteEncode(late.id)}" data-anyzap-view="list" data-anyzap-relays="${ONE}"`));
  await page.click("#open");
  await page.locator(".footer .zap-button").click();
  await page.getByText("Couldn't find the post").waitFor();
  w.publish(ONE, late);
  await page.getByRole("button", { name: "See received Zaps" }).click();
  await page.locator(".footer .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  assert.equal(await page.getByText("Couldn't find the post").count(), 0);
});

test("doesn't take a silent relay for one without Zaps", async () => {
  const w = world();
  w.relays[ONE]!.silent = true;
  w.relays[TWO]!.down = true;
  const page = await w.page(browser, listButton);
  await page.click("#open");
  await page.getByText("Couldn't reach the relays.").waitFor();
});

test("sees the payment though the wallet's clock is minutes behind", async () => {
  const w = world();
  const page = await w.page(browser, listButton);
  await page.click("#open");
  await page.locator(".footer .zap-button").click();
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await page.locator(".invoice-view").waitFor();
  w.payLastOrder(ONE, now() - 300);
  await page.getByText("Your Zap has arrived").waitFor();
});

test("doesn't follow a link or send a form on the way to the dialog", async () => {
  const page = await world().page(
    browser,
    `<a id="link" href="/elsewhere" data-anyzap-target="${npub}">Zap</a><form action="/sent"><button id="inside" data-anyzap-target="${npub}">Zap</button></form>`,
  );
  for (const id of ["#link", "#inside"]) {
    await page.click(id);
    await page.locator("dialog").waitFor();
    assert.equal(new URL(page.url()).pathname, "/");
    await page.keyboard.press("Escape");
    await page.locator("dialog").waitFor({ state: "detached" });
  }
});

test("uses a host-supplied signer without touching window.nostr or the built-in login", async () => {
  const w = world();
  w.relays[PROFILES]!.events.push(profileEvent(carol, { name: "Carol" }, 1000));
  const open = (page: Page, options: Record<string, unknown>) =>
    page.evaluate(
      (opts) =>
        (window as unknown as { anyzap: { openZapDialog(o: Record<string, unknown>): { close(): void } } }).anyzap.openZapDialog(opts),
      options,
    );
  const closeDialog = async (page: Page) => {
    await page.locator(".close-button").click();
    await page.locator("dialog").waitFor({ state: "detached" });
  };

  const page = await w.page(browser, "");
  const loginLoads: string[] = [];
  page.on("request", (request) => request.url().includes("login.js") && loginLoads.push(request.url()));
  await page.exposeFunction("signAsBob", (event: { kind: number; created_at: number; tags: string[][]; content: string }) => sign(bob, event));
  await page.exposeFunction("signAsCarol", (event: { kind: number; created_at: number; tags: string[][]; content: string }) => sign(carol, event));
  await page.evaluate((carolPubkey) => {
    localStorage.setItem("anyzap-login", JSON.stringify({ pubkey: carolPubkey, method: "nip46" }));
    window.nostr = {
      getPublicKey: async () => {
        throw new Error("window.nostr should not be called");
      },
      signEvent: async () => {
        throw new Error("window.nostr should not be called");
      },
    };
  }, carol.pubkey);

  // Invalid signer.pubkey throws synchronously.
  const threw = await page.evaluate((target) => {
    try {
      (window as unknown as { anyzap: { openZapDialog(o: Record<string, unknown>): void } }).anyzap.openZapDialog({
        target,
        signer: { pubkey: "not-hex", signEvent: async (e: unknown) => e },
      });
      return false;
    } catch {
      return true;
    }
  }, npub);
  assert.equal(threw, true);

  // Known pubkey (uppercase accepted): shows sender name, hides login/change buttons, signs with host signer.
  await page.evaluate(
    ({ target, relay, pubkey }) => {
      (window as unknown as { anyzap: { openZapDialog(o: Record<string, unknown>): void } }).anyzap.openZapDialog({
        target,
        view: "send",
        relays: [relay],
        signer: {
          pubkey: pubkey.toUpperCase(),
          signEvent: (event: unknown) => (window as unknown as { signAsBob(e: unknown): Promise<unknown> }).signAsBob(event),
        },
      });
    },
    { target: npub, relay: ONE, pubkey: bob.pubkey },
  );
  await page.locator(".draft .sender").getByText("Bob <img").waitFor();
  assert.equal(await page.locator(".show-me").isVisible(), false);
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await page.locator(".invoice-view").waitFor();
  assert.equal(w.orders[0]!.request.pubkey, bob.pubkey);
  // Toggling anonymous works cleanly alongside a host signer.
  await page.locator(".back-button").click();
  await page.getByLabel("Zap anonymously").check();
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await page.locator(".invoice-view").waitFor();
  assert.ok(w.orders[1]!.request.tags.some(([name]) => name === "anon"));
  await closeDialog(page);

  // getPublicKey() resolves pubkey when omitted.
  await page.evaluate(
    ({ target, relay, pubkey }) => {
      (window as unknown as { anyzap: { openZapDialog(o: Record<string, unknown>): void } }).anyzap.openZapDialog({
        target,
        view: "send",
        relays: [relay],
        signer: {
          getPublicKey: async () => pubkey,
          signEvent: (event: unknown) => (window as unknown as { signAsBob(e: unknown): Promise<unknown> }).signAsBob(event),
        },
      });
    },
    { target: npub, relay: ONE, pubkey: bob.pubkey },
  );
  await page.locator(".draft .sender").getByText("Bob <img").waitFor();
  assert.equal(await page.locator(".show-me").isVisible(), false);
  await closeDialog(page);

  // Wrong pubkey and malformed signature fail cleanly without creating an invoice.
  await page.evaluate(
    ({ target, relay, pubkey }) => {
      (window as unknown as { anyzap: { openZapDialog(o: Record<string, unknown>): void } }).anyzap.openZapDialog({
        target,
        view: "send",
        relays: [relay],
        signer: {
          pubkey,
          signEvent: (event: unknown) => (window as unknown as { signAsCarol(e: unknown): Promise<unknown> }).signAsCarol(event),
        },
      });
    },
    { target: npub, relay: ONE, pubkey: bob.pubkey },
  );
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "Send 100 sats" }).click();
  await page.getByText("The Zap wasn't signed.").waitFor();
  assert.equal(w.orders.length, 2);
  await closeDialog(page);

  await page.evaluate(
    ({ target, relay, pubkey }) => {
      (window as unknown as { anyzap: { openZapDialog(o: Record<string, unknown>): void } }).anyzap.openZapDialog({
        target,
        view: "send",
        relays: [relay],
        signer: { pubkey, signEvent: async () => ({}) },
      });
    },
    { target: npub, relay: ONE, pubkey: bob.pubkey },
  );
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "Send 100 sats" }).click();
  await page.getByText("The signature that came back is invalid.").waitFor();
  assert.equal(w.orders.length, 2);
  await closeDialog(page);

  // Cached NIP-07 pubkey from another dialog must not leak when getPublicKey() fails; signing still fills it afterward.
  const fresh = await w.page(browser, "");
  await fresh.exposeFunction("signAsCarol", (event: { kind: number; created_at: number; tags: string[][]; content: string }) => sign(carol, event));
  await fresh.exposeFunction("signAsBob", (event: { kind: number; created_at: number; tags: string[][]; content: string }) => sign(bob, event));
  await fresh.evaluate((carolPubkey) => {
    window.nostr = {
      getPublicKey: async () => carolPubkey,
      signEvent: (event) => (window as unknown as { signAsCarol(e: unknown): Promise<any> }).signAsCarol(event),
    };
  }, carol.pubkey);
  await open(fresh, { target: npub, view: "send", relays: [ONE] });
  await fresh.getByRole("button", { name: "Show my name" }).click();
  await fresh.locator(".draft .sender").getByText("Carol").waitFor();
  await closeDialog(fresh);

  await fresh.evaluate(
    ({ target, relay }) => {
      (window as unknown as { anyzap: { openZapDialog(o: Record<string, unknown>): void } }).anyzap.openZapDialog({
        target,
        view: "send",
        relays: [relay],
        signer: {
          getPublicKey: async () => {
            throw new Error("unavailable");
          },
          signEvent: (event: unknown) => (window as unknown as { signAsBob(e: unknown): Promise<unknown> }).signAsBob(event),
        },
      });
    },
    { target: npub, relay: ONE },
  );
  await fresh.getByText("alice@good.wallet.test").waitFor();
  assert.equal(await fresh.locator(".draft .sender-name").innerText(), "You");
  assert.equal(await fresh.locator(".show-me").isVisible(), false);
  await fresh.getByRole("button", { name: "Send 100 sats" }).click();
  await fresh.locator(".invoice-view").waitFor();
  assert.equal(w.orders.at(-1)!.request.pubkey, bob.pubkey);
  await fresh.locator(".back-button").click();
  await fresh.locator(".draft .sender").getByText("Bob <img").waitFor();
  assert.deepEqual(loginLoads, []);
});

test("disables the built-in login when login is false, while keeping NIP-07 and anonymous Zaps", async () => {
  const w = world();
  const page = await w.page(browser, "");
  const loginLoads: string[] = [];
  page.on("request", (request) => request.url().includes("login.js") && loginLoads.push(request.url()));
  await page.evaluate((carolPubkey) => {
    localStorage.setItem("anyzap-login", JSON.stringify({ pubkey: carolPubkey, method: "nip46" }));
  }, carol.pubkey);
  await page.evaluate(
    ({ target, relay }) => {
      (window as unknown as { anyzap: { openZapDialog(o: Record<string, unknown>): void } }).anyzap.openZapDialog({
        target,
        view: "send",
        relays: [relay],
        login: false,
      });
    },
    { target: npub, relay: ONE },
  );
  await page.getByText("alice@good.wallet.test").waitFor();
  assert.equal(await page.locator(".draft .sender-name").innerText(), "anonymous");
  assert.equal(await page.locator(".show-me").isVisible(), false);
  await page.getByRole("button", { name: "Send 100 sats" }).click();
  await page.locator(".invoice-view").waitFor();
  assert.ok(w.orders[0]!.request.tags.some(([name]) => name === "anon"));
  await page.locator(".close-button").click();
  await page.locator("dialog").waitFor({ state: "detached" });

  // With a NIP-07 extension, Show my name still works, but Change (built-in login) stays hidden.
  await page.evaluate((bobPubkey) => {
    window.nostr = {
      getPublicKey: async () => bobPubkey,
      signEvent: async () => {
        throw new Error("unused");
      },
    };
  }, bob.pubkey);
  await page.evaluate(
    ({ target, relay }) => {
      (window as unknown as { anyzap: { openZapDialog(o: Record<string, unknown>): void } }).anyzap.openZapDialog({
        target,
        view: "send",
        relays: [relay],
        login: false,
      });
    },
    { target: npub, relay: ONE },
  );
  await page.getByRole("button", { name: "Show my name" }).click();
  await page.locator(".draft .sender").getByText("Bob <img").waitFor();
  assert.equal(await page.locator(".show-me").isVisible(), false);
  assert.deepEqual(loginLoads, []);
});

test("uses pre-fetched verified event and profile options, ignoring invalid ones", async () => {
  const w = world();
  w.relays[ONE]!.events = [];
  w.relays[PROFILES]!.events = [profileEvent(bob, { name: "Bob", lud16: "bob@other.wallet.test" }, 1000)];
  const missingPost = sign(alice, { kind: 1, content: "Not on any relay" });
  const singleZapPost = sign(alice, { kind: 1, content: "For Bob", tags: [["zap", bob.pubkey]] });
  const splitPost = sign(alice, { kind: 1, content: "Split", tags: [["zap", bob.pubkey, "", "1"], ["zap", alice.pubkey, "", "1"]] });
  const addrEvent = sign(alice, { kind: 30023, content: "Long post", tags: [["d", "cached:article"]] });
  const cachedAlice = profileEvent(alice, { name: "Cached Alice", lud16: "alice@good.wallet.test" }, 1000);
  const open = (page: Page, options: Record<string, unknown>) =>
    page.evaluate(
      (opts) => (window as unknown as { anyzap: { openZapDialog(o: Record<string, unknown>): void } }).anyzap.openZapDialog(opts),
      options,
    );
  const closeDialog = async (page: Page) => {
    await page.locator(".close-button").click();
    await page.locator("dialog").waitFor({ state: "detached" });
  };

  // Pre-fetched profile works even when PROFILE_RELAYS have no profile.
  const page = await w.page(browser, "");
  await open(page, { target: npub, view: "send", relays: [ONE], profile: cachedAlice });
  await page.locator(".recipient-name").getByText("Cached Alice").waitFor();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "Send 100 sats" }).click();
  await page.locator(".invoice-view").waitFor();
  await closeDialog(page);

  // Valid pre-fetched event skips relay lookup for note, zap-tag, split, and naddr targets.
  await open(page, { target: noteEncode(missingPost.id), view: "send", relays: [ONE], event: missingPost, profile: cachedAlice });
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "Send 100 sats" }).click();
  await page.locator(".invoice-view").waitFor();
  assert.deepEqual(
    w.orders.at(-1)!.request.tags.filter(([name]) => ["p", "e", "k"].includes(name!)),
    [["p", alice.pubkey], ["e", missingPost.id], ["k", "1"]],
  );
  assert.equal(w.asked.some(({ filters }) => filters.some((f) => f.ids?.includes(missingPost.id))), false);
  await closeDialog(page);

  await open(page, { target: noteEncode(singleZapPost.id), view: "send", relays: [ONE], event: singleZapPost });
  await page.getByText("bob@other.wallet.test").waitFor();
  await closeDialog(page);

  await open(page, { target: noteEncode(splitPost.id), view: "send", relays: [ONE], event: splitPost, profile: cachedAlice });
  await page.getByText("between 2 people").waitFor();
  await page.getByText("alice@good.wallet.test").waitFor();
  await closeDialog(page);

  const naddr = naddrEncode({ kind: 30023, pubkey: alice.pubkey, identifier: "cached:article" });
  await open(page, { target: naddr, view: "send", relays: [ONE], event: addrEvent, profile: cachedAlice });
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "Send 100 sats" }).click();
  await page.locator(".invoice-view").waitFor();
  assert.deepEqual(
    w.orders.at(-1)!.request.tags.filter(([name]) => ["p", "a", "k"].includes(name!)),
    [["p", alice.pubkey], ["a", `30023:${alice.pubkey}:cached:article`], ["k", "30023"]],
  );
  assert.equal(w.asked.some(({ filters }) => filters.some((f) => f.kinds?.includes(30023))), false);
  await closeDialog(page);

  // Tampered or mismatched event is ignored and falls back to relays.
  const otherMissing = sign(alice, { kind: 1, content: "Another missing post" });
  await open(page, {
    target: noteEncode(otherMissing.id),
    view: "send",
    relays: [ONE],
    event: { ...otherMissing, content: "Tampered" },
  });
  await page.getByText("Couldn't find the post").waitFor();
  await closeDialog(page);

  await open(page, { target: noteEncode(otherMissing.id), view: "send", relays: [ONE], event: missingPost });
  await page.getByText("Couldn't find the post").waitFor();
  await closeDialog(page);

  // Tampered profile is ignored when relays have none.
  const fresh = await w.page(browser, "");
  await open(fresh, {
    target: npub,
    view: "send",
    relays: [ONE],
    profile: { ...cachedAlice, content: JSON.stringify({ name: "Tampered" }) },
  });
  await fresh.getByText("Couldn't find the recipient's profile").waitFor();
  await fresh.context().close();

  // A newer profile on a relay supersedes the supplied profile.
  w.relays[PROFILES]!.events.push(profileEvent(alice, { name: "Newer Alice", lud16: "alice@good.wallet.test" }, 2000));
  const newerPage = await w.page(browser, "");
  await open(newerPage, { target: npub, view: "send", relays: [ONE], profile: cachedAlice });
  await newerPage.locator(".recipient-name").getByText("Newer Alice").waitFor();
});

test("doesn't load received Zaps while opening directly to send, until the list is shown", async () => {
  const w = world([zap(100_000, { created_at: now() - 100 })]);
  const page = await w.page(browser, button(`data-anyzap-target="${npub}" data-anyzap-relays="${ONE}"`));
  await page.click("#open");
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.evaluate(() => {
    const change = (state: string) => {
      Object.defineProperty(document, "visibilityState", { value: state, configurable: true });
      document.dispatchEvent(new Event("visibilitychange"));
    };
    const { now } = Date;
    change("hidden");
    Date.now = () => now() + 10_000;
    change("visible");
  });
  await page.waitForTimeout(200);
  assert.equal(w.asked.some(({ filters }) => filters.some((f) => f.kinds?.includes(9735))), false);
  await page.locator(".list-button").click();
  await page.locator(".dialog-list .card").waitFor();
  assert.equal(await page.locator(".dialog-list .card").count(), 1);
  assert.equal(await text(page, ".dialog-list .amount .number"), "100");
  await page.context().close();

  // Paying from send without visiting the list first still listens and loads past Zaps afterward.
  const second = await w.page(browser, button(`data-anyzap-target="${npub}" data-anyzap-relays="${ONE}"`));
  await second.click("#open");
  await second.getByText("alice@good.wallet.test").waitFor();
  await second.getByRole("radio", { name: "1 sat", exact: true }).check();
  await second.getByRole("button", { name: "Send 1 sat" }).click();
  await second.getByText("Waiting for the payment...").waitFor();
  w.payLastOrder(ONE);
  await second.getByText("Your Zap has arrived").waitFor();
  assert.equal(await text(second, ".dialog-list .card.just-arrived .amount .number"), "1");
  await second.locator(".dialog-list .card").nth(1).waitFor();
  assert.equal(await second.locator(".dialog-list .card").count(), 2);
  await second.context().close();

  // WebLN reporting payment before the receipt arrives also loads past Zaps without losing the live receipt.
  const w3 = world([zap(100_000, { created_at: now() - 100 })]);
  const third = await w3.page(browser, button(`data-anyzap-target="${npub}" data-anyzap-relays="${ONE}"`), {
    init: () => {
      window.webln = { enable: async () => {}, sendPayment: async () => {} };
    },
  });
  await third.click("#open");
  await third.getByText("alice@good.wallet.test").waitFor();
  await third.getByRole("radio", { name: "1 sat", exact: true }).check();
  await third.getByRole("button", { name: "Send 1 sat" }).click();
  await third.getByRole("button", { name: "Pay with the browser wallet" }).click();
  await third.getByText("Payment sent. Waiting for the Zap to arrive...").waitFor();
  await third.locator(".dialog-list .card").waitFor();
  w3.payLastOrder(ONE);
  await third.getByText("Your Zap has arrived").waitFor();
  assert.equal(await text(third, ".dialog-list .card.just-arrived .amount .number"), "1");
  await third.locator(".dialog-list .card").nth(1).waitFor();
  assert.equal(await third.locator(".dialog-list .card").count(), 2);
});

test("closes the open dialog when another one is opened", async () => {
  const w = world();
  w.relays[PROFILES]!.events.push(profileEvent(bob, { name: "Bob", lud16: "bob@other.wallet.test" }, 2000));
  const page = await w.page(browser, "");
  const open = (options: Record<string, unknown>, saveAs?: string) =>
    page.evaluate(
      ({ opts, key }) => {
        const handle = (window as unknown as { anyzap: { openZapDialog(o: Record<string, unknown>): { close(): void } } }).anyzap.openZapDialog(opts);
        if (key) (window as unknown as Record<string, unknown>)[key] = handle;
      },
      { opts: options, key: saveAs },
    );
  await open({ target: npub, relays: [ONE], lang: "en" }, "__first");
  await page.getByText("alice@good.wallet.test").waitFor();
  const threw = await page.evaluate(() => {
    try {
      (window as unknown as { anyzap: { openZapDialog(o: Record<string, unknown>): void } }).anyzap.openZapDialog({
        target: "not-a-target",
        lang: "ja",
        theme: "dark",
      });
      return false;
    } catch {
      return true;
    }
  });
  assert.equal(threw, true);
  assert.equal(await page.locator("dialog[open]").count(), 1);
  await page.getByText("alice@good.wallet.test").waitFor();

  // The failed call must not overwrite shared login settings, and opening a replacement closes keytten too.
  await page.getByRole("button", { name: "Log in to show my name" }).click();
  await page.locator('[data-method="nip46"]').waitFor();
  assert.doesNotMatch(await page.locator('[data-method="nip46"]').innerText(), /[\u3040-\u30ff\u4e00-\u9faf]/);
  await open({ target: npubEncode(bob.pubkey), relays: [ONE] });
  await page.locator('[data-method="nip46"]').waitFor({ state: "hidden" });
  await page.getByText("bob@other.wallet.test").waitFor();
  assert.equal(await page.locator("dialog[open]").count(), 1);

  // Closing the stale handle must not close the replacement dialog.
  await page.evaluate(() => (window as unknown as { __first: { close(): void } }).__first.close());
  await page.waitForTimeout(100);
  assert.equal(await page.locator("dialog[open]").count(), 1);
  await page.getByText("bob@other.wallet.test").waitFor();
});

test("starts the scale at 1 sat, and says what a wallet takes that wants more", async () => {
  const w = world([zap(1000)]);
  w.minSendable = 10_000;
  const page = await w.page(browser, `<any-zap target="${npub}" relays="${ONE}"></any-zap>`);
  await page.locator("any-zap .card .amount").getByText("1 sat", { exact: true }).waitFor();
  await page.locator("any-zap .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  assert.deepEqual(await page.locator(".stop").allInnerTexts(), ["1", "21", "100", "200", "500", "1k", "2k", "5k", "10k"]);
  assert.equal(await page.getByRole("button", { name: "Send 100 sats" }).count(), 1);
  assert.equal(await text(page, ".draft .sats small"), "sats");
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  assert.equal(await text(page, ".draft .sats small"), "sat");
  await page.getByRole("button", { name: "Send 1 sat", exact: true }).click();
  await page.getByText("The recipient's wallet accepts 10 to 1,000,000 sats.").waitFor();
  assert.deepEqual(w.orders, []);

  // The amount can still be changed. Less than a wallet takes is never asked for.
  await page.getByLabel("Amount in sats").fill("10");
  await page.getByRole("button", { name: "Send 10 sats" }).click();
  await page.locator(".invoice-view").getByText("10 sats").waitFor();
});
