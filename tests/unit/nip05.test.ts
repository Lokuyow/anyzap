import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { verifyNip05 } from "../../src/nip05.ts";
import { Nip05Cache } from "../../src/nip05.ts";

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

test("Nip05Cache deduplicates concurrent lookups for the same name", async () => {
  const cache = new Nip05Cache();
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  answer(async () => {
    await gate;
    return Response.json({ names: { alice: PUBKEY } });
  });
  const pending = Array.from({ length: 5 }, () => cache.verify("alice@example.com", PUBKEY));
  release();
  const results = await Promise.all(pending);
  assert.deepEqual(results, Array(5).fill("alice@example.com"));
  assert.equal(asked.length, 1);
});

test("Nip05Cache reuses a confirmed lookup within its TTL", async () => {
  const cache = new Nip05Cache();
  names({ alice: PUBKEY });
  assert.equal(await cache.verify("alice@example.com", PUBKEY), "alice@example.com");
  assert.equal(await cache.verify("alice@example.com", PUBKEY), "alice@example.com");
  assert.equal(asked.length, 1);
});

test("Nip05Cache shares one lookup between _@domain and domain", async () => {
  const cache = new Nip05Cache();
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  answer(async () => {
    await gate;
    return Response.json({ names: { _: PUBKEY } });
  });
  const first = cache.verify("_@example.com", PUBKEY);
  const second = cache.verify("example.com", PUBKEY);
  release();
  assert.deepEqual(await Promise.all([first, second]), ["@example.com", "example.com"]);
  assert.equal(asked.length, 1);
});

test("Nip05Cache shares one lookup across different pubkeys claiming the same name", async () => {
  const cache = new Nip05Cache();
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  answer(async () => {
    await gate;
    return Response.json({ names: { alice: PUBKEY } });
  });
  const first = cache.verify("alice@example.com", PUBKEY);
  const second = cache.verify("alice@example.com", OTHER);
  release();
  const results = await Promise.all([first, second]);
  assert.deepEqual(results, ["alice@example.com", undefined]);
  assert.equal(asked.length, 1);
  assert.equal(await cache.verify("alice@example.com", OTHER), undefined);
  assert.equal(await cache.verify("alice@example.com", PUBKEY), "alice@example.com");
  assert.equal(asked.length, 1);
});

test("Nip05Cache preserves case sensitivity of names", async () => {
  const cache = new Nip05Cache();
  answer(() => Response.json({ names: { Bob: PUBKEY, bob: OTHER } }));
  assert.equal(await cache.verify("Bob@example.com", PUBKEY), "Bob@example.com");
  assert.equal(await cache.verify("bob@example.com", OTHER), "bob@example.com");
  assert.equal(asked.length, 2);
});

test("Nip05Cache refetches after TTL expiry", async () => {
  const cache = new Nip05Cache(20);
  names({ alice: PUBKEY });
  assert.equal(await cache.verify("alice@example.com", PUBKEY), "alice@example.com");
  assert.equal(asked.length, 1);
  await new Promise((resolve) => setTimeout(resolve, 35));
  assert.equal(await cache.verify("alice@example.com", PUBKEY), "alice@example.com");
  assert.equal(asked.length, 2);
});

test("Nip05Cache does not cache failures or timeouts so retries work", async () => {
  const failures: Array<() => void> = [
    () => names({ alice: PUBKEY }, 500),
    () => names({ bob: PUBKEY }),
    () => answer(() => Promise.reject(new TypeError("offline"))),
    () =>
      answer(
        (init) => new Promise((_, reject) => init.signal!.addEventListener("abort", () => reject(init.signal!.reason))),
      ),
  ];
  for (const fail of failures) {
    const retryCache = new Nip05Cache();
    fail();
    const keepAlive = setTimeout(() => {}, 1000);
    assert.equal(await retryCache.verify("alice@example.com", PUBKEY, 10), undefined);
    clearTimeout(keepAlive);
    names({ alice: PUBKEY });
    assert.equal(await retryCache.verify("alice@example.com", PUBKEY), "alice@example.com");
    assert.equal(asked.length, 1);
  }
});

test("Nip05Cache evicts the oldest entry when exceeding 500 entries", async () => {
  const cache = new Nip05Cache();
  answer(() => {
    const url = new URL(asked[asked.length - 1]!.url);
    const name = url.searchParams.get("name")!;
    return Response.json({ names: { [name]: PUBKEY } });
  });
  for (let i = 0; i < 501; i++) {
    assert.equal(await cache.verify(`user${i}@example.com`, PUBKEY), `user${i}@example.com`);
  }
  assert.equal(asked.length, 501);
  // Entry 1 and entry 500 should still be cached.
  assert.equal(await cache.verify("user1@example.com", PUBKEY), "user1@example.com");
  assert.equal(await cache.verify("user500@example.com", PUBKEY), "user500@example.com");
  assert.equal(asked.length, 501);
  // Entry 0 was evicted as the oldest insertion.
  assert.equal(await cache.verify("user0@example.com", PUBKEY), "user0@example.com");
  assert.equal(asked.length, 502);
});
