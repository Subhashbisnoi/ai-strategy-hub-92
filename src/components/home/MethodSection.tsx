import Crop from "./Crop";
import Reveal from "./Reveal";
import terrace from "@/assets/site/terrace-yellow.webp";

const phases = [
  {
    name: "Diagnose",
    what: "We sit with the people who do the work, look at the data and find where AI would change a number you already track.",
    output: "A ranked shortlist, including what not to build",
  },
  {
    name: "Design",
    what: "We set the architecture, the controls and the measure of success, and agree them with your security and finance leads.",
    output: "A design and business case you can approve",
  },
  {
    name: "Deploy",
    what: "We build in short cycles against real data, then release to a small group before everyone else.",
    output: "A live system, used by your team",
  },
  {
    name: "Operate",
    what: "We watch quality, cost and usage, fix what drifts and train your people to run it.",
    output: "A system that keeps working after launch",
  },
];

const MethodSection = () => (
  <section id="how-we-work" className="bg-ink py-24 text-white md:py-36">
    <div className="container mx-auto grid gap-14 px-6 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <Reveal>
            <h2 className="max-w-[12ch] text-[clamp(2.5rem,4.6vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              How an idea becomes a live system
            </h2>
            <Crop
              src={terrace}
              alt="A man in a yellow polo shirt stands at a terrace desk, looking out over an office campus"
              size={[1204, 1600]}
              region={[400, 590, 790, 790]}
              className="grade-warm mt-12 rounded-md lg:max-w-[440px]"
            />
          </Reveal>
        </div>
      </div>
      <ol className="lg:col-span-7">
        {phases.map((p) => (
          <li key={p.name} className="border-t border-white/20 py-10 first:border-t-0 first:pt-0 last:pb-0 md:py-12">
            <Reveal>
              <h3 className="text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{p.name}</h3>
              <div className="mt-6 grid gap-5 md:grid-cols-2 md:gap-8">
                <p className="text-[17px] leading-relaxed text-ink-muted">{p.what}</p>
                <p className="text-[17px] leading-relaxed">
                  <span className="block text-ink-muted">You leave with</span>
                  <span className="font-semibold text-saffron">{p.output}</span>
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default MethodSection;
