import { h } from "../dom.ts";
import type { Text } from "../text.ts";

const NS = "http://www.w3.org/2000/svg";

function draw(tag: string, attributes: Record<string, string>, ...children: SVGElement[]): SVGElement {
  const element = document.createElementNS(NS, tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  element.append(...children);
  return element;
}

const eye = (cx: string) => draw("circle", { cx, cy: "33", r: "2.8" });

/**
 * A small bolt that looks around and blinks while it waits for the first Zap. The words next to it
 * say the same, so screen readers skip it. How it moves is in waiting-bolt.css.
 */
export function waitingBolt(): SVGElement {
  return draw(
    "svg",
    { class: "waiting-bolt", viewBox: "8 4 53 62", "aria-hidden": "true" },
    draw("path", { d: "M36 8 12 38h16l-4 24 29-32H36z" }),
    draw("g", { class: "look-around" }, draw("g", { class: "eyes" }, eye("28"), eye("39"))),
  );
}

/** What it says next to the bolt: that there is nothing yet, and more quietly, what to do about it. */
export function emptyLines({ empty: [fact, invitation] }: Text): HTMLElement[] {
  return [h("div", {}, fact), h("div", { class: "invitation" }, invitation)];
}
