import { h } from "../dom.ts";
import type { PageResult, ZapFeed } from "../feed.ts";
import { explain } from "../text.ts";
import { trustOf, type Payee, type ZapReceipt } from "../zap.ts";
import { ZapCard, type CardContext } from "./card.ts";
import { emptyLines, waitingBolt } from "./waiting-bolt.ts";

export interface ListViewOptions extends CardContext {
  feed: ZapFeed;
  onPageLoaded?(result: PageResult): void;
}

/** The scrolling list of received Zaps in the dialog. */
export class ListView {
  readonly #options: ListViewOptions;
  readonly #cards: ZapCard[] = [];
  /** Always the last row: the spinner, or what to say when there is nothing to show. */
  readonly #end = h("li", { class: "list-end" });
  readonly #observer: IntersectionObserver;
  #payee: Payee | null | undefined;
  #failure = "";
  #isLoading = false;
  /** More relays were added while a page was on its way. */
  #hasMoreRelays = false;

  readonly element = h("ul", { class: "cards dialog-list", tabIndex: 0 }, this.#end);

  constructor(options: ListViewOptions) {
    this.#options = options;
    this.element.setAttribute("aria-label", options.text.received);
    // Safari doesn't take a list without bullets for a list.
    this.element.setAttribute("role", "list");
    this.#observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) void this.#loadMore();
      },
      { root: this.element, rootMargin: "400px" },
    );
    options.signal.addEventListener("abort", () => this.#observer.disconnect());
  }

  /** Loads the newest Zaps, then older ones as the person scrolls. */
  start(seed?: { seeded: boolean; isDone: boolean }): void {
    if (!seed?.seeded) {
      void this.#loadMore();
      return;
    }
    if (seed.isDone) this.#showEnd(this.#cards.length === 0 ? "empty" : "nothing");
    else this.#observer.observe(this.#end);
  }

  /** Goes on, even if the end was reached, because the feed has more relays to read. */
  resume(): void {
    if (this.#isLoading) this.#hasMoreRelays = true;
    else void this.#loadMore();
  }

  add(receipt: ZapReceipt): void {
    const card = new ZapCard(receipt, this.#options);
    let index = this.#cards.findIndex(({ receipt: other }) => other.createdAt < receipt.createdAt);
    if (index === -1) index = this.#cards.length;
    this.element.insertBefore(card.element, this.#cards[index]?.element ?? this.#end);
    this.#cards.splice(index, 0, card);
    this.#verify(card);
    if (this.#end.classList.contains("empty")) this.#showEnd("nothing");
  }

  /**
   * Marks the receipts that are neither from the recipient's current wallet provider nor from a
   * well-known one.
   * They aren't hidden, because receipts from a wallet used earlier look just the same.
   * Undefined means that the provider is still being looked up, and null that it wasn't found.
   */
  setPayee(payee: Payee | null | undefined): void {
    this.#payee = payee;
    this.#cards.forEach((card) => this.#verify(card));
  }

  #verify(card: ZapCard): void {
    const payee = this.#payee;
    card.setTrust(payee === undefined ? undefined : payee === null ? "unverified" : trustOf(card.receipt, payee));
  }

  /** Scrolls to a Zap and makes it stand out for a moment. */
  highlight(receipt: ZapReceipt): void {
    const card = this.#cards.find(({ receipt: { id } }) => id === receipt.id);
    if (!card) return;
    card.element.classList.add("just-arrived");
    card.element.scrollIntoView({ block: "nearest" });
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
    if (result === "more" || result === "end") this.#options.onPageLoaded?.(result);

    if (result === "more") {
      // Observing again reports at once if the end of the list is still in view.
      this.#observer.observe(this.#end);
    } else if (result === "unreachable") {
      this.#showEnd("unreachable");
    } else if (result === "failed") {
      this.#showEnd("failed");
    } else {
      this.#showEnd(this.#cards.length === 0 ? "empty" : "nothing");
    }
  }

  #showEnd(state: "loading" | "nothing" | "empty" | "unreachable" | "failed"): void {
    const { text } = this.#options;
    this.#end.className = `list-end ${state}`;
    this.#end.hidden = state === "nothing";
    this.element.classList.toggle("is-empty", state === "empty");
    const contents: Record<typeof state, Node[]> = {
      loading: [h("div", { class: "loading-spinner", role: "img", label: text.loading })],
      nothing: [],
      failed: [h("div", { role: "alert" }, this.#failure)],
      empty: [waitingBolt(), ...emptyLines(text)],
      unreachable: [
        h("div", { role: "alert" }, text.unreachable),
        h("button", { type: "button", class: "secondary-button", onclick: () => void this.#loadMore() }, text.retry),
      ],
    };
    this.#end.replaceChildren(...contents[state]);
  }
}
