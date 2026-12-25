import { npubEncode } from "nostr-tools/nip19";
import { TAG } from "../attributes.ts";
import { h } from "../dom.ts";
import { parseNpub } from "../target.ts";
import { textFor, type Language } from "../text.ts";
import { qrCode } from "../ui/qr.ts";
import { IdField } from "./field.ts";
import { PersonCard } from "./person.ts";
import type { Reading } from "./recognize.ts";
import { pictureOf, sample } from "./sample.ts";
import { cleanLabel, MAX_LABEL, toAttributes, toCode, toLink, type EmbedSettings, type Show } from "./settings.ts";
import { siteText, type SiteText } from "./text.ts";

const STANDARD_COLOR = "#0f0f0f";
const SHOWS: Show[] = ["list", "row", "button"];
const PREVIEW_DELAY_MS = 300;
const COPIED_MS = 2000;
const QR_PIXELS = 1024;

/** The page where the widget is set up. Everything stays in the browser. */
export class SetupPage {
  readonly #text: SiteText;
  readonly #sharePage: URL;
  readonly #person: PersonCard;
  readonly #targetField: IdField;
  readonly #recipientField: IdField;

  readonly #scope = h("fieldset", { hidden: true });
  /** What to know about the recipient of a relay's Zaps. */
  readonly #contact = h("div", { class: "note", hidden: true });
  readonly #whoHint = h("p", { class: "hint" });
  readonly #color = h("input", { type: "color", value: STANDARD_COLOR });
  readonly #resetColor = h("button", { type: "button", class: "link-button", hidden: true });
  readonly #labelHint = h("span", { class: "hint" });
  readonly #label = h("input", { type: "text", maxLength: MAX_LABEL });

  readonly #waiting: HTMLElement;
  readonly #result: HTMLElement;
  readonly #language: Language;
  /** Stands for the page that the widget goes into, so that both looks can be seen. */
  readonly #place = h("div", { class: "stage-page" });
  readonly #previewHint: HTMLElement;
  readonly #scopeNote: HTMLElement;
  readonly #code = h("code");
  readonly #link: HTMLInputElement;
  readonly #openLink = h("a", { class: "button", target: "_blank", rel: "noopener" });
  readonly #showHint = h("p", { class: "hint", role: "status" });
  readonly #qr = h("div", { class: "qr" });

  readonly element: HTMLElement;

