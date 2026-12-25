import { TAG } from "../attributes.ts";
import { h } from "../dom.ts";
import { DEFAULT_RELAYS } from "../config.ts";
import { ReferenceLoader } from "../references.ts";
import { cleanRelays } from "../relay.ts";
import { sharedStores } from "../shared.ts";
import { describeTarget, parseTarget } from "../target.ts";
import { textFor, type Language } from "../text.ts";
import type { ZapDialogHandle } from "../options.ts";
import { recipientNote } from "../ui/dialog.ts";
import { PersonCard } from "./person.ts";
import { fromLink, toAttributes, type Settings } from "./settings.ts";
import { siteText } from "./text.ts";

export interface SharePage {
  element: HTMLElement;
  /** Call this when the element is on the page. */
  start(): void;
  close(): void;
}

/**
 * The page that a shared link opens. Anybody can make a link, so it can't bring words of its own:
 * all names here come from the target and from the recipient's profile.
 */
export function sharePage(language: Language, hash: string, home: URL): SharePage {
  const text = siteText(language);
  const settings = fromLink(hash);
  const makeYours = h("p", { class: "make-yours" }, h("a", { href: home.href }, text.makeYours));
  if (!settings) {
    const element = h("section", { class: "share" }, h("p", { role: "alert" }, text.badLink), makeYours);
    return { element, start() {}, close() {} };
  }

  const { id, npub, relays } = settings;
  const abort = new AbortController();
  const { type, label, link } = describeTarget(id);
  const title = h("a", { class: "share-target", href: link, target: "_blank", rel: "noopener noreferrer" }, label);
  if (type === "event" || type === "address") showExcerpt(settings, title, abort.signal);

  const person = new PersonCard(text, textFor(language));
  const note = h("p", { class: "note", hidden: !npub || type === "relay" }, npub ? text.chosen : "");
  person.check(id, npub, relays, {
    onDoubt: (doubt) => {
      if (!npub) return;
      // A relay can name its administrator, so there is more to say than that the link chose somebody.
      if (doubt === "otherAdmin" || doubt === "unknownAdmin") note.textContent = textFor(language).doubts[doubt];
      note.hidden = !doubt;
    },
  });
  recipientNote.isShownByPage = true;
  const widget = document.createElement(TAG);
  const attributes = toAttributes({ ...settings, perPage: false, show: "list", label: "" });
  for (const [name, value] of Object.entries(attributes)) widget.setAttribute(name, value);
  widget.setAttribute("lang", language);

  let dialog: ZapDialogHandle | undefined;
  return {
    element: h(
      "section",
      { class: "share" },
      h("h2", {}, text.zapFor),
      title,
      h("h2", {}, text.recipient),
      person.element,
      note,
      widget,
      makeYours,
    ),
    start() {
      // If the link itself chose the recipient, let the person read that first.
      if (!npub) dialog = widget.open("send");
    },
    close() {
      recipientNote.isShownByPage = false;
      abort.abort();
      dialog?.close();
    },
  };
}

/** Shows the beginning of the post, once a relay has sent it. */
function showExcerpt({ id, relays }: Settings, title: HTMLElement, signal: AbortSignal): void {
  const { eventId, address, relayHints } = parseTarget(id);
  const hints = cleanRelays(relayHints, { publicOnly: true }).slice(0, 3);
  const sources = cleanRelays([...(relays.length > 0 ? relays : DEFAULT_RELAYS), ...hints]);
  const loader = new ReferenceLoader(sharedStores().client, sources, signal);
  loader.watch((eventId ?? address)!, (reference) => (title.textContent = reference.text));
}
