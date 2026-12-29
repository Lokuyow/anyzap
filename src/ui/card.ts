import { queryProfile } from "nostr-tools/nip05";
import { nprofileEncode, npubEncode } from "nostr-tools/nip19";
import { amountClasses } from "../config.ts";
import { formatAge, formatNumber, h } from "../dom.ts";
import type { ProfileStore } from "../profiles.ts";
import { referenceUrl, type Reference, type ReferenceLoader } from "../references.ts";
import { shorten } from "../target.ts";
import type { Language, Text } from "../text.ts";
import type { ZapReceipt } from "../zap.ts";
import { avatar, setAvatar } from "./avatar.ts";
import { arrowTurn } from "./icons.ts";

export interface CardContext {
  profiles: ProfileStore;
  /** The relays that the page names, if it names any. They are asked for profiles too. */
  relays: string[];
  /** Only given for a person: shows which post each Zap was for. */
  references?: ReferenceLoader;
  /** Look up the NIP-05 names of the senders, each at the domain in the name. */
  checkNames: boolean;
  /** True while displaying a static snapshot before switching to relays. */
  isOffline?(): boolean;
  amountColors: boolean;
  text: Text;
  language: Language;
  signal: AbortSignal;
}

/**
 * One received Zap. It has its final height from the start, except in the narrowest places, so that
 * names and posts that come in later don't move what is below it.
 */
export class ZapCard {
  readonly receipt: ZapReceipt;
  readonly element: HTMLLIElement;
  readonly #context: CardContext;
  readonly #mark: HTMLElement;

  constructor(receipt: ZapReceipt, context: CardContext) {
    this.receipt = receipt;
    this.#context = context;
    const { sender, comment, msats, createdAt } = receipt;
    const { text, language } = context;

    const picture = avatar(44);
    const icon = sender ? externalLink(profileUrl(sender), picture) : picture;
    const name = h(sender ? "a" : "span", { class: "sender-name" });
    const id = h("span", { class: "sender-id" });
    if (sender) {
      // The name links to the same page, so keyboards and screen readers can skip the picture.
      icon.tabIndex = -1;
      icon.setAttribute("aria-hidden", "true");
      Object.assign(name, { href: profileUrl(sender), target: "_blank", rel: "noopener noreferrer" });
      this.#showSender(sender, picture, name, id);
    } else {
      name.textContent = text.anonymousSender;
    }

    const date = new Date(createdAt * 1000);
    const time = h("time", { dateTime: date.toISOString(), title: date.toLocaleString() }, formatAge(createdAt, language));
    this.#mark = h("span", { class: "unverified", title: text.unverifiedHint, hidden: true }, text.unverified);
    this.element = h(
      "li",
      { class: "card" },
      h(
        "div",
        { class: "card-top" },
        h(
          "div",
          { class: "from" },
          icon,
          h("div", { class: "sender" }, name, h("div", { class: "sender-details" }, time, this.#mark, id)),
        ),
        h("div", { class: "amount" }, h("span", { class: "number" }, formatNumber(Math.floor(msats / 1000))), h("small", {}, " sats")),
      ),
      comment ? h("p", { class: "comment" }, comment) : undefined,
      this.#createReference(),
    );
  }

  /**
   * Anyone can publish a receipt that names any amount, so only a verified one gets a color.
   * Undefined means that this isn't known yet.
   */
  setVerified(isVerified: boolean | undefined): void {
    this.#mark.hidden = isVerified !== false;
    this.element.className = [
      "card",
      ...(isVerified ? amountClasses(this.receipt.msats / 1000, this.#context.amountColors) : []),
      ...(isVerified === false ? ["is-unverified"] : []),
    ].join(" ");
  }

  #createReference(): HTMLElement | undefined {
    const { references, text } = this.#context;
    const zapped = this.receipt.zappedAddress ?? this.receipt.zappedEventId;
    if (!references || !zapped) return undefined;
    const label = h("span", {}, text.openPost);
    const link = h("a", { class: "reference", target: "_blank", rel: "noopener noreferrer" }, arrowTurn(), label);
    const show = ({ text: excerpt, url }: Reference) => {
      link.href = url;
      label.textContent = excerpt;
    };
    const url = referenceUrl(zapped);
    if (url) link.href = url;
    references.watch(zapped, show);
    return link;
  }

  #showSender(sender: string, picture: HTMLImageElement, name: HTMLElement, id: HTMLElement): void {
    const { profiles, relays, signal, text, checkNames } = this.#context;
    name.classList.add("skeleton");
    name.textContent = "...";
    const showName = (value: string | undefined) => {
      name.classList.remove("skeleton");
      name.textContent = value ?? text.nameless;
      name.title = value ?? "";
      if (!value) id.textContent = shorten(npubEncode(sender));
    };

    let currentNip05: string | undefined;
    const unwatch = profiles.watch(sender, (profile) => {
      id.textContent = "";
      showName(profile.name);
      setAvatar(picture, profile.picture);
      const { nip05 } = profile;
      currentNip05 = nip05;
      if (!checkNames) return;
      void verifyNip05(nip05, sender).then((verified) => {
        if (verified && nip05 === currentNip05) id.textContent = verified;
      });
    });
    signal.addEventListener("abort", unwatch);
    if (this.#context.isOffline?.()) {
      if (!profiles.get(sender)) showName(undefined);
      return;
    }
    void profiles.load(sender, relays, { fast: true, preferRelays: relays.length > 0 }).then(() => {
      if (!profiles.get(sender)) showName(undefined);
    });
  }
}

const profileUrl = (pubkey: string) => `https://njump.me/${nprofileEncode({ pubkey })}`;

function externalLink(href: string, child: Node): HTMLAnchorElement {
  return h("a", { href, target: "_blank", rel: "noopener noreferrer" }, child);
}

async function verifyNip05(nip05: string | undefined, pubkey: string): Promise<string | undefined> {
  if (!nip05) return undefined;
  const profile = await queryProfile(nip05).catch(() => null);
  return profile?.pubkey === pubkey ? nip05.replace(/^_@/, "@") : undefined;
}
