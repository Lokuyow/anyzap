import { LISTED_ZAPS, MORE_ZAPS } from "../config.ts";
import { h } from "../dom.ts";
import type { ZapReceipt } from "../zap.ts";
import { ZapCard, type CardContext } from "./card.ts";
import { chevronDown } from "./icons.ts";
import type { Received, ReceivedView } from "./received.ts";
import { emptyLines, waitingBolt } from "./waiting-bolt.ts";

interface PageListOptions {
  card: CardContext;
  /** Asked for more than has been loaded. */
  onMore(): void;
  /** Asked for the dialog, which also has the unverified ones. */
  onOpen(): void;
}

/** The newest Zaps as cards in the page, a few at first. More are added when somebody asks for them. */
export class PageList implements ReceivedView {
  readonly #options: PageListOptions;
  readonly #cards = new Map<string, ZapCard>();
  readonly #list = h("ul", { class: "cards", hidden: true });
  /** What is there instead of the list. */
  readonly #box = h("div", { class: "waiting" }, h("span"), h("span"));
  readonly #problem = h("p", { hidden: true });
  readonly #moreText = h("span");
  readonly #chevron = chevronDown();
  readonly #more = h("button", { type: "button", class: "more", hidden: true, onclick: () => this.#showMore() }, this.#moreText, this.#chevron);
  readonly #others: HTMLButtonElement;
  readonly #said = h("p", { class: "said", role: "status" });
  readonly element: HTMLElement;
  #limit = LISTED_ZAPS;
  #shownIds: string[] = [];
  #received: Received | undefined;
  /** How many Zaps were there when the person asked for more. Undefined once they were told what came of it. */
  #askedAt: number | undefined;

  constructor(options: PageListOptions) {
    this.#options = options;
    const { text } = options.card;
    this.#list.setAttribute("aria-label", text.received);
    // Safari doesn't take a list without bullets for a list.
    this.#list.setAttribute("role", "list");
    this.#others = h("button", { type: "button", class: "more quiet", hidden: true, onclick: () => options.onOpen() }, text.openUnverified);
    this.element = h(
      "div",
      {},
      this.#list,
      this.#box,
      h("div", { class: "list-foot" }, this.#problem, this.#more, this.#others),
      this.#said,
    );
  }

  get limit(): number {
    return this.#limit;
  }

  update(received: Received): void {
    this.#received = received;
    const { text } = this.#options.card;
    const { verified, hasUnverified, state, failure } = received;
    const shown = verified.slice(0, this.#limit);
    const sameShown =
      shown.length === this.#shownIds.length && shown.every((receipt, index) => receipt.id === this.#shownIds[index]);
    if (!sameShown) {
      this.#place(shown);
      this.#shownIds = shown.map(({ id }) => id);
    }

    const isBroken = state === "unreachable" || state === "failed";
    const problem = state === "unreachable" ? text.unreachable : state === "failed" ? failure : "";
    this.#list.hidden = shown.length === 0;
    this.#box.hidden = shown.length > 0;
    if (shown.length > 0) {
      // Without the class, so that the placeholders come back if the list ever empties again.
      if (this.#box.className !== "" || this.#box.childNodes.length > 0) {
        this.#box.className = "";
        this.#box.replaceChildren();
      }
    } else if (state === "loading") {
      // As with the bolt below, they stay as they are while receipts keep arriving.
      if (this.#box.className !== "waiting") {
        this.#box.className = "waiting";
        this.#box.replaceChildren(h("span"), h("span"));
      }
    } else if (isBroken || hasUnverified) {
      const message = isBroken ? problem : text.noneVerified;
      if (this.#box.className !== "message" || this.#box.textContent !== message) {
        this.#box.className = "message";
        this.#box.replaceChildren(message);
      }
    } else if (this.#box.className !== "empty") {
      // It stays as it is on the next update, so that the bolt doesn't start over.
      this.#box.className = "empty";
      this.#box.replaceChildren(waitingBolt(), h("div", {}, ...emptyLines(text)));
    }
    this.#problem.hidden = !isBroken || shown.length === 0;
    this.#problem.textContent = this.#problem.hidden ? "" : problem;

    const isLoading = state === "loading";
    const hadFocus = this.#more.matches(":focus");
    const canRetry = state === "unreachable";
    // Leave it where it is while something loads that nobody asked for.
    if (!isLoading) this.#more.hidden = !(canRetry || state === "more" || verified.length > shown.length);
    this.#more.setAttribute("aria-disabled", String(isLoading));
    this.#moreText.textContent = isLoading ? text.loading : canRetry ? text.retry : text.more;
    this.#chevron.toggleAttribute("hidden", isLoading || canRetry);
    // Once there is nothing left to load, say that this isn't all there is.
    this.#others.hidden = !hasUnverified || (!this.#more.hidden && shown.length > 0);

    if (isLoading || this.#askedAt === undefined) return;
    const firstNew = this.#list.children[this.#askedAt];
    this.#askedAt = undefined;
    this.#said.textContent = text.showing(shown.length);
    // The button that had the focus is gone.
    if (hadFocus && this.#more.hidden) (firstNew?.querySelector("a") ?? this.#others).focus();
  }

  #showMore(): void {
    const received = this.#received;
    if (!received || received.state === "loading") return;
    this.#askedAt = this.#list.childElementCount;
    const { verified, state } = received;
    if (state === "unreachable") return this.#options.onMore();
    this.#limit = Math.min(this.#limit, verified.length) + MORE_ZAPS;
    if (verified.length > this.#limit || state === "end") this.update(received);
    else this.#options.onMore();
  }

  /** Puts these cards in the list, and moves only those that aren't in their place. */
  #place(receipts: ZapReceipt[]): void {
    const wanted = receipts.map((receipt) => this.#cards.get(receipt.id) ?? this.#createCard(receipt));
    for (const [index, { element }] of wanted.entries()) {
      const there = this.#list.children[index];
      if (there !== element) this.#list.insertBefore(element, there ?? null);
    }
    while (this.#list.childElementCount > wanted.length) this.#list.lastElementChild!.remove();
  }

  #createCard(receipt: ZapReceipt): ZapCard {
    const card = new ZapCard(receipt, this.#options.card);
    card.setVerified(true);
    this.#cards.set(receipt.id, card);
    return card;
  }
}
