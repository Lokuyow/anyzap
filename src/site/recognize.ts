import { describeTarget, type Target } from "../target.ts";

export interface Reading {
  /** What the `target` attribute takes. */
  id: string;
  type: Target["type"];
}

export type Recognized =
  | (Reading & {
      /** The same text can also mean something else, such as a link to a post on a viewer site. */
      other?: Reading;
    })
  /** A name like bob@example.com, which has to be looked up (NIP-05). */
  | { name: string; domain: string }
  /** A secret key, which nobody should paste anywhere. */
  | "secret"
  | "unknown";

const NOSTR_ID = /(?:npub|nprofile|note|nevent|naddr)1[02-9ac-hj-np-z]{20,}/i;
const HOST = String.raw`(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]{2,}(?::\d+)?`;
const BARE_ADDRESS = new RegExp(`^${HOST}(?:[/?#]\\S*)?$`, "u");
const NAME = new RegExp(`^([\\w.+-]+)@(${HOST})$`, "u");

/** Works out what somebody pasted, without asking the network. */
export function recognize(input: string): Recognized {
  const text = input.trim();
  if (/(?:nsec|ncryptsec)1/i.test(text)) return "secret";

  const web = /^https?:/i.test(text) ? text : BARE_ADDRESS.test(text) ? `https://${text}` : undefined;
  if (web) {
    const page = read(web);
    if (!page) return "unknown";
    // Viewer sites have the id of the person or post in the address.
    const found = text.match(NOSTR_ID)?.[0];
    const inside = found && read(found);
    if (inside) return { ...inside, other: page };
    // The address of a site alone may be meant as a relay.
    const url = new URL(web);
    const relay = url.pathname === "/" && !url.search ? read(`wss://${url.host}`) : undefined;
    return { ...page, other: relay };
  }

  const [, name, domain] = text.match(NAME) ?? [];
  if (name && domain) return { name, domain };
  return read(text) ?? "unknown";
}

function read(id: string): Reading | undefined {
  try {
    const { type } = describeTarget(id);
    return { id: id.replace(/^nostr:/i, ""), type };
  } catch {
    return undefined;
  }
}

/** The pubkey that a site gives for one of its names (NIP-05), or undefined if it gives none. */
export async function lookUpName(name: string, domain: string, signal: AbortSignal): Promise<string | undefined> {
  const url = new URL(`https://${domain}/.well-known/nostr.json`);
  url.searchParams.set("name", name.toLowerCase());
  try {
    const response = await fetch(url, { signal, credentials: "omit" });
    const { names } = (await response.json()) as { names?: Record<string, unknown> };
    const pubkey = names?.[name.toLowerCase()] ?? names?.[name];
    return typeof pubkey === "string" && /^[0-9a-f]{64}$/i.test(pubkey) ? pubkey.toLowerCase() : undefined;
  } catch {
    return undefined;
  }
}
