// The login in the form of a Zap, on pages of other people that have the widget.
import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { npubEncode } from "nostr-tools/nip19";
import type { Browser, Page } from "playwright";
import { person, profileEvent, sign } from "../fixtures.ts";
import { launch, World } from "./harness.ts";
import { NosskeyApp } from "./nosskey.ts";
import { SignerApp } from "./signer.ts";

const alice = person();
const bob = person();
const wallet = person();
const root = fileURLToPath(new URL("../../", import.meta.url));
const { version } = JSON.parse(await readFile(join(root, "package.json"), "utf8")) as { version: string };

let browser: Browser;
before(async () => {
  browser = await launch();
});
after(() => browser.close());

const world = () =>
  new World(wallet, {
    "wss://relay.primal.net": { events: [] },
    "wss://purplepag.es": {
      events: [profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }), profileEvent(bob, { name: "Bob" })],
    },
  });

const widget = `<any-zap target="${npubEncode(alice.pubkey)}"></any-zap>`;

/** A page with the widget, and what it loads for the login. */
async function open(w: World, options: Parameters<World["page"]>[2] = {}, body = widget) {
  const page = await w.page(browser, body, { locale: "ja-JP", ...options });
  const loads: string[] = [];
  page.on("request", (request) => /login|nosskey/.test(request.url()) && loads.push(request.url()));
  return { page, loads };
}

const openForm = async (page: Page) => {
  await page.locator("any-zap .zap-button").first().click();
  await page.locator(".recipient-address", { hasText: "alice@good.wallet.test" }).waitFor();
};
const logIn = (page: Page) => page.getByRole("button", { name: "ログインして名前を出す" });
const change = (page: Page) => page.getByRole("button", { name: "アカウントを変更" });
const sender = (page: Page) => page.locator(".draft .sender");
const send = (page: Page) => page.locator(".send-view button[type=submit]");
const anonymous = (page: Page) => page.getByLabel("匿名で送る");
const invoice = (page: Page) => page.locator(".invoice-view");
const method = (page: Page, name: string) => page.locator(`[data-method="${name}"]`);
const isAnonymous = ({ request }: World["orders"][number]) => request.tags.some(([name]) => name === "anon");

async function logInWithApp(page: Page, app: SignerApp) {
  await logIn(page).click();
  await method(page, "nip46").click();
  await page.locator('[data-way="bunker"]').click();
  await page.locator('input[name="bunker"]').fill(app.url);
  await page.locator('input[name="bunker"]').press("Enter");
  await sender(page).getByText("Bob").waitFor();
}

test("loads nothing for the login until its button is pressed, and then signs with that account", async () => {
  for (const mobile of [false, true]) {
    const w = world();
    const app = new SignerApp(w, "wss://signer.test", bob);
    const { page, loads } = await open(w, { mobile });
    // An iPhone 12 mini
    if (mobile) await page.setViewportSize({ width: 375, height: 629 });
    await openForm(page);
    assert.equal(await sender(page).innerText(), "匿名");
    assert.equal(await anonymous(page).isVisible(), false);
    await send(page).click();
    await invoice(page).waitFor();
    assert.ok(isAnonymous(w.orders[0]!));
    await page.locator(".back-button").click();
    assert.deepEqual(loads, []);

    await page.getByRole("radio", { name: "500 sats", exact: true }).check();
    await page.getByLabel("コメント").fill("いい記事だった");
    await logIn(page).click();
    // Neither typed secret keys nor new accounts, since every page of the host can read what is saved.
    await method(page, "nip07").waitFor();
    assert.deepEqual(await page.locator("[data-method]").evaluateAll((all) => all.map((node) => (node as HTMLElement).dataset.method)), ["nip07", "nosskey", "nip46"]);
    // Escape closes what is on top, and the form has the focus again.
    await page.keyboard.press("Escape");
    await method(page, "nip07").waitFor({ state: "hidden" });
    assert.equal(await logIn(page).evaluate((button) => (button.getRootNode() as ShadowRoot).activeElement === button), true);

    await logInWithApp(page, app);
    assert.equal(loads.length, 1);
    // Whoever logs in wants to be named, also if the form had been filled in as an anonymous one.
    assert.equal(await anonymous(page).isChecked(), false);
    assert.equal(await page.getByLabel("コメント").inputValue(), "いい記事だった");
    assert.equal(await page.evaluate(() => typeof window.nostr), "undefined");
    await send(page).click();
    await invoice(page).waitFor();
    assert.equal(w.orders[1]!.request.pubkey, bob.pubkey);
    assert.equal(w.orders[1]!.request.content, "いい記事だった");

    // They can still be anonymous.
    await page.locator(".back-button").click();
    await anonymous(page).check();
    assert.equal(await change(page).isVisible(), false);
    await send(page).click();
    await invoice(page).waitFor();
    assert.ok(isAnonymous(w.orders[2]!));
    assert.notEqual(w.orders[2]!.request.pubkey, bob.pubkey);
    await page.context().close();
  }
});

