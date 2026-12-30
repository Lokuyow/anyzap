import assert from "node:assert/strict";
import { test } from "node:test";
import { DEFAULT_RELAYS, INBOX_TIMEOUT_MS } from "../../src/config.ts";
import { ReceiptRoute, receiptRelays } from "../../src/inbox.ts";
import type { RelayClient } from "../../src/relay.ts";

const RECIPIENT = "a".repeat(64);
const [, SECOND_DEFAULT] = DEFAULT_RELAYS as [string, string];
const A = "wss://a.test";
const B = "wss://b.test";

/** A client whose probes stay open until the test says how each relay answered. */
function probes() {
  const asked: Array<{
    relays: string[];
    filter: unknown;
    timeoutMs: number;
    signal: AbortSignal | undefined;
    answer: (answered: boolean) => void;
  }> = [];
  const client: RelayClient = {
    collect: (relays, filter, _onEvent, { timeoutMs, signal }) =>
      new Promise((answer) => asked.push({ relays, filter, timeoutMs, signal, answer })),
    subscribe: () => () => {},
    disconnect: () => {},
  };
  return { client, asked };
}

const settle = () => new Promise((resolve) => setImmediate(resolve));

/** Runs a probe of `inbox` in which each relay answers as `answers` says. */
async function choose(inbox: string[], answers: boolean[]): Promise<string[]> {
  const { client, asked } = probes();
  const result = receiptRelays(client, RECIPIENT, inbox, new AbortController().signal);
  answers.forEach((answered, index) => asked[index]!.answer(answered));
  return result;
}

test("takes the usual relays without asking anyone when the inbox is empty", async () => {
  const { client, asked } = probes();
  assert.deepEqual(await receiptRelays(client, RECIPIENT, [], new AbortController().signal), DEFAULT_RELAYS);
  assert.equal(asked.length, 0);
});

test("asks each inbox relay on its own for one receipt of the recipient", () => {
  const { client, asked } = probes();
  const { signal } = new AbortController();
  void receiptRelays(client, RECIPIENT, [A, B], signal);
  assert.deepEqual(asked.map(({ relays }) => relays), [[A], [B]]);
  for (const probe of asked) {
    assert.deepEqual(probe.filter, { kinds: [9735], "#p": [RECIPIENT], limit: 1 });
    assert.equal(probe.timeoutMs, INBOX_TIMEOUT_MS);
  }
});

test("adds all the usual relays to the inbox, each only once", async () => {
  const inbox = [A, B];
  assert.deepEqual(await choose(inbox, [true, true]), [A, B, ...DEFAULT_RELAYS]);
  // The list that came in stays as it was.
  assert.deepEqual(inbox, [A, B]);
  // A usual relay in the inbox doesn't stand for the others: a wallet can fail to write to it.
  const others = DEFAULT_RELAYS.filter((relay) => relay !== SECOND_DEFAULT);
  assert.deepEqual(await choose([A, SECOND_DEFAULT], [true, true]), [A, SECOND_DEFAULT, ...others]);
});

test("is content with one relay that answers, and keeps the silent ones in the list", async () => {
  const { client, asked } = probes();
  let chosen: string[] | undefined;
  void receiptRelays(client, RECIPIENT, [A, B], new AbortController().signal).then((value) => (chosen = value));
  asked[1]!.answer(true);
  await settle();
  // The other relay hasn't answered yet.
  assert.deepEqual(chosen, [A, B, ...DEFAULT_RELAYS]);
});

test("waits for the rest when the first relay fails", async () => {
  const { client, asked } = probes();
  let chosen: string[] | undefined;
  void receiptRelays(client, RECIPIENT, [A, B], new AbortController().signal).then((value) => (chosen = value));
  asked[0]!.answer(false);
  await settle();
  assert.equal(chosen, undefined);
  asked[1]!.answer(true);
  await settle();
  assert.deepEqual(chosen, [A, B, ...DEFAULT_RELAYS]);
});

test("takes the usual relays when none of the inbox relays answers", async () => {
  assert.deepEqual(await choose([A, B], [false, false]), DEFAULT_RELAYS);
});

test("stops the probes when the dialog's signal aborts", () => {
  const { client, asked } = probes();
  const abort = new AbortController();
  void receiptRelays(client, RECIPIENT, [A, B], abort.signal);
  abort.abort();
  assert.ok(asked.every(({ signal }) => signal?.aborted));
});

