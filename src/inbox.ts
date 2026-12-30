import { DEFAULT_RELAYS, INBOX_TIMEOUT_MS } from "./config.ts";
import type { RelayClient } from "./relay.ts";

/**
 * Where the receipt of a new Zap should go: to the relays that the recipient reads from.
 *
 * A wallet may not manage to write to any of those, and nobody would hear of it. So all the usual
 * relays are always there too, since that is where every widget looks. Just one of them isn't
 * enough, because a wallet can fail on that one too. They stand in for the recipient's own if this
 * browser can't read any of those, because then the receipt wouldn't show up.
 */
export async function receiptRelays(
  client: RelayClient,
  recipient: string,
  inbox: string[],
  signal: AbortSignal,
): Promise<string[]> {
  if (inbox.length === 0 || !(await anyAnswers(client, recipient, inbox, signal))) return DEFAULT_RELAYS;
  return [...new Set([...inbox, ...DEFAULT_RELAYS])];
}

/**
 * Resolves as soon as one of the relays has answered, or when none of them can any more. The others
 * aren't asked any longer then. An aborted `signal` ends all of them, and resolves to false.
 */
function anyAnswers(client: RelayClient, recipient: string, relays: string[], signal: AbortSignal): Promise<boolean> {
  if (signal.aborted) return Promise.resolve(false);
  const filter = { kinds: [9735], "#p": [recipient], limit: 1 };
  const enough = new AbortController();
  const stop = () => enough.abort();
  signal.addEventListener("abort", stop);
  return new Promise((resolve) => {
    const asked = relays.map(async (relay) => {
      const answered = await client.collect([relay], filter, () => {}, { timeoutMs: INBOX_TIMEOUT_MS, signal: enough.signal });
      // An aborted `collect` resolves to true too, whether the relay has answered or not.
      if (!answered || enough.signal.aborted) return;
      resolve(true);
      stop();
    });
    void Promise.all(asked).then(() => {
      signal.removeEventListener("abort", stop);
      resolve(false);
    });
  });
}

/**
 * The receipt relays of one dialog, kept up to date with the recipient's newest relay list.
 *
 * Their relays are only tried once the form is shown, and again only if the list names other relays
 * to read from. Until there is a list, the receipt goes to `fallback`.
 */
export class ReceiptRoute {
  readonly #client: RelayClient;
  readonly #signal: AbortSignal;
  #inbox: { recipient: string; relays: string[] } | undefined;
  /** The try that is current. Its key says for whom and for which relays it was made. */
  #trial: { key: string; abort: AbortController } | undefined;
  #relays: Promise<string[]>;
  #isWanted = false;

  constructor(client: RelayClient, fallback: string[], signal: AbortSignal) {
    this.#client = client;
    this.#signal = signal;
    this.#relays = Promise.resolve(fallback);
    signal.addEventListener("abort", () => this.#trial?.abort.abort());
  }

  /** Takes the relays that the recipient reads from, according to their newest list. */
  setInbox(recipient: string, relays: string[]): void {
    this.#inbox = { recipient, relays };
    this.#try();
  }

  /** Says that a Zap may follow, so the relays have to be tried. */
  prepare(): void {
    this.#isWanted = true;
    this.#try();
  }

  /** Forgets the last try, so that `prepare` asks again relays that couldn't be reached. */
  reset(): void {
    this.#trial?.abort.abort();
    this.#trial = undefined;
  }

  /** Where to request the receipt. A newer list that arrives while waiting counts too. */
  async relays(): Promise<string[]> {
    let asked: Promise<string[]>;
    let relays: string[];
    do {
      asked = this.#relays;
      relays = await asked;
    } while (asked !== this.#relays);
    return relays;
  }

  #try(): void {
    if (!this.#isWanted || !this.#inbox || this.#signal.aborted) return;
    const { recipient, relays } = this.#inbox;
    const key = [recipient, ...relays].join(" ");
    if (this.#trial?.key === key) return;
    this.#trial?.abort.abort();
    const abort = new AbortController();
    this.#trial = { key, abort };
    this.#relays = receiptRelays(this.#client, recipient, relays, abort.signal);
  }
}
