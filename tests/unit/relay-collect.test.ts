import assert from "node:assert/strict";
import { test } from "node:test";
import { useWebSocketImplementation } from "nostr-tools/pool";
import { createRelayClient } from "../../src/relay.ts";
import type { NostrEvent } from "../../src/types.ts";
import { person, profileEvent } from "../fixtures.ts";

// Unlike a stubbed pool, this runs the real one, so that the order of its callbacks is covered.
interface Behaviour {
  events?: NostrEvent[];
  /** When the relay sends EOSE. Never, if left out. */
  eoseMs?: number;
  isDown?: boolean;
}

const behaviours = new Map<string, Behaviour>();
/** What the relays were told, and which connections were closed, in order. */
const log: string[] = [];

class FakeSocket {
  static readonly CONNECTING = 0;
  static readonly OPEN = 1;
  static readonly CLOSING = 2;
  static readonly CLOSED = 3;
  readyState = 0;
  onopen?: () => void;
  onerror?: (event: unknown) => void;
  onclose?: (event: unknown) => void;
  onmessage?: (event: { data: string }) => void;
  readonly #name: string;

  constructor(url: string) {
    this.#name = new URL(url).hostname.split(".")[0]!;
    setTimeout(() => {
      if (behaviours.get(this.#name)?.isDown) return this.onerror?.({ message: "refused" });
      this.readyState = 1;
      this.onopen?.();
    });
  }

  send(data: string): void {
    const [type, id] = JSON.parse(data) as [string, string];
    log.push(`${type} ${this.#name}`);
    if (type !== "REQ") return;
    const { events = [], eoseMs } = behaviours.get(this.#name)!;
    const reply = (message: unknown[]) => this.onmessage?.({ data: JSON.stringify(message) });
    setTimeout(() => events.forEach((event) => reply(["EVENT", id, event])), 5);
    if (eoseMs !== undefined) setTimeout(() => reply(["EOSE", id]), eoseMs);
  }

  close(): void {
    this.readyState = 3;
    log.push(`disconnect ${this.#name}`);
    this.onclose?.({});
  }
}

useWebSocketImplementation(FakeSocket);

const url = (name: string) => `wss://${name}.test`;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const filter = { kinds: [0] };

function relays(set: Record<string, Behaviour>): string[] {
  behaviours.clear();
  log.length = 0;
  for (const [name, behaviour] of Object.entries(set)) behaviours.set(name, behaviour);
  return Object.keys(set).map(url);
}

const count = (entry: string) => log.filter((line) => line === entry).length;

test("lets go of a relay at its EOSE, and keeps asking the silent one", async () => {
  const urls = relays({ fast: { eoseMs: 10 }, silent: {} });
  const client = createRelayClient({ idleDisconnectMs: 30 });
  const answered: string[] = [];
  let isDone = false;
  const collected = client
    .collect(urls, filter, () => {}, { timeoutMs: 300, onAnswer: (relay) => answered.push(relay) })
    .finally(() => (isDone = true));
  await sleep(120);
  assert.equal(isDone, false);
  assert.deepEqual(answered, [url("fast")]);
  assert.deepEqual(
    log.filter((line) => !line.startsWith("REQ")),
    ["CLOSE fast", "disconnect fast"],
  );
  assert.equal(await collected, true);
  await sleep(60);
  assert.equal(count("CLOSE fast"), 1);
  assert.equal(count("CLOSE silent"), 1);
  assert.equal(count("disconnect fast"), 1);
  assert.equal(count("disconnect silent"), 1);
});

test("a relay that was let go early is not released again when the call ends", async () => {
  const urls = relays({ fast: { eoseMs: 10 }, silent: {} });
  const client = createRelayClient({ idleDisconnectMs: 20 });
  const stop = client.subscribe([url("fast")], filter, () => {});
  await client.collect(urls, filter, () => {}, { timeoutMs: 80 });
  await sleep(60);
  // The live subscription still holds the connection.
  assert.equal(count("disconnect fast"), 0);
  stop();
  await sleep(60);
  assert.equal(count("disconnect fast"), 1);
});

test("a relay that can't be reached doesn't count as an answer", async () => {
  const urls = relays({ down: { isDown: true } });
  const client = createRelayClient({ idleDisconnectMs: 0 });
  const answered: string[] = [];
  const result = await client.collect(urls, filter, () => {}, {
    timeoutMs: 200,
    onAnswer: (relay) => answered.push(relay),
  });
  assert.equal(result, false);
  assert.deepEqual(answered, []);
});

test("an abort says whether anything had answered", async () => {
  const client = createRelayClient({ idleDisconnectMs: 0 });
  const abortAfter = async (set: Record<string, Behaviour>) => {
    const abort = new AbortController();
    const collected = client.collect(relays(set), filter, () => {}, { timeoutMs: 500, signal: abort.signal });
    await sleep(50);
    abort.abort();
    return collected;
  };
  const event = profileEvent(person(), { name: "x" });
  assert.equal(await abortAfter({ silent: {} }), false);
  assert.equal(await abortAfter({ down: { isDown: true }, silent: {} }), false);
  assert.equal(await abortAfter({ half: { events: [event] } }), true);
  assert.equal(await abortAfter({ empty: { eoseMs: 10 }, silent: {} }), true);
});

test("asks nobody without relays or after an abort", async () => {
  const urls = relays({ fast: { eoseMs: 10 } });
  const client = createRelayClient({ idleDisconnectMs: 0 });
  assert.equal(await client.collect([], filter, () => {}, { timeoutMs: 100 }), false);
  const signal = AbortSignal.abort();
  assert.equal(await client.collect(urls, filter, () => {}, { timeoutMs: 100, signal }), false);
  await sleep(20);
  assert.deepEqual(log, []);
});

test("an abort from onAnswer ends the call without releasing anything twice", async () => {
  const urls = relays({ fast: { eoseMs: 10 }, silent: {} });
  const client = createRelayClient({ idleDisconnectMs: 0 });
  const abort = new AbortController();
  const result = await client.collect([...urls, url("fast")], filter, () => {}, {
    timeoutMs: 500,
    signal: abort.signal,
    onAnswer: () => abort.abort(),
  });
  assert.equal(result, true);
  await sleep(20);
  assert.equal(count("REQ fast"), 1);
  assert.equal(count("disconnect fast"), 1);
  assert.equal(count("disconnect silent"), 1);
});

test("lets go of a fast relay well before timeoutMs when paired with a silent relay", async () => {
  const urls = relays({ fast: { eoseMs: 10 }, silent: {} });
  const client = createRelayClient({ idleDisconnectMs: 30 });
  const originalSend = FakeSocket.prototype.send;
  const originalClose = FakeSocket.prototype.close;
  const start = performance.now();
  let closeMs: number | undefined;
  let disconnectMs: number | undefined;
  FakeSocket.prototype.send = function (data: string) {
    const before = log.length;
    originalSend.call(this, data);
    if (log[before] === "CLOSE fast" && closeMs === undefined) closeMs = performance.now() - start;
  };
  FakeSocket.prototype.close = function () {
    const before = log.length;
    originalClose.call(this);
    if (log[before] === "disconnect fast" && disconnectMs === undefined) disconnectMs = performance.now() - start;
  };
  try {
    const answered: string[] = [];
    const result = await client.collect(urls, filter, () => {}, {
      timeoutMs: 400,
      onAnswer: (relay) => answered.push(relay),
    });
    assert.equal(result, true);
    assert.deepEqual(answered, [url("fast")]);
    assert.ok(closeMs !== undefined && closeMs < 120, `expected CLOSE fast < 120ms, got ${closeMs}`);
    assert.ok(disconnectMs !== undefined && disconnectMs < 120, `expected disconnect fast < 120ms, got ${disconnectMs}`);
  } finally {
    FakeSocket.prototype.send = originalSend;
    FakeSocket.prototype.close = originalClose;
    await sleep(60);
  }
});

test("a reused open connection going silent does not falsely answer", async () => {
  const urls = relays({ reused: { eoseMs: 5 } });
  const client = createRelayClient({ idleDisconnectMs: 200 });
  assert.equal(await client.collect(urls, filter, () => {}, { timeoutMs: 200 }), true);
  behaviours.set("reused", {});
  log.length = 0;

  // Simulate timer jitter so any pool-level eoseTimeout matching timeoutMs would fire first.
  const originalSetTimeout = globalThis.setTimeout;
  let sameTimeoutCount = 0;
  globalThis.setTimeout = ((fn: Parameters<typeof setTimeout>[0], ms?: number, ...args: unknown[]) => {
    if (ms === 80 && ++sameTimeoutCount > 1) return originalSetTimeout(fn, ms - 5, ...args);
    return originalSetTimeout(fn, ms, ...args);
  }) as typeof setTimeout;
  const answered: string[] = [];
  try {
    const result = await client.collect(urls, filter, () => {}, {
      timeoutMs: 80,
      onAnswer: (relay) => answered.push(relay),
    });
    assert.equal(count("REQ reused"), 1);
    assert.equal(result, false);
    assert.deepEqual(answered, []);
  } finally {
    globalThis.setTimeout = originalSetTimeout;
    client.disconnect(urls);
  }
});

test("subscribe with no relays skips pool.subscribe and returns a no-op", async () => {
  relays({ fast: { eoseMs: 10 } });
  const { SimplePool } = await import("nostr-tools/pool");
  const originalSubscribe = SimplePool.prototype.subscribe;
  let poolCalls = 0;
  SimplePool.prototype.subscribe = function (...args: Parameters<SimplePool["subscribe"]>) {
    poolCalls++;
    return originalSubscribe.apply(this, args);
  };
  try {
    const client = createRelayClient({ idleDisconnectMs: 0 });
    const stop = client.subscribe([], filter, () => {});
    stop();
    stop();
    await sleep(20);
    assert.equal(poolCalls, 0);
    assert.deepEqual(log, []);
  } finally {
    SimplePool.prototype.subscribe = originalSubscribe;
  }
});
