import { npubEncode } from "nostr-tools/nip19";
import { DEFAULT_RELAYS, EXTENSION_CHECK_MS, PAYMENT_REFRESH_MS, RECONNECT_AFTER_MS } from "../config.ts";
import { h, setAccent } from "../dom.ts";
import { ZapFeed } from "../feed.ts";
import { receiptRelays } from "../inbox.ts";
import { requestInvoice } from "../lnurl.ts";
import type { ZapDialogHandle, ZapDialogOptions, ZapDialogView } from "../options.ts";
import { readRelays, writeRelays } from "../profiles.ts";
import { Recipient } from "../recipient.ts";
import { ReferenceLoader } from "../references.ts";
import { cleanRelays } from "../relay.ts";
import { sharedStores } from "../shared.ts";
import amountStyles from "../styles/amounts.css";
import styles from "../styles/dialog.css";
import { explain, pickLanguage, textFor, type Text } from "../text.ts";
import { describeTarget, parseNpub, resolveTarget } from "../target.ts";
import { buildZapRequest, signAnonymously, signWithExtension, type ZapReceipt } from "../zap.ts";
import { InvoiceView } from "./invoice-view.ts";
import { ListView } from "./list-view.ts";
import { SendView, type SendRequest } from "./send-view.ts";

type View = ZapDialogView | "invoice";

/** For the page of a shared link, which itself says that the link chose the recipient. */
export const recipientNote = { isShownByPage: false };

export class ZapDialog implements ZapDialogHandle {
  readonly #abort = new AbortController();
  readonly #host = h("div");
  readonly #dialog: HTMLDialogElement;
  readonly #back = h("button", { type: "button", class: "back-button" }, "←");
  readonly #zapButton = h("button", { type: "button", class: "primary-button" });
  /** Stays in place, because screen readers only announce changes to what is already there. */
  readonly #notice = h("p", { class: "notice", role: "status" });
  readonly #views: Record<View, HTMLElement>;

  readonly #text: Text;
  readonly #relays: string[];
  /** Where the receipt of a new Zap is requested. */
  #receiptRelays: Promise<string[]>;
  readonly #feed: ZapFeed;
  readonly #recipient: Recipient;
  readonly #list: ListView;
  readonly #send: SendView;
  readonly #invoice: InvoiceView;
  /** The invoice whose receipt we are waiting for. */
  #pending: { bolt11: string; providerKey: string; recipient: string } | undefined;
  readonly #extensionTimer: ReturnType<typeof setInterval>;
  #refreshTimer: ReturnType<typeof setInterval> | undefined;
  /** Counts up when the person leaves the form, so that a Zap they walked away from isn't paid. */
  #attempt = 0;

