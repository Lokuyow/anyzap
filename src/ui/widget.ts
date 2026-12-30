import { ATTRIBUTES, readLogin, readOptions, TAG } from "../attributes.ts";
import { feedKey, type CachedFeed } from "../cache.ts";
import { DEFAULT_RELAYS, FEED_CACHE_TTL_MS, FEED_STALE_TTL_MS, MAX_PAGES_AT_ONCE, SETTLE_MS } from "../config.ts";
import { h, setButtonColor } from "../dom.ts";
import { ZapFeed } from "../feed.ts";
import { getCachedProvider, payEndpoint } from "../lnurl.ts";
import type { AnyZapElement, ZapDialogHandle, ZapDialogOptions, ZapDialogView, ZapSigner } from "../options.ts";
import { readRelays, writeRelays } from "../profiles.ts";
import { Recipient } from "../recipient.ts";
import { ReferenceLoader } from "../references.ts";
import { cleanRelays } from "../relay.ts";
import { sharedStores } from "../shared.ts";
import commonStyles from "../styles/common.css";
import styles from "../styles/page.css";
import boltStyles from "../styles/waiting-bolt.css";
import { describeTarget, parseNpub, parseTarget, resolveTarget, type Target } from "../target.ts";
import { explain, pickLanguage, textFor, type Language, type Text } from "../text.ts";
import { themeOf, themeSensor } from "../theme.ts";
import { isVerified, type Payee, type ZapReceipt } from "../zap.ts";
import type { CardContext } from "./card.ts";
import { ZapDialog } from "./dialog.ts";
import { bolt } from "./icons.ts";
import { PageList } from "./page-list.ts";
import { PageRow } from "./page-row.ts";
import type { Received, ReceivedView } from "./received.ts";

/**
 * Defines <any-zap>, which shows the received Zaps in the page itself, with a Zap button. What is
 * written inside the element is the text of that button.
 *
 * This is a function because HTMLElement doesn't exist where pages are rendered on a server.
 */
export function defineWidget(): void {
  if (customElements.get(TAG)) return;

  customElements.define(
    TAG,
    class extends HTMLElement implements AnyZapElement {
      static observedAttributes = ATTRIBUTES;
      #current: Widget | undefined;
      #queued = false;
      #signer: ZapSigner | null | undefined;

      constructor() {
        super();
        // What was set before the script had loaded hides the properties below, so set it again.
        const early = this as { signer?: ZapSigner; login?: boolean };
        for (const name of ["signer", "login"] as const) {
          if (!Object.hasOwn(this, name)) continue;
          const value = early[name];
          delete early[name];
          Object.assign(this, { [name]: value });
        }
      }

      get signer() {
        return this.#signer;
      }

      set signer(signer) {
        this.#signer = signer;
      }

      get login() {
        return readLogin(this);
      }

      /** Kept in the attribute, since frameworks write one or the other. They also write "false". */
      set login(login: boolean) {
        if (String(login) === "false") this.setAttribute("login", "false");
        else this.removeAttribute("login");
      }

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

      /** Also called when a value is set again as it is, as frameworks and scripts do. */
      attributeChangedCallback(_name: string, oldValue: string | null, newValue: string | null) {
        if (oldValue !== newValue) this.#restart();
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
          this.#current = new Widget(this, root, readOptions(this));
        } catch (error) {
          console.error("[anyzap]", error);
        }
      }
    },
  );
}

class Widget {
  readonly #host: AnyZapElement;
  readonly #options: ZapDialogOptions;
  readonly #language: Language;
  readonly #text: Text;
  readonly #abort = new AbortController();
  readonly #view: ReceivedView | undefined;
  /** Where to look for Zaps and posts. */
  readonly #relays: string[];
  /** The relays that the page names, if it names any. Then no others are used for Zaps. */
  readonly #ownRelays: string[];
  #references: ReferenceLoader | undefined;
  #feed: ZapFeed | undefined;
  #feedKey: string | undefined;
  #explicitRecipient: string | undefined;
  #targetPromise: Promise<Target> | undefined;
  #cachedSeed: CachedFeed | undefined;
  /** The relays that the recipient reads from, if they were found before the feed was needed. */
  #inbox: string[] = [];
  #recipientStarted = false;
  #hasCachedView = false;
  #pendingDoneState: "more" | "end" | undefined;
  readonly #receipts: ZapReceipt[] = [];
  readonly #seen = new Set<string>();
  #renderQueued = false;
  /** Undefined until it is known, and null if it can't be found out. */
  #payee: Payee | null | undefined;
  #onPayee: () => void = () => {};
  readonly #payeeKnown = new Promise<void>((resolve) => (this.#onPayee = resolve));
  #state: Received["state"] = "loading";
  #failure = "";
  /** The first Zaps have been shown together. From then on each is shown as it comes. */
  #hasSettled = false;
  #settling: ReturnType<typeof setTimeout> | undefined;
  /** More relays were added while a page was on its way. */
  #hasMoreRelays = false;

