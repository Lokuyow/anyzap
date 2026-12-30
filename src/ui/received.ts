import type { PageResult } from "../feed.ts";
import type { ZapReceipt } from "../zap.ts";

/** What <any-zap> knows about the received Zaps. */
export interface Received {
  /** Those from the recipient's current wallet provider, newest first. */
  verified: ZapReceipt[];
  /** There are others, which only the dialog shows. */
  hasUnverified: boolean;
  /** "loading" while a page is on its way. */
  state: PageResult | "loading" | "failed";
  /** Why it failed. */
  failure: string;
}

/** A way to show them in the page. */
export interface ReceivedView {
  readonly element: HTMLElement;
  /** How many Zaps it has room for at the moment. */
  readonly limit: number;
  update(received: Received): void;
}

/** Whether these are the receipts with these ids, in this order. Then a view has nothing to redraw. */
export const areShown = (receipts: ZapReceipt[], ids: string[]): boolean =>
  receipts.length === ids.length && receipts.every(({ id }, index) => id === ids[index]);
