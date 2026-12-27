import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ArticleArt from "@/components/blog/ArticleArt";
import ArticleBody from "@/components/blog/ArticleBody";
import ArticleMeta from "@/components/blog/ArticleMeta";
import { getArticle, getNextArticle, headingId } from "@/content/blog";
import NotFound from "./NotFound";

const BlogArticle = () => {
  const { slug } = useParams();
  const article = getArticle(slug);
  const title = article?.title;

  useEffect(() => {
    if (!title) return;
    const previous = document.title;
    document.title = `${title} | CollabUp`;
    return () => {
      document.title = previous;
    };
  }, [title]);

  if (!article) return <NotFound />;

  const next = getNextArticle(article);
  const headings = article.body.flatMap((block) => (block.type === "h2" ? [block.text] : []));

  return (
    <MotionConfig reducedMotion="user">
      <main>
        <article>
          <header className="pt-16">
            <div className="container mx-auto px-6 pb-12 pt-10 md:pb-16 md:pt-14">
              <Link
                to="/blog"
                className="group inline-flex items-center gap-2 py-2 text-[17px] font-semibold underline decoration-ember decoration-2 underline-offset-[6px]"
              >
                <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                All articles
              </Link>
              <div className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-12 lg:items-end">
                <h1 className="text-balance max-w-[17ch] text-[clamp(2.5rem,5.4vw,5rem)] font-semibold leading-[1] tracking-[-0.045em] lg:col-span-8">
                  {article.title}
                </h1>
                <div className="lg:col-span-4 lg:pb-2">
                  <p className="max-w-[44ch] text-lg leading-relaxed text-muted-foreground">{article.summary}</p>
                  <ArticleMeta article={article} className="mt-5 font-medium" />
                </div>
              </div>
            </div>
          </header>

          <div className="container mx-auto grid gap-12 px-6 pb-24 md:pb-36 lg:grid-cols-12 lg:gap-8">
            <aside className="hidden lg:col-span-3 lg:block">
              <nav aria-labelledby="contents" className="sticky top-28 border-t-2 border-foreground pt-5">
                <p id="contents" className="text-[17px] font-semibold">
                  In this article
                </p>
                <ul className="mt-3">
                  {headings.map((heading) => (
                    <li key={heading}>
                      <a
                        href={`#${headingId(heading)}`}
                        className="block py-1.5 text-[16px] leading-snug text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                      >
                        {heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
            <div className="border-t-2 border-foreground pt-8 lg:col-span-8 lg:col-start-5 lg:pt-10">
              <ArticleBody body={article.body} />
            </div>
          </div>
        </article>

        <section className="bg-ember py-20 text-white md:py-28">
          <div className="container mx-auto grid gap-8 px-6 lg:grid-cols-12 lg:items-end">
            <h2 className="max-w-[16ch] text-[clamp(2.25rem,4.8vw,4.5rem)] font-semibold leading-[1] tracking-[-0.04em] lg:col-span-7">
              Weighing up a project of your own?
            </h2>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-lg leading-relaxed">
                Tell us what you are considering. Both founders will talk it through with you, including whether to do it
                at all.
              </p>
              <Link
                to="/contact"
                className="group mt-7 inline-flex h-14 items-center gap-3 rounded-md bg-white px-7 text-[17px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Talk to the founders
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="container mx-auto px-6">
            <h2 className="text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold tracking-[-0.03em]">Next article</h2>
            <div className="group relative mt-8 grid overflow-hidden rounded-lg bg-mist transition-transform duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ember motion-safe:hover:-translate-y-1 lg:grid-cols-12">
              <div className="hidden h-[420px] lg:col-span-6 lg:block">
                <ArticleArt slug={next.slug} />
              </div>
              <div className="flex flex-col justify-between gap-10 p-6 sm:p-9 lg:col-span-6 lg:p-11">
                <div>
                  <h3 className="text-balance max-w-[18ch] text-[clamp(1.875rem,3vw,2.875rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
                    <Link to={`/blog/${next.slug}`} className="outline-none after:absolute after:inset-0">
                      {next.title}
                    </Link>
                  </h3>
                  <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-muted-foreground">{next.summary}</p>
                </div>
                <div className="flex items-end justify-between gap-6">
                  <ArticleMeta article={next} className="text-muted-foreground" />
                  <ArrowRight
                    className="h-7 w-7 shrink-0 -rotate-45 transition-transform duration-300 group-hover:rotate-0"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
};

export default BlogArticle;
