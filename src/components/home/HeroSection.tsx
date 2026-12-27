import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import founders from "@/assets/site/founders-hero-graded.webp";

const rise = {
  initial: { y: 24 },
  animate: { y: 0 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
};

/* DOM order is headline, photo, detail, quote, so on a phone both founders are
   visible above the fold. On desktop the photo and quote form the right column. */
const HeroSection = () => (
  <section className="bg-ink pt-16 text-white">
    <div className="grid lg:min-h-[min(calc(100vh-4rem),860px)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr_auto]">
      <motion.h1
        {...rise}
        className="pl-grid max-w-none pb-7 pr-6 pt-9 text-[clamp(2.75rem,6.8vw,7rem)] font-semibold leading-[0.96] tracking-[-0.045em] md:pt-16 lg:col-start-1 lg:row-start-1 lg:pb-8 lg:pr-10 lg:pt-20"
      >
        <span className="block max-w-[11.5ch]">We carry your AI agenda into production.</span>
      </motion.h1>

      <figure className="flex flex-col lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <div className="relative overflow-hidden aspect-[3/2] lg:aspect-auto lg:min-h-[420px] lg:flex-1">
          <img
            src={founders}
            alt="Subhash Bishnoi, left, and Rishit Rastogi, right, in dark suits at Global Fintech Fest 2026"
            width={770}
            height={672}
            className="absolute inset-0 h-full w-full object-cover object-[50%_70%]"
          />
        </div>
        <figcaption className="px-6 py-3 text-[13px] leading-snug text-ink-muted lg:px-8 lg:text-sm">
          Subhash Bishnoi and Rishit Rastogi, founders, at Global Fintech Fest 2026
        </figcaption>
      </figure>

      <div className="pl-grid flex flex-col justify-between gap-12 pb-12 pr-6 pt-3 lg:col-start-1 lg:row-span-2 lg:row-start-2 lg:pr-12 lg:pt-0">
        <motion.div {...rise}>
          <p className="max-w-[34rem] text-[17px] leading-relaxed text-ink-muted md:text-xl md:leading-relaxed">
            CollabUp is an AI consulting and execution firm for mid-market and enterprise leaders. We set the strategy,
            build the systems and run them alongside your team.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5 md:mt-10">
            <Link
              to="/contact"
              className="group inline-flex h-14 items-center gap-3 rounded-md bg-ember px-7 text-[17px] font-semibold transition-colors hover:bg-white hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Talk to the founders
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              to="/#services"
              className="group inline-flex items-center gap-2 py-2 text-[17px] font-semibold underline decoration-white/40 decoration-2 underline-offset-8 transition-colors hover:decoration-ember-bright"
            >
              See what we do
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
        <p className="max-w-md border-t border-white/20 pt-5 text-[15px] leading-relaxed text-ink-muted">
          Before CollabUp, our founders worked at HSBC, M2P Fintech, 1Buy.AI and TNQ Tech.
        </p>
      </div>

      <p className="bg-saffron px-6 py-8 text-2xl font-semibold leading-snug tracking-tight text-ink lg:col-start-2 lg:row-start-3 lg:px-8 lg:py-9 lg:pr-28 lg:text-[1.75rem] lg:leading-snug">
        <span className="block max-w-[27ch]">The person in your first meeting is the person who builds.</span>
      </p>
    </div>
  </section>
);

export default HeroSection;
