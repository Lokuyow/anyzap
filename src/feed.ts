import { PAGE_SIZE, RELAY_TIMEOUT_MS, STRAGGLER_MS } from "./config.ts";
import type { RelayClient } from "./relay.ts";
import type { Target } from "./target.ts";
import type { Filter, NostrEvent } from "./types.ts";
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
  /** Only those that answered every time. The others have to be read from the start. */
  relays: string[];
  /** Some relays aren't among them. */
  isPartial: boolean;
  /** When the newest receipts of these relays were read. For a seed that is when it was made. */
  cachedAt: number;
}

/** What was read before, by an earlier feed. */
interface Seeded {
  relays: Set<string>;
  until?: number;
  isDone: boolean;
  readAt: number;
}

/** Relays that are read together. */
interface Source {
  relays: string[];
  /** Everything newer than this has been read. Undefined before the first page. */
  until?: number;
  hasAnswered: boolean;
  /** Those of the relays that answered for every page so far. Undefined before the first page. */
  complete?: string[];
  /** When its newest receipts were read. */
  readAt?: number;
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
  readonly #seeded: Seeded | undefined;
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
  /** Set from the call of `listen` on, which can be before there is a subscription. */
  #isListening = false;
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
      this.#seeded = { relays: seededRelays, until: seed.until, isDone: seed.isDone, readAt: seed.cachedAt };
      const covered = relays.filter((relay) => seededRelays.has(relay));
      const uncovered = relays.filter((relay) => !seededRelays.has(relay));
      this.#sources = [];
      if (covered.length > 0) {
        this.#sources.push(this.#seededSource(this.#seeded, covered));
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

  #seededSource({ until, isDone, readAt }: Seeded, relays: string[]): Source {
    return { relays, until, isDone, readAt, complete: relays, hasAnswered: true };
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
      this.#sources.push(this.#seededSource(seeded, seededAdded));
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
    const read = this.#sources.filter(({ hasAnswered }) => hasAnswered);
    if (read.length === 0) return undefined;
    const sorted = [...this.#receipts].sort((a, b) => b.createdAt - a.createdAt);
    const relays = [...new Set(read.flatMap(({ complete = [] }) => complete))];
    const about = {
      relays,
      isPartial: this.#relays.some((relay) => !relays.includes(relay)),
      cachedAt: Math.min(...read.map(({ readAt = 0 }) => readAt)),
    };
    if (sorted.length > PAGE_SIZE) {
      const receipts = sorted.slice(0, PAGE_SIZE);
      // One relay can have been read less far than others, so go on from where all of them have been.
      const unfinished = this.#sources.filter(({ hasAnswered, isDone }) => hasAnswered && !isDone);
      const until = Math.max(receipts[PAGE_SIZE - 1]!.createdAt, ...unfinished.map(({ until = Infinity }) => until));
      return { receipts, isDone: false, ...(Number.isFinite(until) ? { until } : {}), ...about };
    }
    const isDone = this.#sources.every((source) => source.isDone);
    const until = isDone || !Number.isFinite(this.#completeUntil) ? undefined : this.#completeUntil;
    return { receipts: sorted, isDone, ...(until !== undefined ? { until } : {}), ...about };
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
      // A list that was closed meanwhile says nothing about the relays.
      if (this.#abort.signal.aborted) return "end";
      const silent = behind.filter((_, index) => !answers[index]);
      if (silent.length > 0 && silent.length === behind.length) {
        // Ask the others, to tell relays that are gone from a visitor who is offline.
        const others = await load(open.filter((source) => !behind.includes(source)));
        const mayComeBack = silent.some(({ hasAnswered }) => hasAnswered);
        const hasOthers = this.#sources.some(({ hasAnswered }) => hasAnswered);
        if (this.#abort.signal.aborted) return "end";
        if (!others.some(Boolean) && (mayComeBack || !hasOthers)) return "unreachable";
      }
      // The list goes on without relays that don't answer, as long as others do.
      for (const source of silent) {
        source.isDone = true;
        source.complete = [];
      }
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
    const startedAt = Date.now();
    const complete: string[] = [];
    // Once the page is full, the list doesn't wait long for the rest of the relays. They stay
    // asked, so their Zaps still arrive, but what they have read doesn't count as complete.
    let isOverdue = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let goOn: () => void = () => {};
    const enough = new Promise<boolean>((resolve) => (goOn = () => resolve(true)));
    const check = () => {
      if (isOverdue && page.size >= PAGE_SIZE) goOn();
    };
    const collected = this.#client.collect(
      relays,
      { ...receiptFilter, limit: PAGE_SIZE, until },
      (event) => {
        page.set(event.id, event.created_at);
        foundNew = this.#take(event) || foundNew;
        check();
      },
      {
        timeoutMs: RELAY_TIMEOUT_MS,
        signal: this.#abort.signal,
        onAnswer: (relay) => {
          complete.push(relay);
          timer ??= setTimeout(() => {
            isOverdue = true;
            check();
          }, STRAGGLER_MS);
        },
      },
    );
    const answered = await Promise.race([collected, enough]);
    clearTimeout(timer);
    if (!answered) return false;
    source.hasAnswered = true;
    source.readAt ??= startedAt;
    source.complete = source.complete?.filter((relay) => complete.includes(relay)) ?? [...complete];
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

  #liveFilter(target: Target): Filter {
    return this.#recipient ? { kinds: [9735], "#p": [this.#recipient] } : target.receiptFilter;
  }

  get isListening(): boolean {
    return this.#isListening;
  }

  /** Starts listening for new receipts, or starts over on fresh connections. */
  listen({ reconnect = false, since }: { reconnect?: boolean; since?: number } = {}): void {
    if (this.#abort.signal.aborted) return;
    this.#isListening = true;
    if (!this.#target) {
      void this.#ready
        .then(() => {
          if (this.#isListening) this.listen({ reconnect, since });
        })
        .catch(() => {});
      return;
    }
    this.#stopLive?.();
    // A phone that went to a wallet app and back can hold connections that look open but are dead.
    if (reconnect && !this.#sources.some(({ loading }) => loading)) this.#client.disconnect(this.#relays);
    const filter = this.#liveFilter(this.#target);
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
    const target = this.#target;
    const before = target && this.#liveFilter(target);
    this.#recipient = recipient;
    // For a profile both filters can be the same, and then the running subscription stays.
    if (this.#stopLive && sameFilter(before!, this.#liveFilter(target!))) return;
    this.listen();
  }

  /** Ends the live subscription, and whatever was expected with it, until `listen` or `expectFrom`. */
  stopListening(): void {
    this.#recipient = undefined;
    this.#isListening = false;
    this.#stopLive?.();
    this.#stopLive = undefined;
  }

  close(): void {
    this.#abort.abort();
    this.stopListening();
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

/** Whether two filters ask for the same, in whatever order. */
function sameFilter(a: Filter, b: Filter): boolean {
  const spell = (filter: Filter) =>
    JSON.stringify(
      Object.entries(filter)
        .sort()
        .map(([key, value]) => [key, Array.isArray(value) ? [...value].sort() : value]),
    );
  return spell(a) === spell(b);
}
