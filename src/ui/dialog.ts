import { npubEncode } from "nostr-tools/nip19";
import { currentAccount, watchAccount } from "../account.ts";
import { feedKey, type CachedFeed } from "../cache.ts";
import {
  DEFAULT_RELAYS,
  EXTENSION_CHECK_MS,
  FEED_CACHE_TTL_MS,
  PAYMENT_REFRESH_MS,
  RECONNECT_AFTER_MS,
  SITE_URL,
} from "../config.ts";
import { h, setButtonColor } from "../dom.ts";
import { CLOCK_MARGIN_SECONDS, ZapFeed } from "../feed.ts";
import { receiptRelays } from "../inbox.ts";
import { sharedLogin } from "../login.ts";
import { markStrictAddress, needsStrictAddress, requestInvoice, ZapError } from "../lnurl.ts";
import type { ZapDialogHandle, ZapDialogOptions, ZapDialogView } from "../options.ts";
import { readRelays, writeRelays } from "../profiles.ts";
import { Recipient } from "../recipient.ts";
import { ReferenceLoader } from "../references.ts";
import { cleanRelays } from "../relay.ts";
import { sharedStores } from "../shared.ts";
import commonStyles from "../styles/common.css";
import styles from "../styles/dialog.css";
import boltStyles from "../styles/waiting-bolt.css";
import { themeOf } from "../theme.ts";
import { explain, pickLanguage, textFor, type Text } from "../text.ts";
import type { NostrEvent } from "../types.ts";
import { describeTarget, parseNpub, parseTarget, resolveTarget, type Target } from "../target.ts";
import { buildZapRequest, signAnonymously, signAsSender, type SignerAccount, type ZapReceipt } from "../zap.ts";
import { arrowLeft, bolt, cross } from "./icons.ts";
import { InvoiceView } from "./invoice-view.ts";
import { ListView } from "./list-view.ts";
import { SendView, type SendRequest } from "./send-view.ts";

type View = ZapDialogView | "invoice";
type About = ReturnType<typeof describeTarget>;

const HEX_KEY = /^[0-9a-f]{64}$/i;

export interface DialogContext {
  /** Where the widget or button is in the page. The dialog takes the light or dark look from there. */
  place?: Element;
  /** Hears of every receipt that the dialog finds. */
  onReceipt?(receipt: ZapReceipt): void;
}

/** At most one dialog is open at a time, so opening another closes this one first. */
let current: ZapDialog | undefined;

export class ZapDialog implements ZapDialogHandle {
  readonly #abort = new AbortController();
  readonly #host = h("div");
  readonly #dialog: HTMLDialogElement;
  readonly #back = h("button", { type: "button", class: "back-button" }, arrowLeft());
  readonly #zapButton = h("button", { type: "button", class: "zap-button wide" }, bolt());
  readonly #title = h("h2", { id: "title" });
  /** Stays in place, because screen readers only announce changes to what is already there. */
  readonly #notice = h("p", { class: "notice", role: "status" });
  readonly #views: Record<View, HTMLElement>;
  /** What the header says in each view, and what is under it. */
  readonly #headings: Record<View, { title: string; isHidden?: boolean; below: HTMLElement }>;

  readonly #text: Text;
  readonly #relays: string[];
  readonly #feedKey: string | undefined;
  readonly #explicitRecipient: string | undefined;
  #recipientPubkey: string | undefined;
  /** Where the receipt of a new Zap is requested. */
  #receiptRelays: Promise<string[]>;
  #sendShown = false;
  #latestInbox: { pubkey: string; relays: string[] } | undefined;
  #probedInbox: { pubkey: string; key: string; abort: AbortController } | undefined;
  readonly #feed: ZapFeed;
  readonly #recipient: Recipient;
  readonly #list: ListView;
  readonly #send: SendView;
  readonly #invoice: InvoiceView;
  readonly #signer: SignerAccount | undefined;
  readonly #useLogin: boolean;
  /** The invoice whose receipt we are waiting for. */
  #pending: { bolt11: string; providerKey: string; recipient: string } | undefined;
  readonly #extensionTimer: ReturnType<typeof setInterval>;
  #refreshTimer: ReturnType<typeof setInterval> | undefined;
  /** Counts up when the person leaves the form, so that a Zap they walked away from isn't paid. */
  #attempt = 0;
  /** Stops waiting for a signature, which may never come. */
  #signing: AbortController | undefined;
  /** Takes the screens of the login away along with the form. */
  #loggingIn: AbortController | undefined;
  #listStarted = false;
  /** Zaps that the page has loaded before. They wait here until the list is shown. */
  readonly #cached: CachedFeed | undefined;
  /** Some relays have more than what is cached. */
  #hasUnreadRelays: boolean;
  #isListening = false;

