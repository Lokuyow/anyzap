import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { neventEncode, npubEncode, nprofileEncode, nsecEncode } from "nostr-tools/nip19";
import { recognize } from "../../src/site/recognize.ts";
import { cleanLabel, fromLink, MAX_LABEL, toCode, toLink, type EmbedSettings } from "../../src/site/settings.ts";
import { person } from "../fixtures.ts";

const alice = person();
const npub = npubEncode(alice.pubkey);
const nevent = neventEncode({ id: "ab".repeat(32) });
const PAGE = new URL("https://site.test/anyzap/zap/");

const settings = (more: Partial<EmbedSettings> = {}): EmbedSettings => ({
  id: npub,
  relays: [],
  perPage: false,
  show: "list",
  label: "",
  ...more,
});

test("recognizes whatever is pasted", () => {
  const cases: Record<string, unknown> = {
    [npub]: { id: npub, type: "profile" },
    [` nostr:${npub}\n`]: { id: npub, type: "profile" },
    [nevent]: { id: nevent, type: "event" },
    "wss://relay.example.com": { id: "wss://relay.example.com", type: "relay" },
    "https://example.com/post?p=1": { id: "https://example.com/post?p=1", type: "page", other: undefined },
    "example.com/post": { id: "https://example.com/post", type: "page", other: undefined },
    "日本語.jp/記事": { id: "https://日本語.jp/記事", type: "page", other: undefined },
    "relay.example.com": {
      id: "https://relay.example.com",
      type: "page",
      other: { id: "wss://relay.example.com", type: "relay" },
    },
    [`https://njump.me/${nevent}`]: {
      id: nevent,
      type: "event",
      other: { id: `https://njump.me/${nevent}`, type: "page" },
    },
    "bob@example.com": { name: "bob", domain: "example.com" },
    "_@example.com": { name: "_", domain: "example.com" },
    hello: "unknown",
    "こんにちは": "unknown",
    "javascript:alert(1)": "unknown",
    [alice.pubkey]: "unknown",
    [`${npub}x`]: "unknown",
  };
  for (const [input, expected] of Object.entries(cases)) assert.deepEqual(recognize(input), expected, input);
});

test("never takes a secret key, wherever it stands", () => {
  const nsec = nsecEncode(alice.secret);
  for (const input of [nsec, ` ${nsec.toUpperCase()} `, `nostr:${nsec}`, `https://example.com/?key=${nsec}`, `${npub} ${nsec}`]) {
    assert.equal(recognize(input), "secret");
  }
});

