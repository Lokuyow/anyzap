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
  readonly #open = h("a", { rel: "noopener noreferrer" });
  readonly #walletRow = h("div", { class: "pay-row" }, this.#wallet, this.#open);
  readonly #status = h("p", { class: "status", role: "status" });
  readonly #text: Text;
  readonly #amountColors: boolean;
  readonly #onPaid: () => void;
  #invoice: Invoice | undefined;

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
    this.#invoice = invoice;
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
    this.#browserWallet.disabled = true;
    setTimeout(() => (this.#browserWallet.disabled = false), LATE_BUTTON_MS);
    this.#updateButtons();
  }

  /** Forgets the invoice, so that a browser wallet that is still starting up doesn't pay it. */
  clear(): void {
    this.#invoice = undefined;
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
    // A website opens in a tab of its own, so that this one can still show the receipt.
    this.#open.target = this.#wallet.value.startsWith("https:") ? "_blank" : "";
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

  /**
   * Only when the person presses the button for it. A wallet can have a budget for a site, and then
   * pays without asking them.
   */
  async #payInBrowser(): Promise<void> {
    const { webln } = window;
    const invoice = this.#invoice;
    if (!webln || !invoice) return;
    // One request at a time: a second one for the same invoice would fail, or pay it twice.
    this.#browserWallet.disabled = true;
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
      this.#browserWallet.disabled = false;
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
