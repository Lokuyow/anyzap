import { NIP05_REGEX } from "nostr-tools/nip05";
import { NIP05_CACHE_TTL_MS, NIP05_TIMEOUT_MS } from "./config.ts";

/**
 * Makes a function that gives the NIP-05 name as it is shown, if its domain gives it to this
 * pubkey, and undefined if it doesn't or can't be asked. It never rejects.
 *
 * What a domain answered is used again for a few minutes. A lookup that gave no pubkey is
 * forgotten, so that it is tried again.
 */
export function createNip05Verifier({ ttlMs = NIP05_CACHE_TTL_MS, timeoutMs = NIP05_TIMEOUT_MS } = {}) {
  // By the address that is asked, so that _@domain and domain, and everybody who claims one
  // name, share a request, also while it is on its way.
  const lookups = new Map<string, { pubkey: Promise<string | undefined>; expiresAt: number }>();

  return async (nip05: string | undefined, pubkey: string): Promise<string | undefined> => {
    const match = nip05?.match(NIP05_REGEX);
    if (!match) return undefined;
    const [address, name = "_", domain] = match;
    const url = `https://${domain}/.well-known/nostr.json?name=${encodeURIComponent(name)}`;

    let lookup = lookups.get(url);
    if (!lookup || lookup.expiresAt <= Date.now()) {
      const started = { pubkey: askDomain(url, name, timeoutMs), expiresAt: Infinity };
      lookups.set(url, started);
      void started.pubkey.then((found) => {
        if (found === undefined) lookups.delete(url);
        else started.expiresAt = Date.now() + ttlMs;
      });
      lookup = started;
    }
    return (await lookup.pubkey) === pubkey ? address.replace(/^_@/, "@") : undefined;
  };
}

export const verifyNip05 = createNip05Verifier();

/** The pubkey that the answer at this address has for the name. Never rejects. */
async function askDomain(url: string, name: string, timeoutMs: number): Promise<string | undefined> {
  try {
    // NIP-05 says not to follow redirects.
    const response = await fetch(url, {
      redirect: "manual",
      credentials: "omit",
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.status !== 200) return undefined;
    const { names } = (await response.json()) as { names: Record<string, unknown> };
    const pubkey = names[name];
    return typeof pubkey === "string" ? pubkey : undefined;
  } catch {
    return undefined;
  }
}
