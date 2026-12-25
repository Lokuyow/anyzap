import { nprofileEncode, npubEncode } from "nostr-tools/nip19";
import { queryProfile } from "nostr-tools/nip05";
import arrowIcon from "../assets/arrow_right.svg";
import linkIcon from "../assets/link.svg";
import { AMOUNT_CLASSES } from "../config.ts";
import { formatAge, formatNumber, h } from "../dom.ts";
import type { ZapFeed } from "../feed.ts";
import type { ProfileStore } from "../profiles.ts";
import type { ReferenceLoader } from "../references.ts";
import { shorten } from "../target.ts";
import { explain, type Language, type Text } from "../text.ts";
import { isVerified, type Payee, type ZapReceipt } from "../zap.ts";
import { avatar, setAvatar } from "./avatar.ts";

const DAY_SECONDS = 24 * 60 * 60;

interface Item {
  receipt: ZapReceipt;
  element: HTMLLIElement;
  mark: HTMLElement;
}

export interface ListViewOptions {
  feed: ZapFeed;
  profiles: ProfileStore;
  relays: string[];
  /** Only given for a person: shows which post each Zap was for. */
  references?: ReferenceLoader;
  amountColors: boolean;
  text: Text;
  language: Language;
  signal: AbortSignal;
}

/** The scrolling list of received Zaps. */
export class ListView {
  readonly #options: ListViewOptions;
  readonly #items: Item[] = [];
  /** Always the last row: the spinner, or what to say when there is nothing to show. */
  readonly #end = h("li", { class: "list-end" });
  readonly #observer: IntersectionObserver;
  #payee: Payee | null | undefined;
  #failure = "";
  #isLoading = false;
  /** More relays were added while a page was on its way. */
  #hasMoreRelays = false;

  readonly element = h("ul", { class: "dialog-zap-list", tabIndex: 0 }, this.#end);

  constructor(options: ListViewOptions) {
    this.#options = options;
    this.element.setAttribute("aria-label", options.text.received);
    this.#observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) void this.#loadMore();
      },
      { root: this.element, rootMargin: "400px" },
    );
    options.signal.addEventListener("abort", () => this.#observer.disconnect());
  }

  /** Loads the newest Zaps, then older ones as the person scrolls. */
  start(): void {
    void this.#loadMore();
  }