  /** `onReceipt` hears of every receipt that the dialog finds. */
  constructor(options: ZapDialogOptions, onReceipt?: (receipt: ZapReceipt) => void) {
    const { client, profiles } = sharedStores();
    const { signal } = this.#abort;
    const language = pickLanguage(options.lang);
    const text = (this.#text = textFor(language));
    const recipient = options.to ? parseNpub(options.to) : undefined;
    const about = describeTarget(options.target);
    const target = resolveTarget(options.target, recipient);
    const configured = cleanRelays(options.relays ?? []);
    this.#relays = configured.length > 0 ? configured : DEFAULT_RELAYS;
    this.#receiptRelays = Promise.resolve(this.#relays);

    this.#feed = new ZapFeed(client, target, this.#relays, (receipt) => {
      this.#onReceipt(receipt);
      onReceipt?.(receipt);
    });
    const references = about.type === "profile" ? new ReferenceLoader(client, this.#relays, signal) : undefined;
    this.#list = new ListView({
      feed: this.#feed,
      profiles,
      relays: this.#relays,
      references,
      amountColors: options.amountColors ?? true,
      text,
      language,
      signal,
    });
    this.#send = new SendView(text, options.anonymous ?? false, (request) => this.#requestZap(request));
    if (recipient) this.#send.awaitCheck();
    this.#invoice = new InvoiceView(text, () => {
      this.#show("list");
      this.#send.reset();
      this.#announce(text.sent);
      this.#focus();
    });
    this.#recipient = new Recipient({
      client,
      profiles,
      target,
      pubkey: recipient,
      relays: this.#relays,
      force: true,
      signal,
      listener: {
        onProfile: (profile, pubkey) => this.#send.setProfile(profile, npubEncode(pubkey)),
        onProvider: (provider, pubkey) => {
          this.#send.setProvider(provider);
          this.#list.setPayee(provider && { pubkey, signer: provider.nostrPubkey });
        },
        onRelayList: (list, pubkey) => {
          // Relays that the page names are the only ones to use.
          if (configured.length > 0) return;
          const inbox = readRelays(list);
          this.#receiptRelays = receiptRelays(client, pubkey, inbox, signal);
          if (this.#feed.addRelays(inbox)) this.#list.resume();
          references?.addRelays(writeRelays(list));
        },
        onSplit: (count) => this.#send.showSplit(count),
        onDoubt: (doubt) => this.#send.setDoubt(doubt === "chosen" && recipientNote.isShownByPage ? undefined : doubt),
        onError: (error) => {
          this.#send.showError(explain(error, text));
          this.#send.setProvider(undefined);
          this.#list.setPayee(null);
        },
      },
    });

    // Whoever placed the button can write any heading, so the form itself says which site or relay it is for.
    const hidesTarget = options.heading?.trim() && (about.type === "page" || about.type === "relay");
    this.#views = {
      list: h("div", { class: "view" }, this.#list.element, h("div", { class: "footer" }, this.#zapButton)),
      send: h("div", { class: "view" }, hidesTarget ? h("p", { class: "zapped-address" }, text.titleTo(about.label)) : undefined, this.#send.element),
      invoice: h("div", { class: "view" }, this.#invoice.element),
    };
    for (const view of Object.values(this.#views)) view.tabIndex = -1;
    this.#dialog = this.#createDialog(options.heading, about, language);
    setAccent(this.#dialog, options.color);

    this.#show(options.view ?? "list");
    this.#extensionTimer = setInterval(() => this.#send.refresh(), EXTENSION_CHECK_MS);
    document.body.append(this.#host);
    this.#dialog.showModal();
    this.#focus();
    this.#list.start();
    this.#feed.listen();
  }

  close(): void {
    this.#dialog.close();
  }

  #createDialog(
    title: string | undefined,
    { label, link }: ReturnType<typeof describeTarget>,
    language: string,
  ): HTMLDialogElement {
    const custom = title?.trim();
    const heading = h(
      "h2",
      { id: "title", class: `dialog-title${custom ? " custom-title" : ""}` },
      h(
        "a",
        { href: link, target: "_blank", rel: "noopener noreferrer" },
        custom || this.#text.titleTo(label),
      ),
    );
    const closeButton = h("button", { type: "button", class: "close-button" }, "✕");
    closeButton.setAttribute("aria-label", this.#text.close);
    this.#back.setAttribute("aria-label", this.#text.back);
    this.#zapButton.textContent = `⚡ ${this.#text.zap}`;
    const dialog = h(
      "dialog",
      { class: "dialog", lang: language },
      h("header", {}, this.#back, heading, closeButton),
      this.#notice,
      ...Object.values(this.#views),
    );
    dialog.setAttribute("aria-labelledby", "title");
    this.#host.attachShadow({ mode: "open" }).append(h("style", {}, amountStyles + styles), dialog);

    const { signal } = this.#abort;
    closeButton.addEventListener("click", () => this.close());
    this.#back.addEventListener("click", () => {
      this.#attempt++;
      this.#show(this.#views.invoice.hidden ? "list" : "send");
      this.#focus();
    });
    this.#zapButton.addEventListener("click", () => {
      if (this.#recipient.retry()) this.#send.clearError();
      this.#show("send");
      this.#focus();
    });

    // Close on a click outside, but not when a drag that began inside ends there, nor on the
    // second half of a double click on the button that opened the dialog.
    const openedAt = performance.now();
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (event) => {
      pressedOutside = event.target === dialog && performance.now() - openedAt > 500;
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog && pressedOutside) this.close();
    });
    dialog.addEventListener("close", () => this.#dispose());
    window.addEventListener("popstate", () => this.close(), { signal });
    let leftAt = 0;
    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.visibilityState === "hidden") leftAt = Date.now();
        // A quick look at another tab doesn't cut connections, so don't disturb what is loading.
        else this.#feed.listen({ reconnect: Date.now() - leftAt > RECONNECT_AFTER_MS });
      },
      { signal },
    );
    return dialog;
  }

  #show(view: View): void {
    for (const [name, element] of Object.entries(this.#views)) element.hidden = name !== view;
    this.#back.hidden = view === "list";
    if (view !== "list") this.#announce("");
    if (view !== "invoice") this.#invoice.clear();
  }

  #announce(message: string): void {
    this.#notice.textContent = message;
  }

  /** Watches for the receipt of an invoice. Renews the subscription in case a relay drops it. */
  #expect(pending: typeof this.#pending): void {
    this.#pending = pending;
    clearInterval(this.#refreshTimer);
    this.#feed.expectFrom(pending?.recipient);
    if (pending) this.#refreshTimer = setInterval(() => this.#feed.listen(), PAYMENT_REFRESH_MS);
  }

  async #requestZap({ msats, comment, anonymous }: SendRequest): Promise<void> {
    const attempt = ++this.#attempt;
    const abandoned = () => attempt !== this.#attempt || this.#abort.signal.aborted;
    try {
      // Pay the wallet in the newest profile, not in whichever version arrived first.
      const { target, pubkey, provider } = await this.#recipient.settled();
      const relays = await this.#receiptRelays;
      if (abandoned()) return;
      const template = buildZapRequest({
        target,
        recipient: pubkey,
        kind: this.#recipient.event?.kind ?? target.kind,
        msats,
        comment,
        relays,
        lnurl: provider.lnurl,
      });
      const request = anonymous ? signAnonymously(template) : await signWithExtension(template);
      if (abandoned()) return;
      const bolt11 = await requestInvoice(provider, request, msats);
      if (abandoned()) return;

      this.#expect({ bolt11: bolt11.toLowerCase(), providerKey: provider.nostrPubkey, recipient: pubkey });
      this.#show("invoice");
      this.#invoice.show({ bolt11, msats, payee: provider.label });
      this.#focus();
    } catch (error) {
      if (!abandoned()) this.#send.showError(explain(error, this.#text));
    }
  }

  #onReceipt(receipt: ZapReceipt): void {
    this.#list.add(receipt);
    const pending = this.#pending;
    if (!pending || receipt.invoice !== pending.bolt11 || receipt.signer !== pending.providerKey) return;
    this.#expect(undefined);
    this.#show("list");
    this.#send.reset();
    this.#announce(this.#text.arrived);
    this.#list.highlight(receipt);
    this.#focus();
  }

  /** Moves the focus along with the view, since the button that was pressed is gone. */
  #focus(): void {
    if (!this.#views.send.hidden && this.#send.focus()) return;
    if (!this.#views.list.hidden) this.#list.element.focus();
    else Object.values(this.#views).find((view) => !view.hidden)?.focus();
  }

  #dispose(): void {
    clearInterval(this.#refreshTimer);
    clearInterval(this.#extensionTimer);
    this.#invoice.clear();
    this.#abort.abort();
    this.#feed.close();
    this.#host.remove();
  }
}
