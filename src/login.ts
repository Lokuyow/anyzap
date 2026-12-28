import type { Keytten } from "keytten";
import { currentAccount, setAccount, type Account } from "./account.ts";
import { httpUrl } from "./dom.ts";
import { loadLoginLibrary } from "./login-file.ts";
import { sharedStores } from "./shared.ts";
import { textFor, type Language } from "./text.ts";
import type { Theme } from "./theme.ts";

/** Says who is logged in here, so that their name can be shown without loading the library. */
const NOTE = "anyzap-login";
const METHODS = ["nip07", "nosskey", "nip46"] as const;
type Method = (typeof METHODS)[number];

/** What the screens of the login should look like. */
export interface Look {
  language: Language;
  theme: Theme;
}

/**
 * The login, which nobody needs: it only lets people Zap under their name without an extension. The
 * library for it is loaded once somebody presses a button for it. For those who logged in before,
 * that is when they send a Zap or change the account.
 */
export class Login {
  /** Can change at any time. The screens can't, so they are made anew when they are next needed. */
  look: Look = { language: "en", theme: "light" };
  #keytten: Promise<Keytten> | undefined;
  #keyttenLook: Look | undefined;
  #stop = (): void => {};

  constructor() {
    const note = readNote();
    if (note) setAccount(this.#account(note.pubkey, note.method));
  }

  /**
   * Shows the ways to log in, or who is logged in, to log out or change the account. Rejects if the
   * library can't be loaded. Shows nothing any more once the signal is aborted.
   */
  async open(signal?: AbortSignal): Promise<void> {
    const wasKnown = currentAccount() !== undefined;
    const keytten = await this.#load();
    if (signal?.aborted) return;
    // They were logged in, only the note of it was missing.
    if (!wasKnown && currentAccount()) return;
    const close = () => keytten.close();
    signal?.addEventListener("abort", close);
    await keytten.openAccount();
    signal?.removeEventListener("abort", close);
  }

  #load(): Promise<Keytten> {
    const { language, theme } = this.look;
    if (this.#keytten && this.#keyttenLook?.language === language && this.#keyttenLook.theme === theme) return this.#keytten;
    const next = this.#create({ language, theme }, this.#keytten);
    this.#keyttenLook = { language, theme };
    this.#keytten = next;
    next.catch(() => {
      if (this.#keytten === next) this.#keytten = undefined;
    });
    return next;
  }

  async #create({ language, theme }: Look, previous: Promise<Keytten> | undefined): Promise<Keytten> {
    const { createKeytten } = await loadLoginLibrary();
    const old = await previous?.catch(() => undefined);
    this.#stop();
    old?.destroy();
    const keytten = createKeytten({
      appName: "anyzap",
      // No way in that hands the page a secret key: every page of the same host can read what this one
      // saves. With Nosskey, the key stays with nosskey.app, which asks before each signature.
      methods: METHODS,
      permissions: ["sign_event:9734"],
      storagePrefix: "anyzap:",
      locale: language,
      theme,
      colors: { background: "#fff", accent: "#0f0f0f", dark: { background: "#1a1b1e", accent: "#f1f1f2" } },
      getProfile: async (pubkey) => {
        const { profiles } = sharedStores();
        await profiles.load(pubkey, [], { fast: true });
        const { name, picture } = profiles.get(pubkey) ?? {};
        return { name, picture: httpUrl(picture) };
      },
    });
    const { status } = await keytten.restore();
    // It can fail for now, such as while an extension is switched off. The next page tries again.
    let keepsNote = status === "failed";
    this.#stop = keytten.session.subscribe(({ isAuthenticated, method, pubkey }) => {
      const wasKnown = currentAccount() !== undefined;
      const note = isAuthenticated && isMethod(method) ? { pubkey, method } : undefined;
      setAccount(note && this.#account(note.pubkey, note.method));
      if ((note || wasKnown) && !keepsNote) writeNote(note);
      keepsNote = false;
    });
    return keytten;
  }

  #account(pubkey: string, method: Method): Account {
    return {
      pubkey,
      waiting: () => {
        const { approveInApp, approveInNosskey } = textFor(this.look.language);
        return method === "nip46" ? approveInApp : method === "nosskey" ? approveInNosskey : undefined;
      },
      // As keytten.signEvent does it, but with the signal: once that is aborted, Nosskey isn't asked if
      // it was still loading, and a signer app can't show its question any more. A question of Nosskey
      // that is on the screen already stays, and its answer is dropped.
      signEvent: async (event, signal) => {
        const keytten = await this.#load();
        // The note was out of date. Nobody else may sign under the name that was shown.
        if (keytten.session.value.pubkey !== pubkey) throw new Error("no longer logged in");
        return (await keytten.core.createAuthService(signal).getEventSigner()).signEvent(event);
      },
    };
  }
}

let shared: Login | undefined;

/** The one login of the page, made on first use. */
export const sharedLogin = (): Login => (shared ??= new Login());

const isMethod = (value: unknown): value is Method => METHODS.includes(value as Method);

interface Note {
  pubkey: string;
  method: Method;
}

/** Each tab has its own login, and a new tab starts with the last one. */
function readNote(): Note | undefined {
  try {
    const { pubkey, method } = JSON.parse(sessionStorage.getItem(NOTE) ?? localStorage.getItem(NOTE) ?? "{}");
    return /^[0-9a-f]{64}$/.test(pubkey) && isMethod(method) ? { pubkey, method } : undefined;
  } catch {
    return undefined;
  }
}

function writeNote(note: Note | undefined): void {
  const text = JSON.stringify(note ?? {});
  try {
    sessionStorage.setItem(NOTE, text);
    if (note) localStorage.setItem(NOTE, text);
    else localStorage.removeItem(NOTE);
  } catch {
    // Without storage, the login ends with the page.
  }
}
