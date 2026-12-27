import Crop from "./Crop";
import Reveal from "./Reveal";
import lounge from "@/assets/site/lounge-working.webp";

const gaps = [
  {
    stall: "No single owner",
    why: "AI falls between IT, data and the business, so nobody answers for the result.",
    fix: "One accountable lead, from the first decision to the live system.",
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
  <section className="bg-background py-24 md:py-36">
    <div className="container mx-auto px-6">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-6">
          <h2 className="max-w-[13ch] text-[clamp(2.5rem,5vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            The pilot worked. Then nothing shipped.
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed">
            Most leadership teams already know where AI could help. What they lack is someone to take it past the demo.
            In our experience it stalls for one of three reasons.
          </p>
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7 lg:self-end" delay={0.1}>
          <Crop
            src={lounge}
            alt="A man in a yellow polo shirt works on a laptop on a pale sofa in a bright lounge"
            size={[1600, 1204]}
            region={[230, 230, 1170, 780]}
            className="rounded-md"
          />
        </Reveal>
      </div>

      <dl className="mt-16 md:mt-20">
        {gaps.map((g) => (
          <Reveal key={g.stall}>
            <div className="grid gap-x-8 gap-y-3 border-t border-ink/20 py-8 md:grid-cols-12 md:py-10">
              <dt className="text-2xl font-semibold tracking-tight md:col-span-4 md:text-[1.75rem]">{g.stall}</dt>
              <dd className="text-[17px] leading-relaxed text-muted-foreground md:col-span-4">{g.why}</dd>
              <dd className="text-[17px] font-semibold leading-relaxed text-ember md:col-span-4">{g.fix}</dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </div>
  </section>
);

export default GapSection;
