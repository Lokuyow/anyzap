export type ZapDialogView = "list" | "send";

export interface SignedEvent {
  id: string;
  pubkey: string;
  created_at: number;
  kind: number;
  tags: string[][];
  content: string;
  sig: string;
}

export type UnsignedEvent = Pick<SignedEvent, "kind" | "created_at" | "tags" | "content">;

export interface ZapSigner {
  /** Hex public key of the signer, if already known. */
  pubkey?: string;
  /** Called once when the dialog opens if `pubkey` is omitted. */
  getPublicKey?(): Promise<string>;
  /** Signs the Zap request (kind 9734). */
  signEvent(event: UnsignedEvent): Promise<SignedEvent>;
}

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
  /** Heading of the received Zaps. By default "Received Zaps". */
  heading?: string;
  /** The view that opens first. Default: "send". */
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
  /**
   * Signer for Zap requests from the host app. Overrides both the built-in login and the browser
   * extension (NIP-07), and hides the login/account buttons.
   */
  signer?: ZapSigner;
  /** Show the built-in login (Nosskey / NIP-46) and use any session saved by it. Default: true. */
  login?: boolean;
  /** Pre-fetched signed event for a note, nevent or naddr target. Verified before use. */
  event?: SignedEvent;
  /** Pre-fetched signed kind 0 profile event. Verified before use; relays are still checked for newer ones. */
  profile?: SignedEvent;
}

export interface ZapDialogHandle {
  close(): void;
}

/** The <any-zap> element, which shows the received Zaps and a Zap button. */
export interface AnyZapElement extends HTMLElement {
  /**
   * The signer of the host app, as in `ZapDialogOptions`. Null or undefined for none. A change
   * counts from the next dialog on, and doesn't touch what the element shows.
   */
  signer: ZapSigner | null | undefined;
  /** False keeps the built-in login out, as in `ZapDialogOptions`. The same as the attribute `login`. */
  login: boolean;
  /** Opens the dialog, as a click on the element does. Throws if `signer` is not a signer. */
  open(view?: ZapDialogView): ZapDialogHandle | undefined;
}

declare global {
  interface HTMLElementTagNameMap {
    "any-zap": AnyZapElement;
  }
}
