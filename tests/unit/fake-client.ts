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
    async collect(urls, filter, onEvent) {
      const answers = urls.map(async (url) => {
        requests.push({ relay: url, filter });
        const relay = relays[url];
        if (!relay) return false;
        await new Promise((resolve) => setTimeout(resolve, relay.delayMs ?? 0));
        relay.events
          .filter((event) => matchFilter(filter as ToolsFilter, event))
          .sort((a, b) => b.created_at - a.created_at)
          .slice(0, filter.limit)
          .forEach(onEvent);
        return true;
      });
      return (await Promise.all(answers)).some(Boolean);
    },
    subscribe: () => () => {},
    disconnect: () => {},
  };
  return { client, requests };
}
