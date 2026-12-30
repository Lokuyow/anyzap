import { AMOUNT_CLASSES, ROW_ZAPS } from "../config.ts";
import { formatSats, h, unitOf } from "../dom.ts";
import type { ZapReceipt } from "../zap.ts";
import { avatar, setAvatar } from "./avatar.ts";
import type { CardContext } from "./card.ts";
import type { Received, ReceivedView } from "./received.ts";

/** The newest Zaps in one row of the page. A press on them opens the list. */
export class PageRow implements ReceivedView {
  readonly limit = ROW_ZAPS;
  readonly element: HTMLButtonElement;
  readonly #context: CardContext;
  readonly #chips = new Map<string, HTMLElement>();
  readonly #said: HTMLElement;
  #shownIds: string[] = [];

  constructor(context: CardContext, onOpen: () => void) {
    this.#context = context;
    this.#said = h("span", { class: "said" }, context.text.openList);
    this.element = h("button", { type: "button", class: "supporters", hidden: true, onclick: onOpen });
  }

  update({ verified }: Received): void {
    const next = verified.slice(0, this.limit);
    // Most updates bring nothing that the row shows, and then its nodes stay where they are.
    const isShown =
      next.length === this.#shownIds.length && next.every((receipt, index) => receipt.id === this.#shownIds[index]);
    if (!isShown) {
      this.#shownIds = next.map(({ id }) => id);
      this.element.replaceChildren(...next.map((receipt) => this.#chip(receipt)), this.#said);
    }
    this.element.hidden = verified.length === 0;
  }

  #chip({ id, sender, msats }: ZapReceipt): HTMLElement {
    const existing = this.#chips.get(id);
    if (existing) return existing;

    const { profiles, relays, amountColors, text, signal } = this.#context;
    const picture = avatar(24);
    const color = amountColors && AMOUNT_CLASSES.find(([minimum]) => msats / 1000 >= minimum)?.[1];
    const chip = h("span", { class: `chip ${color || ""}` }, picture, formatSats(msats), h("span", { class: "said" }, ` ${unitOf(formatSats(msats))}`));
    const showName = (name: string) => {
      picture.alt = name;
      chip.title = name;
    };
    showName(sender ? text.nameless : text.anonymousSender);
    if (sender) {
      const unwatch = profiles.watch(sender, (profile) => {
        showName(profile.name ?? text.nameless);
        setAvatar(picture, profile.picture);
      });
      signal.addEventListener("abort", unwatch);
      void profiles.load(sender, relays, { fast: true, preferRelays: relays.length > 0 });
    }
    this.#chips.set(id, chip);
    return chip;
  }
}
