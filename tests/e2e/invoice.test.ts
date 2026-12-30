// What goes on behind the invoice: waiting for the receipt, and the timers of its buttons.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { npubEncode } from "nostr-tools/nip19";
import type { Browser, Page } from "playwright";
import { person, profileEvent } from "../fixtures.ts";
import { launch, World } from "./harness.ts";

const ONE = "wss://one.test";
const PROFILES = "wss://purplepag.es";

const alice = person();
const wallet = person();
const listButton = `<button id="open" data-anyzap-target="${npubEncode(alice.pubkey)}" data-anyzap-view="list" data-anyzap-relays="${ONE}">Open</button>`;

let browser: Browser;
before(async () => {
  browser = await launch();
});
after(() => browser.close());

const world = () =>
  new World(wallet, {
    [ONE]: { events: [] },
    [PROFILES]: { events: [profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }, 1000)] },
  });

/** A browser wallet whose every answer is given by the test. */
function slowWallet(): void {
  const state = { enabling: [] as (() => void)[], paying: [] as (() => void)[], asked: [] as string[] };
  window.webln = {
    enable: () => new Promise<void>((resolve) => state.enabling.push(resolve)),
    sendPayment: (invoice: string) => {
      state.asked.push(invoice);
      return new Promise<void>((resolve) => state.paying.push(resolve));
    },
  };
  Object.assign(window, { wallet: state });
}

const enable = (page: Page, index: number) => page.evaluate((i) => (window as any).wallet.enabling[i](), index);
const pay = (page: Page, index: number) => page.evaluate((i) => (window as any).wallet.paying[i](), index);
const asked = (page: Page) => page.evaluate(() => (window as any).wallet.asked as string[]);

const payButton = (page: Page) => page.getByRole("button", { name: "Pay with the browser wallet" });
const back = (page: Page) => page.getByRole("button", { name: "Back" }).click();
const comment = (page: Page) => page.getByPlaceholder("Comment (optional)");

async function makeInvoice(page: Page): Promise<void> {
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await page.getByText("Waiting for the payment...").waitFor();
}

