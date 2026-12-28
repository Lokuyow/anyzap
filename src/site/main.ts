// The setup page and the page for shared links. This isn't part of the published widget.
import "../index.ts";
import { h } from "../dom.ts";
import { pickLanguage, type Language } from "../text.ts";
import { LoginButton } from "./login.ts";
import { SetupPage } from "./setup.ts";
import { sharePage, type SharePage } from "./share.ts";
import { siteText } from "./text.ts";

const root = document.querySelector<HTMLElement>("main")!;
const isShare = root.dataset.page === "share";
const home = new URL(isShare ? "../" : "./", document.location.href.replace(/[?#].*/, ""));
const REPOSITORY = "https://github.com/Lokuyow/anyzap";

const language = pickLanguage(undefined);
const login = new LoginButton(language);
let shared: SharePage | undefined;
let setup: SetupPage | undefined;

function show(language: Language): void {
  const text = siteText(language);
  document.documentElement.lang = language;
  login.language = language;
  const other = language === "ja" ? "en" : "ja";
  const outside = { target: "_blank", rel: "noopener" };

  shared?.close();
  shared = undefined;
  let page: HTMLElement;
  if (isShare) {
    shared = sharePage(language, document.location.hash, home);
    page = shared.element;
  } else {
    const previous = setup;
    setup = new SetupPage(language, new URL("zap/", home));
    if (previous) setup.restore(previous);
    page = setup.element;
  }

  const bar = h(
    "nav",
    {},
    // The other page has a heading of its own.
    h(isShare ? "h1" : "span", { class: "brand" }, h("a", { href: home.href }, "anyzap")),
    h(
      "div",
      { class: "bar-end" },
      h("button", { type: "button", class: "link-button", lang: other, onclick: () => show(other) }, text.otherLanguage),
      login.element,
    ),
  );
  const hero = isShare
    ? h("header", { class: "slim" }, bar)
    : h("header", {}, bar, h("h1", {}, ...text.headline.flatMap(headlineLine)), h("p", {}, text.tagline));
  root.replaceChildren(hero, page);
  if (isShare) return;

  const sponsor = document.createElement("any-zap");
  for (const [name, value] of Object.entries(SPONSOR)) sponsor.setAttribute(name, value);
  sponsor.setAttribute("lang", language);
  sponsor.setAttribute("heading", text.ownZaps);
  sponsor.textContent = text.zapUs;
  root.append(
    h("div", { class: "own-zaps" }, h("section", {}, h("h2", {}, text.ownZaps), h("p", { class: "hint" }, text.ownZapsHint), sponsor)),
    h(
      "footer",
      {},
      h(
        "p",
        {},
        h("a", { href: REPOSITORY, ...outside }, text.source),
        " ・ ",
        h("a", { href: `${REPOSITORY}#readme`, ...outside }, text.readme),
      ),
      h("p", {}, `${text.by} `, h("a", { href: "https://lokuyow.github.io/", ...outside }, "Lokuyow")),
    ),
  );
}

function headlineLine(parts: string[]): Array<Node | string> {
  return [h("span", {}, ...parts.flatMap((part, index) => (index > 0 ? [h("wbr"), part] : [part]))), " "];
}

/** The Zaps for anyzap itself. The address is the same wherever this page is opened, so that they stay together. */
const SPONSOR = {
  show: "row",
  target: "https://lokuyow.github.io/anyzap/",
  to: "npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3",
};

show(language);
// Another link in the same tab starts afresh, so that no form for the previous recipient stays open.
if (isShare) window.addEventListener("hashchange", () => document.location.reload());
