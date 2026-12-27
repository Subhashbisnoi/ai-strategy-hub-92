import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/content/blog";
import ArticleArt from "./ArticleArt";
import ArticleMeta from "./ArticleMeta";

const focusRing =
  "has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ember";

const Arrow = () => (
  <ArrowRight
    className="h-7 w-7 shrink-0 -rotate-45 transition-transform duration-300 group-hover:rotate-0"
    aria-hidden="true"
  />
);

export const LeadCard = ({ article }: { article: Article }) => (
  <article
    className={`group relative grid overflow-hidden rounded-lg bg-ink text-white transition-transform duration-300 motion-safe:hover:-translate-y-1 lg:grid-cols-12 ${focusRing}`}
  >
    <div className="h-[380px] sm:h-[460px] lg:col-span-7 lg:h-auto lg:min-h-[580px]">
      <ArticleArt slug={article.slug} />
    </div>
    <div className="flex flex-col justify-between gap-12 p-6 sm:p-9 lg:col-span-5 lg:p-11">
      <div>
        <h2 className="text-balance text-[clamp(2rem,3.3vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
          <Link to={`/blog/${article.slug}`} className="outline-none after:absolute after:inset-0">
            {article.title}
          </Link>
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-ink-muted">{article.summary}</p>
      </div>
      <div className="flex items-end justify-between gap-6">
        <ArticleMeta article={article} className="text-ink-muted" />
        <Arrow />
      </div>
    </div>
  </article>
);

export const SupportingCard = ({ article }: { article: Article }) => (
  <article
    className={`group relative flex h-full flex-col overflow-hidden rounded-lg bg-mist transition-transform duration-300 motion-safe:hover:-translate-y-1 ${focusRing}`}
  >
    <div className="h-[380px] sm:h-[440px]">
      <ArticleArt slug={article.slug} />
    </div>
    <div className="flex flex-1 flex-col justify-between gap-10 p-6 sm:p-9">
      <div>
        <h2 className="text-balance max-w-[20ch] text-[clamp(1.75rem,2.6vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
          <Link to={`/blog/${article.slug}`} className="outline-none after:absolute after:inset-0">
            {article.title}
          </Link>
        </h2>
        <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-muted-foreground">{article.summary}</p>
      </div>
      <div className="flex items-end justify-between gap-6">
        <ArticleMeta article={article} className="text-muted-foreground" />
        <Arrow />
      </div>
    </div>
  </article>
);
