import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { naddrEncode, noteEncode, nprofileEncode, npubEncode, nsecEncode } from "nostr-tools/nip19";
import { DEFAULT_WALLET, WALLETS } from "../../src/config.ts";
import {
  canonicalRelay,
  canonicalUrl,
  describeTarget,
  externalOf,
  parseTarget,
  resolveTarget,
} from "../../src/target.ts";
import { person } from "../fixtures.ts";

const alice = person();
const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

/** Answers every request with this text, and remembers what was asked. */
function answer(body: string): string[] {
  const asked: string[] = [];
  globalThis.fetch = async (url) => {
    asked.push(String(url));
    return new Response(body);
  };
  return asked;
}

test("spells every address of a page the same way", () => {
  const same: Record<string, string[]> = {
    "https://example.com/post": [
      "https://example.com/post/",
      "http://EXAMPLE.com//post?utm_source=x&fbclid=1#comments",
      "https://m.example.com/post",
    ],
    "https://example.com": ["https://example.com/", "http://example.com"],
    "https://example.com/a?a=1&b=2": ["https://example.com/a?b=2&a=1"],
    "https://x.com/jack/status/20": ["https://twitter.com/Jack/status/20?s=20", "https://mobile.twitter.com/jack/status/20/"],
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ": [
      "https://youtu.be/dQw4w9WgXcQ?t=3",
      "https://m.youtube.com/watch?v=dQw4w9WgXcQ&list=1",
      "https://www.youtube.com/shorts/dQw4w9WgXcQ",
    ],
  };
  for (const [canonical, spellings] of Object.entries(same)) {
    for (const spelling of [canonical, ...spellings]) assert.equal(canonicalUrl(spelling), canonical);
  }
  // A page that a parameter chooses is a page of its own, and www can be another site.
  assert.notEqual(canonicalUrl("https://example.com/?p=1"), canonicalUrl("https://example.com/?p=2"));
  assert.notEqual(canonicalUrl("https://www.example.com"), canonicalUrl("https://example.com"));
});

test("spells every address of a relay the same way", () => {
  for (const spelling of ["wss://relay.example.com", "wss://Relay.Example.com/", "ws://relay.example.com//", "wss://relay.example.com/?x=1#y"]) {
    assert.equal(canonicalRelay(spelling), "wss://relay.example.com");
  }
  assert.equal(canonicalRelay("wss://example.com/inbox/"), "wss://example.com/inbox");
  assert.equal(canonicalRelay("ws://localhost:7777/"), "wss://localhost:7777");
});

test("keeps what is zapped apart from who receives it", () => {
  const page = parseTarget("https://example.com/post/", alice.pubkey);
  assert.equal(page.address, `39735:${alice.pubkey}:https://example.com/post`);
  assert.equal(page.strictAddress, `39735:${alice.pubkey}:https//example.com/post`);
  assert.deepEqual(page.receiptFilter, { kinds: [9735], "#a": [page.address, page.strictAddress] });
  assert.equal(page.link, "https://example.com/post");
  assert.equal(
    parseTarget("https://example.com:8443/a:b", alice.pubkey).strictAddress,
    `39735:${alice.pubkey}:https//example.com%3A8443/a%3Ab`,
  );
  assert.equal(
    parseTarget("wss://relay.example.com/", alice.pubkey).strictAddress,
    `39735:${alice.pubkey}:wss//relay.example.com`,
  );
  assert.equal(
    parseTarget("wss://relay.example.com:8443/inbox/", alice.pubkey).strictAddress,
    `39735:${alice.pubkey}:wss//relay.example.com%3A8443/inbox`,
  );
  assert.throws(() => parseTarget("https://example.com/post"), { code: "noRecipient" });

  // Zaps for one account that somebody else receives aren't mixed with either's own.
  const npub = npubEncode(alice.pubkey);
  const payee = person().pubkey;
  assert.deepEqual(parseTarget(npub, payee).receiptFilter, {
    kinds: [9735],
    "#a": [`0:${alice.pubkey}:`, `39735:${payee}:${npub}`],
  });
  assert.equal(parseTarget(npub, payee).strictAddress, `39735:${payee}:${npub}`);
  const nprofile = nprofileEncode({ pubkey: alice.pubkey });
  assert.equal(parseTarget(nprofile, payee).address, `0:${alice.pubkey}:`);
  assert.equal(parseTarget(nprofile, payee).strictAddress, `39735:${payee}:${npub}`);
  for (const same of [parseTarget(npub), parseTarget(npub, alice.pubkey)]) {
    assert.equal(same.address, undefined);
    assert.equal(same.strictAddress, undefined);
    assert.deepEqual(same.receiptFilter, { kinds: [9735], "#p": [alice.pubkey] });
  }

  const naddr = naddrEncode({ kind: 30023, pubkey: alice.pubkey, identifier: "a:b" });
  const parsedNaddr = parseTarget(` nostr:${naddr} `);
  assert.equal(parsedNaddr.address, `30023:${alice.pubkey}:a:b`);
  assert.equal(parsedNaddr.strictAddress, undefined);
  assert.deepEqual(parseTarget(noteEncode("ab".repeat(32))).receiptFilter, { kinds: [9735], "#e": ["ab".repeat(32)] });
  assert.equal(describeTarget("https://example.com/post?utm_source=x").label, "example.com/post");
  const japanese = describeTarget("https://example.com/記事");
  assert.equal(japanese.label, "example.com/記事");
  assert.equal(japanese.link, "https://example.com/%E8%A8%98%E4%BA%8B");
  assert.equal(describeTarget("https://example.com/%E2%80%AEmoc").label, "example.com/%E2%80%AEmoc");
  assert.equal(describeTarget("https://example.com/%E8").label, "example.com/%E8");
  assert.equal(describeTarget("wss://relay.example.com/").type, "relay");
  // A long host keeps its end, which says whose it is.
  assert.equal(describeTarget(`wss://relay.example.com.${"a".repeat(50)}.other.test/x`).label, "relay.examp…aaaaaaaaaaaaa.other.test/x");
  for (const wrong of [nsecEncode(alice.secret), "javascript:alert(1)", "ftp://example.com", "hello", ""]) {
    assert.throws(() => describeTarget(wrong));
  }
});

