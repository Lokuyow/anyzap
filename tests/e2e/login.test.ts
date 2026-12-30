import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { after, before, test } from "node:test";
import { npubEncode } from "nostr-tools/nip19";
import type { Browser, Page, Route } from "playwright";
import type { NostrEvent } from "../../src/types.ts";
import { person, profileEvent, sign } from "../fixtures.ts";
import { launch, World } from "./harness.ts";
import { NosskeyApp } from "./nosskey.ts";
import { SignerApp } from "./signer.ts";

const alice = person();
const bob = person();
const wallet = person();
const PICTURE = "https://pictures.test/bob.png";

let browser: Browser;
before(async () => {
  browser = await launch();
});
after(() => browser.close());

const world = () =>
  new World(wallet, {
    "wss://relay.primal.net": { events: [] },
    "wss://purplepag.es": {
      events: [profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }), profileEvent(bob, { name: "Bob", picture: PICTURE })],
    },
  });

async function shoot(page: Page, name: string) {
  if (!process.env.SCREENSHOTS) return;
  await mkdir(process.env.SCREENSHOTS, { recursive: true });
  await page.screenshot({ path: `${process.env.SCREENSHOTS}/${name}.png`, animations: "disabled" });
}

const share = `anyzap/zap/#${new URLSearchParams({ target: npubEncode(alice.pubkey) })}`;

/** Opens a page of the site, and counts how often it loads the login. */
async function open(w: World, path: string, options: { mobile?: boolean; extension?: boolean } = {}) {
  const page = await w.page(browser, "", { path: "blank", locale: "ja-JP", mobile: options.mobile });
  const loads: string[] = [];
  page.on("request", (request) => request.url().includes("/login.js") && loads.push(request.url()));
  if (options.extension) {
    await page.exposeFunction("signAsBob", (event: Pick<NostrEvent, "kind" | "tags" | "content" | "created_at">) => sign(bob, event));
    await page.addInitScript((pubkey) => {
      const asked: string[] = [];
      Object.assign(window, { asked });
      window.nostr = {
        getPublicKey: async () => (asked.push("getPublicKey"), pubkey),
        signEvent: async (event) => (asked.push("signEvent"), (window as any).signAsBob(event)),
      };
    }, bob.pubkey);
  }
  await page.goto(`https://site.test/${path}`);
  return { page, loads };
}

const loginButton = (page: Page) => page.locator("nav .login");
const sender = (page: Page) => page.locator(".draft .sender");
const zap = (page: Page) => page.getByRole("button", { name: "Zapを送る" }).first();

const address = (page: Page) => page.locator(".recipient-address", { hasText: "alice@good.wallet.test" });
const send = (page: Page) => page.locator(".send-view button[type=submit]");

const zapInDialog = (page: Page) => page.locator(".dialog .footer .zap-button");

