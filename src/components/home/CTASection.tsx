import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Crop from "./Crop";
import Reveal from "./Reveal";
import portrait from "@/assets/site/subhash-portrait-graded.webp";

const CTASection = () => (
  <section className="grid bg-ember text-white lg:grid-cols-2">
    {/* On desktop the photo fills the panel; the crop keeps the face clear. */}
    <figure className="relative overflow-hidden lg:min-h-[720px]">
      <Crop
        src={portrait}
        alt="Subhash Bishnoi in a dark suit at Global Fintech Fest 2026"
        size={[1200, 1855]}
        region={[0, 190, 1200, 1200]}
        className="lg:absolute lg:left-1/2 lg:top-1/2 lg:min-h-full lg:w-full lg:-translate-x-1/2 lg:-translate-y-1/2"
      />
      <figcaption className="absolute bottom-0 left-0 bg-ink px-6 py-3 text-[13px] leading-snug text-ink-muted lg:text-sm">
        Subhash Bishnoi, co-founder, at Global Fintech Fest 2026
      </figcaption>
    </figure>
    <div className="flex items-center px-6 py-20 md:px-14 lg:py-24">
      <Reveal>
        <h2 className="max-w-[11ch] text-[clamp(2.75rem,5.4vw,5.25rem)] font-semibold leading-none tracking-[-0.045em]">
          Bring us the project that stalled.
        </h2>
        <p className="mt-8 max-w-md text-lg leading-relaxed md:text-xl md:leading-relaxed">
          Tell us what you were trying to change and where it stopped. You will speak to a founder, and we will say so if AI
          is the wrong answer.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Link
            to="/contact"
            className="group inline-flex h-14 items-center gap-3 rounded-md bg-white px-7 text-[17px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Talk to the founders
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <a
            href="mailto:collabup4@gmail.com"
            className="py-2 text-[17px] font-semibold underline decoration-white/60 decoration-2 underline-offset-8 hover:decoration-white"
          >
            collabup4@gmail.com
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default CTASection;
