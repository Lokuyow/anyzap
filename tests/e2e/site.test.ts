import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { after, before, test } from "node:test";
import { neventEncode, noteEncode, nprofileEncode, npubEncode, nsecEncode } from "nostr-tools/nip19";
import type { Browser, Page } from "playwright";
import { now, person, profileEvent, receipt, sign } from "../fixtures.ts";
import { assertNothingCutOff, launch, World } from "./harness.ts";

const PRIMAL = "wss://relay.primal.net";
const INBOX = "wss://inbox.test";
const alice = person();
const bob = person();
const carol = person();
const wallet = person();
const npub = npubEncode(alice.pubkey);
const post = sign(alice, { kind: 1, content: "Good morning, this is the post" });

let browser: Browser;
before(async () => {
  browser = await launch();
});
after(() => browser.close());

const world = () =>
  new World(wallet, {
    [PRIMAL]: {
      events: [
        post,
        receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: 10_000_000, comment: "いつもありがとう！" }),
        receipt({ wallet, sender: carol, recipient: alice.pubkey, msats: 500_000 }),
      ],
    },
    [INBOX]: { events: [receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: 21_000 })] },
    "wss://purplepag.es": {
      events: [
        profileEvent(alice, { name: "Alice", lud16: "alice@good.wallet.test" }),
        profileEvent(bob, { name: "Bob" }),
        sign(alice, { kind: 10002, tags: [["r", INBOX, "read"], ["r", "wss://outbox.test", "write"], ["r", PRIMAL]] }),
      ],
    },
  });

async function shoot(page: Page, name: string, fullPage = true) {
  if (!process.env.SCREENSHOTS) return;
  await mkdir(process.env.SCREENSHOTS, { recursive: true });
  await page.screenshot({ path: `${process.env.SCREENSHOTS}/${name}.png`, animations: "disabled", fullPage });
}

const setup = (w: World, options: { mobile?: boolean; init?: () => void } = {}) =>
  w.page(browser, "", { path: "anyzap/", locale: "ja-JP", ...options });
const target = (page: Page) => page.getByRole("textbox", { name: "対象のIDかURL" });
const recipient = (page: Page) => page.getByRole("textbox", { name: "受け取る人の公開鍵" });
const code = (page: Page) => page.locator("pre").innerText();
const link = (page: Page) => page.getByRole("textbox", { name: "リンク" }).inputValue();

test("makes code, a preview and a link from an account alone", async () => {
  const w = world();
  const page = await setup(w);
  assert.equal(await page.locator("pre").isVisible(), false);
  // Both questions are there before anything is entered.
  assert.ok(await target(page).isVisible());
  assert.ok(await recipient(page).isVisible());
  // Until then, made-up Zaps show what it will look like, and say that they are made up.
  await page.locator(".sample .card").nth(2).waitFor();
  await page.getByText("見本です。").waitFor();
  await page.getByLabel("1行に並べる").check();
  await page.locator(".sample .chip").nth(2).waitFor();
  await page.getByText("並んだZapを押すと").waitFor();
  await page.getByLabel("縦の一覧").check();
  await page.locator(".sample .look.dark").waitFor();
  await page.getByLabel("明るいページ").check();
  await page.locator(".sample .look.light").waitFor();
  await shoot(page, "20-setup-start");
  await target(page).fill(npub);
  await page.getByText("Nostrのアカウントです。").waitFor();
  await page.getByText("任意", { exact: true }).waitFor();
  await page.getByText("Zapを受け取れます。").waitFor();
  // The account can change its relays later, so the code names none.
  assert.doesNotMatch(await code(page), /relays|wss:/);
  assert.doesNotMatch(await link(page), /relays|wss:/);
  // Supporters load when they come into view. One is only on the relay that the account reads from.
  await page.locator(".stage").scrollIntoViewIfNeeded();
  await page.locator(".stage .card").nth(2).waitFor();

  await page.getByLabel("ボタンの文字").fill("応援する <3");
  // The link was there before the text, and changes with it.
  assert.equal(new URLSearchParams(new URL(await link(page)).hash.slice(1)).get("label"), "応援する <3");
  await page.getByLabel("ボタンの色").fill("#0a6b2d");
  assert.match(await code(page), /color="#0a6b2d">応援する &lt;3<\/any-zap>/);
  await page.locator(".stage any-zap[color]").getByText("応援する <3").waitFor();
  await page.locator(".stage any-zap .look.light").waitFor();
  assert.equal(await page.locator(".sample").count(), 0);
  await page.locator(".stage .card").nth(2).waitFor();
  await shoot(page, "21-setup-done");
  await page.getByRole("button", { name: "コピー" }).first().click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), await code(page));

  // The code does what the preview shows, on a page of its own.
  const site = await w.page(browser, (await code(page)).replace(/<script.*/, ""));
  await site.locator(".card").nth(2).waitFor();
  assert.ok(await site.getByText("応援する <3").isVisible());

  await page.getByLabel("1行に並べる").check();
  await page.locator(".stage .chip").nth(2).waitFor();
  assert.match(await code(page), /show="row"/);
  await page.getByLabel("ボタンだけ").check();
  await page.getByText("押すと、送る画面がダイアログで開きます。届いたZapの一覧も見られます。").waitFor();
  await page.locator(".stage .chip").first().waitFor({ state: "detached" });
  assert.match(await code(page), /show="button"/);
  await page.getByRole("button", { name: "標準に戻す" }).click();
  assert.doesNotMatch(await code(page), /color=/);
  await page.getByLabel("コードを貼ったそれぞれのページ").check();

  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "QRを画像で保存" }).click();
  assert.equal((await download).suggestedFilename(), "zap-qr.png");

  await page.getByRole("button", { name: "English" }).click();
  await page.getByText("This is a Nostr account.").waitFor();
  // The other language keeps what was chosen.
  assert.match(await code(page), /target="page"/);
  assert.match(await code(page), /show="button"[^]*応援する/);
  assert.ok(await page.getByLabel("Light page").isChecked());
});

