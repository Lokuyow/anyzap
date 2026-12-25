const NS = "http://www.w3.org/2000/svg";

function icon(className: string, path: string, isLine = false): SVGSVGElement {
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", `icon ${className}`);
  svg.setAttribute("viewBox", "0 0 24 24");
  // The text next to an icon, or the label of its button, says the same.
  svg.setAttribute("aria-hidden", "true");
  const shape = document.createElementNS(NS, "path");
  shape.setAttribute("d", path);
  shape.setAttribute(isLine ? "fill" : "stroke", "none");
  shape.setAttribute(isLine ? "stroke" : "fill", "currentColor");
  if (isLine) shape.setAttribute("stroke-width", "2.4");
  svg.append(shape);
  return svg;
}

export const bolt = () => icon("bolt", "M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z");
export const cross = () => icon("cross", "m5 5 14 14M19 5 5 19", true);
export const arrowLeft = () => icon("arrow-left", "M20 12H5m7-7-7 7 7 7", true);
export const chevronDown = () => icon("chevron-down", "m5 9 7 7 7-7", true);
/** Leads from a Zap to what it was for. */
export const arrowTurn = () => icon("arrow-turn", "M5 4v11h13m-5-5 5 5-5 5", true);
