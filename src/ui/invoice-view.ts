import { amountClasses, DEFAULT_WALLET, WALLETS } from "../config.ts";
import { formatNumber, h, unitOf } from "../dom.ts";
import type { Text } from "../text.ts";
import { qrCode } from "./qr.ts";

const WALLET_KEY = "anyzap.wallet";
/** How long a button that appears where another one was can't be pressed. */
const LATE_BUTTON_MS = 1000;

export interface Invoice {
  bolt11: string;
  msats: number;
  /** The recipient's Lightning address. */
  payee: string;
}

/** Shows an invoice to pay with any wallet. */
export class InvoiceView {
  readonly #amount = h("span", { class: "number" });
  readonly #unit = h("small");
  readonly #payee = h("div", { class: "payee" });
  readonly #due = h("div", {}, this.#payee, h("div", { class: "amount" }, this.#amount, this.#unit));
  readonly #qr = h("div", { class: "qr", onclick: () => this.#copy() });
  readonly #copyButton = h("button", { type: "button", class: "secondary-button", onclick: () => this.#copy() });
  readonly #browserWallet = h("button", { type: "button", class: "zap-button", onclick: () => this.#payInBrowser() });
  readonly #defaultWallet = h("option", { value: DEFAULT_WALLET });
  readonly #wallet = h("select", { name: "wallet" }, this.#defaultWallet);
  readonly #open = h("a");
  readonly #walletRow = h("div", { class: "pay-row" }, this.#wallet, this.#open);
  readonly #status = h("p", { class: "status", role: "status" });
  readonly #text: Text;
  readonly #amountColors: boolean;
  readonly #onPaid: () => void;
  #invoice: Invoice | undefined;
  /** The invoice that the browser wallet is being asked to pay. */
  #asking: Invoice | undefined;
  /** How many payments the browser wallet has been given and hasn't answered yet. */
  #paying = 0;
  /** Runs while the button of the browser wallet has only just appeared. */
  #lateTimer: ReturnType<typeof setTimeout> | undefined;
  /** Runs while the copy button says how copying went. */
  #copyTimer: ReturnType<typeof setTimeout> | undefined;

  readonly element = h(
    "div",
    { class: "invoice-view" },
    this.#due,
    this.#qr,
    this.#status,
    this.#browserWallet,
    this.#walletRow,
    this.#copyButton,
  );

