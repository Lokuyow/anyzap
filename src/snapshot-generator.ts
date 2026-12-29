import { ADDRESS_TIMEOUT_MS, DEFAULT_RELAYS, PAGE_SIZE, PROFILE_RELAYS, RELAY_TIMEOUT_MS } from "./config.ts";
import { fetchProvider, payEndpoint } from "./lnurl.ts";
import { findRelayList, ProfileStore, readRelays, supersedes, writeRelays } from "./profiles.ts";
import { cleanRelays, createRelayClient, type RelayClient } from "./relay.ts";
import { canonicalSnapshotTarget, type ZapSnapshot } from "./snapshot.ts";
import { externalOf, parseNpub, resolveTarget, type Target } from "./target.ts";
import { tagValue, type Filter, type NostrEvent } from "./types.ts";
import { parseReceipt, zapReceivers, type ZapReceipt } from "./zap.ts";

export interface GenerateSnapshotOptions {
  target: string;
  to?: string;
  relays?: string[];
  /** Number of receipts to keep (1–100). Default: 20. */
  limit?: number;
  /** Per-relay timeout in milliseconds. Default: 8000. */
  timeoutMs?: number;
}

export interface GenerateSnapshotDeps {
  client?: RelayClient;
  fetchProvider?: typeof fetchProvider;
  resolveTarget?: typeof resolveTarget;
  now?: () => number;
}

/** Generates a signed-event snapshot JSON payload suitable for `<any-zap snapshot="...">`. */
export async function generateSnapshot(
  options: GenerateSnapshotOptions,
  deps: GenerateSnapshotDeps = {},
): Promise<ZapSnapshot> {
  const limit = Math.min(100, Math.max(1, Math.floor(options.limit ?? PAGE_SIZE)));
  const timeoutMs = options.timeoutMs ?? RELAY_TIMEOUT_MS;
  const ownClient = !deps.client;
  const baseClient = deps.client ?? createRelayClient({ idleDisconnectMs: 0 });
  const usedRelays = new Set<string>();
  const client: RelayClient = {
    collect(relays, filter, onEvent, collectOptions) {
      for (const relay of relays) usedRelays.add(relay);
      return baseClient.collect(relays, filter, onEvent, collectOptions);
    },
    subscribe(relays, filter, onEvent) {
      for (const relay of relays) usedRelays.add(relay);
      return baseClient.subscribe(relays, filter, onEvent);
    },
    disconnect(relays) {
      baseClient.disconnect(relays);
    },
  };

  try {
    const explicitRecipient = options.to ? parseNpub(options.to) : undefined;
    const target = await (deps.resolveTarget ?? resolveTarget)(options.target, explicitRecipient);
    const ownRelays = cleanRelays(options.relays ?? []);
    const hints = cleanRelays(target.relayHints, { publicOnly: true }).slice(0, 3);
    let profileHints = cleanRelays([...ownRelays, ...hints]);

    let recipientPubkey = explicitRecipient;
    if (!recipientPubkey) {
      if (target.type === "event" || target.type === "address") {
        const eventRelays = ownRelays.length > 0 ? profileHints : cleanRelays([...DEFAULT_RELAYS, ...hints]);
        const event = await findTargetEvent(client, target, eventRelays, profileHints, ownRelays.length > 0, timeoutMs);
        if (!event) throw new Error("Could not find the target event on the relays.");
        const receivers = zapReceivers(event);
        if (receivers.length === 1 && receivers[0]) {
          recipientPubkey = receivers[0].pubkey;
          if (receivers[0].relay) {
            profileHints = cleanRelays([...profileHints, ...cleanRelays([receivers[0].relay], { publicOnly: true })]);
          }
        } else {
          recipientPubkey = event.pubkey;
        }
      } else {
        recipientPubkey = target.pubkey;
      }
    }
    if (!recipientPubkey) throw new Error("Could not determine the recipient public key.");

    const profiles = new ProfileStore(client);
    let recipientList: NostrEvent | undefined;
    profiles.watchRelayList(recipientPubkey, (list) => {
      recipientList = list;
    });
    await profiles.load(recipientPubkey, profileHints, { force: true });

    const recipientProfile = profiles.get(recipientPubkey);
    if (!recipientProfile) throw new Error("Could not find the recipient profile on the relays.");
    const endpoint = payEndpoint(recipientProfile);
    if (!endpoint) throw new Error("The recipient profile has no valid Lightning address.");
    const provider = await (deps.fetchProvider ?? fetchProvider)(endpoint);
    const payee = { pubkey: recipientPubkey, signer: provider.nostrPubkey };

    const zapRelays =
      ownRelays.length > 0 ? ownRelays : cleanRelays([...DEFAULT_RELAYS, ...(recipientList ? readRelays(recipientList) : [])]);
    const rawById = new Map<string, NostrEvent>();
    const answered = await client.collect(
      zapRelays,
      { ...target.receiptFilter, limit },
      (event) => {
        rawById.set(event.id, event);
      },
      { timeoutMs },
    );
    if (!answered) throw new Error("Could not reach any relay.");

    const validPairs: Array<{ event: NostrEvent; parsed: ZapReceipt }> = [];
    const seenPayments = new Set<string>();
    const orderedRaw = [...rawById.values()].sort((a, b) => b.created_at - a.created_at);
    for (const event of orderedRaw) {
      const parsed = parseReceipt(event, target);
      if (!parsed) continue;
      const payment = `${parsed.signer} ${parsed.invoice}`;
      if (seenPayments.has(payment)) continue;
      seenPayments.add(payment);
      validPairs.push({ event, parsed });
    }

    const keptPairs = validPairs.slice(0, limit);
    const receipts = keptPairs.map(({ event }) => event);
    const isDone = rawById.size < limit;
    const oldestRaw =
      orderedRaw.length > 0 ? orderedRaw[orderedRaw.length - 1]!.created_at : undefined;
    const until = isDone ? undefined : (keptPairs.at(-1)?.event.created_at ?? oldestRaw);

    const senders = [
      ...new Set(
        keptPairs
          .map(({ parsed }) => parsed.sender)
          .filter((pk): pk is string => pk !== undefined && pk !== "" && pk !== recipientPubkey),
      ),
    ];
    if (senders.length > 0) {
      await Promise.all(
        senders.map((sender) =>
          profiles.load(sender, ownRelays, { fast: true, preferRelays: ownRelays.length > 0 }),
        ),
      );
    }

    const profileEvents: NostrEvent[] = [];
    const seenProfileIds = new Set<string>();
    for (const pubkey of [recipientPubkey, ...senders]) {
      const event = profiles.getEvent(pubkey);
      if (event && !seenProfileIds.has(event.id)) {
        seenProfileIds.add(event.id);
        profileEvents.push(event);
      }
    }
    if (recipientList && recipientList.sig !== "" && !seenProfileIds.has(recipientList.id)) {
      profileEvents.push(recipientList);
    }

    let references: NostrEvent[] = [];
    if (target.type === "profile") {
      const refKeys = [
        ...new Set(
          keptPairs
            .map(({ parsed }) => parsed.zappedAddress ?? parsed.zappedEventId)
            .filter((key): key is string => key !== undefined && key !== "" && !externalOf(key)),
        ),
      ];
      if (refKeys.length > 0) {
        const refRelays =
          ownRelays.length > 0
            ? ownRelays
            : cleanRelays([...zapRelays, ...(recipientList ? writeRelays(recipientList) : [])]);
        references = await collectReferences(client, refKeys, refRelays, timeoutMs);
      }
    }

    const generatedAt = (deps.now ?? (() => Math.floor(Date.now() / 1000)))();
    return {
      version: 1,
      generatedAt,
      target: canonicalSnapshotTarget(target),
      payee,
      relays: zapRelays,
      isDone,
      ...(until !== undefined ? { until } : {}),
      receipts,
      ...(profileEvents.length > 0 ? { profiles: profileEvents } : {}),
      ...(references.length > 0 ? { references } : {}),
    };
  } finally {
    if (ownClient && usedRelays.size > 0) {
      client.disconnect([...usedRelays]);
    }
  }
}

