import { currentAccount, watchAccount } from "../account.ts";
import { h } from "../dom.ts";
import { sharedLogin } from "../login.ts";
import { sharedStores } from "../shared.ts";
import type { Language } from "../text.ts";
import { avatar, setAvatar } from "../ui/avatar.ts";
import { siteText } from "./text.ts";

/** The button for the login in the bar of this site. The form of a Zap has the same login. */
export class LoginButton {
  readonly #login = sharedLogin();
  readonly #picture = avatar(32);
  readonly element = h("button", { type: "button", class: "login", onclick: () => void this.#press() });
  #language: Language;
  #name = "";
  #hasFailed = false;
  #unwatch: (() => void) | undefined;

  constructor(language: Language) {
    this.#language = language;
    watchAccount(() => this.#follow());
    this.#follow();
  }

  set language(language: Language) {
    this.#language = language;
    this.#render();
  }

  async #press(): Promise<void> {
    if (this.element.getAttribute("aria-busy") === "true") return;
    this.element.setAttribute("aria-busy", "true");
    this.#login.look = { language: this.#language, theme: "light" };
    try {
      await this.#login.open();
      this.#hasFailed = false;
    } catch {
      this.#hasFailed = true;
    }
    this.element.removeAttribute("aria-busy");
    this.#render();
  }

  #follow(): void {
    this.#unwatch?.();
    this.#unwatch = undefined;
    this.#name = "";
    setAvatar(this.#picture, undefined);
    const pubkey = currentAccount()?.pubkey;
    if (pubkey) {
      const { profiles } = sharedStores();
      this.#unwatch = profiles.watch(pubkey, ({ name, picture }) => {
        this.#name = name ?? "";
        setAvatar(this.#picture, picture);
        this.#render();
      });
      void profiles.load(pubkey, [], { fast: true });
    }
    this.#render();
  }

  #render(): void {
    const { login, account, retryLogin } = siteText(this.#language);
    const isLoggedIn = currentAccount() !== undefined;
    this.element.classList.toggle("has-picture", isLoggedIn);
    if (isLoggedIn) this.element.setAttribute("aria-label", account(this.#name));
    else this.element.removeAttribute("aria-label");
    this.element.title = isLoggedIn ? account(this.#name) : "";
    this.element.replaceChildren(isLoggedIn ? this.#picture : this.#hasFailed ? retryLogin : login);
  }
}
