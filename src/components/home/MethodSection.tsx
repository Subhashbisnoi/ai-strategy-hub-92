import Reveal from "./Reveal";
import working from "@/assets/site/laptop-work.webp";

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
    output: "A documented system and a trained team",
  },
];

const MethodSection = () => (
  <section id="how-we-work" className="bg-background py-12 md:py-28">
    <div className="container mx-auto grid gap-7 px-6 lg:grid-cols-12 lg:gap-8">
      <Reveal className="lg:col-span-5">
        <h2 className="heading-display lg:max-w-[14ch]">How an idea becomes a live system</h2>
        <img
          src={working}
          alt="A man in glasses and a black T-shirt works on a laptop at a long white desk in an empty office"
          width={1200}
          height={823}
          loading="lazy"
          className="mt-8 hidden w-full rounded-lg md:block lg:mt-12 lg:max-w-[460px]"
        />
      </Reveal>
      <ol className="lg:col-span-7">
        {phases.map((p) => (
          <li key={p.name} className="border-t border-ink/20 py-5 md:py-8">
            <h3 className="heading-quiet">{p.name}</h3>
            <p className="mt-2 max-w-[60ch] md:mt-3 text-base leading-relaxed md:text-[17px] md:leading-relaxed text-muted-foreground">
              {p.what}
            </p>
            <p className="mt-2 text-base md:mt-3 leading-relaxed md:text-[17px] md:leading-relaxed">
              You leave with:{" "}
              <span className="font-semibold">{p.output.charAt(0).toLowerCase() + p.output.slice(1)}</span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default MethodSection;
