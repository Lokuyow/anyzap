import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { verifyNip05 } from "../../src/nip05.ts";

const PUBKEY = "ab".repeat(32);
const OTHER = "cd".repeat(32);
const realFetch = globalThis.fetch;

let asked: Array<{ url: string; init: RequestInit }> = [];
function answer(respond: (init: RequestInit) => Response | Promise<Response>): void {
  asked = [];
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    asked.push({ url, init });
    return respond(init);
  }) as typeof fetch;
}
const names = (value: unknown, status = 200) => answer(() => Response.json({ names: value }, { status }));

afterEach(() => {
  globalThis.fetch = realFetch;
});

test("shows a name that its domain gives to the pubkey", async () => {
  names({ alice: PUBKEY });
  assert.equal(await verifyNip05("alice@example.com", PUBKEY), "alice@example.com");
  assert.equal(asked[0]!.url, "https://example.com/.well-known/nostr.json?name=alice");
});

test("shows _@domain, and a domain alone, as the domain", async () => {
  names({ _: PUBKEY });
  assert.equal(await verifyNip05("_@example.com", PUBKEY), "@example.com");
  assert.equal(await verifyNip05("example.com", PUBKEY), "example.com");
  assert.equal(asked[1]!.url, "https://example.com/.well-known/nostr.json?name=_");
});

test("encodes the name in the address", async () => {
  names({ "a+b": PUBKEY });
  assert.equal(await verifyNip05("a+b@example.com", PUBKEY), "a+b@example.com");
  assert.equal(asked[0]!.url, "https://example.com/.well-known/nostr.json?name=a%2Bb");
});

test("asks nobody for what isn't a NIP-05 name", async () => {
  names({ alice: PUBKEY });
  for (const value of [undefined, "", "alice", "alice@", "@example.com", "a b@example.com", "alice@example.com/x", "alice@localhost"]) {
    assert.equal(await verifyNip05(value, PUBKEY), undefined, String(value));
  }
  assert.equal(asked.length, 0);
});

test("follows no redirect, sends no credentials, and stops waiting at some point", async () => {
  names({ alice: PUBKEY });
  await verifyNip05("alice@example.com", PUBKEY);
  const { init } = asked[0]!;
  assert.equal(init.redirect, "manual");
  assert.equal(init.credentials, "omit");
  assert.ok(init.signal instanceof AbortSignal);
});

test("shows nothing when the domain doesn't confirm the name", async () => {
  const cases: Record<string, () => void> = {
    "another pubkey": () => names({ alice: OTHER }),
    "no such name": () => names({ bob: PUBKEY }),
    "no names": () => answer(() => Response.json({})),
    "names that are no object": () => names(null),
    "not JSON": () => answer(() => new Response("<html>")),
    "an error status": () => names({ alice: PUBKEY }, 404),
    "another success status": () => names({ alice: PUBKEY }, 203),
    "no network": () => answer(() => Promise.reject(new TypeError("offline"))),
  };
  for (const [what, respond] of Object.entries(cases)) {
    respond();
    assert.equal(await verifyNip05("alice@example.com", PUBKEY), undefined, what);
  }
});

test("gives up on a domain that doesn't answer", async () => {
  answer(
    (init) => new Promise((_, reject) => init.signal!.addEventListener("abort", () => reject(init.signal!.reason))),
  );
  // Node doesn't stay alive for AbortSignal.timeout alone.
  const alive = setTimeout(() => {}, 1000);
  assert.equal(await verifyNip05("alice@example.com", PUBKEY, 10), undefined);
  clearTimeout(alive);
});
