import { PAGE_SIZE, RELAY_TIMEOUT_MS } from "./config.ts";
import type { RelayClient } from "./relay.ts";
import type { Target } from "./target.ts";
import type { NostrEvent } from "./types.ts";
import { parseReceipt, type ZapReceipt } from "./zap.ts";

/** The wallet's clock can be behind the visitor's, or the visitor's can be fast. */
const CLOCK_MARGIN_SECONDS = 10 * 60;

export type PageResult = "more" | "end" | "unreachable";

/** Reads the Zap receipts of one target: older ones page by page, and new ones as they come. */
export class ZapFeed {
  readonly #client: RelayClient;
  readonly #ready: Promise<Target>;
  #target: Target | undefined;
  readonly #relays: string[];
  readonly #onReceipt: (receipt: ZapReceipt) => void;
  /** Event ids, and payments as "signer invoice". */
  readonly #seen = new Set<string>();
  readonly #abort = new AbortController();
  readonly #openedAt = Math.floor(Date.now() / 1000);
  #until: number | undefined;
  #loading = false;
  #stopLive: (() => void) | undefined;
  #recipient: string | undefined;

  constructor(
    client: RelayClient,
    target: Promise<Target>,
    relays: string[],
    onReceipt: (receipt: ZapReceipt) => void,
  ) {
    this.#client = client;
    this.#ready = target.then((value) => (this.#target = value));
    this.#ready.catch(() => {}); // loadMore reports it
    this.#relays = relays;
    this.#onReceipt = onReceipt;
  }

  /** Loads the next older page. Receipts are reported while it runs. Fails if the target can't be found. */
  async loadMore(): Promise<PageResult> {
    const { receiptFilter } = await this.#ready;
    const page = new Map<string, number>();
    let foundNew = false;
    this.#loading = true;
    const answered = await this.#client.collect(
      this.#relays,
      { ...receiptFilter, limit: PAGE_SIZE, until: this.#until },
      (event) => {
        page.set(event.id, event.created_at);
        foundNew = this.#take(event) || foundNew;
      },
      { timeoutMs: RELAY_TIMEOUT_MS, signal: this.#abort.signal },
    );
    this.#loading = false;
    if (!answered) return "unreachable";
    if (page.size < PAGE_SIZE) return "end";

    // Each relay sends its own newest PAGE_SIZE receipts, so only the newest PAGE_SIZE of them
    // all are certain to have no gaps. Continue from there. What is older than that comes again
    // and is skipped as seen.
    const cursor = [...page.values()].sort((a, b) => b - a)[PAGE_SIZE - 1]!;
    // `until` includes its own second. Step over it only when that second is all there was.
    this.#until = foundNew || cursor !== this.#until ? cursor : cursor - 1;
    return "more";
  }

  /** Starts listening for new receipts, or starts over on fresh connections. */
  listen({ reconnect = false } = {}): void {
    if (this.#abort.signal.aborted) return;
    if (!this.#target) {
      void this.#ready.then(() => this.listen()).catch(() => {});
      return;
    }
    this.#stopLive?.();
    // A phone that went to a wallet app and back can hold connections that look open but are dead.
    if (reconnect && !this.#loading) this.#client.disconnect(this.#relays);
    const filter = this.#recipient ? { kinds: [9735], "#p": [this.#recipient] } : this.#target.receiptFilter;
    this.#stopLive = this.#client.subscribe(
      this.#relays,
      { ...filter, since: this.#openedAt - CLOCK_MARGIN_SECONDS },
      (event) => this.#take(event),
    );
  }

  /**
   * While a payment is expected, listens to every receipt of the recipient. Then it is found even
   * if their wallet leaves out the "e" or "a" tag that relays need to match the target.
   */
  expectFrom(recipient: string | undefined): void {
    if (recipient === this.#recipient) return;
    this.#recipient = recipient;
    this.listen();
  }

  close(): void {
    this.#abort.abort();
    this.#stopLive?.();
  }

  #take(event: NostrEvent): boolean {
    if (!this.#target || this.#abort.signal.aborted || this.#seen.has(event.id)) return false;
    this.#seen.add(event.id);
    const receipt = parseReceipt(event, this.#target);
    if (!receipt) return true;
    // Some wallets publish more than one receipt for the same payment.
    const payment = `${receipt.signer} ${receipt.invoice}`;
    if (!this.#seen.has(payment)) this.#onReceipt(receipt);
    this.#seen.add(payment);
    return true;
  }
}
