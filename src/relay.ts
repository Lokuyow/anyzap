import { SimplePool } from "nostr-tools/pool";
import type { Filter, NostrEvent } from "./types.ts";

/**
 * Everything the widget needs from relays. This is the only module that knows which relay
 * library is in use, so another one can be swapped in here.
 *
 * Implementations deliver only events that match the filter and carry a valid signature,
 * and deliver each event once per call.
 */
export interface RelayClient {
  /**
   * Streams stored events as they arrive. Resolves when every relay has sent EOSE, failed or
   * used up `timeoutMs`, or when `signal` aborts. Resolves to false if no relay answered.
   */
  collect(
    relays: string[],
    filter: Filter,
    onEvent: (event: NostrEvent) => void,
    options: { timeoutMs: number; signal?: AbortSignal },
  ): Promise<boolean>;

  /** Streams new events until the returned function is called. */
  subscribe(relays: string[], filter: Filter, onEvent: (event: NostrEvent) => void): () => void;

  /** Drops the connections, so that the next call opens fresh ones. */
  disconnect(relays: string[]): void;
}

export function createRelayClient(): RelayClient {
  const pool = new SimplePool();

  return {
    collect(relays, filter, onEvent, { timeoutMs, signal }) {
      if (relays.length === 0 || signal?.aborted) return Promise.resolve(false);

      return new Promise((resolve) => {
        const seen = new Set<string>();
        const subscriptions: Array<{ close(): void }> = [];
        let waiting = 0;
        let answered = false;
        let done = false;
        const finish = (result: boolean) => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          signal?.removeEventListener("abort", onAbort);
          for (const subscription of subscriptions) subscription.close();
          resolve(result);
        };
        const onAbort = () => finish(true);
        // The pool limits connecting and answering separately, so limit the sum here.
        const timer = setTimeout(() => finish(answered), timeoutMs);
        signal?.addEventListener("abort", onAbort);

        // One subscription for each relay, because the pool doesn't say which of several answered.
        for (const relay of relays) {
          let failed = false;
          waiting++;
          const subscription = pool.subscribe([relay], filter, {
            maxWait: timeoutMs,
            alreadyHaveEvent: (id) => seen.has(id),
            onevent: (event) => {
              if (done) return;
              seen.add(event.id);
              answered = true;
              onEvent(event);
            },
            // Also called when the relay fails, just before onclose.
            oneose: () =>
              queueMicrotask(() => {
                answered ||= !failed;
                if (--waiting === 0) finish(answered);
              }),
            onclose: () => (failed = true),
          });
          subscriptions.push(subscription);
        }
      });
    },

    subscribe(relays, filter, onEvent) {
      let closed = false;
      const subscription = pool.subscribe(relays, filter, {
        onevent: (event) => {
          if (!closed) onEvent(event);
        },
      });
      return () => {
        closed = true;
        subscription.close();
      };
    },

    disconnect(relays) {
      pool.close(relays);
    },
  };
}

const PRIVATE_HOST = /^(localhost|.*\.(local|localhost|onion)|127\..*|10\..*|192\.168\..*|169\.254\..*|172\.(1[6-9]|2\d|3[01])\..*|\[.*\])$/;

/** Returns the usable relay URLs, normalized and without duplicates. */
export function cleanRelays(urls: Iterable<string>, { publicOnly = false } = {}): string[] {
  const result = new Set<string>();
  for (const raw of urls) {
    let url: URL;
    try {
      url = new URL(raw.trim());
    } catch {
      continue;
    }
    if (url.protocol !== "wss:" && (publicOnly || url.protocol !== "ws:")) continue;
    if (publicOnly && PRIVATE_HOST.test(url.hostname)) continue;
    url.hash = "";
    result.add(url.pathname === "/" && !url.search ? url.origin : url.href);
  }
  return [...result];
}
