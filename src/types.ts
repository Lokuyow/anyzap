import type { SignedEvent, UnsignedEvent } from "./options.ts";

export type NostrEvent = SignedEvent;
export type EventTemplate = UnsignedEvent;

export interface Filter {
  ids?: string[];
  kinds?: number[];
  authors?: string[];
  since?: number;
  until?: number;
  limit?: number;
  [key: `#${string}`]: string[] | undefined;
}

export const tagValue = (event: { tags: string[][] }, name: string): string | undefined =>
  event.tags.find((tag) => tag[0] === name)?.[1];
