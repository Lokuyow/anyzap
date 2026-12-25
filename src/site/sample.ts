import { h, setButtonColor } from "../dom.ts";
import commonStyles from "../styles/common.css";
import styles from "../styles/page.css";
import { sharedStores } from "../shared.ts";
import { textFor, type Language } from "../text.ts";
import { themeOf, themeSensor } from "../theme.ts";
import type { CardContext } from "../ui/card.ts";
import { bolt } from "../ui/icons.ts";
import { PageList } from "../ui/page-list.ts";
import { PageRow } from "../ui/page-row.ts";
import type { ZapReceipt } from "../zap.ts";
import type { Show } from "./settings.ts";

const NS = "http://www.w3.org/2000/svg";

const EXAMPLES: Record<Language, ReadonlyArray<readonly [sats: number, comment: string]>> = {
  ja: [
    [10000, "この記事のおかげで動きました。続きも楽しみにしています！"],
    [1000, "コーヒー代にどうぞ"],
    [21, "読みやすかったです"],
  ],
  en: [
    [10000, "This got mine working at last. Looking forward to the next part!"],
    [1000, "Have a coffee on me"],
    [21, "Easy to follow"],
  ],
};

/** What the widget looks like, with made-up Zaps by nobody. It says next to it that it is an example. */
export function sample(show: Show, language: Language, label: string, color: string | undefined): HTMLElement {
  const text = textFor(language);
  const context: CardContext = {
    profiles: sharedStores().profiles,
    relays: [],
    checkNames: false,
    amountColors: true,
    text,
    language,
    signal: new AbortController().signal,
  };
  const receipts = EXAMPLES[language].map(([sats, comment], index): ZapReceipt => ({
    id: String(index),
    createdAt: Math.floor(Date.now() / 1000) - 60 * (3 + index * 50),
    signer: "",
    comment,
    msats: sats * 1000,
    invoice: "",
    recipient: "",
  }));

  const standard = show === "row" ? text.zapShort : text.zap;
  const button = h("span", { class: "zap-button" }, bolt(), label || standard);
  const look = h("div", {});
  if (show === "button") {
    look.append(button);
  } else {
    const view = show === "row" ? new PageRow(context, () => {}) : new PageList({ card: context, onMore() {}, onOpen() {} });
    view.update({ verified: receipts, hasUnverified: false, state: "end", failure: "" });
    const head = show === "list" ? h("div", { class: "list-head" }, h("strong", {}, text.received), button) : undefined;
    look.append(...(head ? [head, view.element] : [h("div", { class: "row" }, view.element, button)]));
  }

  const host = h("div", { class: "sample" });
  // Nothing in it works, so keyboards and screen readers can skip it.
  host.inert = true;
  const applyTheme = () => (look.className = `look ${host.isConnected ? themeOf(host) : "dark"}`);
  applyTheme();
  requestAnimationFrame(applyTheme);
  look.append(themeSensor(applyTheme));
  setButtonColor(look, color);
  host.attachShadow({ mode: "open" }).append(h("style", {}, commonStyles + styles), look);
  return host;
}

/** A small drawing of a way to show the Zaps. */
export function pictureOf(show: Show): SVGSVGElement {
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 72 48");
  svg.setAttribute("aria-hidden", "true");
  const shapes: Record<Show, Array<[x: number, y: number, width: number, height: number, color: string]>> = {
    list: [
      [8, 6, 56, 10, "#d00000"],
      [8, 19, 56, 10, "#ffb300"],
      [8, 32, 56, 10, "#1565c0"],
    ],
    row: [
      [3, 18, 16, 12, "#d00000"],
      [22, 18, 16, 12, "#ffb300"],
      [43, 18, 26, 12, "#0f0f0f"],
    ],
    button: [[20, 17, 32, 14, "#0f0f0f"]],
  };
  for (const [x, y, width, height, fill] of shapes[show]) {
    const rect = document.createElementNS(NS, "rect");
    for (const [name, value] of Object.entries({ x, y, width, height, fill, rx: 2 })) rect.setAttribute(name, String(value));
    svg.append(rect);
  }
  return svg;
}
