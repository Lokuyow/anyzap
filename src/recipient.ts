import { verifyEvent } from "nostr-tools/pure";
import type { PersistentCache } from "./cache.ts";
import { ADDRESS_TIMEOUT_MS, ADMIN_TIMEOUT_MS, DEFAULT_RELAYS, PROFILE_RELAYS, RELAY_TIMEOUT_MS } from "./config.ts";
import { findProvider, payEndpoint, ZapError, type ZapProvider } from "./lnurl.ts";
import { findRelayList, supersedes, writeRelays, type Profile, type ProfileStore } from "./profiles.ts";
import { cleanRelays, type RelayClient } from "./relay.ts";
import { fetchRelayContact, type Target } from "./target.ts";
import { tagValue, type Filter, type NostrEvent } from "./types.ts";
import { zapReceivers } from "./zap.ts";

/**
 * Why the money for a relay may not go to whom the sender expects. The sender has to agree first.
 * - contact: a relay only names this account as its contact.
 * - otherAdmin: the page names somebody other than the administrator that the relay names.
 * - unknownAdmin: the page names somebody, and the relay doesn't say who runs it.
 */
export type Doubt = "contact" | "otherAdmin" | "unknownAdmin";

export interface RecipientListener {
  /** Called as soon as it is clear who receives the Zap, though their profile may never be found. */
  onPubkey?(pubkey: string): void;
  onProfile?(profile: Profile, pubkey: string): void;
  /** Called with undefined while the wallet is being looked up. */
  onProvider(provider: ZapProvider | undefined, pubkey: string): void;
  /** The newest list of the relays that the recipient uses (kind 10002). Called again if a newer one arrives. */
  onRelayList?(list: NostrEvent, pubkey: string): void;
  /** The post asks to split Zaps between several people, which this widget doesn't do. */
  onSplit?(count: number): void;
  /** Only for relays: called once it is known whether there is a doubt. */
  onDoubt?(doubt: Doubt | undefined): void;
  onError?(error: unknown): void;
}

