import { MotionConfig } from "framer-motion";
import Reveal from "@/components/home/Reveal";
import { LeadCard, SupportingCard } from "@/components/blog/ArticleCards";
import NewsletterForm from "@/components/blog/NewsletterForm";
import { articles } from "@/content/blog";

const Blog = () => {
  const [lead, ...supporting] = articles;

  return (
    <MotionConfig reducedMotion="user">
      <main id="main">
        <section className="pb-24 pt-16 md:pb-36">
          <div className="container mx-auto px-6">
            <div className="grid gap-6 py-14 md:py-20 lg:grid-cols-12 lg:items-end lg:gap-8">
              <h1 className="max-w-[15ch] text-[clamp(2.75rem,6vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.045em] lg:col-span-8">
                For the people who approve AI budgets.
              </h1>
              <p className="max-w-[44ch] text-lg leading-relaxed text-muted-foreground lg:col-span-4 lg:pb-2">
                Plain guidance on what to fund, what to settle first and what to be sceptical of. We publish when we
                have something useful to say.
              </p>
            </div>
            <LeadCard article={lead} />
            <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-12 lg:gap-8">
              {supporting.map((article, index) => (
                <Reveal key={article.slug} className={index % 4 === 0 || index % 4 === 3 ? "lg:col-span-7" : "lg:col-span-5"}>
                  <SupportingCard article={article} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <NewsletterForm />
      </main>
    </MotionConfig>
  );
};

export default Blog;
