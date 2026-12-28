import { nip44 } from "nostr-tools";
import type { NostrEvent } from "../../src/types.ts";
import { now, person, sign, type Person } from "../fixtures.ts";
import type { World } from "./harness.ts";

type Template = Pick<NostrEvent, "kind" | "created_at" | "tags" | "content">;

/** A signer app (NIP-46) that answers over a relay of the test. */
export class SignerApp {
  readonly asked: string[] = [];
  /** Whether the person approves signatures at once, or not yet. */
  approves = true;
  /** A page on which the app wants the person to approve signatures, if it does. */
  approvalPage: string | undefined;
  /** Whether the app names that page only with `namePage()`, as over a slow relay. */
  isSlow = false;
  /** How far the clock of the page was put forward. */
  secondsAhead = 0;
  readonly #key = person();
  readonly #world: World;
  readonly #relay: string;
  readonly #user: Person;
  #waiting: Array<() => void> = [];
  #pages: Array<() => void> = [];

  constructor(world: World, relay: string, user: Person) {
    this.#world = world;
    this.#relay = relay;
    this.#user = user;
    world.relays[relay] = { events: [] };
    world.onPublish = (at, event) => {
      if (at === relay && event.kind === 24133 && event.tags.some(([, key]) => key === this.#key.pubkey)) this.#answer(event);
    };
  }

  get url(): string {
    return `bunker://${this.#key.pubkey}?relay=${encodeURIComponent(this.#relay)}&secret=once`;
  }

  /** Scans the code, or opens the link, that a page shows. */
  scan(uri: string): void {
    const { hostname, searchParams } = new URL(uri);
    if (!searchParams.getAll("relay").some((relay) => new URL(relay).origin === this.#relay)) throw new Error("no common relay");
    this.#send(hostname, { id: "scan", result: searchParams.get("secret")! });
  }

  namePage(): void {
    for (const name of this.#pages.splice(0)) name();
  }

  approve(): void {
    for (const answer of this.#waiting.splice(0)) answer();
  }

  #send(to: string, message: { id: string; result: string; error?: string }): void {
    const content = nip44.encrypt(JSON.stringify(message), nip44.getConversationKey(this.#key.secret, to));
    this.#world.publish(this.#relay, sign(this.#key, { kind: 24133, tags: [["p", to]], content, created_at: now() + this.secondsAhead }));
  }

  #answer(event: NostrEvent): void {
    const shared = nip44.getConversationKey(this.#key.secret, event.pubkey);
    const { id, method, params } = JSON.parse(nip44.decrypt(event.content, shared)) as { id: string; method: string; params: string[] };
    this.asked.push(method);
    const reply = (result: string) => this.#send(event.pubkey, { id, result });
    if (method === "connect") reply("ack");
    else if (method === "ping") reply("pong");
    else if (method === "get_public_key") reply(this.#user.pubkey);
    else if (method === "switch_relays") reply("null");
    else if (method === "sign_event") {
      const answer = () => reply(JSON.stringify(sign(this.#user, JSON.parse(params[0]!) as Template)));
      if (this.approves) answer();
      else {
        const { approvalPage } = this;
        if (approvalPage) this.#pages.push(() => this.#send(event.pubkey, { id, result: "auth_url", error: approvalPage }));
        if (!this.isSlow) this.namePage();
        this.#waiting.push(answer);
      }
    }
  }
}
