import { npubEncode } from "nostr-tools/nip19";
import { DEFAULT_RELAYS, PROFILE_RELAYS, RELAY_TIMEOUT_MS } from "../config.ts";
import { h } from "../dom.ts";
import { ZapError } from "../lnurl.ts";
import { readRelays, supersedes } from "../profiles.ts";
import { Recipient } from "../recipient.ts";
import { cleanRelays } from "../relay.ts";
import { sharedStores } from "../shared.ts";
import { parseNpub, resolveTarget, shorten } from "../target.ts";
import { explain, type Text } from "../text.ts";
import type { NostrEvent } from "../types.ts";
import { avatar, setAvatar } from "../ui/avatar.ts";
import type { SiteText } from "./text.ts";

const EXTRA_RELAYS = 3;

export interface PersonListener {
  /** The recipient was found, also if they can't receive Zaps. */
  onFound?(pubkey: string): void;
  /** The recipient is only the contact that a relay names. */
  onContact?(): void;
  /** The relay names nobody, or can't be asked. */
  onNobody?(): void;
}

/** Shows who receives the Zaps of a target, and whether they can. */
export class PersonCard {
  readonly #text: SiteText;
  readonly #widgetText: Text;
  readonly #picture = avatar(48);
  readonly #name = h("a", { class: "person-name", target: "_blank", rel: "noopener noreferrer" });
  readonly #npub = h("div", { class: "person-id" });
  readonly #address = h("div", { class: "person-id" });
  readonly #person = h(
    "div",
    { class: "person", hidden: true },
    this.#picture,
    h("div", {}, this.#name, this.#address, this.#npub),
  );
  readonly #status = h("p", { class: "status", role: "status" });
  readonly element = h("div", {}, this.#person, this.#status);
  #abort: AbortController | undefined;

  constructor(text: SiteText, widgetText: Text) {
    this.#text = text;
    this.#widgetText = widgetText;
  }

  /** Shows only this message. */
  say(message: string): void {
    this.#abort?.abort();
    this.#person.hidden = true;
    this.#report("", message);
  }

  check(id: string, npub: string | undefined, relays: string[], listener: PersonListener = {}): void {
    this.#abort?.abort();
    const abort = (this.#abort = new AbortController());
    const { signal } = abort;
    const { client, profiles } = sharedStores();
    const pubkey = npub ? parseNpub(npub) : undefined;
    let found: string | undefined;

    this.#person.hidden = true;
    this.#address.textContent = "";
    this.#report("", this.#text.checking);
    new Recipient({
      client,
      profiles,
      target: resolveTarget(id, pubkey),
      pubkey,
      relays: relays.length > 0 ? relays : DEFAULT_RELAYS,
      force: true,
      signal,
      listener: {
        onProfile: (profile, owner) => {
          const full = npubEncode(owner);
          this.#name.textContent = profile.name ?? this.#widgetText.nameless;
          this.#name.href = `https://njump.me/${full}`;
          this.#npub.textContent = shorten(full);
          setAvatar(this.#picture, profile.picture);
          this.#person.hidden = false;
          if (found === owner) return;
          found = owner;
          listener.onFound?.(owner);
        },
        onProvider: (provider) => {
          this.#address.textContent = provider?.label ?? "";
          if (provider) this.#report("good", this.#text.ready);
          else this.#report("", this.#text.checking);
        },
        onContact: () => listener.onContact?.(),
        onError: (error) => {
          const { notReady, fixAddress } = this.#text;
          const fixable = error instanceof ZapError && ["noAddress", "zapsUnsupported"].includes(error.code);
          this.#report("bad", [notReady, explain(error, this.#widgetText), fixable ? fixAddress : ""].join(" "));
          const nobody = error instanceof ZapError && ["noRelayContact", "relayUnreachable"].includes(error.code);
          if (nobody) listener.onNobody?.();
        },
      },
    });
  }

  #report(tone: "" | "good" | "bad", message: string): void {
    this.#status.className = `status ${tone}`;
    this.#status.textContent = message;
  }
}

/**
 * Relays for somebody's widget: the usual ones, and some of those where they look for what others
 * send them, since other apps have Zap receipts published there. Empty if the usual ones will do.
 */
export async function relaysFor(pubkey: string, signal: AbortSignal): Promise<string[]> {
  let newest: NostrEvent | undefined;
  await sharedStores().client.collect(
    cleanRelays([...PROFILE_RELAYS, ...DEFAULT_RELAYS]),
    { kinds: [10002], authors: [pubkey] },
    (event) => {
      if (supersedes(event, newest)) newest = event;
    },
    { timeoutMs: RELAY_TIMEOUT_MS, signal },
  );
  const extra = (newest ? readRelays(newest) : []).filter((relay) => !DEFAULT_RELAYS.includes(relay));
  return extra.length > 0 ? [...DEFAULT_RELAYS, ...extra.slice(0, EXTRA_RELAYS)] : [];
}
