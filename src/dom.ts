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

const formatter = new Intl.NumberFormat();
export const formatNumber = (value: number): string => formatter.format(value);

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

/** Sets the color of the main buttons, with a readable text color on it. */
export function setAccent(element: HTMLElement, color: string | undefined): void {
  const hex = color?.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];
  if (!hex) return;
  const digits = hex.length === 3 ? [...hex].map((digit) => digit + digit).join("") : hex;
  const [r, g, b] = [0, 2, 4].map((start) => parseInt(digits.slice(start, start + 2), 16)) as [number, number, number];
  const isDark = (r * 299 + g * 587 + b * 114) / 1000 < 128;
  element.style.setProperty("--accent", `#${digits}`);
  element.style.setProperty("--on-accent", isDark ? "#fff" : "#000");
}
