export type ZapDialogView = "list" | "send";

export interface ZapDialogOptions {
  /**
   * What to zap and view: an npub, nprofile, note, nevent or naddr, the https address of a web
   * page, or the wss address of a relay. A page has no owner on Nostr, so it also needs `to`.
   */
  target: string;
  /**
   * The npub of who receives the Zap. By default the account itself, the author of the event, or
   * the contact of the relay.
   */
  to?: string;
  /**
   * The only relays that Zap receipts are read from and that new receipts are requested on. By
   * default the relays that the recipient reads from (NIP-65) and a few usual ones.
   */
  relays?: string[];
  /** Heading of the dialog. By default the shortened target. */
  heading?: string;
  /** The view that opens first. Default: "list". */
  view?: ZapDialogView;
  /** Color the list by amount. Default: true. */
  amountColors?: boolean;
  /** Start with "Zap anonymously" ticked. Default: false. */
  anonymous?: boolean;
  /** "en" or "ja". By default the visitor's language, or English. */
  lang?: string;
  /** Color of the Zap button and of the main buttons in the dialog, as #rgb or #rrggbb. */
  color?: string;
  /**
   * The look. By default that of the place where the button is, told from the color of the text
   * there, or that of the page if there is no button.
   */
  theme?: "light" | "dark";
}

export interface ZapDialogHandle {
  close(): void;
}

/** The <any-zap> element, which shows the received Zaps and a Zap button. */
export interface AnyZapElement extends HTMLElement {
  /** Opens the dialog, as a click on the element does. */
  open(view?: ZapDialogView): ZapDialogHandle | undefined;
}

declare global {
  interface HTMLElementTagNameMap {
    "any-zap": AnyZapElement;
  }
}
