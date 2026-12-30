import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { createNip05Verifier } from "../../src/nip05.ts";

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

/** Looks up with nothing remembered from before. */
const verifyNip05 = (nip05: string | undefined, pubkey: string, timeoutMs?: number) =>
  createNip05Verifier({ timeoutMs })(nip05, pubkey);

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

test("asks once for lookups of one address that run at the same time", async () => {
  const verify = createNip05Verifier();
  names({ _: PUBKEY });
  const results = await Promise.all([
    verify("_@example.com", PUBKEY),
    verify("example.com", PUBKEY),
    verify("example.com", OTHER),
  ]);
  assert.deepEqual(results, ["@example.com", "example.com", undefined]);
  assert.equal(asked.length, 1);
});

test("uses an answer again, for whoever claims the name", async () => {
  const verify = createNip05Verifier();
  names({ alice: PUBKEY });
  assert.equal(await verify("alice@example.com", OTHER), undefined);
  assert.equal(await verify("alice@example.com", PUBKEY), "alice@example.com");
  assert.equal(asked.length, 1);
});

test("keeps names that differ in case apart", async () => {
  const verify = createNip05Verifier();
  names({ Bob: PUBKEY, bob: OTHER });
  assert.equal(await verify("Bob@example.com", PUBKEY), "Bob@example.com");
  assert.equal(await verify("bob@example.com", OTHER), "bob@example.com");
  assert.equal(asked.length, 2);
});

test("asks again once an answer is old", async (t) => {
  t.mock.timers.enable({ apis: ["Date"] });
  const verify = createNip05Verifier({ ttlMs: 1000 });
  names({ alice: PUBKEY });
  await verify("alice@example.com", PUBKEY);
  t.mock.timers.tick(999);
  await verify("alice@example.com", PUBKEY);
  assert.equal(asked.length, 1);
  t.mock.timers.tick(1);
  assert.equal(await verify("alice@example.com", PUBKEY), "alice@example.com");
  assert.equal(asked.length, 2);
});

test("asks again after a lookup that failed", async () => {
  const failures: Array<() => void> = [
    () => names({ alice: PUBKEY }, 500),
    () => names({ bob: PUBKEY }),
    () => answer(() => Promise.reject(new TypeError("offline"))),
  ];
  for (const fail of failures) {
    const verify = createNip05Verifier();
    fail();
    assert.equal(await verify("alice@example.com", PUBKEY), undefined);
    names({ alice: PUBKEY });
    assert.equal(await verify("alice@example.com", PUBKEY), "alice@example.com");
    assert.equal(asked.length, 1);
  }
});
