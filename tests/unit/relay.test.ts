import assert from "node:assert/strict";
import { test } from "node:test";
import { SimplePool } from "nostr-tools/pool";
import { createRelayClient } from "../../src/relay.ts";

test("closes relay connections after idleDisconnectMs when all operations finish, and cancels if reused", async () => {
  const closed: string[][] = [];
  const originalSubscribe = SimplePool.prototype.subscribe;
  const originalClose = SimplePool.prototype.close;

  SimplePool.prototype.subscribe = function (_relays, _filter, params) {
    const timer = setTimeout(() => params.oneose?.(), 10);
    return {
      close: () => clearTimeout(timer),
    };
  } as typeof SimplePool.prototype.subscribe;
  SimplePool.prototype.close = function (relays) {
    closed.push([...relays]);
  };

  try {
    const client = createRelayClient({ idleDisconnectMs: 60 });
    const relay = "wss://idle.test";

    // Two overlapping operations: closing the first must not close the relay.
    const unsub1 = client.subscribe([relay], { kinds: [9735] }, () => {});
    const unsub2 = client.subscribe([relay], { kinds: [0] }, () => {});
    unsub1();
    // Double unsubscribe must be a no-op and not drop refcount below 1.
    unsub1();
    await new Promise((resolve) => setTimeout(resolve, 90));
    assert.deepEqual(closed, []);

    // Closing the second starts the timer; acquiring via collect before it fires cancels closing.
    unsub2();
    await new Promise((resolve) => setTimeout(resolve, 25));
    await client.collect([relay], { kinds: [0] }, () => {}, { timeoutMs: 200 });
    await new Promise((resolve) => setTimeout(resolve, 25));
    assert.deepEqual(closed, []);

    // Once the idle window passes with no active operations, the relay is closed once.
    await new Promise((resolve) => setTimeout(resolve, 70));
    assert.deepEqual(closed, [[relay]]);

    // idleDisconnectMs: 0 closes immediately when released.
    closed.length = 0;
    const immediate = createRelayClient({ idleDisconnectMs: 0 });
    await immediate.collect([relay], { kinds: [0] }, () => {}, { timeoutMs: 200 });
    assert.deepEqual(closed, [[relay]]);
  } finally {
    SimplePool.prototype.subscribe = originalSubscribe;
    SimplePool.prototype.close = originalClose;
  }
});
