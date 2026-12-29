import { httpUrl } from "./dom.ts";
import type { ZapDialogOptions, ZapDialogView } from "./options.ts";

export const TAG = "any-zap";

/**
 * The attributes of <any-zap> that change what it shows. On any other element they start with
 * "data-anyzap-". `login` isn't here, because it only matters once a dialog opens.
 */
export const ATTRIBUTES = [
  "target",
  "to",
  "relays",
  "show",
  "view",
  "heading",
  "color",
  "theme",
  "amount-colors",
  "anonymous",
  "lang",
] as const;

/** Whether the element opens the dialog when it is pressed. */
export function isButton(element: Element): boolean {
  return element.localName !== TAG && element.hasAttribute("data-anyzap-target");
}

/** Reads what an element says about its Zaps. */
export function readOptions(element: Element): ZapDialogOptions {
  const isTag = element.localName === TAG;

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
    heading: read("heading"),
    view: isView(view) ? view : "send",
    amountColors: read("amount-colors") !== "false",
    anonymous: anonymous !== null && anonymous !== "false",
    lang: read("lang"),
    color: read("color"),
    theme: theme === "light" || theme === "dark" ? theme : undefined,
    login: readLogin(element),
  };
}

/** Whether the built-in login may be used: unless the element says "false". */
export const readLogin = (element: Element): boolean =>
  readAttribute(element, element.localName === TAG ? "login" : "data-anyzap-login") !== "false";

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
