import { h } from "./dom.ts";

export type Theme = "light" | "dark";

/** Text darker or lighter than these leaves no doubt. Grays between them are on light and on dark pages. */
const DARK_TEXT = 0.18;
const LIGHT_TEXT = 0.4;

/** How bright a color is, from 0 for black to 1 for white (the relative luminance of WCAG), and how opaque. */
function measure(color: string): { luminance: number; alpha: number } {
  if (!color.startsWith("rgb")) {
    // The browser itself turns oklch(), lab() and the like into "color(srgb r g b)".
    const probe = h("span", { hidden: true });
    probe.style.color = `color-mix(in srgb, ${color}, ${color})`;
    document.documentElement.append(probe);
    color = getComputedStyle(probe).color.replace("color(srgb", "");
    probe.remove();
  }
  const scale = color.startsWith("rgb") ? 255 : 1;
  const [r = 0, g = 0, b = 0, alpha = 1] = (color.match(/[\d.]+(?:e-?\d+)?/gi) ?? []).map(Number);
  const [red, green, blue] = [r, g, b]
    .map((value) => value / scale)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)) as [number, number, number];
  return { luminance: 0.2126 * red + 0.7152 * green + 0.0722 * blue, alpha };
}

/** How bright the page is behind an element, unless a picture is there or no color is set. */
function brightnessBehind(element: Element | null): number | undefined {
  for (let node = element; node; node = node.parentElement) {
    const { backgroundColor, backgroundImage } = getComputedStyle(node);
    if (backgroundImage !== "none") return undefined;
    const { luminance, alpha } = measure(backgroundColor);
    if (alpha > 0.5) return luminance;
  }
  return undefined;
}

/**
 * Whether an element stands on a light or a dark page. The color of the text there tells, because
 * every page that can be read has light text on dark or dark text on light. The visitor's own
 * system setting doesn't: many pages have only one look.
 */
export function themeOf(element: Element): Theme {
  const text = measure(getComputedStyle(element).color).luminance;
  if (text <= DARK_TEXT) return "light";
  if (text > LIGHT_TEXT) return "dark";
  return text > (brightnessBehind(element) ?? 1) ? "dark" : "light";
}

/**
 * An element that calls back when the text color around it changes, for example when a visitor
 * switches the page to dark. Browsers have no event for that, but they do have one for a
 * transition, and this element has a very short one on the color that it inherits.
 */
export function themeSensor(onChange: () => void): HTMLElement {
  const sensor = h("span", { class: "theme-sensor" });
  sensor.setAttribute("aria-hidden", "true");
  sensor.addEventListener("transitionend", onChange);
  return sensor;
}
