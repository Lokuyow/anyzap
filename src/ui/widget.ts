import { ATTRIBUTES, readOptions, TAG } from "../attributes.ts";
import { feedKey, type CachedFeed } from "../cache.ts";
import { DEFAULT_RELAYS, FEED_CACHE_TTL_MS, FEED_STALE_TTL_MS, MAX_PAGES_AT_ONCE, SETTLE_MS } from "../config.ts";
import { h, setButtonColor } from "../dom.ts";
import { ZapFeed } from "../feed.ts";
import { getCachedProvider, payEndpoint } from "../lnurl.ts";
import type { ZapDialogHandle, ZapDialogOptions, ZapDialogView } from "../options.ts";
import { readRelays, writeRelays } from "../profiles.ts";
import { Recipient } from "../recipient.ts";
import { ReferenceLoader } from "../references.ts";
import { cleanRelays } from "../relay.ts";
import { sharedStores } from "../shared.ts";
import { fetchSnapshot, resolveSnapshotUrl } from "../snapshot.ts";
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
    class extends HTMLElement {
      static observedAttributes = ATTRIBUTES;
      #current: Widget | undefined;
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
          this.#current = new Widget(this, root, readOptions(this));
        } catch (error) {
          console.error("[anyzap]", error);
        }
      }
    },
  );
}

class Widget {
  readonly #host: HTMLElement;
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
  #recipientStarted = false;
  #hasCachedView = false;
  #isOffline = false;
  #pendingDoneState: "more" | "end" | undefined;
  readonly #receipts: ZapReceipt[] = [];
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

