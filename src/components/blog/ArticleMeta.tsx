import { type Article, formatDate, getByline, readingMinutes } from "@/content/blog";

const ArticleMeta = ({ article, className = "" }: { article: Article; className?: string }) => (
  <p className={`flex flex-wrap gap-x-5 gap-y-1 text-[15px] ${className}`}>
    <span>{getByline(article)}</span>
    <time dateTime={article.date}>{formatDate(article.date)}</time>
    <span>{readingMinutes(article)} min read</span>
  </p>
);

export default ArticleMeta;
