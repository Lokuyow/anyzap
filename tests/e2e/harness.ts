import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { matchFilter, type Filter } from "nostr-tools/filter";
import { chromium, type Browser, type Page, type WebSocketRoute } from "playwright";
import type { NostrEvent } from "../../src/types.ts";
import { fakeInvoice, invoiceWithHash, receiptFor, type Person } from "../fixtures.ts";

const built = (name: string) => fileURLToPath(new URL(`../../dist/${name}`, import.meta.url));

export const launch = (): Promise<Browser> =>
  // CHROMIUM_PATH is for machines where "npx playwright install chromium" isn't possible.
  chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: process.env.CHROMIUM_PATH ? ["--no-sandbox"] : [],
  });

/**
 * Nothing may start above the box that scrolls or cuts it off, because nobody can scroll up to it.
 * Looks at the page and into the widget and the dialog.
 */
export async function assertNothingCutOff(page: Page): Promise<void> {
  const cut = await page.evaluate(() => {
    const found: string[] = [];
    const look = (root: Document | ShadowRoot) => {
      for (const element of root.querySelectorAll<HTMLElement>("*")) {
        if (element.shadowRoot) look(element.shadowRoot);
        const box = element.getBoundingClientRect();
        // The box of an inline element is higher than its line, and that is no loss.
        if (box.height === 0 || getComputedStyle(element).display === "inline" || element.closest(".said")) continue;
        for (let outer = element.parentElement; outer; outer = outer.parentElement) {
          if (getComputedStyle(outer).overflowY === "visible") continue;
          const hidden = outer.getBoundingClientRect().top + outer.clientTop - (box.top + outer.scrollTop);
          if (hidden > 0.5) found.push(`${element.tagName}.${element.className} by ${hidden}px in ${outer.tagName}.${outer.className}`);
          break;
        }
      }
    };
    look(document);
    return found;
  });
  assert.deepEqual(cut, []);
}

export interface TestRelay {
  events: NostrEvent[];
  delayMs?: number;
  /** Refuses connections. */
  down?: boolean;
  /** Accepts connections, but never answers. */
  silent?: boolean;
}

/** Relays, a Lightning wallet and a web page, all inside the test. Nothing goes to the network. */
export class World {
  readonly relays: Record<string, TestRelay>;
  readonly wallet: Person;
  /** What other addresses answer, as JSON. */
  readonly documents: Record<string, unknown> = {};
  /** How long those answers take. */
  documentDelayMs = 0;
  /** The Zap requests that the wallet got, with the invoice it made for each. */
  readonly orders: Array<{ host: string; request: NostrEvent; invoice: string }> = [];
  /** The least that the wallets take, in millisats. */
  minSendable = 1000;
  /** Number of LNURL-pay metadata fetches received by the test wallets. */
  lnurlRequests = 0;
  /** What the relays were asked, and how often each was connected to. */
  readonly asked: Array<{ relay: string; filters: Filter[] }> = [];
  readonly connections: Record<string, number> = {};
  /** Currently open WebSocket connections to test relays. */
  openSockets = 0;
  /** Gets the events that pages publish. */
  onPublish: (relay: string, event: NostrEvent) => void = () => {};
  readonly #open = new Set<{ url: string; id: string; filters: Filter[]; socket: WebSocketRoute }>();

  constructor(wallet: Person, relays: Record<string, TestRelay>) {
    this.wallet = wallet;
    this.relays = relays;
  }

