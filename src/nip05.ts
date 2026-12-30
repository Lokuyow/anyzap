import { NIP05_REGEX } from "nostr-tools/nip05";
import { NIP05_CACHE_TTL_MS, NIP05_TIMEOUT_MS } from "./config.ts";

const MAX_CACHE_ENTRIES = 500;

function parseNip05(nip05: string | undefined): { address: string; name: string; url: string } | undefined {
  const match = nip05?.match(NIP05_REGEX);
  if (!match) return undefined;
  const [address, name = "_", domain] = match;
  return {
    address,
    name,
    url: `https://${domain}/.well-known/nostr.json?name=${encodeURIComponent(name)}`,
  };
}

async function fetchNip05Pubkey(name: string, url: string, timeoutMs: number): Promise<string | undefined> {
  try {
    // NIP-05 says not to follow redirects.
    const response = await fetch(url, {
      redirect: "manual",
      credentials: "omit",
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.status !== 200) return undefined;
    const data = (await response.json()) as { names?: Record<string, unknown> } | null;
    const names = data?.names;
    const value = names && typeof names === "object" && Object.hasOwn(names, name) ? names[name] : undefined;
    return typeof value === "string" ? value : undefined;
  } catch {
    return undefined;
  }
}

/**
 * The NIP-05 name as it is shown, if its domain gives it to this pubkey. Undefined if it doesn't,
 * or can't be asked. Never rejects.
 */
export async function verifyNip05(
  nip05: string | undefined,
  pubkey: string,
  timeoutMs = NIP05_TIMEOUT_MS,
): Promise<string | undefined> {
  const parsed = parseNip05(nip05);
  if (!parsed) return undefined;
  const resolved = await fetchNip05Pubkey(parsed.name, parsed.url, timeoutMs);
  return resolved === pubkey ? parsed.address.replace(/^_@/, "@") : undefined;
}

/**
 * In-memory cache and in-flight deduplicator for NIP-05 lookups, keyed by normalized lookup URL so
 * `_@domain`, `domain`, and multiple pubkeys claiming the same name share one request.
 * Only confirmed responses are cached so failures and timeouts can be retried.
 */
export class Nip05Cache {
  readonly #ttlMs: number;
  readonly #resolved = new Map<string, { pubkey: string; expiresAt: number }>();
  readonly #pending = new Map<string, Promise<string | undefined>>();

  constructor(ttlMs = NIP05_CACHE_TTL_MS) {
    this.#ttlMs = ttlMs;
  }

  async verify(
    nip05: string | undefined,
    pubkey: string,
    timeoutMs = NIP05_TIMEOUT_MS,
  ): Promise<string | undefined> {
    const parsed = parseNip05(nip05);
    if (!parsed) return undefined;
    const resolved = await this.#lookup(parsed.name, parsed.url, timeoutMs);
    return resolved === pubkey ? parsed.address.replace(/^_@/, "@") : undefined;
  }

  #lookup(name: string, url: string, timeoutMs: number): Promise<string | undefined> {
    const cached = this.#resolved.get(url);
    if (cached) {
      if (cached.expiresAt > Date.now()) return Promise.resolve(cached.pubkey);
      this.#resolved.delete(url);
    }
    const inflight = this.#pending.get(url);
    if (inflight) return inflight;

    const request = fetchNip05Pubkey(name, url, timeoutMs)
      .then((resolved) => {
        if (resolved !== undefined) this.#store(url, resolved);
        return resolved;
      })
      .finally(() => {
        if (this.#pending.get(url) === request) this.#pending.delete(url);
      });
    this.#pending.set(url, request);
    return request;
  }

  #store(url: string, pubkey: string): void {
    this.#resolved.delete(url);
    this.#resolved.set(url, { pubkey, expiresAt: Date.now() + this.#ttlMs });
    while (this.#resolved.size > MAX_CACHE_ENTRIES) {
      const oldest = this.#resolved.keys().next().value;
      if (oldest === undefined) break;
      this.#resolved.delete(oldest);
    }
  }
}

export const nip05Cache = new Nip05Cache();
