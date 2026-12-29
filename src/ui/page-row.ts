import { AMOUNT_CLASSES, ROW_ZAPS } from "../config.ts";
import { formatSats, h } from "../dom.ts";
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

  constructor(context: CardContext, onOpen: () => void) {
    this.#context = context;
    this.element = h("button", { type: "button", class: "supporters", hidden: true, onclick: onOpen });
  }

  update({ verified }: Received): void {
    this.element.replaceChildren(
      ...verified.slice(0, this.limit).map((receipt) => this.#chip(receipt)),
      h("span", { class: "said" }, this.#context.text.openList),
    );
    this.element.hidden = verified.length === 0;
  }

  #chip({ id, sender, msats }: ZapReceipt): HTMLElement {
    const existing = this.#chips.get(id);
    if (existing) return existing;

    const { profiles, relays, amountColors, text, signal } = this.#context;
    const picture = avatar(24);
    const color = amountColors && AMOUNT_CLASSES.find(([minimum]) => msats / 1000 >= minimum)?.[1];
    const chip = h("span", { class: `chip ${color || ""}` }, picture, formatSats(msats), h("span", { class: "said" }, " sats"));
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
      if (!this.#context.isOffline?.()) void profiles.load(sender, relays, { fast: true, preferRelays: relays.length > 0 });
    }
    this.#chips.set(id, chip);
    return chip;
  }
}