test("asks who receives the Zaps of a web page, and covers every article with one piece of code", async () => {
  const page = await setup(world());
  await target(page).fill("https://example.com/post");
  await page.getByText("Webページです。").waitFor();
  await page.getByText("受け取るアカウントを入れてください").waitFor();
  await page.getByText("必須", { exact: true }).waitFor();
  assert.equal(await recipient(page).getAttribute("aria-required"), "true");
  assert.equal(await page.locator("pre").isVisible(), false);
  await shoot(page, "26-setup-url");
  await recipient(page).fill(noteEncode(post.id));
  await page.getByText("アカウントではありません。").waitFor();
  await recipient(page).fill(npub);
  await page.getByText("Zapを受け取れます。").waitFor();
  assert.match(await code(page), /target="https:\/\/example.com\/post"\n {2}to="npub1/);
  const question = page.locator("fieldset");
  await question.getByText("どのページへのZapにしますか？").waitFor();
  assert.ok(await question.getByLabel("上に入れたURL").isChecked());
  await page.getByLabel("コードを貼ったそれぞれのページ").check();
  assert.match(await code(page), new RegExp(`target="page"\n  to="${npub}"`));
  assert.match(await link(page), /#target=https:\/\/example.com\/post&to=npub1/);

  // The same for an account, which is then the recipient.
  await target(page).fill(npub);
  await page.getByText("Nostrのアカウントです。").waitFor();
  await recipient(page).fill("");
  await page.waitForTimeout(400);
  await question.getByText("何へのZapにしますか？").waitFor();
  assert.ok(await question.getByLabel("上に入れたアカウント").isChecked());
  await page.getByLabel("コードを貼ったそれぞれのページ").check();
  assert.match(await code(page), new RegExp(`target="page"\n  to="${npub}"`));
  assert.match(await link(page), new RegExp(`#target=${npub}$`));
});

test("takes the recipient first and the target second", async () => {
  const page = await setup(world());
  await recipient(page).fill(npub);
  await page.getByText("Zapを受け取れます。").waitFor();
  assert.equal(await page.locator("pre").isVisible(), false);
  await target(page).fill("https://example.com/post");
  await page.locator("pre").getByText(`to="${npub}"`).waitFor();
  await page.getByText("Zapを受け取れます。").waitFor();
  // Somebody else's post still goes to the recipient who was entered.
  await target(page).fill(npubEncode(bob.pubkey));
  await page.locator("pre").getByText(npubEncode(bob.pubkey)).waitFor();
  assert.match(await code(page), new RegExp(`to="${npub}"`));
  await page.locator(".person-name").getByText("Alice").waitFor();
});

test("offers a relay's contact as the recipient, and leaves the choice to the owner", async () => {
  const w = world();
  w.documents["https://relay.test/"] = { pubkey: alice.pubkey };
  const page = await setup(w);
  await target(page).fill("wss://relay.test/");
  await page.getByText("リレーが連絡先として公開している").waitFor();
  assert.doesNotMatch(await code(page), / to=/);
  await shoot(page, "22-setup-relay");
  await page.getByRole("button", { name: "この人を受取人にする" }).click();
  await page.locator("pre").getByText(`to="${npub}"`).waitFor();
  await page.getByText("リレーが連絡先として公開している").waitFor({ state: "hidden" });
  await page.getByText("Zapを受け取れます。").waitFor();
  assert.equal(await page.getByText("送る人にはそのことを伝え").count(), 0);

  // Somebody else is allowed, but whoever makes the button learns what senders will be told.
  await recipient(page).fill(npubEncode(bob.pubkey));
  await page.getByText("管理者とは別のアカウントです。送る人にはそのことを伝え").waitFor();
  await page.locator("pre").getByText(`to="${npubEncode(bob.pubkey)}"`).waitFor();
  await shoot(page, "29-setup-other-admin");

  // A mistyped recipient must not turn into the relay's contact without a word.
  await recipient(page).fill(`${npub}x`);
  await page.getByText("アカウントではありません。").waitFor();
  assert.equal(await page.locator("pre").isVisible(), false);
  assert.equal(await page.locator(".person").isVisible(), false);

  // Without a contact, the owner has to say who receives the Zaps.
  await recipient(page).fill("");
  await target(page).fill("wss://quiet.test");
  await page.getByText("管理者のアカウントが分かりませんでした").waitFor();
  assert.equal(await page.locator("pre").isVisible(), false);
  await recipient(page).fill(npub);
  await page.locator("pre").getByText("wss://quiet.test").waitFor();
  await page.getByText("管理者かどうかを確かめられませんでした。送る人にはそのことを伝え").waitFor();
});

test("makes a button for somebody else from whatever names them", async () => {
  const w = world();
  w.documents["https://example.com/.well-known/nostr.json?name=alice"] = { names: { alice: alice.pubkey } };
  const page = await setup(w, { mobile: true });
  await target(page).fill("https://example.com/post");
  for (const name of [`https://njump.me/${npub}`, `https://njump.me/${nprofileEncode({ pubkey: alice.pubkey })}`, `nostr:${npub}`, "alice@example.com"]) {
    await recipient(page).fill("");
    await page.locator("pre").waitFor({ state: "hidden" });
    await recipient(page).fill(name);
    await page.locator("pre").getByText("https://example.com/post").waitFor();
    assert.match(await code(page), /to="n(pub|profile)1/, name);
    await page.getByText("Zapを受け取れます。").waitFor();
  }
  await shoot(page, "30-setup-for-others");
});

test("throws a secret key away, and says what else is wrong", async () => {
  const w = world();
  w.documents["https://example.com/.well-known/nostr.json?name=alice"] = { names: { alice: alice.pubkey } };
  const page = await setup(w);
  await target(page).fill(nsecEncode(alice.secret));
  await page.getByText("それは秘密鍵です。").waitFor();
  assert.equal(await target(page).inputValue(), "");
  await target(page).fill("hello");
  await page.getByText("読み取れませんでした。").waitFor();
  await target(page).fill(npubEncode(bob.pubkey));
  await page.getByText("このままではZapを受け取れません。").waitFor();
  await page.getByText("このアカウントの持ち主が、自分のNostrプロフィールに").waitFor();
  await target(page).fill("nobody@example.com");
  await page.getByText("見つかりませんでした。npubを").waitFor();
  assert.equal(await page.locator("pre").isVisible(), false);
  await target(page).fill("alice@example.com");
  await page.locator("pre").getByText(npub).waitFor();
  await target(page).fill(`https://njump.me/${noteEncode(post.id)}`);
  await page.getByText("Nostrの投稿です。").waitFor();
  await page.getByRole("button", { name: "Webページとして扱う" }).click();
  await page.getByText("受け取るアカウントを入れてください").waitFor();
});

test("the preview never gets narrower on a wider screen, and stands apart from the rest", async () => {
  const page = await setup(world());
  let previous = 0;
  for (const width of [860, 1040, 1280, 1920, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    const card = (await page.locator(".stage .card").first().boundingBox())!;
    assert.ok(card.width >= previous && card.width > 300, `${width}px: ${card.width} after ${previous}`);
    previous = card.width;
  }
  for (const width of [2560, 860, 375, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const box = async (selector: string) => (await page.locator(selector).first().boundingBox())!;
    const [bar, steps, frame] = [await box("header"), await box(".steps"), await box(".stage-page")];
    assert.ok(frame.y - (bar.y + bar.height) >= 30, `${width}px: apart from the bar`);
    assert.ok(width < 860 || frame.x - (steps.x + steps.width) >= 40, `${width}px: apart from the questions`);
    assert.ok(frame.x >= 20 && frame.x + frame.width <= width - 20, `${width}px: apart from the edges`);
    for (const name of ["明るいページ", "暗いページ"]) {
      assert.ok((await page.locator(".pages .choice", { hasText: name }).boundingBox())!.height <= 40, `${width}px: ${name}`);
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
});

test("shows the Zaps for anyzap itself, and says that this is what they are", async () => {
  const w = world();
  const page = await setup(w);
  const own = page.locator(".own-zaps");
  await own.getByRole("heading", { name: "anyzapに届いたZap" }).waitFor();
  await own.getByRole("button", { name: "anyzapにZapを送る" }).waitFor();
  // Wherever this page is opened, they are for the published one.
  assert.equal(await own.locator("any-zap").getAttribute("target"), "https://lokuyow.github.io/anyzap/");
  assert.equal(await own.locator(".supporters").isVisible(), false);
  await own.scrollIntoViewIfNeeded();
  await shoot(page, "28-own-zaps-none");

  // The test can't sign for the author, so Alice stands in.
  const extraTags = [["a", `39735:${alice.pubkey}:https://lokuyow.github.io/anyzap`]];
  w.relays[INBOX]!.events.push(
    ...[21, 1000, 5000].map((sats) => receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: sats * 1000, extraTags })),
  );
  await own.locator("any-zap").evaluate((node, to) => node.setAttribute("to", to), npub);
  await own.locator(".chip").nth(2).waitFor();
  assert.equal(await own.locator(".chip").count(), 3);
  await shoot(page, "29-own-zaps");
  await own.locator(".supporters").click();
  await page.locator("dialog").getByRole("heading", { name: "anyzapに届いたZap" }).waitFor();
});

test("takes the account from the extension, on a phone", async () => {
  const w = world();
  const page = await setup(w, { mobile: true });
  await page.exposeFunction("aliceKey", () => alice.pubkey);
  await page.evaluate(() => {
    window.nostr = { getPublicKey: () => (window as any).aliceKey(), signEvent: () => Promise.reject(new Error()) };
  });
  await page.getByRole("button", { name: "拡張機能から自分の公開鍵を入れる" }).first().click();
  await page.getByText("Zapを受け取れます。").waitFor();
  await page.locator(".stage").scrollIntoViewIfNeeded();
  await page.locator(".stage .card").nth(2).waitFor();
  await shoot(page, "23-setup-phone");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
});

for (const [kind, name] of [["unbroken", "寿".repeat(3000)], ["spaced", "Very long name ".repeat(300)]] as const) {
  test(`keeps a very long name short on a phone: ${kind}`, async () => {
    const w = world();
    const address = `${"a".repeat(300)}@good.wallet.test`;
    w.relays["wss://purplepag.es"]!.events.push(
      ...[alice, bob].map((by) => sign(by, { kind: 0, content: JSON.stringify({ name, lud16: address }), created_at: now() + 1 })),
    );
    w.relays[PRIMAL]!.events.push(receipt({ wallet, sender: bob, recipient: alice.pubkey, msats: 1000, comment: name }));
    const page = await setup(w, { mobile: true });
    const height = async (selector: string) => (await page.locator(selector).first().boundingBox())!.height;
    const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

    await target(page).fill(npub);
    await page.getByText("Zapを受け取れます。").waitFor();
    assert.ok((await height(".person-name")) < 60);
    // Who gets the money stays readable: the end of the address, and the account.
    const ids = await page.locator(".person-id").allInnerTexts();
    assert.match(ids[0]!, /^a+…a+@good\.wallet\.test$/);
    assert.match(ids[1]!, /^npub1/);
    assert.ok((await height(".person")) < 160);
    assert.ok((await page.locator(".person-name").getAttribute("title"))!.length <= 200);
    assert.ok(await fits());
    await shoot(page, `26-long-name-${kind}`);

    await page.locator(".stage").scrollIntoViewIfNeeded();
    await page.locator(".stage .comment").getByText(name.slice(0, 20)).waitFor();
    assert.ok((await height(".stage .sender-name")) < 30);
    assert.ok((await height(".stage .comment")) <= 340);
    await page.locator(".stage any-zap").evaluate((node) => (node as any).open("list"));
    await page.locator(".dialog-list .comment").getByText(name.slice(0, 20)).waitFor();
    assert.ok((await height(".dialog-list .sender-name")) < 30);
    assert.ok((await height(".dialog-list .comment")) <= 340);
    await page.locator(".footer .zap-button").click();
    await page.locator("dialog").getByText("@good.wallet.test").waitFor();
    assert.ok((await height(".recipient-name")) < 60);
    assert.ok((await height(".recipient")) < 160);
    assert.ok(await fits());
    await shoot(page, `27-long-name-form-${kind}`, false);
  });
}

test("a shared link opens the form only on a press, names the real recipient, and shows the Zap when it arrives", async () => {
  const w = world();
  const made = await setup(w);
  await target(made).fill(noteEncode(post.id));
  await made.getByText("Zapを受け取れます。").waitFor();
  const hash = new URL(await link(made)).hash;

  const page = await w.page(browser, "", { path: `anyzap/zap/${hash}`, locale: "ja-JP", mobile: true });
  await page.locator(".share").getByText("alice@good.wallet.test").waitFor();
  await page.locator(".share .empty").waitFor();
  assert.equal(await page.locator("dialog").count(), 0);
  await shoot(page, "24-share-start", false);
  await page.locator(".share .zap-button").click();
  await page.locator("dialog").getByText("alice@good.wallet.test").waitFor();
  await page.getByRole("radio", { name: "1 sat", exact: true }).check();
  await page.getByRole("button", { name: "1 satを送る" }).click();
  await assertNothingCutOff(page);
  await page.locator(".invoice-view").waitFor();
  w.payLastOrder(PRIMAL);
  await page.getByText("Zapが届きました").waitFor();
  await page.keyboard.press("Escape");
  assert.deepEqual(await page.locator(".share .amount .number").allInnerTexts(), ["1"]);
  await assertNothingCutOff(page);
  await page.getByText("Good morning, this is the post").first().waitFor();
  await page.locator(".share .person-name").getByText("Alice").waitFor();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await shoot(page, "24-share");
});

test("a shared link can't pass somebody else off as the recipient", async () => {
  const w = world();
  const hash = `#target=https://redcross.test/donate&to=${npub}&title=Red%20Cross&name=Red%20Cross&label=${encodeURIComponent("<b>To the\u202e\nRed Cross</b>")}`;
  const page = await w.page(browser, "", { path: `anyzap/zap/${hash}`, locale: "ja-JP" });
  await page.getByText("alice@good.wallet.test").waitFor();
  assert.match(await page.locator(".share .person").innerText(), /Alice[^]*npub1/);
  assert.equal(await page.locator(".share > .note").isVisible(), false);
  assert.equal(await page.locator("dialog").count(), 0);
  // A link can only bring the text of the button, which leaves the recipient in place.
  assert.equal(await page.getByRole("button", { name: "<b>To the Red Cross</b>", exact: true }).count(), 1);
  assert.equal(await page.getByText("Red Cross").count(), 1);
  await page.locator(".zap-button").click();
  await page.locator("dialog").getByText("alice@good.wallet.test").waitFor();
  await page.locator("dialog").getByRole("button", { name: "100 satsを送る" }).and(page.locator(":enabled")).waitFor();
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({ state: "detached" });
  assert.equal(await page.locator(".share .person-name").innerText(), "Alice");
  await shoot(page, "25-share-chosen");

  // Another link in the same tab replaces the page, and the form for the previous one.
  await page.locator(".zap-button").click();
  await page.locator("dialog").waitFor();
  await page.evaluate(() => (location.hash = "#target=https://redcross.test"));
  await page.getByText("このリンクは正しくない").waitFor();
  assert.equal(await page.locator("dialog").count(), 0);
});

test("a shared link shows whose account it is, though no relay has a profile", async () => {
  const w = world();
  const account = npubEncode(person().pubkey);
  const key = `${account.slice(0, 12)}...${account.slice(-4)}`;
  const page = await w.page(browser, "", { path: `anyzap/zap/#target=https://example.com&to=${account}`, locale: "ja-JP", mobile: true });
  await page.locator(".share .status.bad").waitFor();
  assert.match(await page.locator(".share .person").innerText(), new RegExp(`名前なし\\s+${key.replaceAll(".", "\\.")}`));
  await shoot(page, "34-share-no-profile");
  await page.locator(".zap-button").click();
  await page.locator("dialog .error").getByText("プロフィール").waitFor();
  assert.match(await page.locator("dialog .recipient").innerText(), new RegExp(`名前なし\\s+${key.replaceAll(".", "\\.")}`));
  assert.equal(await page.locator("dialog .recipient a").getAttribute("href"), `https://njump.me/${account}`);
  assert.ok(await page.locator(".send-view .zap-button").isDisabled());
  await shoot(page, "34-form-no-profile", false);
});

test("a shared link shows the target, the recipient and the button on a phone without scrolling", async () => {
  const w = world();
  const long = { name: "寿".repeat(3000), lud16: `${"a".repeat(300)}@good.wallet.test` };
  w.relays["wss://purplepag.es"]!.events.push(profileEvent(bob, long, now() + 1));
  w.documents["https://relay.test/"] = { pubkey: carol.pubkey };
  const links = [`https://example.com/${"long-".repeat(80)}`, "wss://relay.test"].map((id) => `#target=${id}&to=${npubEncode(bob.pubkey)}&label=${"W".repeat(100)}`);
  for (const locale of ["ja-JP", "en-US"]) {
    for (const [i, hash] of links.entries()) {
      const page = await w.page(browser, "", { path: `anyzap/zap/${hash}`, locale, mobile: true });
      await page.locator(".share .status.good").waitFor();
      if (i === 1) await page.locator(".share > .note").waitFor();
      const box = (await page.locator(".share .zap-button").boundingBox())!;
      assert.ok(box.y + box.height <= 667, `${locale} ${hash.slice(0, 30)}: ${box.y + box.height}`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await shoot(page, `31-share-long-${locale}-${i}`, false);
    }
  }
});

test("a shared link says when a relay names another administrator, and nothing when it names the recipient", async () => {
  const w = world();
  w.documents["https://relay.test/"] = { pubkey: bob.pubkey };
  w.documents["https://own.test/"] = { pubkey: alice.pubkey };
  const open = (relay: string) =>
    w.page(browser, "", { path: `anyzap/zap/#target=${relay}&to=${npub}`, locale: "ja-JP", mobile: true });
  const other = await open("wss://relay.test");
  await other.locator(".share > .note").getByText("管理者とは別の人に届きます").waitFor();
  await other.locator(".zap-button").click();
  await other.locator("dialog").getByText("alice@good.wallet.test").waitFor();
  await other.locator("dialog").getByLabel("このアカウントに送る").waitFor();
  assert.ok(await other.locator(".send-view .zap-button").isDisabled());

  const own = await open("wss://own.test");
  await own.locator(".zap-button").click();
  await own.locator(".send-view .zap-button:enabled").waitFor();
  assert.equal(await own.locator(".share > .note").isVisible(), false);
  assert.equal(await own.getByRole("checkbox").count(), 0);
});

test("a shared link can't claim to be the author of a post that isn't found", async () => {
  const w = world();
  w.relays["wss://empty.test"] = { events: [] };
  w.relays["wss://purplepag.es"]!.events.push(profileEvent(carol, { name: "Alice", lud16: "carol@good.wallet.test" }));
  const target = neventEncode({ id: "ab".repeat(32), author: carol.pubkey });
  const page = await w.page(browser, "", { path: `anyzap/zap/#target=${target}&relays=wss://empty.test`, locale: "ja-JP" });
  await page.locator(".share .zap-button").click();
  await page.locator("dialog .error").getByText("Zapする投稿がリレーに見つかりませんでした").waitFor();
  assert.equal(await page.getByText("carol@good.wallet.test").count(), 0);
  assert.ok(await page.locator(".send-view .zap-button").isDisabled());
});
