import { npubEncode } from "nostr-tools/nip19";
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
  /** The logged-in account or host-supplied signer, if any. */
  account(): { pubkey?: string } | undefined;
  /** Whether window.nostr (NIP-07) may be queried and shown. */
  allowExtension: boolean;
  /** Shows the screens of the login. Resolves when the person is done with them. */
  logIn?(): Promise<void>;
}

/** What the button does: asks the extension, shows the ways to log in, or changes the account. */
type Action = "showName" | "logIn" | "change";

/** By then, the person can press the button again. An answer that comes later still counts. */
const ANSWER_MS = 30_000;

/** The account of the visitor's extension, once they have shown it. Forgotten with the page. */
let known: string | undefined;

/**
 * Who the Zap will be from, as the list will show it: whoever is logged in to the page, or else the
 * account of the extension. The extension is only asked for it when the person presses the button
 * here, because most extensions then ask them something. Without an extension, the same button leads
 * to the login.
 */
export class SenderLine {
  readonly #options: SenderLineOptions;
  readonly #picture = avatar(36);
  /** Takes the focus once the name is there, so that screen readers say it. */
  readonly #name = h("b", { class: "sender-name", tabIndex: -1 });
  readonly #hint = h("span", { class: "sender-hint" });
  readonly #button = h("button", { type: "button", class: "show-me", onclick: () => void this.#press() });
  readonly element: HTMLElement;

  #isAnonymous = true;
  #canAsk = false;
  #isBusy = false;
  /** What the button last tried, and couldn't do. */
  #failed: Action | undefined;
  #pubkey: string | undefined;
  #isLoading = false;
  #unwatch: (() => void) | undefined;
  #shownPicture: string | undefined;

  constructor(options: SenderLineOptions) {
    this.#options = options;
    this.element = h("div", { class: "you" }, this.#picture, h("div", { class: "sender" }, this.#name, this.#hint), this.#button);
    options.signal.addEventListener("abort", () => this.#unwatch?.());
    this.#render();
  }

  update(isAnonymous: boolean): void {
    const account = this.#options.account();
    const pubkey = account ? account.pubkey : this.#options.allowExtension ? known : undefined;
    const canAsk = this.#options.allowExtension && Boolean(window.nostr?.getPublicKey);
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
    void profiles.load(pubkey, relays, { fast: true, preferRelays: relays.length > 0 }).then(() => {
      if (pubkey !== this.#pubkey) return;
      this.#isLoading = false;
      this.#render();
    });
  }

  /** Nobody is named if the person chose that, though they could sign. */
  get #action(): Action | undefined {
    const canSign = this.#canAsk || Boolean(this.#options.account());
    if (this.#isAnonymous && canSign) return undefined;
    if (this.#pubkey) return this.#options.logIn ? "change" : undefined;
    if (this.#canAsk) return "showName";
    return this.#options.logIn ? "logIn" : undefined;
  }

  async #press(): Promise<void> {
    const action = this.#action;
    if (this.#isBusy || !action) return;
    this.#setBusy(true);
    try {
      await (action === "showName" ? this.#ask() : this.#options.logIn!());
      this.#failed = undefined;
    } catch {
      // Declined, or there is no key in it, or the login couldn't be loaded. The form works as before.
      this.#failed = action;
    }
    this.#setBusy(false);
    this.#render();
  }

  async #ask(): Promise<void> {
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
    await Promise.race([answer(), tooLate]);
  }

  /** The button isn't switched off, because then it would lose the focus. */
  #setBusy(isBusy: boolean): void {
    this.#isBusy = isBusy;
    this.#button.setAttribute("aria-disabled", String(isBusy));
  }

  #render(): void {
    const { text, profiles } = this.#options;
    const pubkey = this.#isAnonymous ? undefined : this.#pubkey;
    const profile = pubkey ? profiles.get(pubkey) : undefined;
    const isLoading = pubkey !== undefined && !profile && this.#isLoading;
    const action = this.#action;

    const nobody = this.#isAnonymous ? text.anonymousSender : text.you;
    this.#name.textContent = isLoading ? "..." : pubkey ? (profile?.name ?? text.nameless) : nobody;
    this.#name.title = profile?.name ?? "";
    this.#name.classList.toggle("skeleton", isLoading);
    // The list also shows the account of somebody without a name.
    this.#hint.textContent = pubkey && !profile?.name ? shorten(npubEncode(pubkey)) : action === "showName" ? text.extensionAccount : text.preview;
    // The words of that button take the room.
    const isNobody = action === "logIn";
    this.#hint.hidden = isNobody;
    this.element.classList.toggle("is-nobody", isNobody);
    this.#button.hidden = !action;
    const hasFailed = action !== undefined && action === this.#failed;
    this.#button.textContent = !action ? "" : hasFailed ? text.retry : text[action];
    if (action === "change" && !hasFailed) this.#button.setAttribute("aria-label", text.changeAccount);
    else this.#button.removeAttribute("aria-label");
    if (profile?.picture === this.#shownPicture) return;
    this.#shownPicture = profile?.picture;
    setAvatar(this.#picture, profile?.picture);
  }
}
