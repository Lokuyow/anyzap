import assert from "node:assert/strict";
import { test } from "node:test";
import { neventEncode, npubEncode, nprofileEncode, nsecEncode } from "nostr-tools/nip19";
import { recognize } from "../../src/site/recognize.ts";
import { fromLink, toCode, toLink, type EmbedSettings } from "../../src/site/settings.ts";
import { person } from "../fixtures.ts";

const alice = person();
const npub = npubEncode(alice.pubkey);
const nevent = neventEncode({ id: "ab".repeat(32) });
const PAGE = new URL("https://site.test/anyzap/zap/");

const settings = (more: Partial<EmbedSettings> = {}): EmbedSettings => ({
  id: npub,
  relays: [],
  perPage: false,
  supporters: true,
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
      supporters: false,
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
  };
  const link = new URL(toLink(PAGE, all));
  assert.equal(link.origin + link.pathname + link.search, PAGE.href);
  assert.deepEqual(fromLink(link.hash), all);
  assert.deepEqual(fromLink(new URL(toLink(PAGE, { id: npub, relays: [] })).hash), {
    id: npub,
    npub: undefined,
    relays: [],
    color: undefined,
  });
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
  assert.deepEqual(Object.keys(read).sort(), ["color", "id", "npub", "relays"]);
  assert.equal(read.color, undefined);
  assert.equal(read.relays.length, 8);
  assert.equal(read.relays[0], "wss://ok.test");
  assert.ok(!read.relays.some((relay) => /plain|localhost|https/.test(relay)));
});

test("the script of the site in the repository is up to date", async () => {
  const { build } = await import("esbuild");
  const { siteBuild } = await import("../../scripts/build.mjs" as string);
  const { readFile } = await import("node:fs/promises");
  const fresh = await build({ ...siteBuild, write: false });
  const committed = await readFile(new URL("../../assets/site.js", import.meta.url), "utf8");
  assert.ok(fresh.outputFiles[0]!.text === committed, "Run npm run build and commit assets/site.js");
});