test("asks a relay who runs it, only if nobody was named", async () => {
  const asked = answer(JSON.stringify({ name: "Relay", pubkey: alice.pubkey.toUpperCase() }));
  const found = await resolveTarget("wss://relay.example.com/");
  assert.equal(found.isContact, true);
  assert.equal(found.address, `39735:${alice.pubkey}:wss://relay.example.com`);
  assert.deepEqual(asked, ["https://relay.example.com"]);

  const named = await resolveTarget("wss://relay.example.com/", alice.pubkey);
  assert.equal(named.isContact, undefined);
  assert.equal(named.address, found.address);
  assert.equal(asked.length, 1);
});

test("says why nobody can be zapped for a relay", async () => {
  for (const body of ["{}", "null", '{"pubkey":""}', '{"pubkey":"admin@example.com"}', '{"pubkey":7}']) {
    answer(body);
    await assert.rejects(resolveTarget("wss://relay.example.com"), { code: "noRelayContact" });
  }
  answer("<!doctype html>");
  await assert.rejects(resolveTarget("wss://relay.example.com"), { code: "relayUnreachable" });
});

test("reads the page or relay in the address of a receipt, and nothing else", () => {
  const npub = npubEncode(alice.pubkey);
  assert.deepEqual(externalOf(`39735:${alice.pubkey}:https://example.com/a:b`), {
    label: "example.com/a:b",
    link: "https://example.com/a:b",
  });
  assert.deepEqual(externalOf(`39735:${alice.pubkey}:https//example.com/a%3Ab`), {
    label: "example.com/a:b",
    link: "https://example.com/a:b",
  });
  assert.equal(externalOf(`39735:${alice.pubkey}:wss://relay.example.com`)?.link, "https://relay.example.com");
  assert.equal(externalOf(`39735:${alice.pubkey}:wss//relay.example.com`)?.link, "https://relay.example.com");
  assert.deepEqual(externalOf(`39735:${alice.pubkey}:wss//relay.example.com%3A8443/inbox`), {
    label: "relay.example.com:8443/inbox",
    link: "https://relay.example.com:8443/inbox",
  });
  assert.equal(externalOf(`39735:${alice.pubkey}:https//example.com/\u202Emoc`)?.label, "example.com/%E2%80%AEmoc");
  assert.equal(externalOf(`39735:${alice.pubkey}:https://%/`), undefined);
  assert.equal(externalOf(`39735:${alice.pubkey}:https//%`), undefined);
  assert.equal(externalOf(`39735:${alice.pubkey}:https://example.com/\u202Emoc`)?.label, "example.com/%E2%80%AEmoc");
  assert.deepEqual(externalOf(`39735:${alice.pubkey}:${npub}`), {
    label: `${npub.slice(0, 12)}...${npub.slice(-4)}`,
    link: `https://njump.me/${npub}`,
  });
  for (const url of ["https://[::1]/post", "https://[2001:db8::1]:8443/a:b", "wss://[::1]:7777"]) {
    const target = parseTarget(url, alice.pubkey);
    assert.deepEqual(externalOf(target.strictAddress!), externalOf(target.address!), url);
  }
  assert.deepEqual(externalOf(`39735:${alice.pubkey}:https//example.com%3A8080\\bar`), {
    label: "example.com:8080/bar",
    link: "https://example.com:8080/bar",
  });
  assert.deepEqual(externalOf(`39735:${alice.pubkey}:https//example.com\\foo%3A80/bar`), {
    label: "example.com/foo:80/bar",
    link: "https://example.com/foo:80/bar",
  });
  assert.equal(externalOf(`39735:${alice.pubkey}:${npub.toUpperCase()}`), undefined);
  assert.equal(externalOf(`39735:${alice.pubkey.toUpperCase()}:${npub}`), undefined);
  assert.equal(externalOf(`39735:${alice.pubkey}:npub1invalid`), undefined);
  for (const other of [`30023:${alice.pubkey}:https://example.com`, `39735:${alice.pubkey}:javascript:alert(1)`, npub]) {
    assert.equal(externalOf(other), undefined);
  }
});

test("reads them in browsers from before URL.canParse, which the build targets include", () => {
  const { canParse } = URL;
  Reflect.deleteProperty(URL, "canParse");
  try {
    assert.equal(externalOf(`39735:${alice.pubkey}:https://example.com/a`)?.label, "example.com/a");
  } finally {
    URL.canParse = canParse;
  }
});

test("makes wallet links that a browser passes on unchanged", () => {
  // In "aqua://lightning:lnbc...", for example, browsers take the invoice for a port, and the link does nothing.
  const invoice = "lnbc10u1pwjqwkkpp5vlc3tttdzhpk9f";
  for (const [name, prefix] of [["", DEFAULT_WALLET], ...WALLETS]) assert.equal(new URL(prefix! + invoice).href, prefix! + invoice, name);
});
