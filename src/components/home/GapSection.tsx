import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

const gaps = [
  {
    stall: "No single owner",
    why: "AI falls between IT, data and the business, so nobody answers for the result.",
    fix: "We take the lead, from the first decision to the live system.",
  },
  {
    stall: "No spare capacity",
    why: "The people who could build it are already running the core business.",
    fix: "We do the building, and hand your team something they can own.",
  },
  {
    stall: "No route to production",
    why: "The demo skipped security, messy data and the systems it has to connect to.",
    fix: "We design for those three first. The model comes after.",
  },
];

const GapSection = () => (
  <section className="bg-background py-12 md:py-28">
    <div className="container mx-auto px-6">
      <Reveal className="grid gap-4 lg:grid-cols-12 lg:gap-8">
        <h2 className="heading-display lg:col-span-6">Why AI projects stop after the pilot</h2>
        <p className="max-w-xl text-[17px] leading-relaxed text-muted-foreground md:text-lg md:leading-relaxed lg:col-span-6">
          A demo can work well and still never reach the people it was built for. Three gaps are usually open before the
          build begins, and we plan for each of them.
        </p>
      </Reveal>

      <dl className="mt-7 md:mt-16">
        {gaps.map((g) => (
          <div key={g.stall} className="grid gap-x-8 gap-y-1.5 border-t border-ink/20 py-5 md:grid-cols-12 md:py-8">
            <dt className="text-xl font-semibold tracking-tight md:col-span-4 md:text-2xl">{g.stall}</dt>
            <dd className="text-base leading-relaxed md:text-[17px] md:leading-relaxed text-muted-foreground md:col-span-4">
              {g.why}
            </dd>
            <dd className="text-base font-medium leading-relaxed md:text-[17px] md:leading-relaxed md:col-span-4">
              {g.fix}
            </dd>
          </div>
        ))}
      </dl>

      <Link
        to="/blog/will-this-ai-project-pay-back"
        className="group mt-2 flex flex-col gap-x-8 gap-y-3 rounded-lg bg-mist p-5 transition-colors hover:bg-line md:flex-row md:items-center md:justify-between md:px-8"
      >
        <span className="max-w-3xl text-[17px] leading-snug md:text-lg md:leading-snug">
          <span className="font-semibold">If you sign off the budget: </span>
          read how to judge whether an AI project will pay back, with a worked example your finance team can copy.
        </span>
        <span className="inline-flex shrink-0 items-center gap-2 font-semibold underline decoration-ember decoration-2 underline-offset-[6px]">
          Read the method
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>
    </div>
  </section>
);

export default GapSection;