  async page(browser: Browser, body: string, options: { init?: () => void; head?: string; mobile?: boolean; locale?: string; path?: string } = {}): Promise<Page> {
    const viewport = options.mobile ? { width: 375, height: 667 } : { width: 900, height: 800 };
    const context = await browser.newContext({
      viewport,
      hasTouch: options.mobile,
      locale: options.locale ?? "en-US",
      permissions: ["clipboard-read", "clipboard-write"] });
    const page = await context.newPage();
    page.setDefaultTimeout(10_000);
    if (options.init) await page.addInitScript(options.init);
    await page.route("**/*", (route) => route.abort());
    await page.route(/^https:\/\/site\.test\//, (route) =>
      route.fulfill({
        contentType: "text/html; charset=utf-8",
        body: `<!doctype html><meta name="viewport" content="width=device-width">${options.head ?? ""}<body>${body}<script src="/widget.js"></script>`,
      }),
    );
    // The setup page and the page for shared links, as they are in the repository.
    await page.route("https://site.test/anyzap/**", (route) => {
      const path = new URL(route.request().url()).pathname.replace("/anyzap/", "").replace(/(^|\/)$/, "$1index.html");
      return route.fulfill({ path: fileURLToPath(new URL(`../../${path}`, import.meta.url)) });
    });
    await page.route("https://site.test/widget.js", (route) => route.fulfill({ path: built("anyzap.js") }));
    await page.route("https://site.test/login.js", (route) => route.fulfill({ path: built("login.js") }));
    await page.route(/^https:\/\/(?:[a-z]+\.wallet\.test|walletofsatoshi\.com)\//, (route) => {
      const url = new URL(route.request().url());
      const isStrict = url.host === "strict.wallet.test" || url.host === "walletofsatoshi.com";
      const isBroken = url.host === "broken.wallet.test";
      const hasMetadata = isStrict || isBroken;
      const metadata = JSON.stringify([["text/plain", url.host]]);
      const json = (value: unknown) =>
        route.fulfill({ json: value, headers: { "access-control-allow-origin": "*" } });
      if (url.pathname.startsWith("/.well-known/lnurlp/")) {
        this.lnurlRequests++;
        return json({
          tag: "payRequest",
          callback: `https://${url.host}/callback`,
          minSendable: this.minSendable,
          maxSendable: 1_000_000_000,
          commentAllowed: 100,
          allowsNostr: true,
          nostrPubkey: this.wallet.pubkey,
          ...(hasMetadata && { metadata }),
        });
      }
      const rawNostr = url.searchParams.get("nostr")!;
      const request = JSON.parse(rawNostr) as NostrEvent;
      const amount = Number(url.searchParams.get("amount"));
      const aTag = request.tags.find(([name]) => name === "a")?.[1];
      const valid = !isBroken && (!isStrict || aTag === undefined || /^3\d{4}:[0-9a-f]{64}:[^:]*$/.test(aTag));
      const hash = (value: string) => createHash("sha256").update(value).digest("hex");
      const invoice = hasMetadata ? invoiceWithHash(amount, hash(valid ? rawNostr : metadata)) : fakeInvoice(amount);
      this.orders.push({ host: url.host, request, invoice });
      return json({ pr: invoice });
    });
    await page.route(
      ({ href }) => href in this.documents,
      async (route) => {
        await new Promise((resolve) => setTimeout(resolve, this.documentDelayMs));
        // The page may have stopped waiting by then.
        await route
          .fulfill({
            json: this.documents[route.request().url()],
            headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" },
          })
          .catch(() => {});
      },
    );
    await page.routeWebSocket(/^wss:/, (socket) => this.#serve(socket));
    await page.goto(`https://site.test/${options.path ?? ""}`);
    return page;
  }

  /** What a wallet does when an invoice is paid: publishes the receipt. */
  payLastOrder(relay: string, created_at?: number): NostrEvent {
    const { request, invoice } = this.orders.at(-1)!;
    const event = receiptFor(this.wallet, request, invoice, created_at);
    this.publish(relay, event);
    return event;
  }

  /** Cuts every connection, as a phone does while another app is in front. */
  dropConnections(): void {
    for (const socket of new Set([...this.#open].map((entry) => entry.socket))) void socket.close();
    this.#open.clear();
  }

  publish(relay: string, event: NostrEvent): void {
    this.relays[relay]!.events.push(event);
    for (const { url, id, filters, socket } of this.#open) {
      if (url === relay && filters.some((filter) => matchFilter(filter, event))) {
        socket.send(JSON.stringify(["EVENT", id, event]));
      }
    }
  }

  /** How many subscriptions a relay is still serving. */
  subscriptions(relay: string): number {
    return [...this.#open].filter(({ url }) => url === relay).length;
  }

  /** Which relays were asked for profiles or relay lists, of those that answer. */
  get askedForProfiles(): string[] {
    const isForProfiles = ({ kinds }: Filter) => kinds?.some((kind) => kind === 0 || kind === 10002);
    return [...new Set(this.asked.filter(({ filters }) => filters.some(isForProfiles)).map(({ relay }) => relay))].sort();
  }

  #serve(socket: WebSocketRoute): void {
    const url = new URL(socket.url()).origin;
    const relay = this.relays[url];
    this.connections[url] = (this.connections[url] ?? 0) + 1;
    if (!relay || relay.down) {
      void socket.close();
      return;
    }
    this.openSockets++;
    let closed = false;
    socket.onClose(() => {
      if (closed) return;
      closed = true;
      this.openSockets--;
      for (const entry of this.#open) if (entry.socket === socket) this.#open.delete(entry);
    });
    socket.onMessage((message) => {
      const [type, id, ...filters] = JSON.parse(String(message)) as [string, string, ...Filter[]];
      if (type === "EVENT") {
        const event = id as unknown as NostrEvent;
        socket.send(JSON.stringify(["OK", event.id, true, ""]));
        this.publish(url, event);
        this.onPublish(url, event);
      }
      if (type === "CLOSE") {
        for (const entry of this.#open) if (entry.id === id && entry.socket === socket) this.#open.delete(entry);
      }
      if (type === "REQ") this.asked.push({ relay: url, filters });
      if (type !== "REQ" || relay.silent) return;
      this.#open.add({ url, id, filters, socket });
      setTimeout(() => {
        const found = filters.flatMap((filter) =>
          relay.events
            .filter((event) => matchFilter(filter, event))
            .sort((a, b) => b.created_at - a.created_at)
            .slice(0, filter.limit),
        );
        for (const event of found) socket.send(JSON.stringify(["EVENT", id, event]));
        socket.send(JSON.stringify(["EOSE", id]));
      }, relay.delayMs ?? 0);
    });
  }
}
