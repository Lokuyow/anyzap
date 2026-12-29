import { PAGE_SIZE, RELAY_TIMEOUT_MS } from "./config.ts";
import type { RelayClient } from "./relay.ts";
import type { Target } from "./target.ts";
import type { NostrEvent } from "./types.ts";
import { parseReceipt, type ZapReceipt } from "./zap.ts";

/** The wallet's clock can be behind the visitor's, or the visitor's can be fast. */
export const CLOCK_MARGIN_SECONDS = 10 * 60;

export type PageResult = "more" | "end" | "unreachable";

export interface FeedSeed {
  receipts: ZapReceipt[];
  isDone: boolean;
  until?: number;
  relays: string[];
  cachedAt: number;
}

export interface FeedSnapshot {
  receipts: ZapReceipt[];
  isDone: boolean;
  until?: number;
  relays: string[];
}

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
  readonly #seeded: { relays: Set<string>; until?: number; isDone: boolean } | undefined;
  readonly #onReceipt: (receipt: ZapReceipt) => void;
  /** Event ids, and payments as "signer invoice". */
  readonly #seen = new Set<string>();
  readonly #receipts: ZapReceipt[] = [];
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
    seed?: FeedSeed,
  ) {
    this.#client = client;
    this.#ready = target.then((value) => (this.#target = value));
    this.#ready.catch(() => {}); // loadMore reports it
    this.#onReceipt = onReceipt;

    if (seed) {
      const sorted = [...seed.receipts].sort((a, b) => b.createdAt - a.createdAt);
      for (const receipt of sorted) {
        if (this.#seen.has(receipt.id)) continue;
        const payment = `${receipt.signer} ${receipt.invoice}`;
        this.#seen.add(receipt.id);
        this.#seen.add(payment);
        this.#receipts.push(receipt);
      }
      const seededRelays = new Set(seed.relays);
      this.#seeded = { relays: seededRelays, until: seed.until, isDone: seed.isDone };
      const covered = relays.filter((relay) => seededRelays.has(relay));
      const uncovered = relays.filter((relay) => !seededRelays.has(relay));
      this.#sources = [];
      if (covered.length > 0) {
        this.#sources.push({ relays: covered, until: seed.until, hasAnswered: true, isDone: seed.isDone });
      }
      if (uncovered.length > 0 || this.#sources.length === 0) {
        this.#sources.push({ relays: uncovered.length > 0 ? uncovered : relays, hasAnswered: false, isDone: false });
      } else {
        this.#completeUntil = seed.isDone ? -Infinity : (seed.until ?? Infinity);
      }
    } else {
      this.#sources = [{ relays, hasAnswered: false, isDone: false }];
    }
  }

  get #relays(): string[] {
    return this.#sources.flatMap(({ relays }) => relays);
  }

  /** Reads and watches these relays too. Returns false if all of them were known or already complete. */
  addRelays(relays: string[]): boolean {
    const known = this.#relays;
    const added = relays.filter((relay) => !known.includes(relay));
    if (added.length === 0 || this.#abort.signal.aborted) return false;

    const seeded = this.#seeded;
    const seededAdded = seeded ? added.filter((relay) => seeded.relays.has(relay)) : [];
    const freshAdded = seeded ? added.filter((relay) => !seeded.relays.has(relay)) : added;

    if (seededAdded.length > 0 && seeded) {
      this.#sources.push({ relays: seededAdded, until: seeded.until, hasAnswered: true, isDone: seeded.isDone });
    }
    if (freshAdded.length > 0) {
      const source: Source = { relays: freshAdded, hasAnswered: false, isDone: false };
      this.#sources.push(source);
      // Don't wait for the relays that are being read already.
      if (this.#hasStarted && this.#target) void this.#loadPage(source, this.#target);
    }
    if (this.#stopLive) this.listen();
    return freshAdded.length > 0 || (seededAdded.length > 0 && !seeded!.isDone);
  }

  /** Returns a gap-free cacheable snapshot of the newest PAGE_SIZE receipts, if any source has answered. */
  snapshot(): FeedSnapshot | undefined {
    if (!this.#sources.some((source) => source.hasAnswered)) return undefined;
    const sorted = [...this.#receipts].sort((a, b) => b.createdAt - a.createdAt);
    const relays = [...new Set(this.#sources.filter((s) => s.hasAnswered || s.isDone).flatMap((s) => s.relays))];
    if (sorted.length > PAGE_SIZE) {
      const receipts = sorted.slice(0, PAGE_SIZE);
      // One relay can have been read less far than others, so go on from where all of them have been.
      const unfinished = this.#sources.filter(({ hasAnswered, isDone }) => hasAnswered && !isDone);
      const until = Math.max(receipts[PAGE_SIZE - 1]!.createdAt, ...unfinished.map(({ until = Infinity }) => until));
      return { receipts, isDone: false, ...(Number.isFinite(until) ? { until } : {}), relays };
    }
    const isDone = this.#sources.every((source) => source.isDone);
    const until = isDone || !Number.isFinite(this.#completeUntil) ? undefined : this.#completeUntil;
    return { receipts: sorted, isDone, ...(until !== undefined ? { until } : {}), relays };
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
  listen({ reconnect = false, since }: { reconnect?: boolean; since?: number } = {}): void {
    if (this.#abort.signal.aborted) return;
    if (!this.#target) {
      void this.#ready.then(() => this.listen({ reconnect, since })).catch(() => {});
      return;
    }
    this.#stopLive?.();
    // A phone that went to a wallet app and back can hold connections that look open but are dead.
    if (reconnect && !this.#sources.some(({ loading }) => loading)) this.#client.disconnect(this.#relays);
    const filter = this.#recipient ? { kinds: [9735], "#p": [this.#recipient] } : this.#target.receiptFilter;
    this.#stopLive = this.#client.subscribe(
      this.#relays,
      { ...filter, since: since ?? this.#openedAt - CLOCK_MARGIN_SECONDS },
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
    if (!this.#seen.has(payment)) {
      this.#receipts.push(receipt);
      this.#onReceipt(receipt);
    }
    this.#seen.add(payment);
    return true;
  }
}
