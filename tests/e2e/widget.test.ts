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
const listButton = button(`data-anyzap-target="${npub}" data-anyzap-relays="${ONE},${TWO}"`);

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
  assert.equal(await page.locator(".zap-list-item").count(), 3);
  assert.deepEqual(await page.locator(".zap-amount .number").allInnerTexts(), ["21", "10,000", "500"]);
  assert.equal(await text(page, ".zap-list-item:first-child .zap-details"), "<b>nice</b>");
  await page.getByText("Bob <img").first().waitFor();
  assert.equal(await page.locator(".zap-list-item:nth-child(3) .sender-name").innerText(), "anonymous");
  await shoot(page, "1-list");
});

test("sends a Zap and shows it in the list as soon as the receipt arrives", async () => {
  const w = world([zap(100_000, { created_at: now() - 100 })]);
  const page = await w.page(browser, listButton);
  await page.click("#open");
  await page.locator(".footer .primary-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByText("this Zap will be anonymous").waitFor();
  await page.getByRole("button", { name: "500", exact: true }).click();
  await page.getByPlaceholder("Comment (optional)").fill("ありがとう！");
  await shoot(page, "2-send");
  await page.getByRole("button", { name: "Zap 500 sats" }).click();
  await page.getByText("Waiting for the payment...").waitFor();
  await shoot(page, "3-invoice");

  const { request, invoice } = w.orders[0]!;
  assert.equal(request.content, "ありがとう！");
  assert.deepEqual(request.tags.find((tag) => tag[0] === "relays"), ["relays", ONE, TWO]);
  assert.ok(request.tags.some((tag) => tag[0] === "anon"));
  assert.equal(await page.locator(".invoice-view a.primary-button").getAttribute("href"), `lightning:${invoice}`);
  await page.getByRole("button", { name: "Copy invoice" }).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), invoice);

  // Somebody else's receipt for another invoice must not count as our payment.
  w.publish(TWO, zap(500_000));
  await page.waitForTimeout(300);
  assert.ok(await page.locator(".invoice-view").isVisible());

  w.payLastOrder(TWO);
  await page.getByText("Your Zap has arrived").waitFor();
  assert.match(await text(page, ".zap-list-item.just-arrived"), /ありがとう！/);
  assert.equal(await page.locator(".zap-list-item").count(), 3);
  await shoot(page, "4-arrived");
});

