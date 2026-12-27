import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import founders from "@/assets/site/founders-true.webp";

/* DOM order is headline, photo, detail, so on a phone both founders are visible
   above the fold. On desktop the photo forms the right column. */
const HeroSection = () => (
  <section className="bg-ink pt-16 text-white">
    <div className="container mx-auto grid gap-x-12 px-6 pb-10 pt-7 md:pb-20 md:pt-14 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:pb-24 lg:pt-20">
      <h1 className="max-w-[12ch] text-[clamp(2.5rem,5.2vw,5rem)] font-semibold leading-none tracking-[-0.04em] lg:col-span-6">
        We carry your AI agenda into production.
      </h1>

      <figure className="mt-6 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:mt-1">
        <img
          src={founders}
          alt="Subhash Bishnoi, left, and Rishit Rastogi, right, in dark suits at Global Fintech Fest 2026"
          width={1250}
          height={888}
          className="aspect-[1.4] w-full rounded-lg object-cover object-top lg:aspect-[1.22]"
        />
        <figcaption className="mt-3 text-sm leading-snug text-ink-muted">
          Subhash Bishnoi and Rishit Rastogi, founders, at Global Fintech Fest 2026
        </figcaption>
      </figure>

      <div className="mt-6 lg:col-span-6 lg:mt-9">
        <p className="max-w-[35rem] text-[17px] leading-relaxed md:text-xl md:leading-relaxed">
          CollabUp is an AI consulting and execution firm for mid-market and enterprise leaders. We set the strategy,
          build the systems and run them alongside your team. The person in your first meeting is the person who builds.
        </p>
        <div className="mt-6 flex flex-wrap md:mt-8 items-center gap-x-8 gap-y-4">
          <Link to="/contact" className="button-primary group">
            Talk to the founders
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            to="/#services"
            className="group hidden min-h-11 sm:inline-flex items-center gap-2 text-[17px] font-semibold underline decoration-white/40 decoration-2 underline-offset-8 transition-colors hover:decoration-white"
          >
            See what we do
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-7 max-w-[35rem] md:mt-9 border-t border-white/20 pt-5 text-base leading-relaxed text-ink-muted">
          Our founders know procurement, financial services and publishing from the inside. They have worked at 1Buy.AI,
          HSBC, M2P Fintech and TNQ Tech.
        </p>
      </div>
    </div>
  </section>
);

export default HeroSection;
