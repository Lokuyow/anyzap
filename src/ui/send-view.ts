import { MAX_COMMENT_LENGTH, PRESET_AMOUNTS } from "../config.ts";
import { formatNumber, h } from "../dom.ts";
import type { ZapProvider } from "../lnurl.ts";
import type { Profile } from "../profiles.ts";
import type { Doubt } from "../recipient.ts";
import type { Text } from "../text.ts";
import { avatar, setAvatar } from "./avatar.ts";

export interface SendRequest {
  msats: number;
  comment: string;
  anonymous: boolean;
}

/** The form for a new Zap. */
export class SendView {
  readonly #picture = avatar(56);
  readonly #name = h("a", { class: "recipient-name skeleton", target: "_blank", rel: "noopener noreferrer" }, "...");
  readonly #address = h("div", { class: "recipient-address" });
  readonly #presets = PRESET_AMOUNTS.map((sats) =>
    h("button", { type: "button", class: "preset", onclick: () => this.#setAmount(sats) }, formatNumber(sats)),
  );
  readonly #amount = h("input", {
    type: "number",
    name: "amount",
    min: "1",
    step: "1",
    inputMode: "numeric",
  });
  readonly #comment = h("input", { type: "text", name: "comment", autocomplete: "off", maxLength: MAX_COMMENT_LENGTH });
  readonly #anonymous = h("input", { type: "checkbox", name: "anonymous" });
  readonly #anonymousLabel = h("label", { class: "anonymous" }, this.#anonymous);
  /** Says what everyone will see, before the Zap is sent. */
  readonly #publicNote = h("p", { role: "status" });
  readonly #splitNote = h("p", { class: "note", hidden: true });
  readonly #confirm = h("input", { type: "checkbox", name: "confirm" });
  readonly #consent = h("div", { class: "consent", hidden: true });
  readonly #doubtNote = h("p", { class: "note", hidden: true });
  #doubt: Doubt | undefined;
  /** Whether it is still being checked who the recipient is. */
  #isChecking = false;
  readonly #error = h("p", { class: "error", role: "alert" });
  readonly #submit = h("button", { type: "submit", class: "primary-button", disabled: true });
  readonly #text: Text;
  #provider: ZapProvider | undefined;
  #busy = false;
  #canSign = false;
  /** Something was entered, so what the form says about the name may have been read. */
  #touched = false;

  readonly element: HTMLFormElement;

  constructor(text: Text, anonymous: boolean, onSubmit: (request: SendRequest) => Promise<void>) {
    this.#text = text;
    for (const [input, label] of [[this.#amount, text.amount], [this.#comment, text.comment]] as const) {
      input.placeholder = label;
      input.setAttribute("aria-label", label);
    }
    this.#anonymousLabel.append(text.anonymous);
    this.#anonymous.checked = anonymous;
    this.#amount.addEventListener("input", () => this.#update());
    this.#anonymous.addEventListener("change", () => this.#update());
    this.#confirm.addEventListener("change", () => this.#update());
    this.element = h(
      "form",
      { class: "send-view", noValidate: true },
      h("div", { class: "recipient" }, this.#picture, h("div", {}, this.#name, this.#address)),
      this.#consent,
      this.#doubtNote,
      h("div", { class: "presets" }, ...this.#presets),
      this.#amount,
      this.#comment,
      h("div", { class: "public" }, this.#publicNote, this.#anonymousLabel),
      this.#splitNote,
      this.#error,
      this.#submit,
    );
    this.element.addEventListener("input", () => (this.#touched = true));
    this.element.addEventListener("submit", (event) => {
      event.preventDefault();
      const request = this.#read();
      if (!request || this.#busy) return;
      this.#busy = true;
      this.#error.textContent = "";
      this.#update();
      void onSubmit(request).finally(() => {
        this.#busy = false;
        this.#update();
      });
    });
    this.#anonymousLabel.hidden = true;
    this.#update();
    this.refresh();
  }

  /**
   * Looks for an extension that can sign. It can appear after the form has opened, and by then the
   * form may have promised to be anonymous. The person has to break that promise themselves.
   */
  refresh(): void {
    const canSign = Boolean(window.nostr);
    if (canSign === this.#canSign || this.#busy) return;
    this.#canSign = canSign;
    if (canSign && this.#touched) this.#anonymous.checked = true;
    this.#anonymousLabel.hidden = !canSign;
    this.#update();
  }

  /** Empties the form after a payment, so that the same Zap isn't sent twice by accident. */
  reset(): void {
    this.#amount.value = "";
    this.#comment.value = "";
    this.#touched = false;
    this.#update();
  }

  setProfile(profile: Profile, npub: string): void {
    // Anyone can call themselves anything, so lead to the account itself.
    this.#name.href = `https://njump.me/${npub}`;
    this.#name.classList.remove("skeleton");
    this.#name.textContent = profile.name ?? this.#text.nameless;
    this.#name.title = profile.name ?? "";
    setAvatar(this.#picture, profile.picture);
  }

  setProvider(provider: ZapProvider | undefined): void {
    this.#provider = provider;
    // Show where the money goes.
    this.#address.textContent = provider?.label ?? "";
    if (provider) this.#error.textContent = "";
    this.#update();
  }

  /** Says that the author asked to split Zaps, before the person sends one. */
  showSplit(count: number): void {
    this.#splitNote.textContent = this.#text.split(count);
    this.#splitNote.hidden = false;
  }

  /** Nothing can be sent until `setDoubt` is called. */
  awaitCheck(): void {
    this.#isChecking = true;
    this.#update();
  }

  /** Says why the money may go to somebody else than expected. Where that can deceive, the sender has to agree first. */
  setDoubt(doubt: Doubt | undefined): void {
    const { doubts, confirmContact } = this.#text;
    this.#isChecking = false;
    // They agreed to what was said before.
    if (doubt !== this.#doubt) this.#confirm.checked = false;
    this.#doubt = doubt;
    const isNote = doubt === "chosen";
    this.#doubtNote.hidden = !isNote;
    this.#doubtNote.textContent = isNote ? doubts.chosen : "";
    this.#consent.hidden = !doubt || isNote;
    if (doubt && !isNote) {
      const label = h("label", { class: "anonymous" }, this.#confirm, confirmContact);
      this.#consent.replaceChildren(h("p", {}, doubts[doubt]), label);
    }
    this.#update();
  }

  /** Puts the cursor in the amount, except where that would open an on-screen keyboard. */
  focus(): boolean {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return false;
    this.#amount.focus();
    return true;
  }

  showError(message: string): void {
    this.#name.classList.remove("skeleton");
    if (this.#name.textContent === "...") this.#name.textContent = "";
    this.#error.textContent = message;
  }

  /** Something that failed is being tried again. */
  clearError(): void {
    this.#error.textContent = "";
  }

  #setAmount(sats: number): void {
    this.#touched = true;
    this.#amount.value = String(sats);
    this.#update();
  }

  #read(): SendRequest | undefined {
    const sats = this.#amount.valueAsNumber;
    const { minMsats, maxMsats } = this.#provider ?? { minMsats: 1000, maxMsats: Infinity };
    if (!Number.isInteger(sats) || !Number.isSafeInteger(sats * 1000) || sats < 1) {
      this.showError(this.#text.wholeSats);
      return undefined;
    }
    if (sats * 1000 < minMsats || sats * 1000 > maxMsats) {
      const min = formatNumber(Math.ceil(minMsats / 1000));
      const max = formatNumber(Math.floor(maxMsats / 1000));
      this.showError(this.#text.range(min, max));
      return undefined;
    }
    return {
      msats: sats * 1000,
      comment: this.#comment.value.trim(),
      anonymous: this.#isAnonymous,
    };
  }

  get #isAnonymous(): boolean {
    return !this.#canSign || this.#anonymous.checked;
  }

  #update(): void {
    const sats = this.#amount.valueAsNumber;
    this.#presets.forEach((button, index) => {
      button.setAttribute("aria-pressed", String(PRESET_AMOUNTS[index] === sats));
    });
    const isUnconfirmed = !this.#consent.hidden && !this.#confirm.checked;
    this.#submit.disabled = this.#busy || !this.#provider || this.#isChecking || isUnconfirmed;
    this.#submit.classList.toggle("busy", this.#busy);
    const { gettingInvoice, checkingRecipient, zapAmount, zap, publicNamed, publicAnonymous, noExtension } = this.#text;
    const note = this.#isAnonymous ? publicAnonymous : publicNamed;
    this.#publicNote.textContent = this.#canSign ? note : `${noExtension} ${note}`;
    const action = sats > 0 ? zapAmount(formatNumber(sats)) : zap;
    const isWaiting = this.#isChecking && this.#provider !== undefined;
    this.#submit.textContent = this.#busy ? gettingInvoice : isWaiting ? checkingRecipient : action;
  }
}