async function openInvoice(page: Page): Promise<void> {
  await page.click("#open");
  await page.locator(".footer .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await makeInvoice(page);
}

/** How often the relay was asked for every receipt of the recipient, as while a payment is awaited. */
const watches = (w: World) =>
  w.asked.filter(({ filters }) => filters.some((filter) => filter.kinds?.includes(9735) && !filter.limit)).length;

test("stops watching for the payment when the person goes back from the invoice", async () => {
  const w = world();
  const page = await w.page(browser, listButton);
  await page.clock.install();
  await openInvoice(page);
  const before = watches(w);
  await page.clock.runFor(10_000);
  await page.waitForTimeout(200);
  assert.ok(watches(w) > before, "renews the subscription while the invoice is shown");

  await back(page);
  await page.waitForTimeout(200);
  const after = watches(w);
  await page.clock.runFor(30_000);
  await page.waitForTimeout(200);
  assert.equal(watches(w), after);
});

test("leaves the form alone when an invoice that was given up is paid after all", async () => {
  const w = world();
  const page = await w.page(browser, listButton);
  await openInvoice(page);
  await back(page);
  await comment(page).fill("another one");
  w.payLastOrder(ONE);
  await page.waitForTimeout(500);
  assert.ok(await page.locator(".send-view").isVisible());
  assert.equal(await comment(page).inputValue(), "another one");
});

test("says that the payment arrived without taking away a new form that was begun meanwhile", async () => {
  const w = world();
  const page = await w.page(browser, listButton, {
    init: () => {
      window.webln = { enable: async () => {}, sendPayment: async () => {} };
    },
  });
  await openInvoice(page);
  await payButton(page).click();
  await page.getByText("Payment sent.").waitFor();
  await page.locator(".footer .zap-button").click();
  await comment(page).fill("another one");
  w.payLastOrder(ONE);
  await page.getByText("Your Zap has arrived").waitFor();
  assert.ok(await page.locator(".send-view").isVisible());
  assert.equal(await comment(page).inputValue(), "another one");
});

test("lets a new invoice be paid while the wallet still starts up for one that was given up", async () => {
  const w = world();
  const page = await w.page(browser, listButton, { init: slowWallet });
  await openInvoice(page);
  await payButton(page).click();
  await back(page);
  await makeInvoice(page);
  assert.ok(await payButton(page).isEnabled());
  await payButton(page).click();
  // The old request is over now. It must neither pay, nor open the button of the new one.
  await enable(page, 0);
  await page.waitForTimeout(100);
  assert.deepEqual(await asked(page), []);
  assert.ok(await payButton(page).isDisabled());
  await enable(page, 1);
  await page.waitForTimeout(100);
  assert.deepEqual(await asked(page), [w.orders[1]!.invoice]);
  assert.ok(await payButton(page).isDisabled());
});

test("asks the wallet for no second payment while it still has the first one", async () => {
  const w = world();
  const page = await w.page(browser, listButton, { init: slowWallet });
  await openInvoice(page);
  await payButton(page).click();
  await enable(page, 0);
  await page.waitForTimeout(100);
  await back(page);
  await makeInvoice(page);
  assert.ok(await payButton(page).isDisabled());
  await pay(page, 0);
  await page.waitForTimeout(100);
  assert.ok(await payButton(page).isEnabled());
  // The old payment says nothing about the new invoice.
  assert.ok(await page.locator(".invoice-view").isVisible());
});

test("doesn't open the wallet's button with the delay of an earlier invoice", async () => {
  const w = world();
  const page = await w.page(browser, listButton);
  await page.clock.install();
  await openInvoice(page);
  await page.clock.pauseAt(Date.now() + 5_000);
  await page.evaluate(slowWallet);
  await page.clock.runFor(400);
  assert.ok(await payButton(page).isDisabled(), "just appeared");
  await back(page);
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await page.getByText("Waiting for the payment...").waitFor();
  await payButton(page).click();
  await page.clock.runFor(2_000);
  assert.ok(await payButton(page).isDisabled());
});

test("says for two seconds after the last copy that the invoice is copied", async () => {
  const w = world();
  const page = await w.page(browser, listButton);
  await page.clock.install();
  await openInvoice(page);
  await page.clock.pauseAt(Date.now() + 5_000);
  const copy = page.locator(".invoice-view > .zap-button:visible, .invoice-view > .secondary-button:visible");
  const label = await copy.innerText();
  await copy.click();
  await page.waitForTimeout(100);
  const copied = await copy.innerText();
  assert.notEqual(copied, label);
  await page.clock.runFor(1_500);
  await copy.click();
  await page.waitForTimeout(100);
  await page.clock.runFor(1_000);
  assert.equal(await copy.innerText(), copied);
  await page.clock.runFor(1_100);
  assert.equal(await copy.innerText(), label);

  // Nor does it carry over to the next invoice.
  await copy.click();
  await page.waitForTimeout(100);
  await back(page);
  await page.getByRole("button", { name: "Send 1 sat" }).click();
  await page.getByText("Waiting for the payment...").waitFor();
  assert.equal(await copy.innerText(), label);
});

async function installSubscriptionTracker(page: Page): Promise<void> {
  await page.evaluate(() => {
    const origSend = WebSocket.prototype.send;
    const watched = new WeakSet<WebSocket>();
    const active = new Map<string, string>();
    const events: Array<{ op: string; url: string; id: string }> = [];
    WebSocket.prototype.send = function (data) {
      if (!watched.has(this)) {
        watched.add(this);
        this.addEventListener("close", () => {
          for (const key of [...active.keys()]) {
            if (key.startsWith(`${this.url}|`)) active.delete(key);
          }
        });
      }
      if (typeof data === "string") {
        try {
          const parsed = JSON.parse(data);
          if (Array.isArray(parsed)) {
            const [op, id, ...filters] = parsed;
            if (op === "REQ") {
              active.set(`${this.url}|${id}`, JSON.stringify(filters));
              events.push({ op, url: this.url, id });
            } else if (op === "CLOSE") {
              active.delete(`${this.url}|${id}`);
              events.push({ op, url: this.url, id });
            }
          }
        } catch {}
      }
      return origSend.call(this, data);
    };
    Object.assign(window, {
      wsLog: {
        activeCount: (prefix: string) => [...active.keys()].filter((k) => k.startsWith(prefix)).length,
        reqs: (prefix: string) => events.filter((e) => e.op === "REQ" && e.url.startsWith(prefix)).length,
        closes: (prefix: string) => events.filter((e) => e.op === "CLOSE" && e.url.startsWith(prefix)).length,
        reset: () => {
          events.length = 0;
        },
      },
    });
  });
}

test("closes the live subscription when going back from the invoice in default send view", async () => {
  const sendButton = `<button id="open" data-anyzap-target="${npubEncode(alice.pubkey)}" data-anyzap-relays="${ONE}">Open</button>`;
  const w = world();
  const page = await w.page(browser, sendButton);
  await installSubscriptionTracker(page);
  await page.clock.install();
  await page.click("#open");
  await page.getByText("alice@good.wallet.test").waitFor();
  await makeInvoice(page);
  await page.waitForTimeout(100);
  assert.equal(await page.evaluate((r) => (window as any).wsLog.activeCount(r), ONE), 1);

  await page.evaluate(() => (window as any).wsLog.reset());
  await back(page);
  await page.waitForTimeout(200);
  assert.deepEqual(
    await page.evaluate((r) => ({
      reqs: (window as any).wsLog.reqs(r),
      closes: (window as any).wsLog.closes(r),
      active: (window as any).wsLog.activeCount(r),
    }), ONE),
    { reqs: 0, closes: 1, active: 0 },
  );

  await page.clock.runFor(30_000);
  await page.waitForTimeout(200);
  assert.equal(await page.evaluate((r) => (window as any).wsLog.reqs(r), ONE), 0);
  assert.equal(await page.evaluate((r) => (window as any).wsLog.activeCount(r), ONE), 0);

  await page.evaluate(() => {
    Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true });
    document.dispatchEvent(new Event("visibilitychange"));
    Object.defineProperty(document, "visibilityState", { value: "visible", configurable: true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.waitForTimeout(200);
  assert.equal(await page.evaluate((r) => (window as any).wsLog.reqs(r), ONE), 0);
  assert.equal(await page.evaluate((r) => (window as any).wsLog.activeCount(r), ONE), 0);
});

test("skips redundant re-subscriptions for a profile target when opening an invoice and going back in list view", async () => {
  const w = world();
  const page = await w.page(browser, listButton);
  await installSubscriptionTracker(page);
  await page.clock.install();
  await page.click("#open");
  await page.locator(".footer .zap-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.waitForTimeout(200);
  assert.equal(await page.evaluate((r) => (window as any).wsLog.activeCount(r), ONE), 1);

  await page.evaluate(() => (window as any).wsLog.reset());
  await makeInvoice(page);
  await page.waitForTimeout(100);
  await back(page);
  await page.waitForTimeout(200);
  assert.deepEqual(
    await page.evaluate((r) => ({
      reqs: (window as any).wsLog.reqs(r),
      closes: (window as any).wsLog.closes(r),
      active: (window as any).wsLog.activeCount(r),
    }), ONE),
    { reqs: 0, closes: 0, active: 1 },
  );
});
