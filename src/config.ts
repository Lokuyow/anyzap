/**
 * Relays that Zap receipts are always looked for on, next to those that the recipient reads from.
 * A button that names relays of its own uses only those.
 */
export const DEFAULT_RELAYS = [
  "wss://relay.damus.io",
  "wss://nos.lol",
  "wss://relay.ditto.pub",
];

/** Relays that are always asked for profiles (kind 0) and relay lists (kind 10002). */
export const PROFILE_RELAYS = [
  "wss://purplepag.es",
  "wss://directory.yabu.me",
  "wss://relay.ditto.pub",
  "wss://relay.damus.io",
];

/** How many receipts one page asks for. */
export const PAGE_SIZE = 20;

/** How many supporters <any-zap> shows in the page. */
export const MAX_SUPPORTERS = 10;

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

/** How often an open dialog looks for a Nostr extension, which can load after the page. */
export const EXTENSION_CHECK_MS = 300;

/** A page that was out of sight for longer than this opens its connections anew. */
export const RECONNECT_AFTER_MS = 3000;

/** The comment travels in a URL, and some servers refuse long ones. */
export const MAX_COMMENT_LENGTH = 300;

export const PRESET_AMOUNTS = [21, 100, 500, 1000, 5000, 10000];

export const AMOUNT_CLASSES: ReadonlyArray<readonly [number, string]> = [
  [10000, "zap-amount-10k"],
  [5000, "zap-amount-5k"],
  [2000, "zap-amount-2k"],
  [1000, "zap-amount-1k"],
  [500, "zap-amount-500"],
  [200, "zap-amount-200"],
  [100, "zap-amount-100"],
];

export const DEFAULT_WALLET = "lightning:";

/** Links to particular wallets, taken from nostr-zap (MIT, Copyright (c) 2023 Sam Samskies). */
export const WALLETS: ReadonlyArray<readonly [string, string]> = [
  ["Strike", "strike:lightning:"],
  ["Cash App", "https://cash.app/launch/lightning/"],
  ["Muun", "muun:"],
  ["Blue Wallet", "bluewallet:lightning:"],
  ["Wallet of Satoshi", "walletofsatoshi:lightning:"],
  ["Zebedee", "zebedee:lightning:"],
  ["Zeus LN", "zeusln:lightning:"],
  ["Phoenix", "phoenix://"],
  ["Breez", "breez:"],
  ["Bitcoin Beach", "bitcoinbeach://"],
  ["Blixt", "blixtwallet:lightning:"],
  ["River", "river://"],
];
