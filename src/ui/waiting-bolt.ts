const NS = "http://www.w3.org/2000/svg";

type Attributes = Record<string, string | number>;

function draw(tag: string, attributes: Attributes, ...children: SVGElement[]): SVGElement {
  const element = document.createElementNS(NS, tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, String(value));
  element.append(...children);
  return element;
}

const path = (name: string, d: string) => draw("path", { class: name, d });
const dot = (cx: number, cy: number, r: number) => draw("circle", { cx, cy, r });

/**
 * A little bolt that waits for the first Zap on an empty card, and hops when a spark goes by. The
 * words next to it say the same, so screen readers skip it. How it moves is in waiting-bolt.css.
 */
export function waitingBolt(): SVGElement {
  return draw(
    "svg",
    { class: "waiting-bolt", viewBox: "0 0 120 100", "aria-hidden": "true" },
    draw(
      "g",
      { class: "empty-card" },
      draw("rect", { x: 8, y: 73, width: 104, height: 25, rx: 5 }),
      dot(22, 85.5, 6),
      draw("path", { d: "M83 85.5h17" }),
    ),
    path("spark", "M103 3q1.2 6.8 8 8-6.8 1.2-8 8-1.2-6.8-8-8 6.8-1.2 8-8z"),
    draw(
      "g",
      { class: "hopper" },
      path("limb left arm", "M40 50q-7 2-8 9"),
      path("limb right arm", "M77 44q14 1 19-10"),
      path("skin", "M64 13 35 48h17l-3 19 37-37H64z"),
      path("limb left leg", "M47.5 68v12h-4"),
      path("limb right leg", "M56.5 66v14h4"),
      draw(
        "g",
        { class: "eyes" },
        dot(52.5, 39, 6.6),
        dot(69, 39, 6.6),
        draw("g", { class: "pupils" }, dot(54, 37.8, 3.9), dot(70.5, 37.8, 3.9)),
        draw("g", { class: "glints" }, dot(55.4, 36.2, 1.3), dot(71.9, 36.2, 1.3)),
      ),
      path("mouth", "M57.8 46.5q2.9 3.6 5.8 0"),
    ),
  );
}
