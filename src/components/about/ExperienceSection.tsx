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
  <section className="bg-background py-12 md:py-28">
    <div className="container mx-auto px-6">
      <Reveal>
        <h2 className="heading-display">Three fields we know from the inside</h2>
      </Reveal>
      <ul className="mt-8 grid gap-x-10 md:mt-12 lg:grid-cols-3">
        {fields.map((f) => (
          <li key={f.name} className="border-t border-ink/20 py-6 md:py-8">
            <h3 className="heading-quiet">{f.name}</h3>
            <p className="mt-3 text-base leading-relaxed md:text-[17px] md:leading-relaxed text-muted-foreground">
              {f.knows}
            </p>
            <p className="mt-3 text-base font-medium">{f.from}</p>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-4 rounded-lg bg-mist p-6 md:mt-12 md:p-8 lg:grid-cols-12 lg:gap-8">
        <h2 className="heading-quiet lg:col-span-3">Competition results</h2>
        <ul className="grid md:grid-cols-3 md:gap-8 lg:col-span-9">
          {honours.map((h) => (
            <li key={h.title} className="border-t border-ink/20 py-4 md:border-t-0 md:py-0">
              <p className="text-lg font-semibold leading-snug tracking-tight">{h.title}</p>
              <p className="mt-1 text-base text-muted-foreground">
                {h.result}. {h.who}.
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
