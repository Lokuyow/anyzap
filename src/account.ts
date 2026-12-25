import type { NostrEvent } from "./types.ts";

type EventTemplate = Pick<NostrEvent, "kind" | "created_at" | "tags" | "content">;

/** Somebody who is logged in to the page around the widget. */
export interface Account {
  pubkey: string;
  /** Doesn't ask the person any more once the signal is aborted, as far as that can be stopped. */
  signEvent(template: EventTemplate, signal: AbortSignal): Promise<NostrEvent>;
  /** What to say while it signs, if the person has to do something elsewhere. */
  waiting(): string | undefined;
}

let current: Account | undefined;
const listeners = new Set<() => void>();

/**
 * Who is logged in to the page. Only the site of anyzap sets this, and it isn't part of the
 * published API: elsewhere it stays undefined, and the visitor's extension signs.
 */
export const currentAccount = (): Account | undefined => current;

export function setAccount(account: Account | undefined): void {
  const isSame = account?.pubkey === current?.pubkey;
  current = account;
  if (isSame) return;
  for (const listener of [...listeners]) listener();
}

/** Calls back whenever somebody else, or nobody, is logged in. */
export function watchAccount(listener: () => void): () => void {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}
