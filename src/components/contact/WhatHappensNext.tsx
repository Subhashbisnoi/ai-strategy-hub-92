import Reveal from "@/components/home/Reveal";

const points = [
  {
    title: "A founder reads it and replies.",
    detail: "Your message goes to Subhash and Rishit. There is no account manager to pass it on.",
  },
  {
    title: "On the first call, both of us answer.",
    detail:
      "Tell us what you were trying to change and where it stopped. If a rule, a report or a process change would fix it, we say so then.",
  },
  {
    title: "If it is worth pursuing, we start with Diagnose.",
    detail:
      "We check access and data quality first, so any blocker shows up before you commit to a build. You leave with a ranked shortlist, including what not to build.",
  },
];

const WhatHappensNext = () => (
  <section className="bg-mist py-24 md:py-32">
    <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-12 lg:gap-8">
      <Reveal className="lg:col-span-5">
        <h2 className="max-w-[13ch] text-balance text-[clamp(2.5rem,4.6vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          What happens after you write
        </h2>
      </Reveal>
      <ol className="lg:col-span-7">
        {points.map((point) => (
          <li key={point.title} className="border-t border-ink/20 py-8 first:border-t-0 first:pt-0 last:pb-0 md:py-10">
            <Reveal>
              <h3 className="text-[1.65rem] font-semibold leading-[1.15] tracking-[-0.03em] md:text-[2rem]">{point.title}</h3>
              <p className="mt-4 max-w-[56ch] text-[17px] leading-relaxed text-muted-foreground">{point.detail}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default WhatHappensNext;
