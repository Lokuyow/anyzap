import { ADDRESS_TIMEOUT_MS, PROFILE_RELAYS, RELAY_TIMEOUT_MS } from "./config.ts";
import { findProvider, payEndpoint, ZapError, type ZapProvider } from "./lnurl.ts";
import { findRelayList, supersedes, writeRelays, type Profile, type ProfileStore } from "./profiles.ts";
import { cleanRelays, type RelayClient } from "./relay.ts";
import type { Target } from "./target.ts";
import type { Filter, NostrEvent } from "./types.ts";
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

interface RecipientParams {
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

  readonly #params: RecipientParams;
  readonly #client: RelayClient;
  readonly #listener: RecipientListener;
  readonly #signal: AbortSignal;
  #unwatch: (() => void) | undefined;
  #pubkey: string | undefined;
  #profile: Profile | undefined;
  #endpointUrl: string | undefined;
  #provider: Promise<ZapProvider> | undefined;
  #ready: Promise<string>;
  #failed = false;

  constructor(params: RecipientParams) {
    this.#params = params;
    this.#client = params.client;
    this.#listener = params.listener;
    this.#signal = params.signal;
    this.#signal.addEventListener("abort", () => this.#unwatch?.());
    this.#ready = this.#start(params.force);
  }

  /** The pubkey and wallet to pay, once all relays have been heard about the newest profile. */
  async settled(): Promise<{ target: Target; pubkey: string; provider: ZapProvider }> {
    const pubkey = await this.#ready;
    if (!this.#provider) throw new ZapError(this.#endpointUrl ? "walletUnreachable" : "noAddress");
    return { target: this.target!, pubkey, provider: await this.#provider };
  }

  /** Tries again what failed before, since relays and wallets can be out of reach for a moment. */
  retry(): boolean {
    if (this.#failed) {
      this.#ready = this.#start(true);
      return true;
    }
    if (!this.#profile || !this.#endpointUrl || this.#provider) return false;
    this.#useWallet(this.#profile, this.#pubkey!);
    return true;
  }

  #start(force: boolean): Promise<string> {
    this.#failed = false;
    const ready = this.#resolve(force);
    ready.catch((error: unknown) => {
      this.#failed = true;
      this.#fail(error);
    });
    return ready;
  }

  async #resolve(force: boolean): Promise<string> {
    const { profiles, pubkey: explicitPubkey, relays: configuredRelays } = this.#params;
    const target = (this.target = await this.#params.target);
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

    this.#unwatch?.();
    this.#unwatch = profiles.watch(pubkey, (profile) => {
      this.#pubkey = pubkey;
      this.#profile = profile;
      this.#listener.onProfile?.(profile, pubkey);
      this.#useWallet(profile, pubkey);
    });
    await Promise.all([lookup, profiles.load(pubkey, profileRelays, { force })]);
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

    const filter = eventId
      ? { ids: [eventId] }
      : { kinds: [kind!], authors: [pubkey!], "#d": [address!.split(":").slice(2).join(":")] };
    await this.#collectEvent(relays, filter);
    // If the page names the recipient, nothing important depends on the event.
    if (this.event || !pubkey || this.#params.pubkey || this.#signal.aborted) return this.event;

    // Many posts are only on the relays that their author writes to. An nevent can name a wrong
    // author, but then those relays just don't have the event.
    const list = await findRelayList(this.#client, pubkey, [...PROFILE_RELAYS, ...relays], {
      timeoutMs: ADDRESS_TIMEOUT_MS,
      signal: this.#signal,
    });
    await this.#collectEvent(list ? writeRelays(list).filter((relay) => !relays.includes(relay)) : [], filter);
    return this.event;
  }

  async #collectEvent(relays: string[], filter: Filter): Promise<void> {
    const enough = new AbortController();
    const stop = () => enough.abort();
    this.#signal.addEventListener("abort", stop);
    await this.#client.collect(
      relays,
      filter,
      (event) => {
        if (supersedes(event, this.event)) this.event = event;
        // An event id names exactly one event, so the first answer is enough.
        if (filter.ids) stop();
      },
      { timeoutMs: filter.ids ? RELAY_TIMEOUT_MS : ADDRESS_TIMEOUT_MS, signal: enough.signal },
    );
    this.#signal.removeEventListener("abort", stop);
  }

  #fail(error: unknown): void {
    if (!this.#signal.aborted) this.#listener.onError?.(error);
  }
}