async function findTargetEvent(
  client: RelayClient,
  target: Target,
  eventRelays: string[],
  profileHints: string[],
  useOwnRelaysOnly: boolean,
  timeoutMs: number,
): Promise<NostrEvent | undefined> {
  const filter: Filter = target.eventId
    ? { ids: [target.eventId] }
    : { kinds: [target.kind!], authors: [target.pubkey!], "#d": [target.address!.split(":").slice(2).join(":")] };

  let found: NostrEvent | undefined;
  const collect = async (relays: string[]) => {
    if (relays.length === 0) return;
    const enough = new AbortController();
    await client.collect(
      relays,
      filter,
      (event) => {
        if (supersedes(event, found)) found = event;
        if (filter.ids) enough.abort();
      },
      { timeoutMs: filter.ids ? timeoutMs : ADDRESS_TIMEOUT_MS, signal: enough.signal },
    );
  };

  await collect(eventRelays);
  if (found || !target.pubkey || useOwnRelaysOnly) return found;

  const list = await findRelayList(client, target.pubkey, cleanRelays([...PROFILE_RELAYS, ...profileHints]), {
    timeoutMs: ADDRESS_TIMEOUT_MS,
  });
  await collect(list ? writeRelays(list).filter((relay) => !eventRelays.includes(relay)) : []);
  return found;
}

async function collectReferences(
  client: RelayClient,
  keys: string[],
  relays: string[],
  timeoutMs: number,
): Promise<NostrEvent[]> {
  const newest = new Map<string, NostrEvent>();
  const offer = (key: string, event: NostrEvent) => {
    if (supersedes(event, newest.get(key))) newest.set(key, event);
  };

  const tasks: Promise<unknown>[] = [];
  const ids = keys.filter((key) => /^[0-9a-f]{64}$/.test(key));
  if (ids.length > 0) {
    tasks.push(client.collect(relays, { ids }, (event) => offer(event.id, event), { timeoutMs }));
  }

  const addresses = keys
    .map((key) => key.match(/^(\d+):([0-9a-f]{64}):(.*)$/s))
    .filter((match): match is RegExpMatchArray => match !== null);
  if (addresses.length > 0) {
    const column = (index: number) => [...new Set(addresses.map((match) => match[index]!))];
    const wanted = new Set(addresses.map((match) => match[0]));
    const filter: Filter = { kinds: column(1).map(Number), authors: column(2), "#d": column(3) };
    tasks.push(
      client.collect(
        relays,
        filter,
        (event) => {
          const key = `${event.kind}:${event.pubkey}:${tagValue(event, "d") ?? ""}`;
          if (wanted.has(key)) offer(key, event);
        },
        { timeoutMs },
      ),
    );
  }

  await Promise.all(tasks);
  const seenIds = new Set<string>();
  const events: NostrEvent[] = [];
  for (const event of newest.values()) {
    if (seenIds.has(event.id)) continue;
    seenIds.add(event.id);
    events.push(event);
  }
  return events;
}
