import { cleanRelays } from "../relay.ts";
import { describeTarget, parseNpub } from "../target.ts";

/** What somebody chose on the setup page. */
export interface Settings {
  id: string;
  /** Who receives the Zaps, if that doesn't follow from the target. */
  npub?: string;
  /** Empty for the widget's own choice. */
  relays: string[];
  /** Color of the button as #rrggbb, or undefined for the widget's own. */
  color?: string;
  /** Text of the button, or undefined for the widget's own. */
  label?: string;
}

/** How <any-zap> looks: a list of cards, a single row, or nothing but the button. */
export type Show = "list" | "row" | "button";

export interface EmbedSettings extends Settings {
  /** Count Zaps for each page that the code is on, not for `id`. */
  perPage: boolean;
  show: Show;
}

const MAX_RELAYS = 8;
/** Two lines of Japanese on a phone. */
export const MAX_LABEL = 30;
export const SCRIPT_URL = "https://cdn.jsdelivr.net/npm/anyzap@1";

/** The attributes of <any-zap> for these settings. */
export function toAttributes(settings: EmbedSettings): Record<string, string> {
  const { id, npub, relays, color, perPage, show } = settings;
  return {
    target: perPage ? "page" : id,
    ...(npub && { to: npub }),
    ...(relays.length > 0 && { relays: relays.join(",") }),
    ...(show !== "list" && { show }),
    ...(color && { color }),
  };
}

/** The code to paste into a site. */
export function toCode(settings: EmbedSettings): string {
  const attributes = Object.entries(toAttributes(settings)).map(([name, value]) => `  ${name}="${escape(value)}"`);
  return [
    `<any-zap\n${attributes.join("\n")}>${escape(settings.label ?? "")}</any-zap>`,
    `<script src="${SCRIPT_URL}" async></script>`,
  ].join("\n");
}

const escape = (text: string) =>
  text.replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]!);

/**
 * The text of a button as one short line of plain text, or undefined if nothing is left. Links can
 * come from anybody, so it can't change the direction of the text or pile marks on what is above it.
 */
export function cleanLabel(text: string): string | undefined {
  const line = text
    // Joiners and variation selectors stay, because emoji and some scripts need them.
    .replace(/(?![\u200c\u200d\ufe0e\ufe0f])[\p{DI}\p{Cs}]/gu, "")
    .replace(/[\s\p{Cc}]+/gu, " ")
    .replace(/(\p{M}{3})\p{M}+/gu, "$1")
    .trim()
    .slice(0, MAX_LABEL)
    // Half of an emoji.
    .replace(/\p{Cs}$/u, "")
    .trim();
  return /[\p{L}\p{N}\p{P}\p{S}]/u.test(line) ? line : undefined;
}

/** The link to a page for one target. The settings follow a "#", so they aren't sent to the site's server. */
export function toLink(page: URL, { id, npub, relays, color, label }: Settings): string {
  const params = new URLSearchParams({ target: id });
  if (npub) params.set("to", npub);
  if (relays.length > 0) params.set("relays", relays.join(","));
  if (color) params.set("color", color.slice(1));
  if (label) params.set("label", label);
  const link = new URL(page);
  // These characters are safe after a "#", and the link is easier to read with them.
  link.hash = params.toString().replaceAll("%3A", ":").replaceAll("%2F", "/").replaceAll("%2C", ",");
  return link.href;
}

/**
 * Reads the settings of a link, which anybody can write. Returns undefined if the target or the
 * recipient isn't valid, because a guess could send money to somebody else.
 */
export function fromLink(hash: string): Settings | undefined {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const id = params.get("target") ?? "";
  const npub = params.get("to") ?? undefined;
  try {
    const { type } = describeTarget(id);
    if (npub === undefined && type === "page") return undefined;
    if (npub !== undefined) parseNpub(npub);
  } catch {
    return undefined;
  }
  const color = params.get("color") ?? "";
  return {
    id,
    npub,
    relays: cleanRelays((params.get("relays") ?? "").split(","), { publicOnly: true }).slice(0, MAX_RELAYS),
    color: /^[0-9a-f]{6}$/i.test(color) ? `#${color}` : undefined,
    label: cleanLabel(params.get("label") ?? ""),
  };
}
