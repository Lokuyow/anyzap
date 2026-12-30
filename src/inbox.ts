import { DEFAULT_RELAYS, INBOX_TIMEOUT_MS } from "./config.ts";
import type { RelayClient } from "./relay.ts";

/**
 * Where the receipt of a new Zap should go: to the relays that the recipient reads from.
 *
 * A wallet may not be allowed to write to any of those, and nobody would hear of it. So one of the
 * usual relays is always there too, since that is where every widget looks. They stand in for the
 * recipient's own if this browser can't read any of those, because then the receipt wouldn't show up.
 */
export async function receiptRelays(
  client: RelayClient,
  recipient: string,
  inbox: string[],
  signal: AbortSignal,
): Promise<string[]> {
  if (inbox.length === 0 || !(await anyAnswers(client, recipient, inbox, signal))) return DEFAULT_RELAYS;
  return inbox.some((relay) => DEFAULT_RELAYS.includes(relay)) ? inbox : [...inbox, DEFAULT_RELAYS[0]!];
}

/** Resolves as soon as one of the relays has answered, or when none of them can any more. */
function anyAnswers(client: RelayClient, recipient: string, relays: string[], signal: AbortSignal): Promise<boolean> {
  if (signal.aborted) return Promise.resolve(false);
  const filter = { kinds: [9735], "#p": [recipient], limit: 1 };
  const local = new AbortController();
  let settled = false;
  return new Promise((resolve) => {
    const finish = (result: boolean) => {
      if (settled) return;
      settled = true;
      signal.removeEventListener("abort", onAbort);
      local.abort();
      resolve(result);
    };
    const onAbort = () => finish(false);
    signal.addEventListener("abort", onAbort, { once: true });
    const asked = relays.map(async (relay) => {
      if (await client.collect([relay], filter, () => {}, { timeoutMs: INBOX_TIMEOUT_MS, signal: local.signal })) {
        if (!signal.aborted) finish(true);
      }
    });
    void Promise.all(asked).then(() => finish(false));
  });
}
