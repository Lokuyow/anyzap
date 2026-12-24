import { ProfileStore } from "./profiles.ts";
import { createRelayClient, type RelayClient } from "./relay.ts";

let shared: { client: RelayClient; profiles: ProfileStore } | undefined;

/** The connections and profiles that everything on the page shares, made on first use. */
export function sharedStores(): { client: RelayClient; profiles: ProfileStore } {
  if (!shared) {
    const client = createRelayClient();
    shared = { client, profiles: new ProfileStore(client) };
  }
  return shared;
}