test("marks a receipt that the recipient's wallet didn't sign, and gives it no color", async () => {
  const stranger = person();
  const w = world([zap(1000), zap(9_000_000_000, { wallet: stranger })]);
  const page = await w.page(browser, listButton);
  await page.click("#open");
  await page.locator(".unverified:visible").waitFor();
  assert.equal(await page.locator(".unverified:visible").count(), 1);
  assert.equal(await page.locator(".zap-amount-10k").count(), 0);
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
  await page.locator(".footer .primary-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  assert.ok(await page.getByLabel("Zap anonymously").isVisible());
  await page.getByRole("button", { name: "21", exact: true }).click();
  await page.getByRole("button", { name: "Zap 21 sats" }).click();
  await page.getByText("Payment sent.").waitFor();
  assert.equal(w.orders[0]!.request.pubkey, bob.pubkey);
  assert.equal(await page.evaluate(() => (window as unknown as { paid: string }).paid), w.orders[0]!.invoice);
  w.payLastOrder(ONE);
  await page.getByText("Your Zap has arrived").waitFor();
  await page.locator(".just-arrived").getByText("Bob").waitFor();
});

test("doesn't pay a Zap that the person backed out of", async () => {
  const w = world();
  w.relays[SLOW_PROFILES] = { events: [], delayMs: 1500 };
  const page = await w.page(browser, listButton, {
    init: () => {
      window.webln = { enable: async () => {}, sendPayment: async () => ((window as unknown as { paid: boolean }).paid = true) };
    },
  });
  await page.click("#open");
  await page.locator(".footer .primary-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByPlaceholder("Amount in sats").fill("1.5");
  await page.keyboard.press("Enter");
  await page.getByText("Enter a whole number").waitFor();
  await page.getByRole("button", { name: "10,000" }).click();
  await page.getByRole("button", { name: "Zap 10,000 sats" }).click();
  await page.getByText("Getting an invoice...").waitFor();
  await page.getByRole("button", { name: "Back" }).click();
  await page.waitForTimeout(2000);
  assert.equal(w.orders.length, 0);
  assert.equal(await page.evaluate(() => "paid" in window), false);
  assert.ok(await page.locator(".dialog-zap-list").isVisible());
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
  await page.locator(".footer .primary-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "21", exact: true }).click();
  await page.getByRole("button", { name: "Zap 21 sats" }).click();
  await page.getByText("Waiting for the payment...").waitFor();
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
  await page.locator(".footer .primary-button").click();
  // The old profile shows first, and the person is quick.
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "21", exact: true }).click();
  await page.getByRole("button", { name: "Zap 21 sats" }).click();
  await page.getByText("Waiting for the payment...").waitFor();
  assert.deepEqual(w.orders.map(({ host }) => host), ["new.wallet.test"]);
  await page.getByText("to alice@new.wallet.test").waitFor();
});

test("finds the receipt after a trip to a wallet app that cut the connections", async () => {
  const w = world();
  const page = await w.page(browser, listButton.replace("data-anyzap-relays", 'data-anyzap-view="send" data-anyzap-relays'));
  await page.click("#open");
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "21", exact: true }).click();
  await page.getByRole("button", { name: "Zap 21 sats" }).click();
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

test("works with nostr-zap's attributes, on buttons added later, and finds a post's author", async () => {
  const w = world();
  const page = await w.page(browser, "");
  const add = (html: string) => page.evaluate((markup) => (document.body.innerHTML = markup), html);

  await add(button(`data-npub="${npub}" data-note-id="${noteEncode(post.id)}" data-relays="${ONE}" data-button-color="#ff0"`));
  await page.click("#open");
  await page.getByText("alice@good.wallet.test").waitFor();
  assert.equal(await page.locator(".send-view .primary-button").evaluate((node) => getComputedStyle(node).color), "rgb(0, 0, 0)");
  await page.getByRole("button", { name: "Close" }).click();
  await page.locator("dialog").waitFor({ state: "detached" });

  const naddr = naddrEncode({ kind: 30023, pubkey: alice.pubkey, identifier: "my-post" });
  for (const id of [noteEncode(post.id), naddr]) {
    await add(button(`data-anyzap-target="${id}" data-anyzap-view="send" data-anyzap-relays="${ONE}"`));
    await page.click("#open");
    await page.getByText("alice@good.wallet.test").waitFor();
    await page.getByPlaceholder("Amount in sats").fill("7");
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

test("works with nostr-zap-view 1's attributes", async () => {
  const w = world([zap(50_000), zap(10_000_000)]);
  const old = `data-title="My Zaps" data-nzv-id="${npub}" data-zap-color-mode="false" data-relay-urls="${ONE}"`;
  const page = await w.page(browser, button(old));
  await page.click("#open");
  await page.locator(".zap-list-item").nth(1).waitFor();
  assert.equal(await text(page, "h2"), "My Zaps");
  assert.equal(await page.locator(".zap-amount-10k").count(), 0);
  await page.locator(".footer .primary-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
});

test("leaves old buttons to an old script on the page, but not its own", async () => {
  // nostr-zap-view 1 marks the buttons that it handles, and nostr-zap has a global.
  const page = await world().page(
    browser,
    button(`data-npub="${npub}"`) +
      `<button id="one" data-nzv-id="${npub}">1</button><button id="own" data-anyzap-target="${npub}">own</button>`,
    { head: "<script>window.nostrZap = {}</script>" },
  );
  await page.locator("#one").evaluate((node) => node.setAttribute("data-zap-view-id", "nostr-zap-view-0"));
  await page.click("#open");
  await page.click("#one");
  await page.waitForTimeout(200);
  assert.equal(await page.locator("dialog").count(), 0);
  await page.click("#own");
  await page.locator("dialog").waitFor();
});

test("says so when the recipient can't receive Zaps, or no relay answers", async () => {
  const w = world();
  w.relays[PROFILES]!.events = [profileEvent(alice, { name: "Alice" })];
  const page = await w.page(browser, button(`data-anyzap-target="${npub}" data-anyzap-relays="wss://gone.test"`));
  await page.click("#open");
  await page.getByText("Couldn't reach the relays.").waitFor();
  w.relays["wss://gone.test"] = { events: [zap(21_000)] };
  await page.getByRole("button", { name: "Try again" }).click();
  await page.locator(".zap-list-item").waitFor();
  await page.locator(".footer .primary-button").click();
  await page.getByText("they can't receive Zaps").waitFor();
  assert.ok(await page.locator(".send-view .primary-button").isDisabled());
});

test("loads older Zaps on scroll, and fits a phone", async () => {
  const w = world(Array.from({ length: 65 }, (_, index) => zap((index + 1) * 1000, { created_at: 5000 - index })));
  const page = await w.page(browser, listButton, { mobile: true });
  await page.click("#open");
  await page.locator(".zap-list-item").nth(10).waitFor();
  await shoot(page, "7-phone-list");
  for (let i = 0; i < 20 && (await page.locator(".list-end").isVisible()); i++) {
    await page.locator(".dialog-zap-list").evaluate((list) => (list.scrollTop = list.scrollHeight));
    await page.waitForTimeout(100);
  }
  assert.equal(await page.locator(".zap-list-item").count(), 65);
  const order = await page.locator(".zap-list-item .zap-amount .number").allInnerTexts();
  assert.deepEqual(order, Array.from({ length: 65 }, (_, index) => String(index + 1)));

  await page.locator(".footer .primary-button").click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "21", exact: true }).click();
  await page.getByRole("button", { name: "Zap 21 sats" }).click();
  await page.getByText("Waiting for the payment...").waitFor();
  await shoot(page, "8-phone-invoice");
  const overflow = await page.locator("dialog").evaluate((node) => node.scrollWidth > node.clientWidth);
  assert.equal(overflow, false);
});

test("speaks the visitor's language, or the one that the button names", async () => {
  const w = world([zap(1000, { sender: carol, extraTags: [["anon"]] })]);
  const page = await w.page(browser, listButton, { locale: "ja-JP" });
  await page.click("#open");
  await page.getByText("匿名", { exact: true }).waitFor();
  await page.locator(".footer .primary-button").click();
  await page.getByText("匿名のZapになります").waitFor();
  await page.getByRole("button", { name: "500", exact: true }).click();
  await page.getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("button", { name: "500 satsをZap" }).click();
  await page.getByText("支払いを待っています...").waitFor();
  await shoot(page, "9-ja-invoice");
  await page.getByRole("button", { name: "閉じる" }).click();
  await page.locator("dialog").waitFor({ state: "detached" });
  await page.locator("#open").evaluate((node) => node.setAttribute("data-anyzap-lang", "en"));
  await page.click("#open");
  await page.getByText("anonymous", { exact: true }).waitFor();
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
  await page.locator(".footer .primary-button").focus();
  await page.keyboard.press("Enter");
  await page.getByText("alice@good.wallet.test").waitFor();
  assert.equal(await focused(), "amount");
  await page.keyboard.type("21");
  await page.keyboard.press("Enter");
  await page.getByText("Waiting for the payment...").waitFor();
  await page.keyboard.press("Tab");
  assert.equal(await focused(), "secondary-button");
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({ state: "detached" });
  assert.equal(await focused(), "open");
});

test("fits small screens, and survives a double click", async () => {
  const w = world([zap(21_000_000_000, { comment: "x".repeat(200) })]);
  const page = await w.page(browser, listButton, { locale: "ja-JP" });
  for (const [width, height, name] of [[320, 568, "portrait"], [667, 375, "landscape"]] as const) {
    await page.setViewportSize({ width, height });
    await page.dblclick("#open");
    await page.locator(".zap-list-item").waitFor();
    const fits = () =>
      page.locator("dialog").evaluate((node) => {
        const box = node.getBoundingClientRect();
        return box.left >= 0 && box.top >= 0 && box.right <= innerWidth && box.bottom <= innerHeight && node.scrollWidth <= node.clientWidth;
      });
    assert.ok(await fits());
    await shoot(page, `10-${name}-list`);
    await page.locator(".footer .primary-button").click();
    await page.getByText("alice@good.wallet.test").waitFor();
    await page.getByRole("button", { name: "10,000" }).click();
    await page.locator(".send-view .primary-button").click();
    await page.locator(".invoice-view a.primary-button").scrollIntoViewIfNeeded();
    assert.ok(await fits());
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
  const page = await w.page(browser, button(`data-anyzap-target="${noteEncode(post.id)}" data-anyzap-relays="${ONE}"`));
  await page.click("#open");
  await page.locator(".unverified:visible").waitFor();
  assert.match(await text(page, ".zap-list-item:has(.unverified:not([hidden]))"), /9,000,000/);
  assert.equal(await page.locator(".unverified:visible").count(), 1);
  assert.equal(await page.locator(".zap-amount-10k").count(), 0);
});

test("shows no receipt as verified when the recipient's wallet can't be asked", async () => {
  const w = world([zap(10_000_000)]);
  w.relays[PROFILES]!.events = [profileEvent(alice, { name: "Alice", lud16: "alice@gone.test" })];
  const page = await w.page(browser, listButton);
  await page.click("#open");
  await page.locator(".unverified:visible").waitFor();
  assert.equal(await page.locator(".zap-amount-10k").count(), 0);
});

/** Opens the form, and adds an extension only when told to. */
async function openWithLateExtension(w: World) {
  const page = await w.page(browser, listButton.replace("data-anyzap-relays", 'data-anyzap-view="send" data-anyzap-relays'));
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
  await page.getByRole("button", { name: "21", exact: true }).click();
  await page.getByRole("button", { name: "Zap 21 sats" }).click();
  await page.locator(".invoice-view").waitFor();
  assert.equal(w.orders[0]!.request.pubkey, bob.pubkey);
});

test("keeps its word about the name when an extension appears while the form is filled in", async () => {
  const w = world();
  const { page, addExtension } = await openWithLateExtension(w);
  await page.getByRole("button", { name: "21", exact: true }).click();
  await addExtension();
  const anonymous = page.getByRole("checkbox", { name: "Zap anonymously" });
  await anonymous.waitFor();
  assert.ok(await anonymous.isChecked());
  assert.ok(await page.getByText("Your name won't be shown").isVisible());
  await page.getByRole("button", { name: "Zap 21 sats" }).click();
  await page.locator(".invoice-view").waitFor();
  assert.notEqual(w.orders[0]!.request.pubkey, bob.pubkey);
  assert.ok(w.orders[0]!.request.tags.some(([name]) => name === "anon"));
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
  const page = await w.page(browser, button(`data-anyzap-target="${noteEncode(late.id)}" data-anyzap-relays="${ONE}"`));
  await page.click("#open");
  await page.locator(".footer .primary-button").click();
  await page.getByText("Couldn't find the post").waitFor();
  w.publish(ONE, late);
  await page.getByRole("button", { name: "Back" }).click();
  await page.locator(".footer .primary-button").click();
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
  await page.locator(".footer .primary-button").click();
  await page.getByRole("button", { name: "21", exact: true }).click();
  await page.getByRole("button", { name: "Zap 21 sats" }).click();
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
