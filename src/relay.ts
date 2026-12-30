import { SimplePool } from "nostr-tools/pool";
import { IDLE_DISCONNECT_MS } from "./config.ts";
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
   * used up `timeoutMs`, or when `signal` aborts. Resolves to false if no relay answered, which
   * includes an abort before any relay has sent an event or EOSE. A relay that has sent EOSE or
   * failed is let go at once, without waiting for the others.
   * `onAnswer` is told of each relay that has sent all it has.
   */
  collect(
    relays: string[],
    filter: Filter,
    onEvent: (event: NostrEvent) => void,
    options: { timeoutMs: number; signal?: AbortSignal; onAnswer?: (relay: string) => void },
  ): Promise<boolean>;

  /** Streams new events until the returned function is called. */
  subscribe(relays: string[], filter: Filter, onEvent: (event: NostrEvent) => void): () => void;

  /** Drops the connections, so that the next call opens fresh ones. */
  disconnect(relays: string[]): void;
}

export function createRelayClient(options: { idleDisconnectMs?: number } = {}): RelayClient {
  const pool = new SimplePool();
  const idleDisconnectMs = options.idleDisconnectMs ?? IDLE_DISCONNECT_MS;
  const active = new Map<string, number>();
  const idleTimers = new Map<string, ReturnType<typeof setTimeout>>();

  const clearIdle = (relay: string) => {
    const timer = idleTimers.get(relay);
    if (timer === undefined) return;
    clearTimeout(timer);
    idleTimers.delete(relay);
  };

  const acquire = (relays: string[]) => {
    for (const relay of new Set(relays)) {
      clearIdle(relay);
      active.set(relay, (active.get(relay) ?? 0) + 1);
    }
  };

  const releaseOne = (relay: string) => {
    const next = (active.get(relay) ?? 0) - 1;
    if (next > 0) {
      active.set(relay, next);
      return;
    }
    active.delete(relay);
    clearIdle(relay);
    if (idleDisconnectMs <= 0) {
      pool.close([relay]);
    } else {
      idleTimers.set(
        relay,
        setTimeout(() => {
          idleTimers.delete(relay);
          if ((active.get(relay) ?? 0) === 0) pool.close([relay]);
        }, idleDisconnectMs),
      );
    }
  };

  const release = (relays: string[]) => {
    for (const relay of new Set(relays)) releaseOne(relay);
  };

  return {
    collect(relays, filter, onEvent, { timeoutMs, signal, onAnswer }) {
      if (relays.length === 0 || signal?.aborted) return Promise.resolve(false);
      const unique = [...new Set(relays)];
      acquire(unique);

      return new Promise((resolve) => {
        const seen = new Set<string>();
        const open = new Map<string, { close(): void }>();
        let waiting = 0;
        let answered = false;
        let done = false;
        const letGo = (relay: string) => {
          const subscription = open.get(relay);
          if (!subscription) return;
          open.delete(relay);
          subscription.close();
          releaseOne(relay);
        };
        const finish = (result: boolean) => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          signal?.removeEventListener("abort", onAbort);
          for (const relay of [...open.keys()]) letGo(relay);
          resolve(result);
        };
        const onAbort = () => finish(answered);
        // The pool limits connecting and answering separately, so limit the sum here.
        const timer = setTimeout(() => finish(answered), timeoutMs);
        signal?.addEventListener("abort", onAbort);

        // One subscription for each relay, because the pool doesn't say which of several answered.
        for (const relay of unique) {
          let failed = false;
          waiting++;
          const subscription = pool.subscribe([relay], filter, {
            // The pool also derives from this how long connecting may take, a little less than the whole.
            // Its own EOSE timer starts after `timer` and is no shorter, so it can't fire first.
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
                if (!done) {
                  // Read first, because closing can also run onclose. Let go before onAnswer, which
                  // may abort and so end the whole call.
                  const hasFailed = failed;
                  letGo(relay);
                  if (!hasFailed) {
                    answered = true;
                    onAnswer?.(relay);
                  }
                }
                if (--waiting === 0) finish(answered);
              }),
            onclose: () => (failed = true),
          });
          open.set(relay, subscription);
        }
      });
    },

    subscribe(relays, filter, onEvent) {
      if (relays.length === 0) return () => {};
      const unique = [...new Set(relays)];
      let closed = false;
      acquire(unique);
      const subscription = pool.subscribe(unique, filter, {
        onevent: (event) => {
          if (!closed) onEvent(event);
        },
      });
      return () => {
        if (closed) return;
        closed = true;
        subscription.close();
        release(unique);
      };
    },

    disconnect(relays) {
      for (const relay of relays) clearIdle(relay);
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
