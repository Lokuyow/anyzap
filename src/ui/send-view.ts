import { amountClasses, FIRST_AMOUNT, MAX_COMMENT_LENGTH } from "../config.ts";
import { formatNumber, h } from "../dom.ts";
import type { ZapProvider } from "../lnurl.ts";
import type { Profile, ProfileStore } from "../profiles.ts";
import type { Doubt } from "../recipient.ts";
import { shorten } from "../target.ts";
import type { Text } from "../text.ts";
import { AmountInput } from "./amount-input.ts";
import { AmountScale } from "./amount-scale.ts";
import { avatar, setAvatar } from "./avatar.ts";
import { bolt } from "./icons.ts";
import { SenderLine } from "./sender-line.ts";

export interface SendRequest {
  msats: number;
  comment: string;
  anonymous: boolean;
}

export interface SendViewOptions {
  text: Text;
  /** Start with "anonymous" ticked. */
  anonymous: boolean;
  amountColors: boolean;
  profiles: ProfileStore;
  relays: string[];
  signal: AbortSignal;
  /** The logged-in account or host-supplied signer, if any. */
  account(): { pubkey?: string } | undefined;
  /** Whether window.nostr (NIP-07) may be queried and used. */
  allowExtension: boolean;
  /** Shows the screens of the login. Resolves when the person is done with them. */
  logIn?(): Promise<void>;
  /** What the form says about its target. */
  about?: HTMLElement;
  onSubmit(request: SendRequest): Promise<void>;
  /** Asked for the received Zaps. Whatever was entered stays. */
  onList(): void;
}

/** The form for a new Zap: the card as it will look in the list, and the means to change it. */
export class SendView {
  readonly #options: SendViewOptions;
  readonly #text: Text;
  readonly #picture = avatar(40);
  readonly #name = h("a", { class: "recipient-name skeleton", target: "_blank", rel: "noopener noreferrer" }, "...");
  readonly #address = h("div", { class: "recipient-address" });
  /** Who receives the Zap, for the header of the dialog. */
  readonly recipient: HTMLElement;

  readonly #sender: SenderLine;
  readonly #amount: AmountInput;
  readonly #comment = h("textarea", { class: "comment", name: "comment", rows: 2, maxLength: MAX_COMMENT_LENGTH });
  readonly #card: HTMLElement;
  readonly #scale: AmountScale;
  readonly #anonymous = h("input", { type: "checkbox", name: "anonymous" });
  readonly #anonymousLabel = h("label", { class: "check", hidden: true }, this.#anonymous);
  readonly #confirm = h("input", { type: "checkbox", name: "confirm" });
  readonly #consent = h("div", { class: "consent", hidden: true });
  /** Everything that can be changed. */
  readonly #fields: HTMLElement;
  readonly #error = h("p", { class: "error", role: "alert" });
  readonly #action = h("span");
  readonly #submit = h("button", { type: "submit", class: "zap-button wide", disabled: true }, bolt(), this.#action);
  readonly #splitNote = h("p", { hidden: true });
  /** Says what everyone will see, before the Zap is sent. */
  readonly #publicNote = h("p", { role: "status" });

  #doubt: Doubt | undefined;
  /** Whether it is still being checked who the recipient is. */
  #isChecking = false;
  #provider: ZapProvider | undefined;
  #npub: string | undefined;
  #busy = false;
  /** What the button says while something else than the invoice is awaited. */
  #progress: string | undefined;
  #canSign = false;
  /** Something was entered, so what the form says about the name may have been read. */
  #touched = false;

  readonly element: HTMLFormElement;