  constructor(host: AnyZapElement, root: ShadowRoot, options: ZapDialogOptions) {
    this.#host = host;
    this.#options = options;
    this.#language = pickLanguage(options.lang);
    const text = (this.#text = textFor(this.#language));
    this.#ownRelays = cleanRelays(options.relays ?? []);
    this.#relays = this.#ownRelays.length > 0 ? this.#ownRelays : DEFAULT_RELAYS;

    const show = host.getAttribute("show");
    const isRow = show === "row";
    // Without Zaps on the page, the button follows the view attribute.
    const button = this.#createButton(isRow ? text.zapShort : text.zap, show === "button" ? options.view : "send");
    const openList = () => this.#openOnClick("list");
    const look = h("div", { lang: this.#language });
    if (show === "button") {
      look.append(button);
    } else if (isRow) {
      this.#view = new PageRow(this.#cardContext(), openList);
      look.append(h("div", { class: "row" }, this.#view.element, button));
    } else {
      this.#view = new PageList({ card: this.#cardContext(), onMore: () => void this.#fill(), onOpen: openList });
      look.append(h("div", { class: "list-head" }, h("strong", {}, text.received), button), this.#view.element);
    }
    const applyTheme = () => (look.className = `look ${this.#theme}${options.theme ? " is-named" : ""}`);
    applyTheme();
    look.append(themeSensor(applyTheme));
    setButtonColor(look, options.color);
    root.replaceChildren(h("style", {}, commonStyles + boltStyles + styles), look);
    if (this.#view) this.#loadWhenSeen();
  }

  close(): void {
    this.#abort.abort();
  }

  open(view = this.#options.view): ZapDialogHandle {
    // Whoever is logged in to the app now, and not when the list was made.
    const { signer, login } = this.#host;
    const options = { ...this.#options, view, signer: signer ?? undefined, login };
    return new ZapDialog(options, { place: this.#host, onReceipt: (receipt) => this.#add(receipt) });
  }

  #openOnClick(view: ZapDialogView | undefined): void {
    try {
      this.open(view);
    } catch (error) {
      console.error("[anyzap]", error);
    }
  }

  get #theme() {
    return this.#options.theme ?? themeOf(this.#host);
  }

  #createButton(standard: string, view: ZapDialogView | undefined): HTMLButtonElement {
    const custom = h("slot");
    const own = h("span", {}, standard);
    const icon = bolt();
    const label = () => {
      const text = this.#host.textContent?.trim();
      own.hidden = Boolean(text);
      icon.toggleAttribute("hidden", Boolean(text?.includes("⚡")));
    };
    // The text can still be on its way while the browser reads the page.
    custom.addEventListener("slotchange", label);
    label();
    return h("button", { type: "button", class: "zap-button", onclick: () => this.#openOnClick(view) }, icon, own, custom);
  }

  #cardContext(): CardContext {
    const { client, profiles, cache } = sharedStores();
    const { signal } = this.#abort;
    if (describeTarget(this.#options.target).type === "profile") {
      this.#references = new ReferenceLoader(client, this.#relays, signal, cache);
    }
    return {
      profiles,
      relays: this.#ownRelays,
      references: this.#references,
      checkNames: false,
      amountColors: this.#options.amountColors ?? true,
      text: this.#text,
      language: this.#language,
      signal,
    };
  }

  /** Many of these can be on one page, so each asks the relays only when it comes into view. */
  #loadWhenSeen(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        this.#load();
      },
      { rootMargin: "200px" },
    );
    observer.observe(this.#host);
    this.#abort.signal.addEventListener("abort", () => observer.disconnect());
  }

  #load(): void {
    const { profiles, cache } = sharedStores();
    const { target: input, to } = this.#options;
    const recipient = (this.#explicitRecipient = to ? parseNpub(to) : undefined);
    const parsed = tryParseTarget(input, recipient);
    this.#targetPromise = resolveTarget(input, recipient);
    this.#feedKey = parsed ? feedKey(parsed.receiptFilter, this.#ownRelays, recipient) : undefined;
    const cached = this.#feedKey ? cache.getFeed(this.#feedKey, FEED_STALE_TTL_MS) : undefined;

    if (cached) {
      for (const receipt of [...cached.receipts, ...(cached.shown ?? [])]) {
        if (this.#markSeen(receipt)) this.#receipts.push(receipt);
      }
      this.#receipts.sort((a, b) => b.createdAt - a.createdAt);
      const cachedRecipient =
        recipient ?? cached.recipient ?? (parsed && parsed.type !== "event" ? parsed.pubkey : undefined);
      const cachedProfile = cachedRecipient ? profiles.get(cachedRecipient) : undefined;
      const endpoint = cachedProfile ? payEndpoint(cachedProfile) : undefined;
      const provider = endpoint ? getCachedProvider(endpoint, cache) : undefined;
      // The profile and the wallet are kept for a shorter time than the list. Then whom the list
      // was checked against is good enough to show it, until they have been looked up again.
      const saved = cached.payee?.pubkey === (recipient ?? cached.payee?.pubkey) ? cached.payee : undefined;
      const cachedPayee =
        cachedRecipient && provider ? { pubkey: cachedRecipient, signer: provider.nostrPubkey } : saved;
      const isFresh = Date.now() - cached.cachedAt < FEED_CACHE_TTL_MS;

      if (isFresh) this.#cachedSeed = cached;
      if (isFresh && !cached.isPartial) {
        if (cachedPayee) {
          this.#payee = cachedPayee;
          this.#onPayee();
          this.#state = cached.isDone ? "end" : "more";
          this.#hasSettled = true;
          this.#render();
          return;
        }
        this.#pendingDoneState = cached.isDone ? "end" : "more";
        this.#startRecipient();
        return;
      }

      if (cachedPayee) {
        this.#payee = cachedPayee;
        this.#onPayee();
        this.#hasSettled = true;
        this.#hasCachedView = true;
        this.#render();
      }
    }

    this.#startFeed(this.#cachedSeed);
    this.#startRecipient();
    void this.#fill(true);
  }

  #startFeed(seed?: CachedFeed): ZapFeed {
    if (this.#feed) return this.#feed;
    const { client } = sharedStores();
    const feed = (this.#feed = new ZapFeed(
      client,
      this.#targetPromise!,
      this.#relays,
      (receipt) => this.#add(receipt),
      seed,
    ));
    this.#abort.signal.addEventListener("abort", () => feed.close());
    feed.addRelays(this.#inbox);
    return feed;
  }

  #startRecipient(): void {
    if (this.#recipientStarted) return;
    this.#recipientStarted = true;
    const { client, profiles, cache } = sharedStores();
    const { signal } = this.#abort;
    const preferOwn = this.#ownRelays.length > 0;
    new Recipient({
      client,
      profiles,
      cache,
      target: this.#targetPromise!,
      pubkey: this.#explicitRecipient,
      relays: this.#ownRelays,
      force: false,
      fast: preferOwn,
      preferRelays: preferOwn,
      signal,
      listener: {
        onProvider: (provider, pubkey) => {
          if (provider) this.#setPayee({ pubkey, signer: provider.nostrPubkey });
        },
        onRelayList: (list) => {
          if (this.#ownRelays.length > 0) return;
          this.#references?.addRelays(writeRelays(list));
          this.#inbox = readRelays(list);
          if (!this.#feed?.addRelays(this.#inbox)) return;
          if (this.#state === "loading") this.#hasMoreRelays = true;
          else void this.#fill(true);
        },
        // The dialog says what is wrong with the recipient.
        onError: () => this.#setPayee(null),
      },
    });
  }

  #setPayee(payee: Payee | null): void {
    this.#payee = payee;
    this.#onPayee();
    if (this.#pendingDoneState !== undefined) {
      this.#state = this.#pendingDoneState;
      this.#pendingDoneState = undefined;
      this.#hasSettled = true;
    }
    if (payee) this.#saveFeed();
    this.#render();
  }

  #saveFeed({ isReading = false } = {}): void {
    if (!this.#feedKey || !this.#feed || (!isReading && this.#state !== "more" && this.#state !== "end")) return;
    const snap = this.#feed.snapshot();
    if (!snap) return;
    const recipient = this.#payee?.pubkey ?? this.#explicitRecipient;
    const payee = this.#payee ?? undefined;
    const shown = payee ? this.#verified.slice(0, this.#view!.limit) : undefined;
    // The dialog adds Zaps that this feed doesn't know of.
    sharedStores().cache.setFeed(this.#feedKey, { ...snap, receipts: this.#receipts, recipient, payee, shown }, snap.cachedAt);
  }

  /**
   * Loads pages until there is more to show than there is room for, but not endlessly. With
   * `hasUnread` it loads at least one, because relays can have newer Zaps than those that are shown.
   */
  async #fill(hasUnread = false): Promise<void> {
    const feed = this.#feed ?? this.#startFeed(this.#cachedSeed);
    this.#cachedSeed = undefined;
    this.#pendingDoneState = undefined;
    this.#startRecipient();
    const { signal } = this.#abort;
    this.#state = "loading";
    this.#render();
    let state: Received["state"] = "more";
    for (let page = 0; page < MAX_PAGES_AT_ONCE; page++) {
      if (!hasUnread && !this.#hasMoreRelays && this.#verified.length > this.#view!.limit) break;
      hasUnread = this.#hasMoreRelays = false;
      state = await feed.loadMore().catch((error: unknown) => {
        this.#failure = explain(error, this.#text);
        return "failed" as const;
      });
      // Until then, nothing can be said about the receipts.
      if (this.#receipts.length > 0) await this.#payeeKnown;
      if (signal.aborted) return;
      // Kept at once, in case the visitor leaves before the older ones have been read.
      if (state === "more" || state === "end") this.#saveFeed({ isReading: true });
      if (this.#hasMoreRelays) continue;
      if (state !== "more" || !this.#payee) break;
    }
    const nextState = state === "end" && this.#hasMoreRelays ? "more" : state;
    this.#state =
      nextState === "unreachable" && this.#hasCachedView && this.#receipts.length > 0 && this.#payee
        ? "more"
        : nextState;
    this.#hasSettled = true;
    this.#saveFeed();
    this.#render();
  }

  #markSeen(receipt: ZapReceipt): boolean {
    const payment = `${receipt.signer} ${receipt.invoice}`;
    if (this.#seen.has(receipt.id) || this.#seen.has(payment)) return false;
    this.#seen.add(receipt.id);
    this.#seen.add(payment);
    return true;
  }

  #add(receipt: ZapReceipt): void {
    // A cached receipt and a new one can be for the same payment.
    if (this.#abort.signal.aborted || !this.#markSeen(receipt)) return;
    const last = this.#receipts.at(-1);
    if (!last || last.createdAt >= receipt.createdAt) {
      this.#receipts.push(receipt);
    } else {
      const index = this.#receipts.findIndex((item) => item.createdAt < receipt.createdAt);
      this.#receipts.splice(index, 0, receipt);
    }
    if (this.#feedKey) sharedStores().cache.addReceipt(this.#feedKey, receipt);
    this.#scheduleRender();
  }

  #scheduleRender(): void {
    if (this.#renderQueued || this.#abort.signal.aborted) return;
    this.#renderQueued = true;
    queueMicrotask(() => {
      if (this.#renderQueued && !this.#abort.signal.aborted) this.#render();
    });
  }

  /**
   * Only verified receipts. Anyone can publish a receipt with any amount, and here visitors see it
   * without asking.
   */
  get #verified(): ZapReceipt[] {
    const payee = this.#payee;
    return payee ? this.#receipts.filter((receipt) => isVerified(receipt, payee)) : [];
  }

  #render(): void {
    this.#renderQueued = false;
    const verified = this.#verified;
    if (!this.#hasSettled) {
      // Show the first ones together, so that the page moves once and not with every relay.
      if (verified.length === 0 || this.#settling) return;
      this.#settling = setTimeout(() => {
        this.#hasSettled = true;
        this.#render();
      }, SETTLE_MS);
      this.#abort.signal.addEventListener("abort", () => clearTimeout(this.#settling));
      return;
    }
    this.#view?.update({
      verified,
      hasUnverified: this.#payee !== undefined && verified.length < this.#receipts.length,
      state: this.#state,
      failure: this.#failure,
    });
  }
}

function tryParseTarget(input: string, recipient?: string): Target | undefined {
  if (/^wss?:/i.test(input.trim()) && !recipient) return undefined;
  try {
    return parseTarget(input, recipient);
  } catch {
    return undefined;
  }
}
