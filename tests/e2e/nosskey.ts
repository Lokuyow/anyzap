import { fileURLToPath } from "node:url";
import type { FrameLocator, Page } from "playwright";
import type { NostrEvent } from "../../src/types.ts";
import { sign, type Person } from "../fixtures.ts";

type Template = Pick<NostrEvent, "kind" | "created_at" | "tags" | "content">;

const BRIDGE = fileURLToPath(new URL("../../node_modules/nosskey-iframe/dist/index.js", import.meta.url));

/**
 * Stands in for nosskey.app, which the login puts in an iframe. It talks to the page through the
 * same package as the real one, but it asks with two plain buttons, and has no passkey.
 */
export class NosskeyApp {
  /** What it was asked to do, whatever the answer was. */
  readonly asked: string[] = [];
  /** How often its page was loaded. */
  loads = 0;
  /** How long that takes. */
  delayMs = 0;
  /** The account that is chosen there. */
  user: Person;
  readonly #page: Page;

  private constructor(page: Page, user: Person) {
    this.#page = page;
    this.user = user;
  }

  static async on(page: Page, user: Person): Promise<NosskeyApp> {
    const app = new NosskeyApp(page, user);
    await page.exposeFunction("nosskeyAsked", (method: string) => void app.asked.push(method));
    await page.exposeFunction("nosskeyPubkey", () => app.user.pubkey);
    await page.exposeFunction("nosskeySign", (event: Template) => sign(app.user, event));
    await page.route("https://nosskey.app/**", async (route) => {
      if (new URL(route.request().url()).pathname === "/bridge.js") return route.fulfill({ path: BRIDGE });
      app.loads++;
      await new Promise((resolve) => setTimeout(resolve, app.delayMs));
      // The page may have given up by then.
      await route.fulfill({ contentType: "text/html; charset=utf-8", body: HTML }).catch(() => {});
    });
    return app;
  }

  get frame(): FrameLocator {
    return this.#page.frameLocator('iframe[src^="https://nosskey.app/"]');
  }

  async approve(): Promise<void> {
    await this.frame.getByRole("button", { name: "Approve" }).click();
  }

  async decline(): Promise<void> {
    await this.frame.getByRole("button", { name: "Decline" }).click();
  }
}

const HTML = `<!doctype html><meta name="viewport" content="width=device-width">
<style>
  body { margin: 0; padding: 20px; font: 16px/1.5 sans-serif; color: #222; }
  button { width: 100%; min-height: 44px; margin-top: 12px; font: inherit; }
  small { color: #666; }
</style>
<body><script type="module">
  import { NosskeyIframeHost } from "/bridge.js";
  new NosskeyIframeHost({
    allowedOrigins: "*",
    manager: {
      hasKeyInfo: () => true,
      getPublicKey: () => window.nosskeyPubkey(),
      signEvent: (event) => window.nosskeySign(event),
    },
    onConsent: ({ method, origin }) => new Promise((resolve) => {
      window.nosskeyAsked(method);
      const add = (tag, text) => Object.assign(document.body.appendChild(document.createElement(tag)), { textContent: text });
      const answer = (yes) => () => (document.body.replaceChildren(), resolve(yes));
      document.body.replaceChildren();
      add("small", "Stand-in for nosskey.app");
      add("p", origin + " asks: " + method);
      add("button", "Approve").onclick = answer(true);
      add("button", "Decline").onclick = answer(false);
    }),
  }).start();
</script>`;