test("knows who was logged in after a reload without loading or asking anything, and logs out", async () => {
  const w = world();
  const app = new SignerApp(w, "wss://signer.test", bob);
  const { page, loads } = await open(w);
  await openForm(page);
  await logInWithApp(page, app);

  await page.reload();
  loads.length = app.asked.length = 0;
  const connections = w.connections["wss://signer.test"];
  await openForm(page);
  await sender(page).getByText("Bob").waitFor();
  await page.waitForTimeout(500);
  assert.deepEqual(loads, []);
  assert.deepEqual(app.asked, []);
  assert.equal(w.connections["wss://signer.test"], connections);
  await send(page).click();
  await invoice(page).waitFor();
  assert.equal(w.orders[0]!.request.pubkey, bob.pubkey);
  assert.equal(loads.length, 1);

  // Older versions of the site noted only that somebody was logged in. One press brings them back.
  await page.evaluate(() => (sessionStorage.setItem("anyzap-login", "1"), localStorage.setItem("anyzap-login", "1")));
  await page.reload();
  await openForm(page);
  await logIn(page).click();
  await sender(page).getByText("Bob").waitFor();
  assert.equal(await method(page, "nip46").count(), 0);

  await page.reload();
  await openForm(page);
  await change(page).click();
  await page.getByRole("button", { name: "ログアウト" }).click();
  await logIn(page).waitFor();
  assert.equal(await sender(page).innerText(), "匿名");
  assert.deepEqual(
    await page.evaluate(() => Object.keys(localStorage).filter((key) => !key.startsWith("anyzap:v2:"))),
    [],
  );
  await page.reload();
  await openForm(page);
  assert.equal(await sender(page).innerText(), "匿名");
});

test("sends nothing under a name, nor anonymously, when the login is gone", async () => {
  const w = world();
  const app = new SignerApp(w, "wss://signer.test", bob);
  const { page } = await open(w);
  await openForm(page);
  await logInWithApp(page, app);
  await page.evaluate(() => {
    for (const key of Object.keys(localStorage)) if (key.startsWith("anyzap:")) localStorage.removeItem(key);
    for (const key of Object.keys(sessionStorage)) if (key.startsWith("anyzap:")) sessionStorage.removeItem(key);
  });
  await page.reload();
  await openForm(page);
  await sender(page).getByText("Bob").waitFor();
  await send(page).click();
  await page.getByText("署名されませんでした").waitFor();
  assert.equal(w.orders.length, 0);
  await logIn(page).waitFor();

  // Something else that is written there is no account.
  for (const note of ["1", "{", JSON.stringify({ pubkey: "<b>", method: "nip46" }), JSON.stringify({ pubkey: bob.pubkey, method: "nsec" })]) {
    await page.evaluate((value) => (sessionStorage.setItem("anyzap-login", value), localStorage.setItem("anyzap-login", value)), note);
    await page.reload();
    await openForm(page);
    assert.equal(await sender(page).innerText(), "匿名", note);
  }
});

