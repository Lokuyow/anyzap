import { npubEncode } from "nostr-tools/nip19";
import { currentAccount, watchAccount } from "../account.ts";
import { h } from "../dom.ts";
import { parseNpub } from "../target.ts";
import { lookUpName, recognize, type Reading } from "./recognize.ts";
import type { SiteText } from "./text.ts";

const TYPING_PAUSE_MS = 300;
/** Extensions can add window.nostr a moment after the page has loaded. */
const EXTENSION_CHECKS_MS = [0, 300, 1000, 3000];

interface FieldOptions {
  text: SiteText;
  label: string;
  placeholder: string;
  /** Take only accounts, and give them as an npub. */
  accountsOnly?: boolean;
  onRead(reading: Reading | undefined): void;
}

/** An input for anything that can be pasted, which says what it understood. */
export class IdField {
  readonly #options: FieldOptions;
  readonly #input: HTMLInputElement;
  readonly #mine: HTMLButtonElement;
  readonly #need = h("span", { class: "need", hidden: true });
  readonly #message = h("span");
  readonly #switch = h("button", { type: "button", class: "link-button", hidden: true });
  readonly element: HTMLElement;
  #timer: ReturnType<typeof setTimeout> | undefined;
  #lookup: AbortController | undefined;

  constructor(options: FieldOptions) {
    this.#options = options;
    const { label, placeholder } = options;
    this.#input = h("input", {
      type: "text",
      placeholder,
      autocomplete: "off",
      autocapitalize: "off",
      spellcheck: false,
    });
    this.#mine = h("button", { type: "button", hidden: true, onclick: () => this.#useMine() });
    this.element = h(
      "div",
      { class: "field" },
      h("label", {}, h("span", { class: "field-label" }, label, this.#need), this.#input),
      this.#mine,
      h("p", { class: "status", role: "status" }, this.#message, " ", this.#switch),
    );

    this.#input.addEventListener("input", () => {
      clearTimeout(this.#timer);
      this.#timer = setTimeout(() => this.#read(), TYPING_PAUSE_MS);
    });
    this.#offerMine();
    watchAccount(() => this.#offerMine());
    for (const delay of EXTENSION_CHECKS_MS) setTimeout(() => this.#offerMine(), delay);
  }

  #offerMine(): void {
    const { mine, myAccount } = this.#options.text;
    const account = currentAccount();
    this.#mine.textContent = account ? myAccount : mine;
    this.#mine.hidden = !account && !window.nostr?.getPublicKey;
  }

  /** Says next to the label whether this has to be filled in. */
  setNeed(isNeeded: boolean | undefined): void {
    const { needed, optional } = this.#options.text;
    this.#need.hidden = isNeeded === undefined;
    this.#need.textContent = isNeeded ? needed : optional;
    this.#need.classList.toggle("is-needed", isNeeded === true);
    this.#input.setAttribute("aria-required", String(isNeeded === true));
  }

  get value(): string {
    return this.#input.value;
  }

  set(id: string): void {
    this.#input.value = id;
    this.#read();
  }

  async #useMine(): Promise<void> {
    try {
      this.set(npubEncode(currentAccount()?.pubkey ?? (await window.nostr!.getPublicKey())));
    } catch {
      this.#say(this.#options.text.noKey, "bad");
    }
  }

  #say(message: string, tone: "" | "good" | "bad" = ""): void {
    this.#message.textContent = message;
    this.#message.className = tone;
    this.#switch.hidden = true;
  }

  #read(): void {
    clearTimeout(this.#timer);
    this.#lookup?.abort();
    const { text, accountsOnly, onRead } = this.#options;
    if (!this.#input.value.trim()) {
      this.#say("");
      onRead(undefined);
      return;
    }

    const result = recognize(this.#input.value);
    if (result === "secret") {
      this.#input.value = "";
      this.#say(text.secret, "bad");
      onRead(undefined);
    } else if (result === "unknown") {
      this.#say(accountsOnly ? text.notAccount : text.unknown, "bad");
      onRead(undefined);
    } else if ("name" in result) {
      void this.#lookUp(result.name, result.domain);
    } else {
      this.#accept(result, result.other);
    }
  }

  async #lookUp(name: string, domain: string): Promise<void> {
    const { text, onRead } = this.#options;
    const { signal } = (this.#lookup = new AbortController());
    this.#say(text.looking);
    onRead(undefined);
    const pubkey = await lookUpName(name, domain, signal);
    if (signal.aborted) return;
    if (pubkey) this.#accept({ id: npubEncode(pubkey), type: "profile" });
    else this.#say(text.nameNotFound, "bad");
  }

  #accept(reading: Reading, other?: Reading): void {
    const { text, accountsOnly, onRead } = this.#options;
    if (accountsOnly) {
      if (reading.type !== "profile") {
        this.#say(text.notAccount, "bad");
        onRead(undefined);
        return;
      }
      this.#say("");
      onRead({ ...reading, id: npubEncode(parseNpub(reading.id)) });
      return;
    }
    this.#say(text.recognized[reading.type], "good");
    if (other) {
      this.#switch.textContent = text.readAs[other.type];
      this.#switch.onclick = () => this.#accept(other, reading);
      this.#switch.hidden = false;
    }
    onRead(reading);
  }
}