test("stops the other probes once one relay has answered", async () => {
  const { client, asked } = probes();
  const abort = new AbortController();
  const result = receiptRelays(client, RECIPIENT, [A, B], abort.signal);
  asked[0]!.answer(true);
  assert.deepEqual(await result, [A, B, ...DEFAULT_RELAYS]);
  assert.equal(asked[1]!.signal?.aborted, true);
  // Only the probes end. The signal is the whole dialog's.
  assert.equal(abort.signal.aborted, false);
});

test("takes the usual relays when the parent signal aborts even if collect resolves true on abort", async () => {
  const { client, asked } = probes();
  const abort = new AbortController();
  const result = receiptRelays(client, RECIPIENT, [A, B], abort.signal);
  for (const probe of asked) {
    probe.signal?.addEventListener("abort", () => probe.answer(true), { once: true });
  }
  abort.abort();
  assert.deepEqual(await result, DEFAULT_RELAYS);
});

const FALLBACK = ["wss://fallback.test"];

function route() {
  const { client, asked } = probes();
  const abort = new AbortController();
  // As the real client does, an aborted probe says true.
  const collect: RelayClient["collect"] = (relays, filter, onEvent, options) => {
    const result = client.collect(relays, filter, onEvent, options);
    const probe = asked.at(-1)!;
    probe.signal?.addEventListener("abort", () => probe.answer(true));
    return result;
  };
  return { route: new ReceiptRoute({ ...client, collect }, FALLBACK, abort.signal), asked, abort };
}

const tried = (asked: ReturnType<typeof probes>["asked"]) => asked.flatMap(({ relays }) => relays);

test("a route falls back as long as there is no relay list", async () => {
  const { route: r, asked } = route();
  r.prepare();
  assert.deepEqual(await r.relays(), FALLBACK);
  assert.equal(asked.length, 0);
});

test("a route tries the inbox only once the form is shown", async () => {
  const { route: r, asked } = route();
  r.setInbox(RECIPIENT, [A]);
  r.setInbox(RECIPIENT, [B]);
  assert.equal(asked.length, 0);
  r.prepare();
  assert.deepEqual(tried(asked), [B]);
  asked[0]!.answer(true);
  assert.deepEqual(await r.relays(), [B, ...DEFAULT_RELAYS]);
});

test("a route tries again only for other relays or another recipient", () => {
  const { route: r, asked } = route();
  r.prepare();
  r.setInbox(RECIPIENT, [A]);
  r.setInbox(RECIPIENT, [A]);
  r.prepare();
  assert.equal(asked.length, 1);
  r.setInbox("b".repeat(64), [A]);
  r.setInbox("b".repeat(64), [B]);
  assert.deepEqual(tried(asked), [A, A, B]);
  assert.deepEqual(asked.map(({ signal }) => signal?.aborted), [true, true, false]);
});

test("a route waits for the newer list that arrives meanwhile", async () => {
  const { route: r, asked } = route();
  r.prepare();
  r.setInbox(RECIPIENT, [A]);
  let chosen: string[] | undefined;
  void r.relays().then((value) => (chosen = value));
  r.setInbox(RECIPIENT, [B]);
  await settle();
  assert.equal(chosen, undefined);
  asked[1]!.answer(true);
  await settle();
  assert.deepEqual(chosen, [B, ...DEFAULT_RELAYS]);
});

test("a route asks the same relays again after a reset", async () => {
  const { route: r, asked } = route();
  r.setInbox(RECIPIENT, [A]);
  r.prepare();
  asked[0]!.answer(false);
  assert.deepEqual(await r.relays(), DEFAULT_RELAYS);
  r.reset();
  r.prepare();
  assert.deepEqual(tried(asked), [A, A]);
  asked[1]!.answer(true);
  assert.deepEqual(await r.relays(), [A, ...DEFAULT_RELAYS]);
});

test("a route ends its probes with the dialog, and tries nothing after that", async () => {
  const { route: r, asked, abort } = route();
  r.setInbox(RECIPIENT, [A]);
  r.prepare();
  abort.abort();
  assert.equal(asked[0]!.signal?.aborted, true);
  r.setInbox(RECIPIENT, [B]);
  assert.equal(asked.length, 1);
  await r.relays();
});
