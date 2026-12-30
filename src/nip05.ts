import { NIP05_REGEX } from "nostr-tools/nip05";
import { NIP05_TIMEOUT_MS } from "./config.ts";

/**
 * The NIP-05 name as it is shown, if its domain gives it to this pubkey. Undefined if it doesn't,
 * or can't be asked. Never rejects.
 */
export async function verifyNip05(
  nip05: string | undefined,
  pubkey: string,
  timeoutMs = NIP05_TIMEOUT_MS,
): Promise<string | undefined> {
  const match = nip05?.match(NIP05_REGEX);
  if (!match) return undefined;
  const [address, name = "_", domain] = match;
  try {
    // NIP-05 says not to follow redirects.
    const response = await fetch(`https://${domain}/.well-known/nostr.json?name=${encodeURIComponent(name)}`, {
      redirect: "manual",
      credentials: "omit",
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.status !== 200) return undefined;
    const { names } = (await response.json()) as { names: Record<string, unknown> };
    return names[name] === pubkey ? address.replace(/^_@/, "@") : undefined;
  } catch {
    return undefined;
  }
}