  #target: Reading | undefined;
  #recipient: string | undefined;
  /** Something was entered as the recipient, but it isn't an account, or not yet. */
  #unclear = false;
  /** The relay didn't say who runs it. */
  #nobody = false;
  #perPage = false;
  #show: Show = "list";
  /** Undefined for the widget's own color, which can then change with the widget. */
  #chosenColor: string | undefined;
  /** What was checked last, so that a new color doesn't start the check again. */
  #checked = "";
  #previewTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(language: Language, sharePage: URL) {
    const text = (this.#text = siteText(language));
    this.#sharePage = sharePage;
    this.#language = language;
    this.#person = new PersonCard(text, textFor(language));

    this.#link = h("input", { type: "text", readOnly: true, label: text.linkLabel });
    this.#targetField = new IdField({
      text,
      label: text.whatLabel,
      placeholder: "npub1... / https://... / wss://...",
      onRead: (reading) => {
        this.#target = reading;
        this.#perPage = false;
        this.#nobody = false;
        this.#showScopes();
        this.#update();
      },
    });
    this.#recipientField = new IdField({
      text,
      label: text.whoLabel,
      placeholder: "npub1... / name@domain",
      accountsOnly: true,
      onRead: (reading) => {
        this.#recipient = reading?.id;
        this.#unclear = !reading && this.#recipientField.value.trim() !== "";
        this.#update();
      },
    });

    this.#scopeNote = h("p", { class: "hint", hidden: true }, text.previewScope);
    this.#previewHint = h("p", { class: "hint" });
    this.#waiting = h("p", { class: "hint waiting" }, text.resultWaiting);
    this.#result = this.#createResult();
    this.element = h(
      "div",
      { class: "setup" },
      h(
        "div",
        { class: "steps" },
        step("1", text.what, h("p", { class: "hint" }, text.whatHint), this.#targetField.element, this.#scope),
        step("2", text.who, this.#whoHint, this.#recipientField.element, this.#person.element, this.#contact),
        this.#createLook(),
      ),
      this.#createStage(),
      h("div", { class: "results" }, h("h2", { class: "said" }, text.use), this.#waiting, this.#result),
    );
    this.#update();
  }

  /** Takes over what was entered in the same page in another language. */
  restore(previous: SetupPage): void {
    this.#label.value = previous.#label.value;
    this.#color.value = previous.#color.value;
    this.#chosenColor = previous.#chosenColor;
    this.#targetField.set(previous.#targetField.value);
    this.#recipientField.set(previous.#recipientField.value);
    for (const name of ["kind", "scope", "page"]) {
      const radios = (page: SetupPage) => [...page.element.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`)];
      const same = radios(this)[radios(previous).findIndex(({ checked }) => checked)];
      if (!same) continue;
      same.checked = true;
      // The browser itself only does this for what is on the page already.
      same.dispatchEvent(new Event("change"));
    }
    previous.#person.say("");
  }

  #createLook(): HTMLElement {
    const { look, shows, label, color, colorHint, standard } = this.#text;
    const kinds = choices("kind", SHOWS.map((show) => [shows[show], show] as const), "list", (show) => {
      this.#show = show;
      this.#update();
    });
    kinds.forEach((kind, index) => kind.append(pictureOf(SHOWS[index]!)));
    this.#label.addEventListener("input", () => this.#update());
    this.#color.addEventListener("input", () => {
      this.#chosenColor = this.#color.value;
      this.#update();
    });
    const reset = () => {
      this.#color.value = STANDARD_COLOR;
      this.#chosenColor = undefined;
      this.#update();
    };
    this.#resetColor.textContent = standard;
    this.#resetColor.addEventListener("click", () => {
      this.#color.focus();
      reset();
    });
    return step(
      "3",
      look,
      h("fieldset", { class: "kinds" }, h("legend", { class: "said" }, look), ...kinds),
      this.#showHint,
      h("label", { class: "field" }, h("span", { class: "field-label" }, label), this.#label, this.#labelHint),
      h(
        "div",
        { class: "field" },
        h("label", {}, h("span", { class: "field-label" }, color), this.#color),
        this.#resetColor,
        h("p", { class: "hint" }, colorHint),
      ),
    );
  }

  #createStage(): HTMLElement {
    const { preview, lightPage, darkPage } = this.#text;
    const pages = choices("page", [[lightPage, false], [darkPage, true]], true, (isDark) => {
      this.#place.classList.toggle("is-light", !isDark);
    });
    return h(
      "div",
      { class: "stage" },
      h(
        "div",
        { class: "stage-inside" },
        h(
          "div",
          { class: "stage-head" },
          h("h2", {}, preview),
          h("fieldset", { class: "pages" }, h("legend", { class: "said" }, preview), ...pages),
        ),
        this.#place,
        this.#previewHint,
        this.#scopeNote,
      ),
    );
  }

  #createResult(): HTMLElement {
    const text = this.#text;
    this.#link.addEventListener("focus", () => this.#link.select());
    this.#openLink.textContent = text.openLink;
    return h(
      "div",
      { hidden: true },
      h(
        "section",
        {},
        h("h3", {}, text.code),
        h("p", { class: "hint" }, text.codeHint),
        h("pre", { tabIndex: 0 }, this.#code),
        this.#copyButton("main-button", () => this.#code.textContent ?? ""),
      ),
      h(
        "section",
        {},
        h("h3", {}, text.link),
        h("p", { class: "hint" }, text.linkHint),
        h("div", { class: "field-row" }, this.#link, this.#openLink),
        this.#copyButton("main-button", () => this.#link.value),
        this.#qr,
        h("button", { type: "button", onclick: () => this.#saveQr() }, text.saveQr),
      ),
    );
  }

  #copyButton(className: string, read: () => string): HTMLButtonElement {
    const { copy, copied, copyFailed } = this.#text;
    const button = h("button", { type: "button", class: className }, copy);
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(read());
        button.textContent = copied;
      } catch {
        button.textContent = copyFailed;
      }
      setTimeout(() => (button.textContent = copy), COPIED_MS);
    });
    return button;
  }

  #showScopes(): void {
    const { pageScope, accountScope, thisPage, thisAccount, eachPage, eachPageHint } = this.#text;
    const type = this.#target?.type;
    this.#scope.hidden = type !== "profile" && type !== "page";
    if (this.#scope.hidden) return;
    const isPage = type === "page";
    const options = [[isPage ? thisPage : thisAccount, false], [eachPage, true]] as const;
    this.#scope.replaceChildren(
      h("legend", {}, isPage ? pageScope : accountScope),
      ...choices("scope", options, this.#perPage, (value) => {
        this.#perPage = value;
        this.#update();
      }),
      h("p", { class: "hint" }, eachPageHint),
    );
  }

  /** Whether it is clear who receives the Zaps. Never fall back to somebody the person didn't mean. */
  get #hasRecipient(): boolean {
    return !this.#unclear && (this.#recipient !== undefined || !this.#needsRecipient);
  }

  get #needsRecipient(): boolean {
    return this.#nobody || this.#target?.type === "page";
  }

  /** The choices, or undefined while something is missing. */
  get #settings(): EmbedSettings | undefined {
    const target = this.#target;
    if (!target || !this.#hasRecipient) return undefined;
    // Code that covers many pages has to name the recipient, since the pages don't.
    const owner = this.#perPage && target.type === "profile" ? npubEncode(parseNpub(target.id)) : undefined;
    return {
      id: target.id,
      npub: this.#recipient ?? owner,
      // The widget itself looks up the relays of the recipient, who can change them later.
      relays: [],
      color: this.#chosenColor,
      perPage: this.#perPage,
      show: this.#show,
      label: cleanLabel(this.#label.value),
    };
  }

  #update(): void {
    this.#recipientField.setNeed(this.#target && this.#needsRecipient);
    this.#whoHint.textContent = this.#explainRecipient();
    this.#check();

    const { zap, zapShort } = textFor(this.#language);
    this.#showHint.textContent = this.#text.showHints[this.#show];
    this.#labelHint.textContent = this.#text.labelHint(this.#show === "row" ? zapShort : zap, MAX_LABEL);
    this.#resetColor.hidden = this.#chosenColor === undefined;

    const settings = this.#settings;
    this.#waiting.hidden = settings !== undefined;
    this.#result.hidden = settings === undefined;
    clearTimeout(this.#previewTimer);
    this.#previewHint.textContent = settings ? this.#text.previewHint : this.#text.sample;
    if (!settings) {
      this.#scopeNote.hidden = true;
      this.#place.replaceChildren(sample(this.#show, this.#language, cleanLabel(this.#label.value), this.#chosenColor));
      return;
    }
    this.#scopeNote.hidden = !settings.perPage;
    this.#code.textContent = toCode(settings);
    const link = toLink(this.#sharePage, this.#linkSettings(settings));
    if (link !== this.#link.value) {
      this.#link.value = link;
      this.#openLink.href = link;
      this.#qr.replaceChildren(qrCode(link));
    }
    // Every change makes the widget start anew, so wait until the person pauses.
    this.#previewTimer = setTimeout(() => this.#showPreview(settings), PREVIEW_DELAY_MS);
  }

  /** Says when the field for the recipient has to be filled in. */
  #explainRecipient(): string {
    const { whoStart, whoNeeded, whoRelay, whoOwner, relayNobody } = this.#text;
    if (this.#nobody) return relayNobody;
    switch (this.#target?.type) {
      case undefined:
        return whoStart;
      case "page":
        return whoNeeded;
      case "relay":
        return whoRelay;
      default:
        return whoOwner;
    }
  }

  /** A link always leads to one target, and needs to name the recipient only if somebody chose them. */
  #linkSettings(settings: EmbedSettings): EmbedSettings {
    return { ...settings, npub: this.#recipient };
  }

  #showPreview(settings: EmbedSettings): void {
    const widget = this.#place.querySelector(TAG) ?? document.createElement(TAG);
    const attributes: Record<string, string> = {
      ...toAttributes({ ...this.#linkSettings(settings), perPage: false }),
      lang: this.#language,
    };
    for (const name of widget.getAttributeNames()) if (!(name in attributes)) widget.removeAttribute(name);
    for (const [name, value] of Object.entries(attributes)) {
      if (widget.getAttribute(name) !== value) widget.setAttribute(name, value);
    }
    const label = settings.label ?? "";
    if (widget.textContent !== label) widget.textContent = label;
    if (!widget.isConnected) this.#place.replaceChildren(widget);
  }

  /** Looks up who receives the Zaps, if that has changed. */
  #check(): void {
    const target = this.#target;
    // A recipient who was entered first can be checked before the target is known.
    const id = this.#hasRecipient ? (target?.id ?? this.#recipient) : undefined;
    const key = id ? `${id} ${this.#recipient ?? ""}` : "";
    if (!id) this.#person.say("");
    if (key === this.#checked) return;
    this.#checked = key;
    this.#contact.hidden = true;
    if (!id) return;

    let isContact = false;
    this.#person.check(id, this.#recipient, [], {
      onDoubt: (doubt) => {
        isContact = doubt === "contact";
        const { otherAdmin, unknownAdmin } = this.#text;
        const note = doubt === "otherAdmin" ? otherAdmin : doubt === "unknownAdmin" ? unknownAdmin : undefined;
        if (!note) return;
        this.#contact.replaceChildren(h("p", {}, note));
        this.#contact.hidden = false;
      },
      onNobody: () => {
        this.#nobody = true;
        this.#update();
      },
      onFound: (pubkey) => {
        if (isContact) this.#offerContact(npubEncode(pubkey));
      },
    });
  }

  #offerContact(npub: string): void {
    const { contact, adopt } = this.#text;
    const accept = () => this.#recipientField.set(npub);
    this.#contact.replaceChildren(h("p", {}, contact), h("button", { type: "button", onclick: accept }, adopt));
    this.#contact.hidden = false;
  }

  #saveQr(): void {
    const svg = this.#qr.querySelector("svg");
    if (!svg) return;
    const image = new Image();
    image.onload = () => {
      const canvas = h("canvas", { width: QR_PIXELS, height: QR_PIXELS });
      const context = canvas.getContext("2d")!;
      context.fillStyle = "#fff";
      context.fillRect(0, 0, QR_PIXELS, QR_PIXELS);
      context.imageSmoothingEnabled = false;
      context.drawImage(image, 0, 0, QR_PIXELS, QR_PIXELS);
      h("a", { href: canvas.toDataURL("image/png"), download: "zap-qr.png" }).click();
    };
    const copy = svg.cloneNode(true) as SVGSVGElement;
    // Firefox draws an SVG on a canvas only if it has a size.
    copy.setAttribute("width", String(QR_PIXELS));
    copy.setAttribute("height", String(QR_PIXELS));
    image.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
  }
}

function step(number: string, title: string, ...content: HTMLElement[]): HTMLElement {
  return h("section", {}, h("h2", {}, h("span", { class: "number" }, number), title), ...content);
}

/** Radio buttons, one for each value. */
function choices<T>(
  name: string,
  options: ReadonlyArray<readonly [string, T]>,
  chosen: T,
  onChoose: (value: T) => void,
): HTMLLabelElement[] {
  return options.map(([label, value]) => {
    const input = h("input", { type: "radio", name, checked: value === chosen });
    input.addEventListener("change", () => onChoose(value));
    return h("label", { class: "choice" }, input, h("span", {}, label));
  });
}