  constructor(options: ZapDialogOptions, { place = document.body, onReceipt }: DialogContext = {}) {
    const recipient = (this.#explicitRecipient = options.to ? parseNpub(options.to) : undefined);
    const about = describeTarget(options.target);
    if (options.signer && typeof options.signer.signEvent !== "function") throw new Error("Invalid signer");
    const signerPubkey = options.signer?.pubkey;
    if (signerPubkey !== undefined && !HEX_KEY.test(signerPubkey)) {
      throw new Error("Invalid signer pubkey");
    }
    const { client, profiles, cache } = sharedStores();
    const { signal } = this.#abort;
    const language = pickLanguage(options.lang);
    const text = (this.#text = textFor(language));
    const theme = options.theme ?? themeOf(place);
    current?.close();
    this.#signer = options.signer
      ? { pubkey: signerPubkey?.toLowerCase(), signEvent: (template) => options.signer!.signEvent(template) }
      : undefined;
    this.#useLogin = !this.#signer && options.login !== false;
    const login = this.#useLogin ? sharedLogin() : undefined;
    if (login) login.look = { language, theme };
    const parsed = tryParseTarget(options.target, recipient);
    const target = resolveTarget(options.target, recipient);
    const configured = cleanRelays(options.relays ?? []);
    this.#relays = configured.length > 0 ? configured : DEFAULT_RELAYS;
    this.#feedKey = parsed ? feedKey(parsed.receiptFilter, configured, recipient) : undefined;
    const cached = this.#feedKey ? cache.getFeed(this.#feedKey, FEED_CACHE_TTL_MS) : undefined;
    this.#cached = cached;
    this.#hasUnreadRelays = this.#relays.some((relay) => !cached?.relays.includes(relay));
    this.#receiptRelays = Promise.resolve(this.#relays);
    const amountColors = options.amountColors ?? true;

    this.#feed = new ZapFeed(
      client,
      target,
      this.#relays,
      (receipt) => {
        this.#onReceipt(receipt);
        onReceipt?.(receipt);
      },
      cached,
    );
    const references = about.type === "profile" ? new ReferenceLoader(client, this.#relays, signal, cache) : undefined;
    this.#list = new ListView({
      feed: this.#feed,
      profiles,
      relays: configured,
      references,
      checkNames: true,
      amountColors,
      text,
      language,
      signal,
      onPageLoaded: () => this.#saveFeed(),
    });
    this.#send = new SendView({
      text,
      anonymous: options.anonymous ?? false,
      amountColors,
      profiles,
      relays: configured,
      signal,
      account: () => this.#account(),
      allowExtension: !this.#signer,
      logIn: login ? () => login.open((this.#loggingIn = new AbortController()).signal) : undefined,
      onSubmit: (request) => this.#requestZap(request),
      onList: () => this.#leave("list"),
      about: this.#describe(options.heading, about, recipient !== undefined),
    });
    const getPublicKey = options.signer?.getPublicKey;
    if (this.#signer && !this.#signer.pubkey && getPublicKey) {
      const signer = this.#signer;
      void Promise.resolve()
        .then(() => getPublicKey.call(options.signer))
        .then(
          (key) => {
            if (signal.aborted || signer.pubkey || typeof key !== "string" || !HEX_KEY.test(key)) return;
            signer.pubkey = key.toLowerCase();
            this.#send.refresh();
          },
          () => {},
        );
    }
    if (recipient && about.type === "relay") this.#send.awaitCheck();
    this.#invoice = new InvoiceView(text, amountColors, () => {
      this.#show("list");
      this.#send.reset();
      this.#announce(text.sent);
      this.#focus();
    });
    const { profile } = options;
    const hasProfile = profile?.kind === 0 && profiles.offer(profile);
    this.#recipient = new Recipient({
      client,
      profiles,
      cache,
      target,
      event: options.event,
      profileId: hasProfile ? profile.id : undefined,
      pubkey: recipient,
      relays: configured,
      force: true,
      signal,
      listener: {
        onPubkey: (pubkey) => {
          this.#recipientPubkey = pubkey;
          this.#send.setRecipient(npubEncode(pubkey));
        },
        onProfile: (profile) => this.#send.setProfile(profile),
        onProvider: (provider, pubkey) => {
          this.#send.setProvider(provider);
          this.#list.setPayee(provider && { pubkey, signer: provider.nostrPubkey });
          if (provider) this.#saveFeed();
        },
        onRelayList: (list, pubkey) => {
          // Relays that the page names are the only ones to use.
          if (configured.length > 0) return;
          const inbox = readRelays(list);
          this.#latestInbox = { pubkey, relays: inbox };
          if (this.#sendShown) this.#probeReceiptRelays();
          if (this.#feed.addRelays(inbox)) {
            if (this.#listStarted) this.#list.resume();
            else this.#hasUnreadRelays = true;
          }
          references?.addRelays(writeRelays(list));
        },
        onSplit: (count) => this.#send.showSplit(count),
        onDoubt: (doubt) => this.#send.setDoubt(doubt),
        onError: (error) => {
          this.#send.setProvider(undefined);
          this.#send.showError(explain(error, text));
          this.#list.setPayee(null);
        },
      },
    });

    this.#views = {
      list: h("div", { class: "view" }, this.#list.element, h("div", { class: "footer" }, this.#zapButton)),
      send: h("div", { class: "view" }, this.#send.element),
      invoice: h("div", { class: "view" }, this.#invoice.element),
    };
    for (const view of Object.values(this.#views)) view.tabIndex = -1;
    const zapTo = text.titleTo(about.label);
    this.#headings = {
      list: { title: options.heading?.trim() || text.received, below: h("p", { class: "zapped" }, targetLink(about)) },
      send: { title: zapTo, isHidden: true, below: this.#send.recipient },
      invoice: { title: text.payment, below: h("p", { class: "zapped" }, zapTo) },
    };
    this.#dialog = this.#createDialog(theme, language);
    setButtonColor(this.#dialog, options.color);

    this.#show(options.view ?? "send");
    this.#extensionTimer = setInterval(() => {
      this.#send.refresh();
      this.#invoice.refresh();
    }, EXTENSION_CHECK_MS);
    if (this.#useLogin) signal.addEventListener("abort", watchAccount(() => this.#send.refresh()));
    current = this;
    document.body.append(this.#host);
    this.#dialog.showModal();
    this.#focus();
    if (!this.#views.list.hidden) this.#startList();
  }

  close(): void {
    this.#dialog.close();
    this.#dispose();
  }

  /**
   * Says in the form what is zapped. Whoever placed the button can write any heading, so the target
   * itself is always there, except for an account that is also the recipient named above.
   */
  #describe(heading: string | undefined, about: About, hasRecipient: boolean): HTMLElement | undefined {
    const custom = heading?.trim();
    const isNamedAbove = about.type === "profile" && !hasRecipient;
    if (!custom && isNamedAbove) return undefined;
    return h(
      "div",
      { class: "about" },
      custom ? h("strong", {}, custom) : undefined,
      isNamedAbove ? undefined : h("p", { class: "zapped" }, targetLink(about, this.#text.titleTo(about.label))),
    );
  }

  #createDialog(theme: string, language: string): HTMLDialogElement {
    const closeButton = h("button", { type: "button", class: "close-button", label: this.#text.close }, cross());
    this.#back.setAttribute("aria-label", this.#text.back);
    this.#zapButton.append(this.#text.zap);
    const dialog = h(
      "dialog",
      { class: `look dialog ${theme}`, lang: language },
      h("header", {}, this.#back, h("div", { class: "heading" }, this.#title, ...Object.values(this.#headings).map(({ below }) => below)), closeButton),
      this.#notice,
      ...Object.values(this.#views),
      siteLink(),
    );
    dialog.setAttribute("aria-labelledby", "title");
    this.#host.attachShadow({ mode: "open" }).append(h("style", {}, commonStyles + boltStyles + styles), dialog);

    const { signal } = this.#abort;
    closeButton.addEventListener("click", () => this.close());
    this.#back.addEventListener("click", () => this.#leave("send"));
    this.#zapButton.addEventListener("click", () => {
      if (this.#recipient.retry()) {
        this.#probedInbox?.abort.abort();
        this.#probedInbox = undefined;
        this.#send.clearError();
      }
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
        else if (this.#isListening) this.#feed.listen({ reconnect: Date.now() - leftAt > RECONNECT_AFTER_MS });
      },
      { signal },
    );
    return dialog;
  }

  /** Goes to another view, and gives up what was on its way. */
  #leave(view: View): void {
    this.#attempt++;
    this.#signing?.abort();
    this.#loggingIn?.abort();
    this.#show(view);
    this.#focus();
  }

  #show(view: View): void {
    for (const [name, element] of Object.entries(this.#views)) element.hidden = name !== view;
    for (const [name, { below }] of Object.entries(this.#headings)) below.hidden = name !== view;
    const { title, isHidden } = this.#headings[view];
    this.#title.textContent = title;
    this.#title.className = `dialog-title${isHidden ? " said" : ""}`;
    this.#dialog.classList.toggle("is-list", view === "list");
    this.#back.hidden = view !== "invoice";
    if (view !== "list") this.#announce("");
    if (view !== "invoice") this.#invoice.clear();
    if (view === "send") {
      this.#sendShown = true;
      this.#probeReceiptRelays();
    }
    if (view === "list" && this.#dialog.open) this.#startList();
  }

  #probeReceiptRelays(): void {
    if (!this.#latestInbox || this.#abort.signal.aborted) return;
    const { pubkey, relays } = this.#latestInbox;
    const key = relays.join("\0");
    if (this.#probedInbox?.pubkey === pubkey && this.#probedInbox.key === key) return;
    this.#probedInbox?.abort.abort();
    const abort = new AbortController();
    const onClose = () => abort.abort();
    this.#abort.signal.addEventListener("abort", onClose, { once: true });
    this.#probedInbox = { pubkey, key, abort };
    this.#receiptRelays = receiptRelays(sharedStores().client, pubkey, relays, abort.signal).finally(() => {
      this.#abort.signal.removeEventListener("abort", onClose);
    });
  }

  /** Starts loading past Zaps and listening for new ones once the list is actually shown. */
  #startList(): void {
    if (this.#listStarted) return;
    this.#listStarted = true;
    const cached = this.#cached;
    for (const receipt of cached?.receipts ?? []) this.#list.add(receipt);
    const isRead = cached && !this.#hasUnreadRelays && (cached.isDone || cached.receipts.length > 0);
    this.#list.start(isRead ? { seeded: true, isDone: cached.isDone } : undefined);
    if (!this.#isListening) {
      this.#isListening = true;
      this.#feed.listen(cached ? { since: Math.floor(cached.cachedAt / 1000) - CLOCK_MARGIN_SECONDS } : undefined);
    }
  }

  #announce(message: string): void {
    this.#notice.textContent = message;
  }

  #saveFeed(): void {
    // Before the list is shown, nothing has been read that isn't in the cache already.
    if (!this.#feedKey || !this.#listStarted) return;
    const snap = this.#feed.snapshot();
    if (!snap) return;
    const recipient = this.#recipientPubkey ?? this.#explicitRecipient;
    sharedStores().cache.setFeed(this.#feedKey, { ...snap, recipient }, snap.cachedAt);
  }

  /** Watches for the receipt of an invoice. Renews the subscription in case a relay drops it. */
  #expect(pending: typeof this.#pending): void {
    this.#pending = pending;
    clearInterval(this.#refreshTimer);
    if (pending) this.#isListening = true;
    this.#feed.expectFrom(pending?.recipient);
    if (pending) this.#refreshTimer = setInterval(() => this.#feed.listen(), PAYMENT_REFRESH_MS);
  }

  #account(): SignerAccount | undefined {
    return this.#signer ?? (this.#useLogin ? currentAccount() : undefined);
  }

  async #requestZap({ msats, comment, anonymous }: SendRequest): Promise<void> {
    const attempt = ++this.#attempt;
    this.#loggingIn?.abort();
    const account = this.#account();
    const abandoned = () => attempt !== this.#attempt || this.#abort.signal.aborted;
    try {
      // Pay the wallet in the newest profile, not in whichever version arrived first.
      const { target, pubkey, provider } = await this.#recipient.settled();
      let probe = this.#receiptRelays;
      let relays = await probe;
      while (probe !== this.#receiptRelays && !abandoned()) {
        probe = this.#receiptRelays;
        relays = await probe;
      }
      if (abandoned()) return;
      const askInvoice = async (address: string | undefined): Promise<string | undefined> => {
        const template = buildZapRequest({
          target,
          recipient: pubkey,
          address,
          kind: this.#recipient.event?.kind ?? target.kind,
          msats,
          comment,
          relays,
          lnurl: provider.lnurl,
        });
        // Somebody else, or nobody, may be logged in since the button was pressed.
        if (!anonymous && !this.#signer && this.#account()?.pubkey !== account?.pubkey) throw new ZapError("notSigned");
        let request: NostrEvent | undefined;
        if (anonymous) request = signAnonymously(template);
        else {
          this.#send.showProgress(account?.waiting?.());
          const { signal } = (this.#signing = new AbortController());
          const left = new Promise<undefined>((resolve) => signal.addEventListener("abort", () => resolve(undefined)));
          request = await Promise.race([signAsSender(template, account, signal), left]);
          if (request && !account) this.#send.showExtension(request.pubkey);
          if (request && this.#signer && !this.#signer.pubkey) {
            this.#signer.pubkey = request.pubkey;
            this.#send.refresh();
          }
        }
        if (!request || abandoned()) return undefined;
        this.#send.showProgress(undefined);
        return requestInvoice(provider, request, msats);
      };

      const useStrict = Boolean(target.strictAddress && needsStrictAddress(provider));
      let bolt11: string | undefined;
      try {
        bolt11 = await askInvoice(useStrict ? target.strictAddress : target.address);
      } catch (error) {
        if (error instanceof ZapError && error.code === "notAZap" && !useStrict && target.strictAddress && !abandoned()) {
          bolt11 = await askInvoice(target.strictAddress);
          if (bolt11) markStrictAddress(provider);
        } else {
          throw error;
        }
      }
      if (!bolt11 || abandoned()) return;

      this.#expect({ bolt11: bolt11.toLowerCase(), providerKey: provider.nostrPubkey, recipient: pubkey });
      this.#show("invoice");
      this.#invoice.show({ bolt11, msats, payee: provider.label });
      this.#focus();
    } catch (error) {
      if (!abandoned()) this.#send.showError(explain(error, this.#text));
    }
  }

  #onReceipt(receipt: ZapReceipt): void {
    if (this.#feedKey) sharedStores().cache.addReceipt(this.#feedKey, receipt);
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
    if (this.#abort.signal.aborted) return;
    if (current === this) current = undefined;
    clearInterval(this.#refreshTimer);
    clearInterval(this.#extensionTimer);
    this.#invoice.clear();
    this.#abort.abort();
    this.#signing?.abort();
    this.#loggingIn?.abort();
    this.#feed.close();
    this.#host.remove();
  }
}

/** Where the widget comes from, and in which version, which helps with reports of problems. */
function siteLink(): HTMLElement {
  // The example site is built without a version.
  const name = VERSION ? `anyzap v${VERSION}` : "anyzap";
  return h("p", { class: "site-link" }, h("a", { href: SITE_URL, target: "_blank", rel: "noopener noreferrer" }, name));
}

function targetLink({ label, link }: About, text = label): HTMLAnchorElement {
  return h("a", { href: link, target: "_blank", rel: "noopener noreferrer", title: label }, text);
}

function tryParseTarget(input: string, recipient?: string): Target | undefined {
  if (/^wss?:/i.test(input.trim()) && !recipient) return undefined;
  try {
    return parseTarget(input, recipient);
  } catch {
    return undefined;
  }
}
