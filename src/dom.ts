type Props<K extends keyof HTMLElementTagNameMap> = {
  class?: string;
  /** Sets the aria-label attribute. */
  label?: string;
  onclick?: (event: MouseEvent) => void;
} & Partial<Omit<HTMLElementTagNameMap[K], "children" | "style" | "onclick" | "label">>;

type Child = Node | string | undefined;

/**
 * Creates an element. Text is always added as text, never parsed as HTML, so names and
 * comments from relays can't inject markup.
 */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Props<K> = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  const { class: className, label, ...rest } = props;
  if (className) element.className = className;
  if (label) element.setAttribute("aria-label", label);
  Object.assign(element, rest);
  element.append(...children.filter((child) => child !== undefined));
  return element;
}

const formatter = new Intl.NumberFormat(undefined, { numberingSystem: "latn" });
/** What the visitor's language puts between thousands: a comma, a point, a space... */
const separator = formatter.formatToParts(1_000_000).find(({ type }) => type === "group")?.value ?? ",";
export const formatNumber = (value: number): string => formatter.format(value);

/** Reads "5,000" or "５０００" back, or gives NaN for anything but a whole number. */
export function parseNumber(text: string): number {
  const digits = text.normalize("NFKC").replaceAll(separator, "").replace(/\s/g, "");
  return /^\d+$/.test(digits) ? Number(digits) : NaN;
}

/** "1 sat", but "21 sats". Takes what `formatNumber` returns. */
export const unitOf = (sats: number | string): string => (String(sats) === "1" ? "sat" : "sats");

export const formatSats = (msats: number): string => formatNumber(Math.floor(msats / 1000));

const UNITS: ReadonlyArray<readonly [Intl.RelativeTimeFormatUnit, number]> = [
  ["year", 365 * 24 * 3600],
  ["month", 30 * 24 * 3600],
  ["day", 24 * 3600],
  ["hour", 3600],
  ["minute", 60],
];

/** "3 hr. ago" */
export function formatAge(timestamp: number, language: string): string {
  const age = Math.max(0, Date.now() / 1000 - timestamp);
  const [unit, seconds] = UNITS.find(([, length]) => age >= length) ?? (["second", 1] as const);
  const format = new Intl.RelativeTimeFormat(language, { style: "short", numeric: "auto" });
  return format.format(unit === "second" ? 0 : -Math.floor(age / seconds), unit);
}

export function httpUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

/** How bright a color of red, green and blue from 0 to 1 is, from 0 for black to 1 for white (WCAG's relative luminance). */
export function luminanceOf(color: number[]): number {
  const [red = 0, green = 0, blue = 0] = color.map((value) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** On a color this bright, black and white text have the same contrast. */
const EQUAL_CONTRAST = 0.179;

/** Gives the main button a color of the page's own, with a readable text color on it. */
export function setButtonColor(element: HTMLElement, color: string | undefined): void {
  const hex = color?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];
  if (!hex) return;
  const digits = hex.length === 3 ? [...hex].map((digit) => digit + digit).join("") : hex;
  const luminance = luminanceOf([0, 2, 4].map((start) => parseInt(digits.slice(start, start + 2), 16) / 255));
  element.style.setProperty("--button", `#${digits}`);
  element.style.setProperty("--on-button", luminance > EQUAL_CONTRAST ? "#000" : "#fff");
  element.style.setProperty("--bolt", "currentColor");
}