  /** Goes on, even if the end was reached, because the feed has more relays to read. */
  resume(): void {
    if (this.#isLoading) this.#hasMoreRelays = true;
    else void this.#loadMore();
  }

  add(receipt: ZapReceipt): void {
    const item = this.#createItem(receipt);
    let index = this.#items.findIndex(({ receipt: other }) => other.createdAt < receipt.createdAt);
    if (index === -1) index = this.#items.length;
    this.element.insertBefore(item.element, this.#items[index]?.element ?? this.#end);
    this.#items.splice(index, 0, item);
    this.#markSigner(item);
    if (this.#end.classList.contains("empty")) this.#showEnd("nothing");
  }

  /**
   * Marks the receipts that can't be shown to come from the recipient's current wallet provider.
   * Undefined means that the provider is still being looked up, and null that it wasn't found.
   */
  setPayee(payee: Payee | null | undefined): void {
    this.#payee = payee;
    this.#items.forEach((item) => this.#markSigner(item));
  }

  /** Scrolls to a Zap and makes it stand out for a moment. */
  highlight(receipt: ZapReceipt): void {
    const item = this.#items.find(({ receipt: { id } }) => id === receipt.id);
    if (!item) return;
    item.element.classList.add("just-arrived");
    item.element.scrollIntoView({ block: "nearest" });
  }

  /**
   * Anyone can publish a receipt that names any amount, so only a verified one gets a color.
   * The others aren't hidden, because receipts from a wallet used earlier look just the same.
   */
  #markSigner({ receipt, element, mark }: Item): void {
    const verified = Boolean(this.#payee && isVerified(receipt, this.#payee));
    mark.hidden = verified || this.#payee === undefined;
    const sats = receipt.msats / 1000;
    for (const [minimum, name] of AMOUNT_CLASSES) {
      const applies = verified && this.#options.amountColors && sats >= minimum;
      element.classList.toggle(name, applies && !AMOUNT_CLASSES.some(([other]) => other > minimum && sats >= other));
    }
  }

  async #loadMore(): Promise<void> {
    if (this.#isLoading) return;
    this.#isLoading = true;
    this.#hasMoreRelays = false;
    this.#observer.unobserve(this.#end);
    this.#showEnd("loading");
    const result = await this.#options.feed.loadMore().catch((error: unknown) => {
      this.#failure = explain(error, this.#options.text);
      return "failed" as const;
    });
    this.#isLoading = false;
    if (this.#options.signal.aborted) return;
    if (this.#hasMoreRelays) return this.#loadMore();

    if (result === "more") {
      // Observing again reports at once if the end of the list is still in view.
      this.#observer.observe(this.#end);
    } else if (result === "unreachable") {
      this.#showEnd("unreachable");
    } else if (result === "failed") {
      this.#showEnd("failed");
    } else {
      this.#showEnd(this.#items.length === 0 ? "empty" : "nothing");
    }
  }

  #showEnd(state: "loading" | "nothing" | "empty" | "unreachable" | "failed"): void {
    const { text } = this.#options;
    this.#end.className = `list-end ${state}`;
    this.#end.hidden = state === "nothing";
    const contents: Record<typeof state, Node[]> = {
      loading: [h("div", { class: "loading-spinner", role: "img", label: text.loading })],
      nothing: [],
      failed: [h("div", { role: "alert" }, this.#failure)],
      empty: text.empty.map((line) => h("div", {}, line)),
      unreachable: [
        h("div", { role: "alert" }, text.unreachable),
        h("button", { type: "button", class: "secondary-button", onclick: () => void this.#loadMore() }, text.retry),
      ],
    };
    this.#end.replaceChildren(...contents[state]);
  }

  #createItem(receipt: ZapReceipt): Item {
    const { sender, comment, msats, createdAt } = receipt;
    const { references, text, language } = this.#options;

    const picture = avatar(32);
    const isNew = Date.now() / 1000 - createdAt < DAY_SECONDS;
    const icon = h("div", { class: `sender-icon${isNew ? " is-new" : ""}` });
    const name = h(sender ? "a" : "span", { class: "sender-name" });
    const id = h("span", { class: "sender-id" });
    if (sender) {
      const url = `https://njump.me/${nprofileEncode({ pubkey: sender })}`;
      Object.assign(name, { href: url, target: "_blank", rel: "noopener noreferrer" });
      // The name links to the same page, so keyboards and screen readers can skip the picture.
      const link = externalLink(url, picture);
      link.tabIndex = -1;
      link.setAttribute("aria-hidden", "true");
      icon.append(link);
      this.#showSender(sender, picture, name, id);
    } else {
      icon.append(picture);
      name.textContent = text.anonymousSender;
    }

    const date = new Date(createdAt * 1000);
    const time = h("time", { dateTime: date.toISOString(), title: date.toLocaleString() }, formatAge(createdAt, language));
    const mark = h("span", { class: "unverified", title: text.unverifiedHint, hidden: true }, text.unverified);
    const element = h(
      "li",
      { class: "zap-list-item" },
      h(
        "div",
        { class: `zap-sender${comment ? " with-comment" : ""}` },
        icon,
        h("div", { class: "sender-info" }, name, h("div", { class: "sender-details" }, id, time, mark)),
        h("div", { class: "zap-amount" }, h("span", { class: "number" }, formatNumber(Math.floor(msats / 1000))), " sats"),
      ),
      comment ? h("div", { class: "zap-details" }, comment) : undefined,
    );

    const zapped = receipt.zappedAddress ?? receipt.zappedEventId;
    if (references && zapped) {
      let shown: HTMLElement | undefined;
      references.watch(zapped, ({ text: excerpt, url }) => {
        const row = h(
          "div",
          { class: "zap-reference" },
          h("img", { src: arrowIcon, alt: "", width: 18, height: 18 }),
          h("div", { class: "reference-text" }, excerpt),
          externalLink(url, h("img", { src: linkIcon, alt: text.openPost, width: 20, height: 20 }), "reference-link"),
        );
        if (shown) shown.replaceWith(row);
        else element.append(row);
        shown = row;
      });
    }
    return { receipt, element, mark };
  }

  #showSender(sender: string, picture: HTMLImageElement, name: HTMLElement, id: HTMLElement): void {
    const { profiles, relays, signal, text } = this.#options;
    const npub = shorten(npubEncode(sender));
    id.textContent = npub;
    name.classList.add("skeleton");
    const showName = (value: string | undefined) => {
      name.classList.remove("skeleton");
      name.textContent = value ?? text.nameless;
      name.title = value ?? "";
    };

    let currentNip05: string | undefined;
    const unwatch = profiles.watch(sender, (profile) => {
      showName(profile.name);
      setAvatar(picture, profile.picture);
      const { nip05 } = profile;
      if (nip05 === currentNip05) return;
      currentNip05 = nip05;
      id.textContent = npub;
      void verifyNip05(nip05, sender).then((verified) => {
        if (verified && nip05 === currentNip05) id.textContent = verified;
      });
    });
    signal.addEventListener("abort", unwatch);
    void profiles.load(sender, relays).then(() => {
      if (!profiles.get(sender)) showName(undefined);
    });
  }
}

function externalLink(href: string, child: Node, className?: string): HTMLAnchorElement {
  return h("a", { href, target: "_blank", rel: "noopener noreferrer", class: className }, child);
}

async function verifyNip05(nip05: string | undefined, pubkey: string): Promise<string | undefined> {
  if (!nip05) return undefined;
  const profile = await queryProfile(nip05).catch(() => null);
  return profile?.pubkey === pubkey ? nip05.replace(/^_@/, "@") : undefined;
}
