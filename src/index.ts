import { isButton, readOptions } from "./attributes.ts";
import type { ZapDialogHandle, ZapDialogOptions } from "./options.ts";
import { ZapDialog } from "./ui/dialog.ts";
import { defineWidget } from "./ui/widget.ts";

export type { AnyZapElement, SignedEvent, UnsignedEvent, ZapDialogHandle, ZapDialogOptions, ZapDialogView, ZapSigner } from "./options.ts";

const LISTENING = Symbol.for("anyzap");

/** Opens the dialog from code, without a button. */
export function openZapDialog(options: ZapDialogOptions): ZapDialogHandle {
  return new ZapDialog(options);
}

function onClick(event: MouseEvent): void {
  // composedPath also finds buttons inside open shadow roots.
  const button = event.composedPath().find((node): node is Element => node instanceof Element && isButton(node));
  if (!button) return;
  try {
    // Around the button, since its own text can be light on any page.
    new ZapDialog(readOptions(button), { place: button.parentElement ?? document.body });
    // A link can lead somewhere for visitors without the script, and a button can be in a form.
    event.preventDefault();
  } catch (error) {
    console.error("[anyzap]", error);
  }
}

/**
 * Makes the buttons and <any-zap> elements on the page work, also those that are added later.
 * Does nothing where pages are rendered on a server, or if the script is on the page twice.
 */
function start(): void {
  if (typeof document === "undefined") return;
  const page = document as Document & { [LISTENING]?: true };
  if (page[LISTENING]) return;
  page[LISTENING] = true;
  // Capture, so that a page that stops the click from bubbling doesn't break the button.
  document.addEventListener("click", onClick, { capture: true });
  defineWidget();
}

start();
