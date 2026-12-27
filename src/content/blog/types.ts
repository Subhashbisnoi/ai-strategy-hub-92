export interface ListItem {
  /** Optional bold opening phrase. */
  lead?: string;
  text: string;
}

/** Text may contain links written as [label](https://...). Nothing else is parsed. */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; ordered?: boolean; items: ListItem[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][]; strongRows?: number[] }
  | { type: "pull"; text: string };

export interface Article {
  slug: string;
  title: string;
  summary: string;
  /** ISO date, for example "2026-12-27". */
  date: string;
  /** Leave out to publish under the company name. */
  author?: string;
  body: Block[];
}
