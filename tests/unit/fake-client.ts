import { matchFilter, type Filter as ToolsFilter } from "nostr-tools/filter";
import type { RelayClient } from "../../src/relay.ts";
import type { Filter, NostrEvent } from "../../src/types.ts";

export interface FakeRelay {
  events: NostrEvent[];
  delayMs?: number;
}

/** Relays in memory. Each answers after its own delay, like real ones. */
export function fakeClient(relays: Record<string, FakeRelay>) {
  const requests: Array<{ relay: string; filter: Filter }> = [];
  const client: RelayClient = {
    async collect(urls, filter, onEvent, options) {
      if (options?.signal?.aborted) return false;
      const answers = urls.map(
        (url) =>
          new Promise<boolean>((resolve) => {
            requests.push({ relay: url, filter });
            const relay = relays[url];
            if (!relay) return resolve(false);
            const onAbort = () => {
              clearTimeout(timer);
              resolve(false);
            };
            const timer = setTimeout(() => {
              options?.signal?.removeEventListener("abort", onAbort);
              if (options?.signal?.aborted) return resolve(false);
              relay.events
                .filter((event) => matchFilter(filter as ToolsFilter, event))
                .sort((a, b) => b.created_at - a.created_at)
                .slice(0, filter.limit)
                .forEach(onEvent);
              options?.onAnswer?.(url);
              resolve(true);
            }, relay.delayMs ?? 0);
            options?.signal?.addEventListener("abort", onAbort, { once: true });
          }),
      );
      return (await Promise.all(answers)).some(Boolean);
    },
    subscribe: () => () => {},
    disconnect: () => {},
  };
  return { client, requests };
}
