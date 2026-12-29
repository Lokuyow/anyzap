import { AMOUNT_CLASSES, SCALE } from "../config.ts";
import { formatNumber, h, unitOf } from "../dom.ts";

/** How far a pointer moves before it counts as pulling the knob. */
const DRAG_PX = 8;

/** Where an amount is on the scale, from 0 for the first stop. Amounts between two stops are between them. */
export function positionOf(sats: number): number {
  const next = SCALE.findIndex((stop) => sats < stop);
  if (next === 0) return 0;
  if (next === -1) return SCALE.length - 1;
  const [low, high] = [SCALE[next - 1]!, SCALE[next]!];
  return next - 1 + Math.log(sats / low) / Math.log(high / low);
}

/** 5000 as "5k". */
const short = (sats: number) => (sats >= 1000 ? `${sats / 1000}k` : String(sats));

/**
 * A scale of usual amounts in their colors. The stops are radio buttons, not a slider: a slider
 * jumps when a finger that wants to scroll touches it, and it can't show that a typed amount is
 * none of its stops. The knob can still be pulled sideways.
 */
export class AmountScale {
  readonly #onChoose: (sats: number) => void;
  readonly #hasColors: boolean;
  readonly #stops: HTMLInputElement[];
  readonly #knob = h("span", { class: "knob" });
  readonly element: HTMLFieldSetElement;

  constructor(label: string, hasColors: boolean, onChoose: (sats: number) => void) {
    this.#onChoose = onChoose;
    this.#hasColors = hasColors;
    this.#stops = SCALE.map((sats) => {
      const input = h("input", { type: "radio", name: "scale", value: String(sats), label: `${formatNumber(sats)} ${unitOf(sats)}` });
      input.addEventListener("change", () => onChoose(sats));
      return input;
    });
    this.element = h(
      "fieldset",
      { class: "scale" },
      h("legend", { class: "said" }, label),
      ...this.#stops.map((input, index) =>
        h("label", { class: `stop ${this.#colorOf(SCALE[index]!)}` }, input, h("span", {}, short(SCALE[index]!))),
      ),
      this.#knob,
    );
    this.element.style.setProperty("--stops", String(SCALE.length));
    this.#followPointer();
  }

  /** Shows an amount that was chosen or typed. NaN for none. */
  show(sats: number): void {
    this.#stops.forEach((input, index) => (input.checked = SCALE[index] === sats));
    this.#knob.hidden = !(sats > 0);
    if (this.#knob.hidden) return;
    this.#knob.className = `knob ${this.#colorOf(sats)}`;
    this.#knob.style.setProperty("--at", String(positionOf(sats)));
  }

  #colorOf(sats: number): string {
    return (this.#hasColors && AMOUNT_CLASSES.find(([minimum]) => sats >= minimum)?.[1]) || "";
  }

  /** A press alone changes nothing. A click on a stop, or a pull to the side, does. */
  #followPointer(): void {
    const { element } = this;
    let startX: number | undefined;
    let isPulling = false;
    element.addEventListener("pointerdown", (event) => {
      startX = event.isPrimary && event.button === 0 ? event.clientX : undefined;
      isPulling = false;
    });
    element.addEventListener("pointermove", (event) => {
      if (startX === undefined || !event.isPrimary) return;
      // The button was let go outside, before the pull began.
      if (event.buttons === 0) return void (startX = undefined);
      if (!isPulling && Math.abs(event.clientX - startX) < DRAG_PX) return;
      isPulling = true;
      element.setPointerCapture(event.pointerId);
      const { left, width } = element.getBoundingClientRect();
      const index = Math.floor(((event.clientX - left) / width) * SCALE.length);
      const sats = SCALE[Math.min(Math.max(index, 0), SCALE.length - 1)]!;
      if (!this.#stops[SCALE.indexOf(sats)]!.checked) this.#onChoose(sats);
    });
    // The browser cancels the pointer when a finger turns out to scroll.
    for (const type of ["pointerup", "pointercancel"]) {
      element.addEventListener(type, () => {
        startX = undefined;
        // Not at once, because a click may follow.
        setTimeout(() => (isPulling = false));
      });
    }
    element.addEventListener(
      "click",
      (event) => {
        // Where the pull ended is not another choice. Keys click too, but without a count.
        if (isPulling && event.detail > 0) event.preventDefault();
      },
      { capture: true },
    );
  }
}