  constructor(host: HTMLElement, root: ShadowRoot, options: ZapDialogOptions) {
    this.#host = host;
    this.#options = options;
    this.#language = pickLanguage(options.lang);
    const text = (this.#text = textFor(this.#language));
    this.#ownRelays = cleanRelays(options.relays ?? []);
    this.#relays = this.#ownRelays.length > 0 ? this.#ownRelays : DEFAULT_RELAYS;

    const show = host.getAttribute("show");
    const isRow = show === "row";
    // Where no Zaps are shown, the button is the only way to the list.
    const button = this.#createButton(isRow ? text.zapShort : text.zap, show === "button" ? options.view : "send");
    const openList = () => void this.open("list");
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
    return new ZapDialog({ ...this.#options, view }, { place: this.#host, onReceipt: (receipt) => this.#add(receipt) });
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
    return h("button", { type: "button", class: "zap-button", onclick: () => void this.open(view) }, icon, own, custom);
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
      isOffline: () => this.#isOffline,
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
    const { target: input, to, snapshot } = this.#options;
    const recipient = (this.#explicitRecipient = to ? parseNpub(to) : undefined);
    const parsed = tryParseTarget(input, recipient);
    this.#targetPromise = resolveTarget(input, recipient);
    this.#feedKey = parsed ? feedKey(parsed.receiptFilter, this.#ownRelays, recipient) : undefined;
    const cached = this.#feedKey ? cache.getFeed(this.#feedKey, FEED_STALE_TTL_MS) : undefined;
    const snapshotUrl = resolveSnapshotUrl(snapshot, typeof document !== "undefined" ? document.baseURI : undefined);

    let cachedPayee: Payee | undefined;
    if (cached) {
      const cachedRecipient =
        recipient ?? cached.recipient ?? (parsed && parsed.type !== "event" ? parsed.pubkey : undefined);
      const cachedProfile = cachedRecipient ? profiles.get(cachedRecipient) : undefined;
      const endpoint = cachedProfile ? payEndpoint(cachedProfile) : undefined;
      const provider = endpoint ? getCachedProvider(endpoint, cache) : undefined;
      cachedPayee =
        cachedRecipient && provider ? { pubkey: cachedRecipient, signer: provider.nostrPubkey } : undefined;
      const isFresh = Date.now() - cached.cachedAt < FEED_CACHE_TTL_MS;

      if (isFresh && (cachedPayee || !snapshotUrl)) {
        this.#receipts.push(...cached.receipts);
        this.#receipts.sort((a, b) => b.createdAt - a.createdAt);
        this.#cachedSeed = cached;
        if (cachedPayee) {
          if (snapshotUrl) {
            this.#isOffline = true;
            this.#references?.setOffline(true);
          }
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
    }

    if (snapshotUrl) {
      void this.#loadFromSnapshot(snapshotUrl, parsed, recipient, cached, cachedPayee);
      return;
    }

    if (cached) {
      this.#receipts.push(...cached.receipts);
      this.#receipts.sort((a, b) => b.createdAt - a.createdAt);
      if (cachedPayee) {
        this.#payee = cachedPayee;
        this.#onPayee();
        this.#hasSettled = true;
        this.#hasCachedView = true;
        this.#render();
      }
    }
    this.#startOnline();
  }

  async #loadFromSnapshot(
    url: string,
    parsed: Target | undefined,
    recipient: string | undefined,
    cached: CachedFeed | undefined,
    cachedPayee: Payee | undefined,
  ): Promise<void> {
    const target = parsed ?? (await this.#targetPromise!.catch(() => undefined));
    const snap = target ? await fetchSnapshot(url, target, recipient, this.#abort.signal) : undefined;
    if (this.#abort.signal.aborted) return;

    if (!snap) {
      if (cached) {
        this.#receipts.push(...cached.receipts);
        this.#receipts.sort((a, b) => b.createdAt - a.createdAt);
        if (cachedPayee) {
          this.#payee = cachedPayee;
          this.#onPayee();
          this.#hasSettled = true;
          this.#hasCachedView = true;
          this.#render();
        }
      }
      this.#startOnline();
      return;
    }

    const { profiles, cache } = sharedStores();
    const generatedAtMs = snap.generatedAt * 1000;
    profiles.seed(snap.profiles, generatedAtMs);
    this.#isOffline = true;
    this.#references?.setOffline(true);
    this.#references?.seed(snap.references);

    const merged = mergeReceipts(
      snap.receipts,
      cached ? cached.receipts.filter((receipt) => receipt.createdAt >= snap.generatedAt) : [],
    );
    this.#receipts.splice(0, this.#receipts.length, ...merged);
    const seed: CachedFeed = {
      receipts: [...this.#receipts],
      isDone: snap.isDone,
      ...(snap.until !== undefined ? { until: snap.until } : {}),
      relays: snap.relays,
      recipient: snap.payee?.pubkey ?? recipient,
      cachedAt: generatedAtMs,
    };
    this.#cachedSeed = seed;
    if (this.#feedKey && (!cached || generatedAtMs >= cached.cachedAt)) {
      cache.setFeed(
        this.#feedKey,
        {
          receipts: seed.receipts,
          isDone: seed.isDone,
          until: seed.until,
          relays: seed.relays,
          recipient: seed.recipient,
        },
        generatedAtMs,
      );
    }

    const payee = snap.payee ?? cachedPayee;
    if (payee) {
      this.#payee = payee;
      this.#onPayee();
      this.#state = snap.isDone ? "end" : "more";
      this.#hasSettled = true;
      this.#render();
      return;
    }
    this.#pendingDoneState = snap.isDone ? "end" : "more";
    this.#startRecipient();
  }

  #startOnline(): void {
    this.#isOffline = false;
    this.#references?.setOffline(false);
    this.#startFeed();
    this.#startRecipient();
    void this.#fill();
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
          if (!this.#feed || !this.#feed.addRelays(readRelays(list))) return;
          if (this.#state === "loading") this.#hasMoreRelays = true;
          else void this.#fill();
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

  #saveFeed(): void {
    if (!this.#feedKey || !this.#feed || (this.#state !== "more" && this.#state !== "end")) return;
    const snap = this.#feed.snapshot();
    if (!snap) return;
    sharedStores().cache.setFeed(this.#feedKey, {
      ...snap,
      recipient: this.#payee?.pubkey ?? this.#explicitRecipient,
    });
  }

  /** Loads pages until there is more to show than there is room for, but not endlessly. */
  async #fill(): Promise<void> {
    this.#isOffline = false;
    this.#references?.setOffline(false);
    const feed = this.#feed ?? this.#startFeed(this.#cachedSeed);
    this.#cachedSeed = undefined;
    this.#pendingDoneState = undefined;
    this.#startRecipient();
    const { signal } = this.#abort;
    this.#state = "loading";
    this.#render();
    let state: Received["state"] = "more";
    for (let page = 0; page < MAX_PAGES_AT_ONCE && this.#verified.length <= this.#view!.limit; page++) {
      this.#hasMoreRelays = false;
      state = await feed.loadMore().catch((error: unknown) => {
        this.#failure = explain(error, this.#text);
        return "failed" as const;
      });
      // Until then, nothing can be said about the receipts.
      if (this.#receipts.length > 0) await this.#payeeKnown;
      if (signal.aborted) return;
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

  #add(receipt: ZapReceipt): void {
    if (this.#abort.signal.aborted || this.#receipts.some(({ id }) => id === receipt.id)) return;
    this.#receipts.push(receipt);
    this.#receipts.sort((a, b) => b.createdAt - a.createdAt);
    if (this.#feedKey) {
      const { cache } = sharedStores();
      const existing = cache.getFeed(this.#feedKey, FEED_STALE_TTL_MS);
      if (existing && Date.now() - existing.cachedAt < FEED_CACHE_TTL_MS) {
        cache.addReceipt(this.#feedKey, receipt);
      } else {
        const base = existing ?? this.#cachedSeed;
        cache.setFeed(this.#feedKey, {
          receipts: this.#receipts,
          isDone: base?.isDone ?? true,
          ...(base?.until !== undefined ? { until: base.until } : {}),
          relays: base?.relays ?? this.#relays,
          recipient: this.#payee?.pubkey ?? this.#explicitRecipient,
        });
      }
    }
    this.#render();
  }

  /**
   * Only receipts from the recipient's current wallet provider. Anyone can publish a receipt with
   * any amount, and here visitors see it without asking.
   */
  get #verified(): ZapReceipt[] {
    const payee = this.#payee;
    return payee ? this.#receipts.filter((receipt) => isVerified(receipt, payee)) : [];
  }

  #render(): void {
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

function mergeReceipts(primary: ZapReceipt[], extra: ZapReceipt[]): ZapReceipt[] {
  const seenIds = new Set<string>();
  const seenPayments = new Set<string>();
  const result: ZapReceipt[] = [];
  for (const receipt of [...primary, ...extra]) {
    const payment = `${receipt.signer} ${receipt.invoice}`;
    if (seenIds.has(receipt.id) || seenPayments.has(payment)) continue;
    seenIds.add(receipt.id);
    seenPayments.add(payment);
    result.push(receipt);
  }
  return result.sort((a, b) => b.createdAt - a.createdAt);
}
