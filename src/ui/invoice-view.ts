import { amountClasses, DEFAULT_WALLET, WALLETS } from "../config.ts";
import { formatNumber, h } from "../dom.ts";
import type { Text } from "../text.ts";
import { qrCode } from "./qr.ts";

const WALLET_KEY = "anyzap.wallet";

export interface Invoice {
  bolt11: string;
  msats: number;
  /** The recipient's Lightning address. */
  payee: string;
}

/** Shows an invoice to pay with any wallet. */
export class InvoiceView {
  readonly #amount = h("span", { class: "number" });
  readonly #payee = h("div", { class: "payee" });
  readonly #due = h("div", {}, this.#payee, h("div", { class: "amount" }, this.#amount, h("small", {}, " sats")));
  readonly #qr = h("div", { class: "qr", onclick: () => this.#copy() });
  readonly #copyButton = h("button", { type: "button", class: "secondary-button", onclick: () => this.#copy() });
  readonly #browserWallet = h("button", {
    type: "button",
    class: "secondary-button",
    onclick: () => this.#payInBrowser(),
  });
  readonly #wallet = h("select", { name: "wallet" });
  readonly #open = h("a", { class: "zap-button" });
  /** Takes the place of the link when the default wallet is the one in the browser. */
  readonly #openInBrowser = h("button", { type: "button", class: "zap-button", onclick: () => this.#payInBrowser() });
  readonly #status = h("p", { class: "status", role: "status" });
  readonly #text: Text;
  readonly #amountColors: boolean;
  readonly #onPaid: () => void;
  #invoice: Invoice | undefined;
  #isAsking = false;

  readonly element = h(
    "div",
    { class: "invoice-view" },
    this.#due,
    this.#qr,
    this.#status,
    h("div", { class: "pay-row" }, this.#wallet, this.#open, this.#openInBrowser),
    this.#copyButton,
    this.#browserWallet,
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
    this.#openInBrowser.textContent = text.openWallet;

    const wallets = [[text.defaultWallet, DEFAULT_WALLET] as const, ...WALLETS];
    this.#wallet.append(...wallets.map(([name, prefix]) => h("option", { value: prefix }, name)));
    this.#wallet.setAttribute("aria-label", text.wallet);
    const saved = readSetting(WALLET_KEY);
    if (wallets.some(([, prefix]) => prefix === saved)) this.#wallet.value = saved!;
    this.#wallet.addEventListener("change", () => this.#updateButtons());
    for (const button of [this.#open, this.#openInBrowser]) {
      button.addEventListener("click", () => saveSetting(WALLET_KEY, this.#wallet.value));
    }
    // The browser wallet may have started since the invoice was shown.
    this.#open.addEventListener("pointerenter", () => this.#updateButtons());
    this.#open.addEventListener("focus", () => {
      this.#updateButtons();
      if (this.#open.hidden) this.#openInBrowser.focus();
    });
  }

  show(invoice: Invoice): void {
    this.#invoice = invoice;
    const sats = invoice.msats / 1000;
    this.#amount.textContent = formatNumber(sats);
    this.#due.className = ["card due", ...amountClasses(sats, this.#amountColors)].join(" ");
    this.#payee.textContent = this.#text.payTo(invoice.payee);
    this.#qr.replaceChildren(qrCode(`lightning:${invoice.bolt11}`.toUpperCase()));
    this.#copyButton.textContent = this.#text.copy;
    this.#status.textContent = this.#text.waiting;
    this.#updateButtons();
    // The person has just pressed "Zap", so ask the browser wallet straight away.
    if (window.webln) void this.#payInBrowser();
  }

  /** Forgets the invoice, so that a browser wallet that is still starting up doesn't pay it. */
  clear(): void {
    this.#invoice = undefined;
  }

  /**
   * Browser wallets such as Alby also pay when a "lightning:" link is clicked. Together with our own
   * request that would be two payments of one invoice, so with a browser wallet there is no such link.
   */
  #updateButtons(): void {
    const hasBrowserWallet = Boolean(window.webln);
    const isDefault = this.#wallet.value === DEFAULT_WALLET;
    this.#open.hidden = hasBrowserWallet && isDefault;
    this.#openInBrowser.hidden = !this.#open.hidden;
    this.#browserWallet.hidden = !hasBrowserWallet || isDefault;
    this.#open.href = this.#wallet.value + (this.#invoice?.bolt11 ?? "");
  }

  async #copy(): Promise<void> {
    if (!this.#invoice) return;
    try {
      await navigator.clipboard.writeText(this.#invoice.bolt11);
      this.#copyButton.textContent = this.#text.copied;
    } catch {
      this.#copyButton.textContent = this.#text.copyFailed;
    }
    setTimeout(() => (this.#copyButton.textContent = this.#text.copy), 2000);
  }

  async #payInBrowser(): Promise<void> {
    const { webln } = window;
    const invoice = this.#invoice;
    if (!webln || !invoice || this.#isAsking) return;
    this.#setAsking(true);
    this.#status.textContent = this.#text.waiting;
    try {
      await webln.enable();
      if (invoice !== this.#invoice) return;
      await webln.sendPayment(invoice.bolt11);
      if (invoice === this.#invoice) this.#onPaid();
    } catch {
      if (invoice === this.#invoice) {
        this.#status.textContent = this.#text.browserWalletFailed;
      }
    } finally {
      this.#setAsking(false);
    }
  }

  /** One request at a time: a second one for the same invoice would fail, or pay it twice. */
  #setAsking(isAsking: boolean): void {
    this.#isAsking = isAsking;
    this.#openInBrowser.disabled = isAsking;
    this.#browserWallet.disabled = isAsking;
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
