import type { Keytten } from "keytten";
import { currentAccount, setAccount, type Account } from "../account.ts";
import { h, httpUrl } from "../dom.ts";
import { sharedStores } from "../shared.ts";
import type { Language } from "../text.ts";
import { avatar, setAvatar } from "../ui/avatar.ts";
import { siteText } from "./text.ts";

/** The script next to this one. It has to be read while the script runs for the first time. */
const LIBRARY = new URL("login.js", (document.currentScript as HTMLScriptElement).src).href;
/** Notes that somebody is logged in here, so that nobody else has to load the library. */
const NOTE = "anyzap-login";

/**
 * The login of this site, which nobody needs: it only lets people Zap under their name without an
 * extension. Nothing is loaded or asked until the button is pressed, except for those who logged in
 * before. The published widget has no part of this.
 */
export class Login {
  readonly #picture = avatar(32);
  readonly element = h("button", { type: "button", class: "login", onclick: () => void this.#press() });
  #language: Language;
  #keytten: Promise<Keytten> | undefined;
  /** The language that the screens of the login were made for. */
  #keyttenLanguage: Language | undefined;
  #stop = (): void => {};
  #name = "";
  #failures = 0;
  #hasFailed = false;
  #isRestoring = false;
  #unwatch: (() => void) | undefined;

  constructor(language: Language) {
    this.#language = language;
    if (readNote()) void this.#restore();
    this.#render();
  }

  set language(language: Language) {
    this.#language = language;
    // Signing a Zap can show a screen too, without a press of the button of the login.
    if (this.#keytten) this.#load().catch(() => {});
    this.#render();
  }

  async #restore(): Promise<void> {
    this.#isRestoring = true;
    try {
      const { status } = await (await this.#load()).restore();
      // After a failure, such as an extension that is switched off, the next visit tries again.
      if (status === "signed-out") writeNote(false);
    } catch {
      // The button still works, and tries again.
    }
    this.#isRestoring = false;
    this.#render();
  }

  async #press(): Promise<void> {
    if (this.element.getAttribute("aria-busy") === "true") return;
    this.element.setAttribute("aria-busy", "true");
    try {
      const keytten = await this.#load();
      this.#hasFailed = false;
      this.element.removeAttribute("aria-busy");
      this.#render();
      await keytten.openAccount();
    } catch {
      this.#hasFailed = true;
    }
    this.element.removeAttribute("aria-busy");
    this.#render();
  }

  /** The screens can't change their language, so after a change they are made anew. */
  #load(): Promise<Keytten> {
    if (this.#keytten && this.#keyttenLanguage === this.#language) return this.#keytten;
    const previous = this.#keytten;
    this.#keyttenLanguage = this.#language;
    const next = this.#create(this.#language, previous);
    this.#keytten = next;
    next.catch(() => {
      if (this.#keytten === next) this.#keytten = undefined;
    });
    return next;
  }

  async #create(locale: Language, previous: Promise<Keytten> | undefined): Promise<Keytten> {
    // Some browsers remember that a script couldn't be loaded.
    const url = this.#failures ? `${LIBRARY}?${this.#failures}` : LIBRARY;
    const { createKeytten } = await (import(url) as Promise<typeof import("./login-library.ts")>).catch((error: unknown) => {
      this.#failures++;
      throw error;
    });
    const old = await previous?.catch(() => undefined);
    this.#stop();
    old?.destroy();
    const keytten = createKeytten({
      appName: "anyzap",
      // No way in that hands this page a secret key: other pages of lokuyow.github.io can read what
      // this one saves. With Nosskey, the key stays with nosskey.app, which asks before each signature.
      methods: ["nip07", "nosskey", "nip46"],
      permissions: ["sign_event:9734"],
      storagePrefix: "anyzap:",
      locale,
      theme: "light",
      getProfile: async (pubkey) => {
        const { profiles } = sharedStores();
        await profiles.load(pubkey);
        const { name, picture } = profiles.get(pubkey) ?? {};
        return { name, picture: httpUrl(picture) };
      },
    });
    if (old) await keytten.restore();
    // As keytten.signEvent does it, but with the signal: once that is aborted, Nosskey isn't asked if
    // it was still loading, and a signer app can't show its question any more. A question of Nosskey
    // that is on the screen already stays, and its answer is dropped.
    const signEvent: Account["signEvent"] = async (event, signal) => {
      // Another one may be taking this one's place, after a change of the language.
      const current = await this.#load();
      await current.restore();
      return (await current.core.createAuthService(signal).getEventSigner()).signEvent(event);
    };
    this.#stop = keytten.session.subscribe(({ isAuthenticated, method, pubkey }) => {
      const wasLoggedIn = currentAccount() !== undefined;
      const waiting = () => {
        const { approveInApp, approveInNosskey } = siteText(this.#language);
        return method === "nip46" ? approveInApp : method === "nosskey" ? approveInNosskey : undefined;
      };
      setAccount(isAuthenticated ? { pubkey, waiting, signEvent } : undefined);
      if (isAuthenticated || wasLoggedIn) writeNote(isAuthenticated);
      this.#follow(isAuthenticated ? pubkey : undefined);
    });
    return keytten;
  }

  #follow(pubkey: string | undefined): void {
    this.#unwatch?.();
    this.#unwatch = undefined;
    this.#name = "";
    setAvatar(this.#picture, undefined);
    if (pubkey) {
      const { profiles } = sharedStores();
      this.#unwatch = profiles.watch(pubkey, ({ name, picture }) => {
        this.#name = name ?? "";
        setAvatar(this.#picture, picture);
        this.#render();
      });
      void profiles.load(pubkey);
    }
    this.#render();
  }

  #render(): void {
    const { login, account, retryLogin } = siteText(this.#language);
    const hasPicture = currentAccount() !== undefined || this.#isRestoring;
    this.element.classList.toggle("has-picture", hasPicture);
    if (hasPicture) this.element.setAttribute("aria-label", account(this.#name));
    else this.element.removeAttribute("aria-label");
    this.element.title = hasPicture ? account(this.#name) : "";
    this.element.replaceChildren(hasPicture ? this.#picture : this.#hasFailed ? retryLogin : login);
  }
}

/** Each tab has its own login, and a new tab starts with the last one. */
function readNote(): boolean {
  try {
    return (sessionStorage.getItem(NOTE) ?? localStorage.getItem(NOTE)) === "1";
  } catch {
    return false;
  }
}

function writeNote(isLoggedIn: boolean): void {
  try {
    sessionStorage.setItem(NOTE, isLoggedIn ? "1" : "0");
    if (isLoggedIn) localStorage.setItem(NOTE, "1");
    else localStorage.removeItem(NOTE);
  } catch {
    // Without storage, the login ends with the page.
  }
}
