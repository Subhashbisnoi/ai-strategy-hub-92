import Reveal from "@/components/home/Reveal";

const fields = [
  {
    name: "Supply chain and procurement",
    knows: "How components are scored for risk, how distributors are checked and where purchasing cost hides.",
    from: "Subhash, at 1Buy.AI",
  },
  {
    name: "Banking and fintech",
    knows: "How financial crime is analysed, how merchants are grouped and how transactions are read for patterns.",
    from: "Rishit, at HSBC and M2P Fintech",
  },
  {
    name: "Documents and publishing",
    knows: "How large volumes of documents are read, sorted and checked, and where a person still has to look.",
    from: "Subhash, at TNQ Tech",
  },
];

const honours = [
  { result: "Winners", title: "IEEE Hacksagon 2025", who: "Subhash and Rishit" },
  { result: "Third place", title: "Blend AI for Good 2.0, 2026", who: "Subhash and Rishit" },
  { result: "Winner", title: "BuildShip Agentic AI Hackathon", who: "Rishit" },
];

const ExperienceSection = () => (
  <section className="bg-background py-24 md:py-36">
    <div className="container mx-auto px-6">
      <Reveal>
        <h2 className="max-w-[18ch] text-[clamp(2.5rem,5vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          Three fields we already know from the inside
        </h2>
      </Reveal>
      <ul className="mt-14 md:mt-20">
        {fields.map((f) => (
          <li key={f.name} className="border-t border-ink/20 py-9 md:py-12">
            <Reveal className="grid gap-x-8 gap-y-4 lg:grid-cols-12">
              <h3 className="max-w-[14ch] text-[clamp(1.9rem,3.2vw,3rem)] font-semibold leading-[1.05] tracking-[-0.035em] lg:col-span-5">
                {f.name}
              </h3>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="text-xl leading-relaxed">{f.knows}</p>
                <p className="mt-3 text-[15px] font-semibold text-ember">{f.from}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-10 grid overflow-hidden rounded-lg bg-saffron lg:grid-cols-12">
        <h2 className="p-7 text-3xl font-semibold leading-tight tracking-[-0.03em] md:p-10 lg:col-span-3">
          Recognition
        </h2>
        <ul className="grid px-7 pb-4 md:grid-cols-3 md:gap-8 md:px-10 md:pb-10 lg:col-span-9 lg:pl-0 lg:pt-10">
          {honours.map((h) => (
            <li key={h.title} className="border-t border-ink/30 py-5 md:pb-0">
              <p className="text-2xl font-semibold tracking-tight">{h.result}</p>
              <p className="mt-1 text-[17px] leading-snug">{h.title}</p>
              <p className="mt-2 text-[15px]">{h.who}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default ExperienceSection;
