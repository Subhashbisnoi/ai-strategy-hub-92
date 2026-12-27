import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { SERVICES } from "@/data/services";
import { AgentFlow, DataLayers, PlatformStack, PodGrowth, SearchAnswer } from "./ServiceVisuals";
import lounge from "@/assets/site/lounge-black.webp";

interface Service {
  name: string;
  summary: string;
  gets: string[];
  visual: ReactNode;
  wide?: boolean;
  /** Photo fills its half of the card instead of sitting inside the padding. */
  bleed?: boolean;
  tone: string;
  body: string;
  rule: string;
}

const services: Service[] = [
  {
    name: "Fractional AI Office",
    summary:
      "AI leadership on retainer: roadmap, vendor selection, governance and board reporting, without a full-time hire.",
    gets: ["A roadmap ranked by value and risk", "Vendor and model decisions, explained", "Board-ready governance reporting"],
    visual: (
      <img
        src={lounge}
        alt="A man in a black polo shirt works on a laptop beside a marble plinth with lilies"
        width={1204}
        height={1600}
        loading="lazy"
        className="h-full w-full scale-[1.12] object-cover object-[60%_52%] transition-transform duration-700 ease-out md:scale-[1.45] motion-safe:group-hover:scale-[1.18] motion-safe:md:group-hover:scale-[1.52]"
        style={{ transformOrigin: "56% 44%" }}
      />
    ),
    wide: true,
    bleed: true,
    tone: "bg-ink text-white",
    body: "text-ink-muted",
    rule: "border-white/20",
  },
  {
    name: "AI Agents & Automation",
    summary:
      "Agents built around your workflows in operations, finance, sales and customer service, with human approval where it matters.",
    gets: ["Agents connected to your own systems", "Approval points your team controls", "A record of every action taken"],
    visual: <AgentFlow />,
    tone: "bg-ember text-white",
    body: "text-white",
    rule: "border-white/35",
  },
  {
    name: "Data Foundations",
    summary: "Pipelines, warehousing, retrieval and integration that make company data usable by AI.",
    gets: ["Pipelines from the systems you already run", "Retrieval that respects access rights", "Quality checks before data reaches a model"],
    visual: <DataLayers />,
    tone: "bg-saffron text-ink",
    body: "text-ink",
    rule: "border-ink/30",
  },
  {
    name: "AI Platform Engineering",
    summary:
      "The software around the model: integrations, APIs, cloud infrastructure, evaluation and monitoring.",
    gets: ["APIs your existing applications can call", "Tests that catch quality drops early", "Live monitoring of quality, cost and uptime"],
    visual: <PlatformStack />,
    wide: true,
    tone: "bg-plum text-white",
    body: "text-[#E9D5E1]",
    rule: "border-white/25",
  },
  {
    name: "AI Search Visibility",
    summary:
      "GEO and AEO: making your company accurately represented and cited in ChatGPT, Gemini, Perplexity and Google AI answers.",
    gets: ["A baseline of what AI tools say about you", "Fixes to content, sources and site structure", "Managed content operations, month to month"],
    visual: <SearchAnswer />,
    wide: true,
    bleed: true,
    tone: "bg-white text-ink ring-1 ring-inset ring-ink/15",
    body: "text-muted-foreground",
    rule: "border-ink/20",
  },
  {
    name: "India AI Pods",
    summary:
      "A dedicated AI and engineering team in India, managed by us, that can grow into your own capability centre.",
    gets: ["A dedicated team, not shared resources", "Hiring and delivery managed by us", "A path to full ownership when you want it"],
    visual: <PodGrowth />,
    tone: "bg-[#F3DDE4] text-ink",
    body: "text-ink-soft",
    rule: "border-ink/20",
  },
];

const ServiceCard = ({ s }: { s: Service }) => {
  const copy = (
    <>
      <div className="flex items-start justify-between gap-6">
        <h3 className="text-[1.9rem] font-semibold leading-[1.08] tracking-[-0.03em] md:text-4xl md:leading-[1.08]">
          <Link
            to={`/contact?service=${SERVICES.find((service) => service.name === s.name)?.slug ?? ""}`}
            aria-label={`${s.name}: talk to us about this service`}
            className="outline-none after:absolute after:inset-0 after:content-['']"
          >
            {s.name}
          </Link>
        </h3>
        <ArrowRight
          aria-hidden="true"
          className="mt-1.5 h-7 w-7 shrink-0 -rotate-45 transition-transform duration-500 ease-out group-hover:rotate-0"
        />
      </div>
      <p className={`mt-5 text-[17px] leading-relaxed ${s.body}`}>{s.summary}</p>
    </>
  );
  const gets = (
    <div className="mt-8">
      <p className="text-[15px] font-semibold">What you get</p>
      <ul className="mt-3">
        {s.gets.map((g) => (
          <li key={g} className={`border-t py-3 text-[15px] leading-snug ${s.rule}`}>
            {g}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <article
      className={`group relative h-full overflow-hidden rounded-lg transition-[transform,box-shadow] duration-500 ease-out hover:shadow-[0_32px_60px_-32px_rgba(42,15,38,0.6)] has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ember motion-safe:hover:-translate-y-1 ${s.tone}`}
    >
      {s.wide ? (
        <div className="grid h-full md:grid-cols-2">
          <div className="flex flex-col justify-between p-7 md:p-9">
            <div>{copy}</div>
            {gets}
          </div>
          <div className={s.bleed ? "overflow-hidden [&>img]:aspect-[4/3] md:relative [&>img]:md:absolute [&>img]:md:inset-0 [&>img]:md:aspect-auto" : "p-7 pt-0 md:p-9 md:pl-0"}>
            {s.visual}
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col p-7 md:p-9">
          <div>{copy}</div>
          <div className="my-auto pt-8">{s.visual}</div>
          {gets}
        </div>
      )}
    </article>
  );
};

const ServicesSection = () => (
  <section id="services" className="bg-mist py-24 md:py-36">
    <div className="container mx-auto px-6">
      <Reveal className="mb-14 grid gap-6 md:mb-20 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2 className="text-[clamp(2.5rem,5vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] lg:col-span-7">
          Six services, one accountable team
        </h2>
        <p className="max-w-md text-lg leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">
          Take one on its own, or start with the Fractional AI Office and add the rest as the roadmap calls for it.
        </p>
      </Reveal>
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        {services.map((s, i) => (
          <Reveal key={s.name} className={s.wide ? "lg:col-span-7" : "lg:col-span-5"} delay={(i % 2) * 0.08}>
            <ServiceCard s={s} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
