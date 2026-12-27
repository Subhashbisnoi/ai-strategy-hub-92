import type { Article, Block } from "./types";
import { payback } from "./payback";
import { pilots } from "./pilots";
import { aiSearch } from "./ai-search";

export type { Article, Block, ListItem } from "./types";

/** The first article is the lead on /blog. "Next article" follows this order and loops. */
export const articles: Article[] = [payback, pilots, aiSearch];

export const getArticle = (slug?: string) => articles.find((article) => article.slug === slug);

export const getNextArticle = (article: Article) => articles[(articles.indexOf(article) + 1) % articles.length];

export const getByline = (article: Article) => article.author ?? "CollabUp";

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const blockText = (block: Block): string => {
  switch (block.type) {
    case "list":
      return block.items.map((item) => `${item.lead ?? ""} ${item.text}`).join(" ");
    case "table":
      return [block.caption, ...block.head, ...block.rows.flat()].join(" ");
    default:
      return block.text;
  }
};

const WORDS_PER_MINUTE = 220;

export const countWords = (article: Article) =>
  article.body
    .map(blockText)
    .join(" ")
    .replace(/\]\([^)]*\)/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

export const readingMinutes = (article: Article) => Math.max(1, Math.round(countWords(article) / WORDS_PER_MINUTE));

export const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