test("still sends when the login can't be loaded, and tries again", async () => {
  const w = world();
  const { page } = await open(w);
  await page.route(/login\.js/, (route) => route.abort());
  await openForm(page);
  await logIn(page).click();
  const retry = page.getByRole("button", { name: "もう一度試す" });
  await retry.waitFor();
  await send(page).click();
  await invoice(page).waitFor();
  assert.ok(isAnonymous(w.orders[0]!));
  await page.locator(".back-button").click();
  await retry.click();
  await page.waitForTimeout(200);
  await page.unroute(/login\.js/);
  await page.route("https://site.test/login.js**", (route) => route.fulfill({ path: join(root, "dist/login.js") }));
  await retry.click();
  await method(page, "nip46").waitFor();

  // An extension signs as before.
  await page.keyboard.press("Escape");
  await page.exposeFunction("signAsBob", (event: Parameters<typeof sign>[1]) => sign(bob, event));
  await page.evaluate(() => (window.nostr = { getPublicKey: async () => "", signEvent: (event) => (window as any).signAsBob(event) }));
  await anonymous(page).waitFor();
  await anonymous(page).uncheck();
  await send(page).click();
  await invoice(page).waitFor();
  assert.equal(w.orders[1]!.request.pubkey, bob.pubkey);
});

test("shows no screen of the login once the person has left the form", async () => {
  const w = world();
  const { page } = await open(w);
  await page.route("https://site.test/login.js", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 700));
    await route.fulfill({ path: join(root, "dist/login.js") });
  });
  for (const leave of [".list-button", ".close-button", ".send-view button[type=submit]"]) {
    await page.reload();
    await openForm(page);
    await logIn(page).click();
    await page.locator(leave).click();
    await page.waitForTimeout(1200);
    assert.equal(await method(page, "nip46").count(), 0, leave);
  }
  // Someone who is logged in presses the button, and then prefers to be anonymous.
  const app = new SignerApp(w, "wss://signer.test", bob);
  await page.reload();
  await openForm(page);
  await logInWithApp(page, app);
  await page.reload();
  await openForm(page);
  await change(page).click();
  await anonymous(page).check();
  await send(page).click();
  await invoice(page).waitFor();
  assert.ok(isAnonymous(w.orders.at(-1)!));
  await page.waitForTimeout(1200);
  assert.equal(await page.getByRole("button", { name: "ログアウト" }).count(), 0);
  await page.locator(".back-button").click();
  assert.equal(await anonymous(page).isChecked(), true);
  await page.evaluate(() => localStorage.clear());
  await page.evaluate(() => sessionStorage.clear());

  // Only the page itself can close the form while the login is on top.
  await page.reload();
  await openForm(page);
  await logIn(page).click();
  await method(page, "nip46").waitFor();
  await page.locator(".close-button").first().evaluate((button) => (button as HTMLElement).click());
  await method(page, "nip46").waitFor({ state: "hidden" });
  assert.equal(await page.evaluate(() => document.querySelectorAll("dialog[open]").length), 0);
});

test("goes to a CDN for the file of its own version", async () => {
  const w = world();
  for (const [script, file] of [
    ["https://cdn.jsdelivr.net/npm/anyzap@1", `https://cdn.jsdelivr.net/npm/anyzap@${version}/dist/login.js`],
    ["https://unpkg.com/anyzap@1", `https://unpkg.com/anyzap@${version}/dist/login.js`],
  ] as const) {
    const { page, loads } = await open(w, { path: "blank" }, "");
    const cors = { "access-control-allow-origin": "*" };
    await page.route(script, (route) => route.fulfill({ path: join(root, "dist/anyzap.js"), headers: cors }));
    await page.route(file, (route) => route.fulfill({ path: join(root, "dist/login.js"), headers: cors }));
    await page.route("https://site.test/cdn", (route) =>
      route.fulfill({ contentType: "text/html; charset=utf-8", body: `<!doctype html>${widget}<script src="${script}" async></script>` }),
    );
    await page.goto("https://site.test/cdn");
    await openForm(page);
    await logIn(page).click();
    await method(page, "nip46").waitFor();
    assert.deepEqual(loads, [file]);
  }
});

