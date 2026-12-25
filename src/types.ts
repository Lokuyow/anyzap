export interface NostrEvent {
  id: string;
  pubkey: string;
  created_at: number;
  kind: number;
  tags: string[][];
  content: string;
  sig: string;
}

export type EventTemplate = Pick<NostrEvent, "kind" | "created_at" | "tags" | "content">;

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