interface RecipientParams {
  client: RelayClient;
  profiles: ProfileStore;
  cache?: PersistentCache;
  target: Promise<Target>;
  /** Pre-fetched signed event for an event or address target. Verified before use. */
  event?: NostrEvent;
  /** The id of the profile that the page supplied, if its signature is valid. */
  profileId?: string;
  /** Who receives the Zap, if the page says so. */
  pubkey?: string;
  /** The relays that the page names, if it names any. */
  relays: string[];
  /** Look the profile up anew, even if that was done a moment ago. */
  force: boolean;
  /** Use lighter profile lookup when only displaying receipts. */
  fast?: boolean;
  /** Ask `relays` before PROFILE_RELAYS when loading the profile. */
  preferRelays?: boolean;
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
    // The usual relays have posts and Zaps. For profiles and relay lists there are others.
    let profileRelays = cleanRelays([...configuredRelays, ...hints]);
    const eventRelays = configuredRelays.length > 0 ? profileRelays : cleanRelays([...DEFAULT_RELAYS, ...hints]);
    if (target.isContact && !this.#signal.aborted) this.#listener.onDoubt?.("contact");

    const supplied = verifiedTargetEvent(this.#params.event, target);
    if (supplied) this.event = supplied;
    const lookup = supplied ? Promise.resolve(supplied) : this.#findEvent(target, eventRelays, profileRelays);
    if (explicitPubkey && target.type === "relay" && this.#listener.onDoubt) void this.#examine(target.url!, explicitPubkey);
    let pubkey = explicitPubkey;
    if (!pubkey) {
      const event = await lookup;
      const receivers = event ? zapReceivers(event) : [];
      const [only] = receivers;
      if (only && receivers.length === 1) {
        pubkey = only.pubkey;
        if (only.relay) profileRelays = [...profileRelays, ...cleanRelays([only.relay], { publicOnly: true })];
      } else {
        // Anyone can write any author into an nevent, so only the signed event itself says who
        // gets the money for a post.
        pubkey = event?.pubkey ?? (target.type === "event" ? undefined : target.pubkey);
        if (receivers.length > 1 && !this.#signal.aborted) this.#listener.onSplit?.(receivers.length);
      }
    }
    if (!pubkey) throw new ZapError("noPost");
    if (this.#signal.aborted) return pubkey;
    this.#listener.onPubkey?.(pubkey);

    this.#unwatch?.();
    const watches = [
      profiles.watch(pubkey, (profile) => {
        this.#pubkey = pubkey;
        this.#profile = profile;
        this.#listener.onProfile?.(profile, pubkey);
        this.#useWallet(profile, pubkey);
      }),
      profiles.watchRelayList(pubkey, (list) => this.#listener.onRelayList?.(list, pubkey)),
    ];
    this.#unwatch = () => watches.forEach((unwatch) => unwatch());
    const [, isCurrent] = await Promise.all([
      lookup,
      profiles.load(pubkey, profileRelays, { force, fast: this.#params.fast, preferRelays: this.#params.preferRelays }),
    ]);
    // A profile saved earlier may name a wallet that its owner has left. It can be shown, but it isn't
    // paid unless a relay still has a profile of theirs, or the page supplied this very one.
    const isSupplied = this.#params.profileId !== undefined && profiles.idOf(pubkey) === this.#params.profileId;
    if (force && !isCurrent && !isSupplied) {
      this.#endpointUrl = undefined;
      this.#provider = undefined;
      throw new ZapError("noProfile");
    }
    if (!this.#profile) throw new ZapError("noProfile");
    if (!payEndpoint(this.#profile)) throw new ZapError("noAddress");
    return pubkey;
  }

  /** Whoever wrote the page can name anybody, so compare that with what the relay says. */
  async #examine(url: string, pubkey: string): Promise<void> {
    const admin = await fetchRelayContact(url, ADMIN_TIMEOUT_MS).catch(() => undefined);
    if (this.#signal.aborted) return;
    this.#listener.onDoubt?.(admin === pubkey ? undefined : admin ? "otherAdmin" : "unknownAdmin");
  }

  #useWallet(profile: Profile, pubkey: string): void {
    const endpoint = payEndpoint(profile);
    if (endpoint && endpoint.url === this.#endpointUrl && this.#provider) return;
    this.#endpointUrl = endpoint?.url;
    this.#provider = undefined;
    this.#listener.onProvider(undefined, pubkey);
    if (!endpoint) return;

    const provider = findProvider(endpoint, { force: this.#params.force, cache: this.#params.cache });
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

  async #findEvent(target: Target, relays: string[], profileRelays: string[]): Promise<NostrEvent | undefined> {
    const { type, eventId, address, kind, pubkey } = target;
    if (type !== "event" && type !== "address") return undefined;

    const filter = eventId
      ? { ids: [eventId] }
      : { kinds: [kind!], authors: [pubkey!], "#d": [address!.split(":").slice(2).join(":")] };
    await this.#collectEvent(relays, filter);
    // If the page names the recipient, nothing hangs on the event.
    if (this.event || !pubkey || this.#params.pubkey || this.#signal.aborted) return this.event;

    // Many posts are only on the relays that their author writes to. An nevent can name a wrong
    // author, but then those relays just don't have the event.
    const asked = new Set(relays);
    const askWriteRelays = async (list: NostrEvent) => {
      const rest = writeRelays(list).filter((relay) => !asked.has(relay));
      for (const relay of rest) asked.add(relay);
      await this.#collectEvent(rest, filter);
    };
    // A post never changes, so a list that is known already will do if its relays have it. An
    // article can have a newer version on relays that only a newer list names.
    const known = eventId ? this.#params.profiles.relayList(pubkey) : undefined;
    if (known) await askWriteRelays(known);
    if (this.event || this.#signal.aborted) return this.event;

    const list = await findRelayList(this.#client, pubkey, [...PROFILE_RELAYS, ...profileRelays], {
      timeoutMs: ADDRESS_TIMEOUT_MS,
      signal: this.#signal,
    });
    if (list) {
      this.#params.profiles.offer(list);
      await askWriteRelays(list);
    }
    return this.event;
  }

  async #collectEvent(relays: string[], filter: Filter): Promise<void> {
    // A signal that has aborted already says nothing more to the listener below.
    if (this.#signal.aborted) return;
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

function verifiedTargetEvent(event: NostrEvent | undefined, target: Target): NostrEvent | undefined {
  if (!event || typeof event !== "object") return undefined;
  const { id, pubkey, created_at, kind, tags, content, sig } = event;
  const plain = { id, pubkey, created_at, kind, tags, content, sig };
  try {
    if (!verifyEvent(plain)) return undefined;
  } catch {
    return undefined;
  }
  if (target.type === "event") return plain.id === target.eventId ? plain : undefined;
  if (target.type === "address") {
    const d = target.address!.split(":").slice(2).join(":");
    return plain.kind === target.kind && plain.pubkey === target.pubkey && (tagValue(plain, "d") ?? "") === d
      ? plain
      : undefined;
  }
  return undefined;
}
