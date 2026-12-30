import { AMOUNT_CLASSES, ROW_ZAPS } from "../config.ts";
import { formatSats, h, unitOf } from "../dom.ts";
import type { ZapReceipt } from "../zap.ts";
import { avatar, setAvatar } from "./avatar.ts";
import type { CardContext } from "./card.ts";
import { areShown, type Received, type ReceivedView } from "./received.ts";

/**
 * How much narrower a chip can get without touching its picture or amount: 3px on the left of
 * the picture, 3px between the two and 5px on the right. page.css takes these away.
 */
const SQUEEZE_PX = 11;

/** The newest Zaps in one row of the page. A press on them opens the list. */
export class PageRow implements ReceivedView {
  readonly limit = ROW_ZAPS;
  readonly element: HTMLButtonElement;
  readonly #context: CardContext;
  readonly #chips = new Map<string, HTMLElement>();
  readonly #said: HTMLElement;
  #shownIds: string[] = [];
  #isWatched = false;
  #frame = 0;

  constructor(context: CardContext, onOpen: () => void) {
    this.#context = context;
    this.#said = h("span", { class: "said" }, context.text.openList);
    this.element = h("button", { type: "button", class: "supporters", hidden: true, onclick: onOpen });

    // In the next frame, because fitting can change the size that is watched.
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(this.#frame);
      this.#frame = requestAnimationFrame(() => this.#fit());
    });
    observer.observe(this.element);
    context.signal.addEventListener("abort", () => {
      observer.disconnect();
      cancelAnimationFrame(this.#frame);
    });
  }

  update({ verified }: Received): void {
    const next = verified.slice(0, this.limit);
    // Most updates bring nothing that the row shows, and then its nodes stay where they are.
    if (!areShown(next, this.#shownIds)) {
      this.#shownIds = next.map(({ id }) => id);
      this.element.replaceChildren(...next.map((receipt) => this.#chip(receipt)), this.#said);
    }
    this.element.hidden = verified.length === 0;
    this.#fit();
    // A web font of the page can arrive later and change how wide the amounts are.
    if (!this.#isWatched && !this.element.hidden) {
      this.#isWatched = true;
      void document.fonts.ready.then(() => this.#fit());
    }
  }

  /**
   * If one more Zap nearly fits, those in the row move closer together to let it in. If not,
   * they share the room that is left, which page.css does by itself.
   */
  #fit(): void {
    const { element } = this;
    element.style.removeProperty("--squeeze");
    element.classList.add("is-measuring");
    const style = getComputedStyle(element);
    const room = parseFloat(style.width);
    const gap = parseFloat(style.columnGap);
    let used = -gap;
    let count = 0;
    let squeeze = 0;
    for (const chip of element.querySelectorAll(".chip")) {
      used += gap + parseFloat(getComputedStyle(chip).width);
      count++;
      // Half a pixel to spare, so that rounding doesn't push it out again.
      const over = used + 0.5 - room;
      if (over > 0.5) {
        if (over <= count * SQUEEZE_PX) squeeze = over / (count * SQUEEZE_PX);
        break;
      }
    }
    element.classList.remove("is-measuring");
    if (squeeze) element.style.setProperty("--squeeze", String(squeeze));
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
