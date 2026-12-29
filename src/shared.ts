import { PersistentCache } from "./cache.ts";
import { ProfileStore } from "./profiles.ts";
import { createRelayClient, type RelayClient } from "./relay.ts";

let shared: { client: RelayClient; profiles: ProfileStore; cache: PersistentCache } | undefined;

/** The connections, profiles and cache that everything on the page shares, made on first use. */
export function sharedStores(): { client: RelayClient; profiles: ProfileStore; cache: PersistentCache } {
  if (!shared) {
    const cache = new PersistentCache();
    const client = createRelayClient();
    shared = { client, profiles: new ProfileStore(client, cache), cache };
  }
  return shared;
}
