import { ATTRIBUTES, readOptions, TAG } from "../attributes.ts";
import { AMOUNT_CLASSES, DEFAULT_RELAYS, MAX_SUPPORTERS } from "../config.ts";
import { formatSats, h, setAccent } from "../dom.ts";
import { ZapFeed } from "../feed.ts";
import type { ZapDialogHandle, ZapDialogOptions, ZapDialogView } from "../options.ts";
import { readRelays } from "../profiles.ts";
import { Recipient } from "../recipient.ts";
import { cleanRelays } from "../relay.ts";
import { sharedStores } from "../shared.ts";
import amountStyles from "../styles/amounts.css";
import styles from "../styles/supporters.css";
import { parseNpub, resolveTarget } from "../target.ts";
import { pickLanguage, textFor, type Text } from "../text.ts";
import { isVerified, type Payee, type ZapReceipt } from "../zap.ts";
import { avatar, setAvatar } from "./avatar.ts";
import { ZapDialog } from "./dialog.ts";

/**
 * Defines <any-zap>, which shows the newest supporters in the page itself, next to a Zap
 * button. What is written inside the element is the text of that button.
 *
 * This is a function because HTMLElement doesn't exist where pages are rendered on a server.
 */
export function defineSupporters(): void {
  if (customElements.get(TAG)) return;

  customElements.define(
    TAG,
    class extends HTMLElement {
      static observedAttributes = ATTRIBUTES;
      #current: Supporters | undefined;
      #queued = false;

      connectedCallback() {
        this.#restart();
      }

      /** Opens the dialog, as a click on the element does. */
      open(view?: ZapDialogView): ZapDialogHandle | undefined {
        if (this.#queued) this.#start();
        return this.#current?.open(view);
      }

      disconnectedCallback() {
        this.#restart();
      }

      attributeChangedCallback() {
        this.#restart();
      }

      /** Waits a moment, so that several changes at once count as one. */
      #restart() {
        if (this.#queued) return;
        this.#queued = true;
        queueMicrotask(() => {
          if (this.#queued) this.#start();
        });
      }

      #start() {
        this.#queued = false;
        this.#current?.close();
        this.#current = undefined;
        if (!this.isConnected) return;
        try {
          const root = this.shadowRoot ?? this.attachShadow({ mode: "open" });
          this.#current = new Supporters(this, root, readOptions(this));
        } catch (error) {
          console.error("[anyzap]", error);
        }
      }
    },
  );
}

class Supporters {
  readonly #options: ZapDialogOptions;
  readonly #text: Text;
  readonly #abort = new AbortController();
  readonly #list: HTMLButtonElement;
  readonly #receipts: ZapReceipt[] = [];
  readonly #chips = new Map<string, HTMLElement>();
  readonly #relays: string[];
  /** The page names the relays, so no others are used. */
  readonly #hasOwnRelays: boolean;
  #payee: Payee | undefined;

  constructor(host: HTMLElement, root: ShadowRoot, options: ZapDialogOptions) {
    this.#options = options;
    const language = pickLanguage(options.lang);
    this.#text = textFor(language);
    const configured = cleanRelays(options.relays ?? []);
    this.#hasOwnRelays = configured.length > 0;
    this.#relays = this.#hasOwnRelays ? configured : DEFAULT_RELAYS;

    this.#list = h("button", { type: "button", class: "supporters", hidden: true, onclick: () => void this.open("list") });
    const buttonOnly = host.getAttribute("show") === "button";
    const custom = h("slot");
    const zap = h(
      "button",
      // Without the supporters, the button is the only way to the list.
      { type: "button", class: "zap-button", onclick: () => void this.open(buttonOnly ? options.view : "send") },
      custom,
    );
    const standard = h("span", {}, `⚡ ${this.#text.zap}`);
    const label = () => (standard.hidden = Boolean(host.textContent?.trim()));
    // The text can still be on its way while the browser reads the page.
    custom.addEventListener("slotchange", label);
    label();
    zap.append(standard);
    const row = h("div", { class: "row", lang: language }, this.#list, zap);
    setAccent(row, options.color);
    root.replaceChildren(h("style", {}, amountStyles + styles), row);
    if (buttonOnly) return;

    // Many of these can be on one page, so each asks the relays only when it comes into view.
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        this.#load();
      },
      { rootMargin: "200px" },
    );
    observer.observe(host);
    this.#abort.signal.addEventListener("abort", () => observer.disconnect());
  }

  close(): void {
    this.#abort.abort();
  }

  open(view = this.#options.view): ZapDialogHandle {
    return new ZapDialog({ ...this.#options, view }, (receipt) => this.#add(receipt));
  }

  #load(): void {
    const { client, profiles } = sharedStores();
    const { signal } = this.#abort;
    const { target: input, to } = this.#options;
    const recipient = to ? parseNpub(to) : undefined;
    const target = resolveTarget(input, recipient);

    const feed = new ZapFeed(client, target, this.#relays, (receipt) => this.#add(receipt));
    signal.addEventListener("abort", () => feed.close());

    new Recipient({
      client,
      profiles,
      target,
      pubkey: recipient,
      relays: this.#relays,
      force: false,
      signal,
      listener: {
        onProvider: (provider, pubkey) => {
          if (!provider) return;
          this.#payee = { pubkey, signer: provider.nostrPubkey };
          this.#render();
        },
        onRelayList: (list) => {
          if (!this.#hasOwnRelays) feed.addRelays(readRelays(list));
        },
      },
    });

    // If this fails, there is nobody to show. The dialog says why.
    feed.loadMore().catch(() => {});
  }

  #add(receipt: ZapReceipt): void {
    if (this.#abort.signal.aborted || this.#receipts.some(({ id }) => id === receipt.id)) return;
    this.#receipts.push(receipt);
    this.#receipts.sort((a, b) => b.createdAt - a.createdAt);
    this.#render();
  }

  /**
   * Shows only receipts from the recipient's current wallet provider. Anyone can publish
   * a receipt with any amount, and here visitors see it without asking.
   */
  #render(): void {
    const payee = this.#payee;
    const known = payee ? this.#receipts.filter((receipt) => isVerified(receipt, payee)) : [];
    this.#list.replaceChildren(
      ...known.slice(0, MAX_SUPPORTERS).map((receipt) => this.#chip(receipt)),
      ...(known.length > MAX_SUPPORTERS ? [h("span", { class: "more" }, "…")] : []),
      h("span", { class: "hint" }, this.#text.openList),
    );
    this.#list.hidden = known.length === 0;
  }

  #chip(receipt: ZapReceipt): HTMLElement {
    const existing = this.#chips.get(receipt.id);
    if (existing) return existing;

    const { sender, msats } = receipt;
    const picture = avatar(24);
    const color =
      this.#options.amountColors === false ? undefined : AMOUNT_CLASSES.find(([minimum]) => msats / 1000 >= minimum)?.[1];
    const chip = h("span", { class: `chip ${color ?? ""}` }, picture, `${formatSats(msats)} sats`);
    const showName = (name: string) => {
      picture.alt = name;
      chip.title = name;
    };
    showName(this.#text.anonymousSender);
    if (sender) {
      showName(this.#text.nameless);
      const { profiles } = sharedStores();
      const unwatch = profiles.watch(sender, (profile) => {
        showName(profile.name ?? this.#text.nameless);
        setAvatar(picture, profile.picture);
      });
      this.#abort.signal.addEventListener("abort", unwatch);
      void profiles.load(sender, this.#relays);
    }
    this.#chips.set(receipt.id, chip);
    return chip;
  }
}