test("works from npm, where a bundler makes a file of its own of the login", async () => {
  const w = world();
  const folder = await mkdtemp(join(tmpdir(), "anyzap-bundle-"));
  try {
    await symlink(root, join(folder, "anyzap"));
    await writeFile(join(folder, "import.js"), `import "anyzap"; import { openZapDialog } from "anyzap"; window.openZapDialog = openZapDialog;`);
    await writeFile(join(folder, "require.cjs"), `window.openZapDialog = require("anyzap").openZapDialog;`);
    for (const entry of ["import.js", "require.cjs"]) {
      const outdir = join(folder, `out-${entry}`);
      await build({ entryPoints: { app: join(folder, entry) }, nodePaths: [folder], bundle: true, splitting: true, format: "esm", outdir, chunkNames: "login-[hash]", logLevel: "error" });
      const { page, loads } = await open(w, { path: "blank" }, "");
      await page.route("https://site.test/app/**", (route) => route.fulfill({ path: join(outdir, new URL(route.request().url()).pathname.slice(5)) }));
      await page.route("https://site.test/bundled", (route) =>
        route.fulfill({ contentType: "text/html; charset=utf-8", body: `<!doctype html>${widget}<script type="module" src="/app/app.js"></script>` }),
      );
      await page.goto("https://site.test/bundled");
      // Whatever both halves share is loaded with the page. The large part isn't.
      const before = loads.length;
      const sizes = await Promise.all((await readdir(outdir)).map(async (name) => ({ name, size: (await readFile(join(outdir, name))).length })));
      const large = sizes.filter(({ size }) => size > 400_000).map(({ name }) => name);
      assert.equal(large.length, 1);
      await openForm(page);
      await page.waitForTimeout(300);
      assert.ok(!loads.some((url) => url.endsWith(large[0]!)));
      await logIn(page).click();
      await method(page, "nip46").waitFor();
      assert.ok(loads.slice(before).some((url) => url.endsWith(large[0]!)));
    }
  } finally {
    await rm(folder, { recursive: true });
  }
});

test("shares the login with anyzap's own site on the same host, and leaves the page around it alone", async () => {
  const w = world();
  const app = new SignerApp(w, "wss://signer.test", bob);
  const { page, loads } = await open(w);
  const traces = () =>
    page.evaluate(() => ({
      // Svelte, which the login is made with, notes its version there and shares that with other copies.
      globals: Object.keys(window).filter((name) => name !== "__svelte").sort(),
      head: document.head.innerHTML,
      attributes: [...document.documentElement.attributes, ...document.body.attributes].map(({ name, value }) => `${name}=${value}`),
      overflow: getComputedStyle(document.documentElement).overflow + getComputedStyle(document.body).overflow,
      children: document.body.childElementCount,
    }));
  const before = await traces();
  await openForm(page);
  await logInWithApp(page, app);
  await page.locator(".close-button").first().click();
  const { children, ...after } = await traces();
  assert.deepEqual({ ...after, children: before.children }, before);
  // The login keeps an empty element for its screens.
  assert.ok(children <= before.children + 1);

  loads.length = 0;
  await page.goto("https://site.test/anyzap/");
  await page.getByRole("button", { name: "アカウント: Bob" }).waitFor();
  assert.deepEqual(loads, []);
});

test("asks in Nosskey above the form, in the look of the form", async () => {
  for (const [theme, background] of [["light", "rgb(255, 255, 255)"], ["dark", "rgb(26, 27, 30)"]] as const) {
    const w = world();
    const { page } = await open(w, { mobile: true }, widget.replace("<any-zap", `<any-zap theme="${theme}"`));
    await page.setViewportSize({ width: 375, height: 629 });
    const nosskey = await NosskeyApp.on(page, bob);
    await openForm(page);
    await logIn(page).click();
    await method(page, "nosskey").waitFor();
    const colors = await page.locator("dialog[open]").evaluateAll((all) => all.map((dialog) => getComputedStyle(dialog).backgroundColor));
    assert.ok(colors.length > 0 && colors.every((color) => color === background), String(colors));
    await method(page, "nosskey").click();
    await nosskey.approve();
    await sender(page).getByText("Bob").waitFor();
    await send(page).click();
    await nosskey.approve();
    await invoice(page).waitFor();
    assert.equal(w.orders[0]!.request.pubkey, bob.pubkey);
  }
});