  constructor(options: SendViewOptions) {
    this.#options = options;
    const text = (this.#text = options.text);
    this.recipient = h(
      "div",
      { class: "recipient" },
      this.#picture,
      h("div", {}, h("small", {}, text.sendTo), this.#name, this.#address),
    );
    this.#amount = new AmountInput(text.amount, () => this.#update());
    this.#scale = new AmountScale(text.pickAmount, options.amountColors, (sats) => {
      this.#touched = true;
      this.#amount.sats = sats;
    });
    this.#comment.placeholder = text.comment;
    this.#comment.setAttribute("aria-label", text.comment);
    this.#sender = new SenderLine({ ...options, logIn: options.logIn ? () => this.#logIn() : undefined });
    this.#card = h(
      "div",
      { class: "card draft" },
      h(
        "div",
        { class: "card-top" },
        this.#sender.element,
        this.#amount.element,
      ),
      this.#comment,
    );
    this.#anonymousLabel.append(text.anonymous);
    this.#anonymous.checked = options.anonymous;
    this.#anonymous.addEventListener("change", () => this.#update());
    this.#confirm.addEventListener("change", () => this.#update());
    this.#comment.addEventListener("input", () => this.#fitComment());
    this.#fields = h("div", { class: "fields" }, this.#card, this.#scale.element, this.#anonymousLabel, this.#consent);
    this.element = h(
      "form",
      { class: "send-view", noValidate: true },
      options.about,
      this.#fields,
      this.#error,
      this.#submit,
      h("button", { type: "button", class: "wide list-button", onclick: () => options.onList() }, text.seeReceived),
      h("div", { class: "fine" }, this.#splitNote, this.#publicNote),
    );
    this.element.addEventListener("input", () => (this.#touched = true));
    this.element.addEventListener("submit", (event) => {
      event.preventDefault();
      void this.#send();
    });
    this.#amount.sats = FIRST_AMOUNT;
    this.refresh();
  }

  async #send(): Promise<void> {
    if (this.#submit.disabled) return;
    const request = this.#read();
    if (!request) return;
    this.#busy = true;
    this.#error.textContent = "";
    this.#update();
    await this.#options.onSubmit(request);
    this.#busy = false;
    this.#progress = undefined;
    this.#update();
    // The button lost the focus when it was switched off.
    if (this.#error.textContent) this.#submit.focus();
  }

  async #logIn(): Promise<void> {
    if (!this.#options.logIn) return;
    const before = this.#options.account()?.pubkey;
    await this.#options.logIn();
    const now = this.#options.account()?.pubkey;
    // Whoever logs in here wants to be named. A tick that was set meanwhile stays, if nobody did.
    if (now && now !== before && !this.#busy) this.#anonymous.checked = false;
    this.refresh();
    this.#update();
  }

  /**
   * Looks for an account or an extension that can sign. It can appear after the form has opened, and
   * by then the form may have promised to be anonymous. The person has to break that promise themselves.
   */
  refresh(): void {
    if (this.#busy) return;
    const canSign = Boolean(this.#options.account() ?? (this.#options.allowExtension && window.nostr));
    if (canSign === this.#canSign) {
      // It may be another account, though.
      this.#sender.update(this.#isAnonymous);
      return;
    }
    this.#canSign = canSign;
    if (canSign && this.#touched) this.#anonymous.checked = true;
    this.#anonymousLabel.hidden = !canSign;
    this.#update();
  }

  showProgress(message: string | undefined): void {
    this.#progress = message;
    this.#update();
  }

  /** Shows the account that the extension signed with, which may be another than the one shown so far. */
  showExtension(pubkey: string): void {
    this.#sender.showExtension(pubkey);
  }

  /** Starts over after a payment, so that the same Zap isn't sent twice by accident. */
  reset(): void {
    this.#amount.sats = FIRST_AMOUNT;
    this.#comment.value = "";
    this.#comment.style.height = "";
    this.#touched = false;
  }

  /** Anyone can call themselves anything, so the name leads to the account itself. */
  setRecipient(npub: string): void {
    this.#npub = npub;
    this.#name.href = `https://njump.me/${npub}`;
  }

  setProfile(profile: Profile): void {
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

  /** Says why the money may go to somebody else than expected. The sender has to agree first. */
  setDoubt(doubt: Doubt | undefined): void {
    const { doubts, confirmContact } = this.#text;
    this.#isChecking = false;
    // They agreed to what was said before.
    if (doubt !== this.#doubt) this.#confirm.checked = false;
    this.#doubt = doubt;
    this.#consent.hidden = !doubt;
    if (doubt) {
      const label = h("label", { class: "check" }, this.#confirm, confirmContact);
      this.#consent.replaceChildren(h("p", {}, doubts[doubt]), label);
    }
    this.#update();
  }

  /** Puts the cursor in the amount, except where that would open an on-screen keyboard. */
  focus(): boolean {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return false;
    this.#amount.input.select();
    this.#amount.input.focus();
    return true;
  }

  showError(message: string): void {
    this.#name.classList.remove("skeleton");
    if (this.#name.textContent === "...") this.#name.textContent = this.#npub ? this.#text.nameless : "";
    // Without a profile or a wallet, this still says who it is.
    if (!this.#provider && this.#npub) this.#address.textContent = shorten(this.#npub);
    this.#error.textContent = message;
  }

  /** Something that failed is being tried again. */
  clearError(): void {
    this.#error.textContent = "";
  }

  #read(): SendRequest | undefined {
    const { sats } = this.#amount;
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

  /** Makes the card as high as the comment, whose size goes by the amount. */
  #fitComment(): void {
    // Nothing can be measured while another view is shown.
    if (this.#comment.clientWidth === 0) return;
    this.#comment.style.height = "auto";
    this.#comment.style.height = `${this.#comment.scrollHeight}px`;
  }

  #update(): void {
    const { sats } = this.#amount;
    this.#scale.show(sats);
    this.#card.className = ["card draft", ...amountClasses(sats, this.#options.amountColors)].join(" ");
    this.#fitComment();
    const isUnconfirmed = !this.#consent.hidden && !this.#confirm.checked;
    this.#submit.disabled = this.#busy || !this.#provider || this.#isChecking || isUnconfirmed;
    this.#submit.classList.toggle("busy", this.#busy);
    // What is on its way can't change any more.
    this.#fields.inert = this.#busy;
    const { gettingInvoice, checkingRecipient, zapAmount, zap, publicNamed, publicAnonymous } = this.#text;
    this.#sender.update(this.#isAnonymous);
    const publicNote = this.#isAnonymous ? publicAnonymous : publicNamed;
    // Screen readers say it again whenever it is set, so leave it alone while the amount is typed.
    if (this.#publicNote.textContent !== publicNote) this.#publicNote.textContent = publicNote;
    const action = sats > 0 ? zapAmount(formatNumber(sats)) : zap;
    const isWaiting = this.#isChecking && this.#provider !== undefined;
    this.#action.textContent = this.#busy ? (this.#progress ?? gettingInvoice) : isWaiting ? checkingRecipient : action;
  }
}
