import { formatNumber, h, parseNumber, unitOf } from "../dom.ts";

/** The large number on the card, which can be typed over. */
export class AmountInput {
  readonly #onChange: () => void;
  readonly #copy = h("span", {});
  readonly #unit = h("small", {}, "sats");
  readonly input = h("input", {
    type: "text",
    name: "amount",
    inputMode: "numeric",
    autocomplete: "off",
    // Enough for more sats than any wallet takes.
    maxLength: 14,
  });
  readonly element: HTMLElement;

  constructor(label: string, onChange: () => void) {
    this.#onChange = onChange;
    const { input } = this;
    input.setAttribute("aria-label", label);
    this.#copy.setAttribute("aria-hidden", "true");
    this.element = h("label", { class: "sats" }, h("span", { class: "typed" }, this.#copy, input), this.#unit);
    input.addEventListener("input", (event) => {
      // An input method for Japanese is still at work on the digits.
      if (!(event as InputEvent).isComposing) this.#group();
      this.#fit();
      onChange();
    });
    input.addEventListener("compositionend", () => {
      this.#group();
      this.#fit();
      onChange();
    });
  }

  get sats(): number {
    return parseNumber(this.input.value);
  }

  set sats(sats: number) {
    this.input.value = formatNumber(sats);
    this.#fit();
    this.#onChange();
  }

  /** Puts the separators in, and keeps the cursor behind the same digit. */
  #group(): void {
    const { input } = this;
    const { sats } = this;
    if (Number.isNaN(sats)) return;
    const digitsAfter = (input.value.slice(input.selectionEnd ?? input.value.length).normalize("NFKC").match(/\d/g) ?? []).length;
    const grouped = formatNumber(sats);
    if (grouped === input.value) return;
    let cursor = grouped.length;
    for (let left = digitsAfter; left > 0 && cursor > 0; cursor--) if (/\d/.test(grouped[cursor - 1]!)) left--;
    input.value = grouped;
    input.setSelectionRange(cursor, cursor);
  }

  #fit(): void {
    this.#copy.textContent = this.input.value;
    this.#unit.textContent = unitOf(this.sats);
    this.element.classList.toggle("is-long", this.input.value.length > 7);
  }
}
