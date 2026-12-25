import { npubEncode } from "nostr-tools/nip19";
import { currentAccount } from "../account.ts";
import { h } from "../dom.ts";
import type { ProfileStore } from "../profiles.ts";
import { shorten } from "../target.ts";
import type { Text } from "../text.ts";
import { avatar, setAvatar } from "./avatar.ts";

export interface SenderLineOptions {
  text: Text;
  profiles: ProfileStore;
  /** The relays that the page names, if it names any. They are asked for profiles too. */
  relays: string[];
  signal: AbortSignal;
}

/** By then, the person can press the button again. An answer that comes later still counts. */
const ANSWER_MS = 30_000;

/** The account of the visitor's extension, once they have shown it. Forgotten with the page. */
let known: string | undefined;

/**
 * Who the Zap will be from, as the list will show it: whoever is logged in to the page, or else the
 * account of the extension. The extension is only asked for it when the person presses the button
 * here, because most extensions then ask them something.
 */
export class SenderLine {
  readonly #options: SenderLineOptions;
  readonly #picture = avatar(36);
  /** Can take the focus over from the button, which is gone once it has done its work. */
  readonly #name = h("b", { class: "sender-name", tabIndex: -1 });
  readonly #hint = h("span", { class: "sender-hint" });
  readonly #button = h("button", { type: "button", class: "show-me", onclick: () => void this.#ask() });
  readonly element: HTMLElement;

  #isAnonymous = true;
  #canAsk = false;
  #isAsking = false;
  #pubkey: string | undefined;
  #isLoading = false;
  #unwatch: (() => void) | undefined;
  #shownPicture: string | undefined;

  constructor(options: SenderLineOptions) {
    this.#options = options;
    this.#button.textContent = options.text.showName;
    this.element = h("div", { class: "you" }, this.#picture, h("div", { class: "sender" }, this.#name, this.#hint), this.#button);
    options.signal.addEventListener("abort", () => this.#unwatch?.());
    this.#render();
  }

  update(isAnonymous: boolean): void {
    const pubkey = currentAccount()?.pubkey ?? known;
    const canAsk = Boolean(window.nostr?.getPublicKey);
    if (isAnonymous === this.#isAnonymous && canAsk === this.#canAsk && pubkey === this.#pubkey) return;
    this.#isAnonymous = isAnonymous;
    this.#canAsk = canAsk;
    if (pubkey !== this.#pubkey) this.#follow(pubkey);
    this.#render();
  }

  /** Shows the account that the extension gave or signed with. */
  showExtension(pubkey: string): void {
    known = pubkey;
    this.update(this.#isAnonymous);
  }

  #follow(pubkey: string | undefined): void {
    const { profiles, relays, signal } = this.#options;
    this.#pubkey = pubkey;
    this.#unwatch?.();
    this.#unwatch = undefined;
    if (!pubkey || signal.aborted) return;
    this.#isLoading = true;
    this.#unwatch = profiles.watch(pubkey, () => this.#render());
    void profiles.load(pubkey, relays).then(() => {
      if (pubkey !== this.#pubkey) return;
      this.#isLoading = false;
      this.#render();
    });
  }

  async #ask(): Promise<void> {
    if (this.#isAsking) return;
    this.#setAsking(true);
    const answer = async () => {
      const pubkey = await window.nostr!.getPublicKey();
      if (!/^[0-9a-f]{64}$/.test(pubkey)) throw new Error("no public key");
      // A Zap may have been signed meanwhile, which says more.
      if (known) return;
      const hadFocus = (this.#button.getRootNode() as ShadowRoot).activeElement === this.#button;
      this.showExtension(pubkey);
      if (hadFocus) this.#name.focus();
    };
    const tooLate = new Promise<never>((_, reject) => setTimeout(reject, ANSWER_MS));
    try {
      await Promise.race([answer(), tooLate]);
    } catch {
      // Declined, or there is no key in it. The form works as before.
      this.#button.textContent = this.#options.text.retry;
    }
    this.#setAsking(false);
  }

  /** The button isn't switched off, because then it would lose the focus. */
  #setAsking(isAsking: boolean): void {
    this.#isAsking = isAsking;
    this.#button.setAttribute("aria-disabled", String(isAsking));
  }

  #render(): void {
    const { text, profiles } = this.#options;
    const pubkey = this.#isAnonymous ? undefined : this.#pubkey;
    const profile = pubkey ? profiles.get(pubkey) : undefined;
    const isLoading = pubkey !== undefined && !profile && this.#isLoading;
    const canAsk = !this.#isAnonymous && !pubkey && this.#canAsk;

    const nobody = this.#isAnonymous ? text.anonymousSender : text.you;
    this.#name.textContent = isLoading ? "..." : pubkey ? (profile?.name ?? text.nameless) : nobody;
    this.#name.title = profile?.name ?? "";
    this.#name.classList.toggle("skeleton", isLoading);
    // The list also shows the account of somebody without a name.
    this.#hint.textContent = pubkey && !profile?.name ? shorten(npubEncode(pubkey)) : canAsk ? text.extensionAccount : text.preview;
    this.#button.hidden = !canAsk;
    if (profile?.picture === this.#shownPicture) return;
    this.#shownPicture = profile?.picture;
    setAvatar(this.#picture, profile?.picture);
  }
}