  /** `onPaid` is called when the browser wallet says that the payment went through. */
  constructor(text: Text, amountColors: boolean, onPaid: () => void) {
    this.#text = text;
    this.#amountColors = amountColors;
    this.#onPaid = onPaid;
    // A click on the code copies too, but the button below it is what keyboards and screen readers use.
    this.#qr.setAttribute("aria-hidden", "true");
    this.#browserWallet.textContent = text.browserWallet;
    this.#open.textContent = text.openWallet;

    this.#wallet.append(...WALLETS.map(([name, prefix]) => h("option", { value: prefix }, name)));
    this.#wallet.setAttribute("aria-label", text.wallet);
    const saved = readSetting(WALLET_KEY);
    if (WALLETS.some(([, prefix]) => prefix === saved)) this.#wallet.value = saved!;
    this.#wallet.addEventListener("change", () => this.#updateButtons());
    this.#open.addEventListener("click", () => saveSetting(WALLET_KEY, this.#wallet.value));
    // The browser wallet may have started since the invoice was shown.
    this.#open.addEventListener("pointerenter", () => this.#updateButtons());
    this.#open.addEventListener("focus", () => {
      this.#updateButtons();
      if (this.#open.hidden) this.#browserWallet.focus();
    });
  }

  show(invoice: Invoice): void {
    this.#stopTimers();
    this.#invoice = invoice;
    this.#updatePayable();
    const sats = invoice.msats / 1000;
    this.#amount.textContent = formatNumber(sats);
    this.#unit.textContent = ` ${unitOf(sats)}`;
    this.#due.className = ["card due", ...amountClasses(sats, this.#amountColors)].join(" ");
    this.#payee.textContent = this.#text.payTo(invoice.payee);
    this.#qr.replaceChildren(qrCode(`lightning:${invoice.bolt11}`.toUpperCase()));
    this.#copyButton.textContent = this.#text.copy;
    this.#status.textContent = this.#text.waiting;
    this.#updateButtons();
  }

  /**
   * Looks for a browser wallet that has started since the invoice was shown. Where there is a link to
   * a wallet, the link does that itself before it is pressed.
   */
  refresh(): void {
    if (!this.#invoice || !this.#walletRow.hidden || !this.#browserWallet.hidden || !window.webln) return;
    // Its button pushes the one below away, so a click that was meant for that one must not pay.
    this.#lateTimer = setTimeout(() => {
      this.#lateTimer = undefined;
      this.#updatePayable();
    }, LATE_BUTTON_MS);
    this.#updatePayable();
    this.#updateButtons();
  }

  /** Forgets the invoice, so that a browser wallet that is still starting up doesn't pay it. */
  clear(): void {
    this.#stopTimers();
    this.#invoice = undefined;
  }

  #stopTimers(): void {
    clearTimeout(this.#lateTimer);
    clearTimeout(this.#copyTimer);
    this.#lateTimer = undefined;
    this.#copyTimer = undefined;
  }

  /**
   * One request at a time: a second one for the same invoice would fail, or pay it twice. An earlier
   * invoice counts only once the wallet has its payment, because until then it is never paid.
   */
  #updatePayable(): void {
    const isAsked = this.#asking !== undefined && this.#asking === this.#invoice;
    this.#browserWallet.disabled = isAsked || this.#paying > 0 || this.#lateTimer !== undefined;
  }

  /**
   * Browser wallets such as Alby also pay when a "lightning:" link is clicked. Next to our own button
   * that could be two payments of one invoice, so with a browser wallet there is no such link.
   *
   * The wallets to choose from are for phones, so a computer without a touch screen doesn't offer them.
   * One with a touch screen can't be told from a tablet, and does.
   */
  #updateButtons(): void {
    const hasBrowserWallet = Boolean(window.webln);
    const hasTouch = matchMedia("(any-pointer: coarse)").matches;
    this.#browserWallet.hidden = !hasBrowserWallet;
    this.#walletRow.hidden = !hasTouch;
    // There is always one main button.
    this.#copyButton.className = hasTouch || hasBrowserWallet ? "secondary-button" : "zap-button";
    this.#defaultWallet.textContent = hasBrowserWallet ? this.#text.otherWallet : this.#text.defaultWallet;
    this.#open.hidden = hasBrowserWallet && this.#wallet.value === DEFAULT_WALLET;
    this.#open.className = hasBrowserWallet ? "secondary-button" : "zap-button";
    this.#open.href = this.#wallet.value + (this.#invoice?.bolt11 ?? "");
  }

  async #copy(): Promise<void> {
    const invoice = this.#invoice;
    if (!invoice) return;
    let result: string;
    try {
      await navigator.clipboard.writeText(invoice.bolt11);
      result = this.#text.copied;
    } catch {
      result = this.#text.copyFailed;
    }
    if (invoice !== this.#invoice) return;
    this.#copyButton.textContent = result;
    clearTimeout(this.#copyTimer);
    this.#copyTimer = setTimeout(() => (this.#copyButton.textContent = this.#text.copy), 2000);
  }

  /**
   * Only when the person presses the button for it. A wallet can have a budget for a site, and then
   * pays without asking them.
   */
  async #payInBrowser(): Promise<void> {
    const { webln } = window;
    const invoice = this.#invoice;
    if (!webln || !invoice) return;
    this.#asking = invoice;
    this.#updatePayable();
    this.#status.textContent = this.#text.waiting;
    try {
      await webln.enable();
      if (invoice !== this.#invoice) return;
      this.#paying++;
      try {
        await webln.sendPayment(invoice.bolt11);
      } finally {
        this.#paying--;
      }
      if (invoice === this.#invoice) this.#onPaid();
    } catch {
      if (invoice === this.#invoice) {
        this.#status.textContent = this.#text.browserWalletFailed;
      }
    } finally {
      if (this.#asking === invoice) this.#asking = undefined;
      this.#updatePayable();
    }
  }
}

// Storage throws when the browser blocks it, for example in a third-party frame.
function readSetting(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function saveSetting(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The choice just isn't remembered.
  }
}
