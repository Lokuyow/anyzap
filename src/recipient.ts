import { ADDRESS_TIMEOUT_MS, RELAY_TIMEOUT_MS } from "./config.ts";
import { findProvider, payEndpoint, ZapError, type ZapProvider } from "./lnurl.ts";
import { supersedes, type Profile, type ProfileStore } from "./profiles.ts";
import { cleanRelays, type RelayClient } from "./relay.ts";
import type { Target } from "./target.ts";
import type { NostrEvent } from "./types.ts";
import { zapReceivers } from "./zap.ts";

export interface RecipientListener {
  onProfile?(profile: Profile, pubkey: string): void;
  /** Called with undefined while the wallet is being looked up. */
  onProvider(provider: ZapProvider | undefined, pubkey: string): void;
  /** The post asks to split Zaps between several people, which this widget doesn't do. */
  onSplit?(count: number): void;
  /** The recipient is only the contact that a relay names. */
  onContact?(): void;
  onError?(error: unknown): void;
}

/**
 * Works out who gets the Zap and through which wallet.
 *
 * The wallet follows the newest profile. If a newer kind 0 names another Lightning address
 * while the dialog is open, the old one is dropped.
 */
export class Recipient {
  /** What is zapped. Known once `settled` has resolved. */
  target: Target | undefined;
  /** The zapped event, once it has been found. */
  event: NostrEvent | undefined;

  readonly #client: RelayClient;
  readonly #profiles: ProfileStore;
  readonly #listener: RecipientListener;
  readonly #signal: AbortSignal;
  #pubkey: string | undefined;
  #profile: Profile | undefined;
  #endpointUrl: string | undefined;
  #provider: Promise<ZapProvider> | undefined;
  readonly #ready: Promise<string>;

  constructor(params: {
    client: RelayClient;
    profiles: ProfileStore;
    target: Promise<Target>;
    /** Who receives the Zap, if the page says so. */
    pubkey?: string;
    relays: string[];
    /** Look the profile up anew, even if that was done a moment ago. */
    force: boolean;
    listener: RecipientListener;
    signal: AbortSignal;
  }) {
    this.#client = params.client;
    this.#profiles = params.profiles;
    this.#listener = params.listener;
    this.#signal = params.signal;
    this.#ready = this.#resolve(params.target, params.pubkey, params.relays, params.force);
    this.#ready.catch((error: unknown) => this.#fail(error));
  }

  /** The pubkey and wallet to pay, once all relays have been heard about the newest profile. */
  async settled(): Promise<{ target: Target; pubkey: string; provider: ZapProvider }> {
    const pubkey = await this.#ready;
    if (!this.#provider) throw new ZapError(this.#endpointUrl ? "walletUnreachable" : "noAddress");
    return { target: this.target!, pubkey, provider: await this.#provider };
  }

  /** Asks the wallet again if it couldn't be reached before. */
  retry(): void {
    if (this.#profile && !this.#provider) this.#useWallet(this.#profile, this.#pubkey!);
  }

  async #resolve(
    pending: Promise<Target>,
    explicitPubkey: string | undefined,
    configuredRelays: string[],
    force: boolean,
  ): Promise<string> {
    const target = (this.target = await pending);
    // Hints come from whoever wrote the identifier. They help to find the event and its author.
    const hints = cleanRelays(target.relayHints, { publicOnly: true }).slice(0, 3);
    const relays = cleanRelays([...configuredRelays, ...hints]);
    if (target.isContact && !this.#signal.aborted) this.#listener.onContact?.();

    const lookup = this.#findEvent(target, relays);
    let pubkey = explicitPubkey;
    let profileRelays = relays;
    if (!pubkey) {
      const event = await lookup;
      const receivers = event ? zapReceivers(event) : [];
      const [only] = receivers;
      if (only && receivers.length === 1) {
        pubkey = only.pubkey;
        if (only.relay) profileRelays = [...relays, ...cleanRelays([only.relay], { publicOnly: true })];
      } else {
        // Anyone can write any author into an nevent, so only the signed event itself says who
        // gets the money for a post.
        pubkey = event?.pubkey ?? (target.type === "event" ? undefined : target.pubkey);
        if (receivers.length > 1 && !this.#signal.aborted) this.#listener.onSplit?.(receivers.length);
      }
    }
    if (!pubkey) throw new ZapError("noPost");
    if (this.#signal.aborted) return pubkey;

    const unwatch = this.#profiles.watch(pubkey, (profile) => {
      this.#pubkey = pubkey;
      this.#profile = profile;
      this.#listener.onProfile?.(profile, pubkey);
      this.#useWallet(profile, pubkey);
    });
    this.#signal.addEventListener("abort", unwatch);
    await Promise.all([lookup, this.#profiles.load(pubkey, profileRelays, { force })]);
    if (!this.#profile) throw new ZapError("noProfile");
    if (!payEndpoint(this.#profile)) throw new ZapError("noAddress");
    return pubkey;
  }

  #useWallet(profile: Profile, pubkey: string): void {
    const endpoint = payEndpoint(profile);
    if (endpoint && endpoint.url === this.#endpointUrl && this.#provider) return;
    this.#endpointUrl = endpoint?.url;
    this.#provider = undefined;
    this.#listener.onProvider(undefined, pubkey);
    if (!endpoint) return;

    const provider = findProvider(endpoint);
    this.#provider = provider;
    provider.then(
      (value) => {
        if (this.#provider === provider && !this.#signal.aborted) this.#listener.onProvider(value, pubkey);
      },
      (error: unknown) => {
        if (this.#provider !== provider) return;
        this.#provider = undefined;
        this.#fail(error);
      },
    );
  }

  async #findEvent(target: Target, relays: string[]): Promise<NostrEvent | undefined> {
    const { type, eventId, address, kind, pubkey } = target;
    if (type !== "event" && type !== "address") return undefined;

    const enough = new AbortController();
    const stop = () => enough.abort();
    this.#signal.addEventListener("abort", stop);
    const filter = eventId
      ? { ids: [eventId] }
      : { kinds: [kind!], authors: [pubkey!], "#d": [address!.split(":").slice(2).join(":")] };
    await this.#client.collect(
      relays,
      filter,
      (event) => {
        if (supersedes(event, this.event)) this.event = event;
        // An event id names exactly one event, so the first answer is enough.
        if (eventId) stop();
      },
      { timeoutMs: eventId ? RELAY_TIMEOUT_MS : ADDRESS_TIMEOUT_MS, signal: enough.signal },
    );
    this.#signal.removeEventListener("abort", stop);
    return this.event;
  }

  #fail(error: unknown): void {
    if (!this.#signal.aborted) this.#listener.onError?.(error);
  }
}