async function until(isDone: () => boolean) {
  for (let tries = 0; !isDone(); tries++) {
    assert.ok(tries < 100, "took too long");
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}

async function logInWithApp(page: Page, app: SignerApp) {
  await loginButton(page).click();
  await page.locator('[data-method="nip46"]').click();
  await page.locator('[data-way="bunker"]').click();
  await page.locator('input[name="bunker"]').fill(app.url);
  await page.locator('input[name="bunker"]').press("Enter");
  await page.getByRole("button", { name: "アカウント: Bob" }).waitFor();
}

test("needs no login, and loads and asks nothing until its button is pressed", async () => {
  const w = world();
  const { page, loads } = await open(w, share, { extension: true });
  await page.getByText("Alice").first().waitFor();
  assert.equal(await loginButton(page).innerText(), "ログイン");
  await shoot(page, "40-login-share");
  await zap(page).click();
  await address(page).waitFor();
  assert.match(await sender(page).innerText(), /あなた/);
  assert.equal(await page.getByRole("button", { name: "名前を表示" }).isVisible(), true);
  await page.getByLabel("匿名で送る").check();
  await send(page).click();
  await page.locator(".invoice-view").waitFor();
  assert.ok(w.orders[0]!.request.tags.some(([name]) => name === "anon"));
  assert.deepEqual(loads, []);
  assert.deepEqual(await page.evaluate(() => (window as any).asked), []);

  await page.locator(".close-button").click();
  await loginButton(page).click();
  await page.locator('[data-method="nip07"]').waitFor();
  // Neither typed secret keys nor new accounts, since other pages of the same host can read what is saved.
  assert.deepEqual(await page.locator("[data-method]").evaluateAll((all) => all.map((node) => (node as HTMLElement).dataset.method)), ["nip07", "nosskey", "nip46"]);
  assert.equal(await page.getByText("アカウントを新しく作る").count(), 0);
  assert.deepEqual(await page.evaluate(() => (window as any).asked), []);
  await shoot(page, "41-login-open");
});

test("signs with the account that is logged in, which the form shows from the start", async () => {
  const w = world();
  const { page, loads } = await open(w, share, { extension: true });
  await loginButton(page).click();
  await page.locator('[data-method="nip07"]').click();
  await page.getByRole("button", { name: "アカウント: Bob" }).waitFor();
  await shoot(page, "42-logged-in");
  assert.equal(loads.length, 1);
  await zap(page).click();
  await sender(page).getByText("Bob").waitFor();
  await address(page).waitFor();
  assert.equal(await page.getByRole("button", { name: "名前を表示" }).isVisible(), false);
  await page.getByLabel("匿名で送る").check();
  assert.doesNotMatch(await sender(page).innerText(), /Bob/);
  await page.getByLabel("匿名で送る").uncheck();
  await shoot(page, "43-logged-in-send");
  await send(page).click();
  await page.locator(".invoice-view").waitFor();
  assert.equal(w.orders[0]!.request.pubkey, bob.pubkey);
  await page.locator(".close-button").click();

  // The next page of the same tab knows it still, and shows no screen for that.
  await page.goto("https://site.test/anyzap/");
  await page.getByRole("button", { name: "アカウント: Bob" }).waitFor();
  await page.getByRole("textbox", { name: "対象のIDかURL" }).waitFor();
  await page.getByRole("button", { name: "自分の公開鍵を入れる", exact: true }).first().click();
  assert.equal(await page.getByRole("textbox", { name: "対象のIDかURL" }).inputValue(), npubEncode(bob.pubkey));
  // The usual relays have the Zaps, but nobody asks them who somebody is.
  assert.ok(w.asked.some(({ relay }) => relay === "wss://relay.primal.net"));
  assert.deepEqual(w.askedForProfiles, ["wss://purplepag.es"]);
  await shoot(page, "44-logged-in-setup");

  // The screens follow the language, and the login stays.
  await page.getByRole("button", { name: "English" }).click();
  await page.getByRole("button", { name: "Account: Bob" }).click();
  await page.getByRole("button", { name: "Log out" }).waitFor();
  await shoot(page, "45-account");
  await page.getByRole("button", { name: "Log out" }).click();
  await page.getByRole("button", { name: "Log in", exact: true }).waitFor();
  await page.getByRole("button", { name: "Fill in my npub from the extension" }).first().waitFor();
  const before = loads.length;
  await page.reload();
  await page.getByRole("button", { name: "Log in", exact: true }).or(page.getByRole("button", { name: "ログイン" })).waitFor();
  assert.equal(loads.length, before);
});

test("signs with a signer app on the phone, and keeps the form while that app is in front", async () => {
  const w = world();
  const app = new SignerApp(w, "wss://relay.primal.net", bob);
  const { page } = await open(w, share, { mobile: true });
  await loginButton(page).click();
  await page.locator('[data-method="nip46"]').click();
  const link = page.locator('a[href^="nostrconnect:"]');
  await link.waitFor();
  await shoot(page, "47-connect");
  const uri = (await link.getAttribute("href"))!;
  // It asks for the one signature that is needed here.
  assert.equal(new URL(uri).searchParams.get("perms"), "get_public_key,sign_event:9734");
  app.scan(uri);
  await page.getByRole("button", { name: "アカウント: Bob" }).waitFor();
  assert.equal(await page.evaluate(() => typeof window.nostr), "undefined");
  await zap(page).click();
  await sender(page).getByText("Bob").waitFor();
  await address(page).waitFor();
  await page.getByRole("radio", { name: "500 sats", exact: true }).check();
  await page.getByLabel("コメント").fill("いい記事だった");

  app.approves = false;
  await send(page).click();
  await page.getByRole("button", { name: "署名アプリで許可してください" }).waitFor();
  await shoot(page, "46-signing");
  // No answer: the way back is open, and what was entered is still there.
  await page.locator(".list-button").click();
  await zapInDialog(page).click();
  assert.equal(await page.getByLabel("コメント").inputValue(), "いい記事だった");
  await page.getByRole("button", { name: "500 satsを送る" }).click();
  await page.getByRole("button", { name: "署名アプリで許可してください" }).waitFor();
  await until(() => app.asked.filter((method) => method === "sign_event").length === 2);

  // The phone cuts the connections meanwhile, and the answers come once they are back.
  const show = (state: string) =>
    page.evaluate((value) => {
      Object.defineProperty(document, "visibilityState", { configurable: true, value });
      document.dispatchEvent(new Event("visibilitychange"));
    }, state);
  await show("hidden");
  w.dropConnections();
  app.approve();
  await show("visible");
  await page.locator(".invoice-view").waitFor();
  // Only the second request became an order.
  assert.equal(w.orders.length, 1);
  assert.equal(w.orders[0]!.request.pubkey, bob.pubkey);
  assert.equal(w.orders[0]!.request.content, "いい記事だった");

  await page.reload();
  await page.getByRole("button", { name: "アカウント: Bob" }).waitFor();
});

test("leads to the page on which a signer app wants an approval, above the form, and keeps the form", async () => {
  for (const mobile of [false, true]) {
    const w = world();
    const app = new SignerApp(w, "wss://signer.test", bob);
    app.approves = false;
    app.approvalPage = "https://signer.test/approve?id=1";
    const { page } = await open(w, share, { mobile });
    await page.evaluate(() => {
      const opened: unknown[] = [];
      Object.assign(window, { opened, open: (...args: unknown[]) => (opened.push(args), null) });
    });
    await logInWithApp(page, app);
    await zap(page).click();
    await address(page).waitFor();
    await page.getByRole("radio", { name: "500 sats", exact: true }).check();
    await page.getByLabel("コメント").fill("いい記事だった");

    const question = page.getByRole("heading", { name: "署名アプリの許可が必要です" });
    const refusals = [() => page.getByRole("button", { name: "キャンセル" }).click(), () => page.keyboard.press("Escape")];
    for (const refuse of refusals) {
      await send(page).click();
      await question.waitFor();
      await refuse();
      await page.getByText("署名されませんでした").waitFor();
      assert.equal(await question.isVisible(), false);
      assert.equal(await page.getByLabel("コメント").inputValue(), "いい記事だった");
      assert.equal(await send(page).innerText(), "500 satsを送る");
    }

    await send(page).click();
    await question.waitFor();
    await page.getByText("signer.test", { exact: true }).waitFor();
    await shoot(page, mobile ? "53-approval-page-mobile" : "52-approval-page");
    // Nothing opens before the person presses.
    assert.deepEqual(await page.evaluate(() => (window as any).opened), []);
    await page.getByRole("button", { name: "許可のページを開く" }).click();
    assert.equal((await page.evaluate(() => (window as any).opened))[0][0], app.approvalPage);
    app.approve();
    await page.locator(".invoice-view").waitFor();
    assert.equal(await question.isVisible(), false);
    assert.equal(w.orders.length, 1);
    assert.equal(w.orders[0]!.request.pubkey, bob.pubkey);
    assert.equal(w.orders[0]!.request.content, "いい記事だった");
    await page.context().close();
  }
});

test("doesn't ask for the approval of a signer app any more once the person left", async () => {
  const w = world();
  const app = new SignerApp(w, "wss://signer.test", bob);
  app.approves = false;
  app.approvalPage = "https://signer.test/approve";
  app.isSlow = true;
  const { page } = await open(w, share);
  await logInWithApp(page, app);
  const question = page.getByRole("heading", { name: "署名アプリの許可が必要です" });
  const signing = page.getByRole("button", { name: "署名アプリで許可してください" });
  const requests = () => app.asked.filter((method) => method === "sign_event").length;

  await zap(page).click();
  await address(page).waitFor();
  await page.getByRole("radio", { name: "500 sats", exact: true }).check();
  await page.getByLabel("コメント").fill("いい記事だった");
  const leave = [
    () => page.locator(".list-button").click(),
    () => page.locator(".close-button").click(),
    () => page.keyboard.press("Escape"),
  ];
  for (const [index, go] of leave.entries()) {
    await send(page).click();
    await signing.waitFor();
    await until(() => requests() === index + 1);
    await go();
    await signing.waitFor({ state: "hidden" });
    // The page to approve on, and then the signature, come only now.
    app.namePage();
    await page.waitForTimeout(500);
    assert.equal(await question.isVisible(), false);
    app.approve();
    await page.waitForTimeout(500);
    assert.equal(await question.isVisible(), false);
    assert.equal(w.orders.length, 0);
    await (index === 0 ? zapInDialog(page) : zap(page)).click();
    await address(page).waitFor();
    if (index === 0) assert.equal(await page.getByLabel("コメント").inputValue(), "いい記事だった");
  }

  // A question that is on the screen goes away with the form. It covers the buttons of the form, so
  // that only the page itself can close that meanwhile.
  await send(page).click();
  await until(() => requests() === 4);
  app.namePage();
  await question.waitFor();
  await page.locator(".list-button").evaluate((button) => (button as HTMLElement).click());
  await question.waitFor({ state: "hidden" });
  app.approve();
  await page.waitForTimeout(500);
  assert.equal(w.orders.length, 0);

  // Nothing of that is in the way of the next one.
  await zapInDialog(page).click();
  await send(page).click();
  await until(() => requests() === 5);
  app.namePage();
  await question.waitFor();
  app.approve();
  await page.locator(".invoice-view").waitFor();
  assert.equal(await question.isVisible(), false);
  assert.equal(w.orders.length, 1);
  assert.equal(w.orders[0]!.request.pubkey, bob.pubkey);
});

test("signs with Nosskey, which asks above the form each time, and keeps the form when it is refused", async () => {
  for (const mobile of [false, true]) {
    const w = world();
    const { page } = await open(w, "blank", { mobile });
    const nosskey = await NosskeyApp.on(page, bob);
    await page.goto(`https://site.test/${share}`);
    await loginButton(page).click();
    await page.locator('[data-method="nosskey"]').click();
    await nosskey.approve();
    await page.getByRole("button", { name: "アカウント: Bob" }).waitFor();
    await zap(page).click();
    await sender(page).getByText("Bob").waitFor();
    await address(page).waitFor();
    await page.getByRole("radio", { name: "500 sats", exact: true }).check();
    await page.getByLabel("コメント").fill("いい記事だった");

    const close = page.getByRole("button", { name: "Nosskey の確認をやめる" });
    const refusals = [() => nosskey.decline(), () => close.click(), () => page.keyboard.press("Escape")];
    for (const refuse of refusals) {
      await send(page).click();
      await nosskey.frame.getByRole("button", { name: "Approve" }).waitFor();
      assert.equal(await send(page).innerText(), "Nosskeyで許可してください");
      await shoot(page, mobile ? "50-nosskey-mobile" : "49-nosskey");
      await refuse();
      // Only the confirmation is gone. The form is as it was, and has the focus again.
      await page.getByText("署名されませんでした").waitFor();
      await close.waitFor({ state: "hidden" });
      assert.equal(await page.getByLabel("コメント").inputValue(), "いい記事だった");
      assert.equal(await send(page).innerText(), "500 satsを送る");
      assert.equal(await send(page).evaluate((button) => (button.getRootNode() as ShadowRoot).activeElement === button), true);
    }
    assert.equal(w.orders.length, 0);

    // Another account may be chosen there meanwhile. The form named Bob.
    nosskey.user = alice;
    await send(page).click();
    await nosskey.approve();
    await page.getByText("署名されませんでした").waitFor();
    nosskey.user = bob;
    await send(page).click();
    await nosskey.approve();
    await page.locator(".invoice-view").waitFor();
    assert.equal(w.orders.length, 1);
    assert.equal(w.orders[0]!.request.pubkey, bob.pubkey);
    assert.equal(w.orders[0]!.request.content, "いい記事だった");

    // The next visit still knows the account, and asks nothing for that.
    const { loads } = nosskey;
    await page.reload();
    await page.getByRole("button", { name: "アカウント: Bob" }).waitFor();
    assert.equal(nosskey.loads, loads);
    assert.deepEqual(nosskey.asked, ["getPublicKey", ...Array(5).fill("signEvent")]);
    await page.context().close();
  }
});

test("doesn't ask in Nosskey any more if the person left while it was loading", async () => {
  const w = world();
  const { page } = await open(w, "blank", { mobile: true });
  const nosskey = await NosskeyApp.on(page, bob);
  await page.goto(`https://site.test/${share}`);
  await loginButton(page).click();
  await page.locator('[data-method="nosskey"]').click();
  await nosskey.approve();
  const loggedIn = page.getByRole("button", { name: "アカウント: Bob" });
  await loggedIn.waitFor();
  const question = page.getByRole("button", { name: "Nosskey の確認をやめる" });

  const leave = {
    "goes back": () => page.locator(".list-button").click(),
    "closes the dialog": () => page.locator(".close-button").click(),
    "goes back, and sends again before it has loaded": async () => {
      await page.locator(".list-button").click();
      await zapInDialog(page).click();
      await send(page).click();
    },
  };
  for (const [name, act] of Object.entries(leave)) {
    // Each visit loads Nosskey anew, with the first signature.
    await page.reload();
    await loggedIn.waitFor();
    nosskey.asked.length = 0;
    w.orders.length = 0;
    nosskey.delayMs = 1000;
    await zap(page).click();
    await address(page).waitFor();
    await page.getByRole("radio", { name: "500 sats", exact: true }).check();
    await page.getByLabel("コメント").fill("いい記事だった");
    await send(page).click();
    await page.getByRole("button", { name: "Nosskeyで許可してください" }).waitFor();
    await act();
    const sendsAgain = name.includes("again");
    if (!sendsAgain) {
      await page.waitForTimeout(2000);
      assert.deepEqual(nosskey.asked, [], name);
      assert.equal(await question.isVisible(), false, name);
      // What was entered is kept on the way back, but not in a new dialog.
      const isOpen = await zapInDialog(page).isVisible();
      await (isOpen ? zapInDialog(page) : zap(page)).click();
      await address(page).waitFor();
      assert.equal(await page.getByLabel("コメント").inputValue(), isOpen ? "いい記事だった" : "", name);
      assert.equal(await send(page).innerText(), isOpen ? "500 satsを送る" : "100 satsを送る", name);
      assert.equal(await page.getByText("署名されませんでした").count(), 0, name);
      await send(page).click();
    }
    await nosskey.approve();
    await page.locator(".invoice-view").waitFor();
    assert.deepEqual(nosskey.asked, ["signEvent"], name);
    assert.equal(w.orders.length, 1, name);
    assert.equal(w.orders[0]!.request.pubkey, bob.pubkey, name);
  }
});

test("says why Nosskey can't be chosen in a browser without passkeys", async () => {
  const { page } = await open(world(), "blank");
  await page.addInitScript(() => Reflect.deleteProperty(window, "PublicKeyCredential"));
  await page.goto(`https://site.test/${share}`);
  await loginButton(page).click();
  const method = page.locator('[data-method="nosskey"]');
  await method.getByText("パスキーに対応したブラウザーと、安全な接続（https）が必要です").waitFor();
  assert.equal(await method.isDisabled(), true);
  await shoot(page, "51-no-passkeys");
});

test("tries again when the login couldn't be loaded, and keeps an app when the language changes", async () => {
  const w = world();
  const app = new SignerApp(w, "wss://signer.test", bob);
  const { page } = await open(w, share);
  const block = (route: Route) => route.abort();
  await page.route(/login\.js/, block);
  await loginButton(page).click();
  await page.getByRole("button", { name: "もう一度試す" }).waitFor();
  await page.unroute(/login\.js/, block);
  await logInWithApp(page, app);

  // The question of the app follows the language as well, though nobody opened the login since. The
  // app may still be connecting again when the Zap is sent.
  app.approves = false;
  app.approvalPage = "https://signer.test/approve";
  w.relays["wss://signer.test"]!.delayMs = 1_500;
  await page.getByRole("button", { name: "English" }).click();
  await page.getByRole("button", { name: "Send a Zap" }).first().click();
  await address(page).waitFor();
  await send(page).click();
  await page.getByRole("heading", { name: "Your signer app needs your approval" }).waitFor();
  app.approve();
  await page.locator(".invoice-view").waitFor();
  assert.equal(w.orders[0]!.request.pubkey, bob.pubkey);
  await page.locator(".close-button").click();
  await page.getByRole("button", { name: "Account: Bob" }).click();
  await page.getByText("Copy npub").waitFor();
});

test("can be tried again after nobody answered, or after it was closed", async () => {
  const w = world();
  const app = new SignerApp(w, "wss://relay.primal.net", bob);
  const { page } = await open(w, share);
  const link = page.locator('a[href^="nostrconnect:"]');
  await page.clock.install();
  await loginButton(page).click();
  await page.locator('[data-method="nip46"]').click();
  await link.waitFor();
  const first = await link.getAttribute("href");
  app.secondsAhead = 5 * 60 + 1;
  await page.clock.fastForward(app.secondsAhead * 1000);
  await page.getByRole("button", { name: "もう一度つなぐ" }).waitFor();
  await shoot(page, "48-no-answer");
  await page.keyboard.press("Escape");
  await page.locator('[data-method="nip46"]').waitFor({ state: "hidden" });

  assert.equal(await loginButton(page).innerText(), "ログイン");
  await loginButton(page).click();
  await page.locator('[data-method="nip46"]').click();
  await link.waitFor();
  const uri = (await link.getAttribute("href"))!;
  assert.notEqual(uri, first);
  app.scan(uri);
  await page.getByRole("button", { name: "アカウント: Bob" }).waitFor();
});