test("writes code that nothing in the settings can break out of", () => {
  assert.equal(
    toCode(settings()),
    `<any-zap\n  target="${npub}"></any-zap>\n<script src="https://cdn.jsdelivr.net/npm/anyzap@1" async></script>`,
  );
  const code = toCode(
    settings({
      id: 'https://example.com/?a=1&b="><script>',
      npub,
      relays: ["wss://one.test", "wss://two.test"],
      color: "#ff0000",
      show: "button",
      label: "</any-zap><script>alert(1)</script>",
    }),
  );
  assert.ok(code.includes('target="https://example.com/?a=1&amp;b=&quot;&gt;&lt;script&gt;"'));
  assert.ok(code.includes('relays="wss://one.test,wss://two.test"'));
  assert.ok(code.includes('show="button"'));
  assert.equal(code.match(/<script/g)!.length, 1);
  assert.match(toCode(settings({ perPage: true, npub })), /target="page"\n {2}to="npub1/);
});

test("puts the settings into a link and reads them back", () => {
  const all = {
    id: "https://example.com/%2C?a=1&b=x+y#z",
    npub,
    relays: ["wss://one.test", "wss://two.test/inbox"],
    color: "#ff0000",
    label: "応援する & <b>+1 ⚡",
  };
  const link = new URL(toLink(PAGE, all));
  assert.equal(link.origin + link.pathname + link.search, PAGE.href);
  assert.deepEqual(fromLink(link.hash), all);
  assert.deepEqual(fromLink(new URL(toLink(PAGE, { id: npub, relays: [] })).hash), {
    id: npub,
    npub: undefined,
    relays: [],
    color: undefined,
    label: undefined,
  });
  assert.doesNotMatch(toLink(PAGE, { id: npub, relays: [], label: undefined }), /label/);
});

test("takes the text of a button as one short line of plain text", () => {
  assert.equal(cleanLabel(" 応援\n\tする\u0000\u2028! "), "応援 する !");
  assert.equal(cleanLabel("a\u202eb\u2066c\u200fd\u200be"), "abcde");
  assert.equal(cleanLabel("👨‍👩‍👧 ❤️ e\u0301"), "👨‍👩‍👧 ❤️ e\u0301");
  assert.equal(cleanLabel(`e${"\u0301".repeat(20)}x`), `e${"\u0301".repeat(3)}x`);
  for (const nothing of ["", "  ", "\u200b\u202e", "\u200d", "\u3164"]) assert.equal(cleanLabel(nothing), undefined);
  // What fits into the field stays whole, and an emoji isn't cut in half.
  assert.equal(cleanLabel("寿".repeat(MAX_LABEL)), "寿".repeat(MAX_LABEL));
  assert.equal(cleanLabel("寿".repeat(MAX_LABEL + 1)), "寿".repeat(MAX_LABEL));
  assert.equal(cleanLabel(`${"寿".repeat(MAX_LABEL - 1)}🎄`), "寿".repeat(MAX_LABEL - 1));
});

test("refuses a link whose target or recipient isn't clear, and ignores what it doesn't know", () => {
  const bad = [
    "",
    "#target=hello",
    "#target=javascript:alert(1)",
    `#to=${npub}`,
    "#target=https://example.com",
    `#target=${npub}&to=`,
    `#target=${npub}&to=npub1wrong`,
    `#target=${npub}&to=${nevent}`,
  ];
  for (const hash of bad) assert.equal(fromLink(hash), undefined, hash);

  const relays = ["wss://ok.test", "ws://plain.test", "wss://localhost", "https://x.test", ...Array.from({ length: 20 }, (_, i) => `wss://r${i}.test`)];
  const read = fromLink(`#target=${nprofileEncode({ pubkey: alice.pubkey })}&relays=${relays}&color=red;x&title=Red+Cross&label=x`)!;
  assert.deepEqual(Object.keys(read).sort(), ["color", "id", "label", "npub", "relays"]);
  assert.equal(read.color, undefined);
  assert.equal(read.relays.length, 8);
  assert.equal(read.relays[0], "wss://ok.test");
  assert.ok(!read.relays.some((relay) => /plain|localhost|https/.test(relay)));
});

test("the scripts of the site in the repository are up to date", async () => {
  const { build } = await import("esbuild");
  const { siteBuild, loginBuild, loginLicenses } = await import("../../scripts/build.mjs" as string);
  const committed = (name: string) => readFile(new URL(`../../assets/${name}`, import.meta.url), "utf8");
  for (const [name, options] of [["site.js", siteBuild], ["login.js", loginBuild]] as const) {
    const fresh = await build({ ...options, write: false });
    assert.ok(fresh.outputFiles[0]!.text === (await committed(name)), `Run npm run build and commit assets/${name}`);
  }
  assert.ok((await loginLicenses()) === (await committed("login.LICENSES.txt")));
});

test("has a picture, a title and a description for where a link to a page is shared", async () => {
  const site = "https://lokuyow.github.io/anyzap/";
  for (const path of ["index.html", "zap/index.html"]) {
    const html = await readFile(new URL(`../../${path}`, import.meta.url), "utf8");
    const read = (name: string) => html.match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]+)"`))?.[1];
    assert.ok(read("og:title") && read("og:description"), path);
    assert.equal(read("twitter:card"), "summary_large_image");
    // Relative addresses don't work there.
    const image = read("og:image")!;
    assert.ok(image.startsWith(site), image);
    const png = await readFile(new URL(`../../${image.slice(site.length)}`, import.meta.url));
    const size = [png.readUInt32BE(16), png.readUInt32BE(20)].map(String);
    assert.deepEqual(size, [read("og:image:width"), read("og:image:height")]);
  }
});
