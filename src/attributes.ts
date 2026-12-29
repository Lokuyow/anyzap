import { httpUrl } from "./dom.ts";
import type { ZapDialogOptions, ZapDialogView } from "./options.ts";

export const TAG = "any-zap";

/** The attributes of <any-zap>. On any other element they start with "data-anyzap-". */
export const ATTRIBUTES = [
  "target",
  "to",
  "relays",
  "snapshot",
  "show",
  "view",
  "heading",
  "color",
  "theme",
  "amount-colors",
  "anonymous",
  "lang",
] as const;

/**
 * Whether the element opens the dialog when it is pressed.
 *
 * Buttons made for nostr-zap-view 1 and nostr-zap work too. If one of those scripts is on the page
 * as well, its buttons are left to it, because otherwise two dialogs would open.
 */
export function isButton(element: Element): boolean {
  if (element.localName === TAG) return false;
  if (element.hasAttribute("data-anyzap-target")) return true;
  // nostr-zap-view 1 leaves this mark on every button that it handles.
  if (element.hasAttribute("data-nzv-id")) return !element.hasAttribute("data-zap-view-id");
  return element.hasAttribute("data-npub") && !window.nostrZap;
}

/** Reads what an element says about its Zaps. */
export function readOptions(element: Element): ZapDialogOptions {
  const isTag = element.localName === TAG;
  if (!isTag && !element.hasAttribute("data-anyzap-target")) return readOldOptions(element);

  const read = (name: (typeof ATTRIBUTES)[number]) => readAttribute(element, isTag ? name : `data-anyzap-${name}`);
  const target = read("target");
  if (!target) throw new Error("The element names nothing to zap");
  const view = read("view");
  const theme = read("theme");
  const anonymous = element.getAttribute(isTag ? "anonymous" : "data-anyzap-anonymous");
  return {
    target: target === "page" ? pageUrl() : target,
    to: read("to"),
    relays: read("relays")?.split(","),
    snapshot: read("snapshot"),
    heading: read("heading"),
    view: isView(view) ? view : "list",
    amountColors: read("amount-colors") !== "false",
    anonymous: anonymous !== null && anonymous !== "false",
    lang: read("lang"),
    color: read("color"),
    theme: theme === "light" || theme === "dark" ? theme : undefined,
  };
}

/** Reads the attributes of nostr-zap-view 1 (data-nzv-id) and nostr-zap (data-npub). */
function readOldOptions(element: Element): ZapDialogOptions {
  const read = (name: string) => readAttribute(element, `data-${name}`);
  const viewed = read("nzv-id");
  const target = viewed ?? read("naddr") ?? read("note-id") ?? read("npub");
  if (!target) throw new Error("The element names nothing to zap");
  return {
    target,
    to: read("npub"),
    relays: (read("relay-urls") ?? read("relays"))?.split(","),
    heading: read("title"),
    view: viewed ? "list" : "send",
    amountColors: read("zap-color-mode")?.toLowerCase() !== "false",
    anonymous: read("anon") === "true",
    color: read("button-color"),
  };
}

const readAttribute = (element: Element, name: string) => element.getAttribute(name)?.trim() || undefined;

const isView = (value: string | undefined): value is ZapDialogView => value === "list" || value === "send";

/**
 * What the target "page" stands for: the page being viewed, so that one template covers every
 * article. The page's own statement of its address comes first, since the address bar can hold
 * extra parameters.
 */
function pageUrl(): string {
  const stated = [
    document.querySelector<HTMLLinkElement>('link[rel="canonical"][href]')?.href,
    document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.content,
  ];
  return stated.map(httpUrl).find((url) => url !== undefined) ?? document.location.href;
}
