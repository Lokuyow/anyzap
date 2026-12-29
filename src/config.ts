/**
 * Relays that Zap receipts are always looked for on, next to those that the recipient reads from.
 * A button that names relays of its own uses only those.
 */
export const DEFAULT_RELAYS = [
  "wss://relay.damus.io",
  "wss://nos.lol",
  "wss://relay.ditto.pub",
];

/** Relays that are always asked for profiles (kind 0) and relay lists (kind 10002). Those above aren't. */
export const PROFILE_RELAYS = [
  "wss://directory.yabu.me",
  "wss://purplepag.es",
  "wss://indexer.coracle.social",
  "wss://user.kindpag.es",
  "wss://profiles.nostr1.com",
];

/** How many receipts one page asks for. */
export const PAGE_SIZE = 20;

/** How many Zaps <any-zap> lists in the page at first, and how many more with each press. */
export const LISTED_ZAPS = 5;
export const MORE_ZAPS = 10;

/** How many Zaps <any-zap show="row"> has at most. Those that don't fit in the row aren't shown. */
export const ROW_ZAPS = 10;

/** Most pages that one press asks for, if hardly any receipt on them can be verified. */
export const MAX_PAGES_AT_ONCE = 3;

/** How long the list in the page waits for further relays once it has something to show. */
export const SETTLE_MS = 1500;

/** Longest wait for a relay to answer. A relay that is still silent is skipped. */
export const RELAY_TIMEOUT_MS = 8000;

/** Longest wait for an answer from a Lightning address server. */
export const LNURL_TIMEOUT_MS = 15000;

/** Longest wait for a relay to say who runs it, when that only has to confirm a named recipient. */
export const ADMIN_TIMEOUT_MS = 5000;

/** Longest wait for the zapped article itself, whose newest version we look for. */
export const ADDRESS_TIMEOUT_MS = 3000;

/** Longest wait for one of the relays that the recipient reads from, before a Zap goes without them. */
export const INBOX_TIMEOUT_MS = 3000;

/** How often the live subscription is renewed while an invoice is on screen. */
export const PAYMENT_REFRESH_MS = 10000;

/** How often an open dialog looks for a Nostr extension or a browser wallet, which can load after the page. */
export const EXTENSION_CHECK_MS = 300;

/** A page that was out of sight for longer than this opens its connections anew. */
export const RECONNECT_AFTER_MS = 3000;

/** How long an unused relay connection stays open before it is closed. */
export const IDLE_DISCONNECT_MS = 5000;

/** How long a fast profile lookup waits for slower relays once every requested profile has arrived. */
export const PROFILE_SETTLE_MS = 300;

/** How long a cached list of Zaps is shown without asking the relays again. */
export const FEED_CACHE_TTL_MS = 5 * 60 * 1000;

/** How long a stale cached list of Zaps can still be shown while newer ones load. */
export const FEED_STALE_TTL_MS = 24 * 60 * 60 * 1000;

/** How long cached profiles, relay lists, references and wallet providers are kept. */
export const PROFILE_CACHE_TTL_MS = 6 * 60 * 60 * 1000;

/** The comment travels in a URL, and some servers refuse long ones. */
export const MAX_COMMENT_LENGTH = 300;

/** The stops of the scale in the form. Any other amount can be typed. */
export const SCALE = [1, 21, 100, 200, 500, 1000, 2000, 5000, 10000];

/** The amount that the form starts with. */
export const FIRST_AMOUNT = 100;

/**
 * From how many sats a Zap gets which color. The colors are in styles/common.css. Both are those of
 * nostr-zap-view, which follow the Super Chats of YouTube. A test holds them.
 */
export const AMOUNT_CLASSES: ReadonlyArray<readonly [number, string]> = [
  [10000, "zap-amount-10k"],
  [5000, "zap-amount-5k"],
  [2000, "zap-amount-2k"],
  [1000, "zap-amount-1k"],
  [500, "zap-amount-500"],
  [200, "zap-amount-200"],
  [100, "zap-amount-100"],
];

/** From how many sats a Zap is drawn larger. */
const BIG_AMOUNT = 5000;

/** The classes for the color and size of an amount. Smaller ones have no color. */
export function amountClasses(sats: number, hasColor: boolean): string[] {
  const color = hasColor ? AMOUNT_CLASSES.find(([minimum]) => sats >= minimum)?.[1] : undefined;
  return [...(color ? [color] : []), ...(sats >= BIG_AMOUNT ? ["big"] : [])];
}

/** Leaves the choice of the wallet to the visitor's device. */
export const DEFAULT_WALLET = "lightning:";

/**
 * What to put before an invoice to open it in one particular wallet, the most used ones first. Only
 * wallets that are kept up to date, work on both iOS and Android, and read such a link on both. That
 * is in the source code of all but the first:
 * - Wallet of Satoshi isn't open source. damus-io/damus (Wallet.swift, Info.plist) and
 *   0xchat-app/0xchat-app-main (wallet_model.dart) open it this way.
 * - getAlby/go: app.config.js, lib/link.ts and lib/constants.ts
 * - Coinos is a website. src/routes/(app)/send/lightning/[payreq] in the coinos-ui repository reads
 *   the invoice and pays once its form is sent. That source is no longer public, only its forks.
 * - Coinos v3 is another wallet than Coinos, with its own balance: a website, and an app on Android
 *   that has the site's links. Both read "u" in src/app.js of git.coinos.io/coinosv3, and pay once a
 *   button is pressed. Its F-Droid build has only "lightning:", so that is the default wallet's link.
 * - blinkbitcoin/blink-mobile: AndroidManifest.xml, Info.plist and app/navigation/deep-link-screens.ts
 * - ACINQ/phoenix: AndroidManifest.xml, SceneDelegate.swift and Parser.kt
 * - ZeusLN/zeus: AndroidManifest.xml, Info.plist and utils/AddressUtils.ts
 * - muun/apollo: AndroidManifest.xml and OperationUriTest.kt; muun/falcon: Info.plist and AddressHelper.swift
 */
export const WALLETS: ReadonlyArray<readonly [string, string]> = [
  ["Wallet of Satoshi", "walletofsatoshi:lightning:"],
  ["Alby Go", "alby:lightning:"],
  ["Coinos", "https://coinos.io/send/lightning/"],
  ["Coinos v3", "https://v3.coinos.io/?u=lightning:"],
  ["Blink", "blink:"],
  ["Phoenix", "phoenix:lightning:"],
  ["ZEUS", "zeusln:"],
  ["Muun", "muun:"],
];
