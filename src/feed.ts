import { PAGE_SIZE, RELAY_TIMEOUT_MS } from "./config.ts";
import type { RelayClient } from "./relay.ts";
import type { Target } from "./target.ts";
import type { NostrEvent } from "./types.ts";
import { parseReceipt, type ZapReceipt } from "./zap.ts";

/** The wallet's clock can be behind the visitor's, or the visitor's can be fast. */
const CLOCK_MARGIN_SECONDS = 10 * 60;

export type PageResult = "more" | "end" | "unreachable";

/** Relays that are read together. */
interface Source {
  relays: string[];
  /** Everything newer than this has been read. Undefined before the first page. */
  until?: number;
  hasAnswered: boolean;
  /** There is nothing older, or the relays stopped answering. */
  isDone: boolean;
  /** The page that is on its way. Resolves to whether a relay answered. */
  loading?: Promise<boolean>;
}

/** Reads the Zap receipts of one target: older ones page by page, and new ones as they come. */
export class ZapFeed {
  readonly #client: RelayClient;
  readonly #ready: Promise<Target>;
  #target: Target | undefined;
  /** More can be added while the first are being read. Each is read from its newest receipt on. */
  readonly #sources: Source[];
  readonly #onReceipt: (receipt: ZapReceipt) => void;
  /** Event ids, and payments as "signer invoice". */
  readonly #seen = new Set<string>();
  readonly #abort = new AbortController();
  readonly #openedAt = Math.floor(Date.now() / 1000);
  /** The list has no gaps down to this date. */
  #completeUntil = Infinity;
  #hasStarted = false;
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
    this.#sources = [{ relays, hasAnswered: false, isDone: false }];
    this.#onReceipt = onReceipt;
  }

  get #relays(): string[] {
    return this.#sources.flatMap(({ relays }) => relays);
  }

  /** Reads and watches these relays too. Returns false if all of them were known. */
  addRelays(relays: string[]): boolean {
    const known = this.#relays;
    const added = relays.filter((relay) => !known.includes(relay));
    if (added.length === 0 || this.#abort.signal.aborted) return false;
    const source: Source = { relays: added, hasAnswered: false, isDone: false };
    this.#sources.push(source);
    // Don't wait for the relays that are being read already.
    if (this.#hasStarted && this.#target) void this.#loadPage(source, this.#target);
    if (this.#stopLive) this.listen();
    return true;
  }

  /** Loads the next older page. Receipts are reported while it runs. Fails if the target can't be found. */
  async loadMore(): Promise<PageResult> {
    this.#hasStarted = true;
    const target = await this.#ready;
    const dateOf = ({ until = Infinity }: Source) => until;
    for (;;) {
      const open = this.#sources.filter(({ isDone }) => !isDone);
      if (open.length === 0) return "end";
      // Relays that were added later have to catch up first, or the list would have gaps.
      const newest = Math.max(...open.map(dateOf));
      if (newest < this.#completeUntil) {
        this.#completeUntil = newest;
        return "more";
      }
      const behind = open.filter((source) => dateOf(source) === newest);
      const load = (sources: Source[]) =>
        Promise.all(sources.map((source) => source.loading ?? this.#loadPage(source, target)));
      const answers = await load(behind);
      const silent = behind.filter((_, index) => !answers[index]);
      if (silent.length > 0 && silent.length === behind.length) {
        // Ask the others, to tell relays that are gone from a visitor who is offline.
        const others = await load(open.filter((source) => !behind.includes(source)));
        const mayComeBack = silent.some(({ hasAnswered }) => hasAnswered);
        const hasOthers = this.#sources.some(({ hasAnswered }) => hasAnswered);
        if (!others.some(Boolean) && (mayComeBack || !hasOthers)) return "unreachable";
      }
      if (this.#abort.signal.aborted) return "end";
      // The list goes on without relays that don't answer, as long as others do.
      for (const source of silent) source.isDone = true;
    }
  }

  #loadPage(source: Source, target: Target): Promise<boolean> {
    source.loading = this.#readPage(source, target).finally(() => (source.loading = undefined));
    return source.loading;
  }

  async #readPage(source: Source, { receiptFilter }: Target): Promise<boolean> {
    const { relays, until } = source;
    const page = new Map<string, number>();
    let foundNew = false;
    const answered = await this.#client.collect(
      relays,
      { ...receiptFilter, limit: PAGE_SIZE, until },
      (event) => {
        page.set(event.id, event.created_at);
        foundNew = this.#take(event) || foundNew;
      },
      { timeoutMs: RELAY_TIMEOUT_MS, signal: this.#abort.signal },
    );
    if (!answered) return false;
    source.hasAnswered = true;
    if (page.size < PAGE_SIZE) {
      source.isDone = true;
      return true;
    }
    // Each relay sends its own newest PAGE_SIZE receipts, so only the newest PAGE_SIZE of them
    // all are certain to have no gaps. Continue from there. What is older than that comes again
    // and is skipped as seen.
    const cursor = [...page.values()].sort((a, b) => b - a)[PAGE_SIZE - 1]!;
    // `until` includes its own second. Step over it only when that second is all there was.
    source.until = foundNew || cursor !== until ? cursor : cursor - 1;
    return true;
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
    if (reconnect && !this.#sources.some(({ loading }) => loading)) this.#client.disconnect(this.#relays);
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
