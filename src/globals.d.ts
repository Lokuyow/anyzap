declare module "*.css" {
  const text: string;
  export default text;
}

declare module "*.svg" {
  const dataUrl: string;
  export default dataUrl;
}

/** The version of the package, filled in by the build. */
declare const VERSION: string;
/** Whether this is the build for bundlers, filled in by the build. */
declare const IS_MODULE: boolean;

interface Window {
  /** NIP-07 */
  nostr?: {
    getPublicKey(): Promise<string>;
    signEvent(event: {
      kind: number;
      created_at: number;
      tags: string[][];
      content: string;
    }): Promise<import("./types.ts").NostrEvent>;
  };
  webln?: {
    enable(): Promise<unknown>;
    sendPayment(invoice: string): Promise<unknown>;
  };
  /** Set by the nostr-zap script (https://github.com/SamSamskies/nostr-zap). */
  nostrZap?: unknown;
}
