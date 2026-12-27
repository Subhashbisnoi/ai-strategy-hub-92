import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { serviceName, type ServiceSlug } from "@/data/services";
import Reveal from "./Reveal";
import { AgentFlow, DataLayers, PlatformStack, PodGrowth, SampleRoadmap, SearchAnswer } from "./ServiceVisuals";

interface Service {
  slug: ServiceSlug;
  summary: string;
  gets: string[];
  visual: ReactNode;
}

type Tone = "start" | "build" | "extend";

/* Colour follows the tier, so the eye goes to the starting point first. */
const tones: Record<Tone, { card: string; body: string; rule: string }> = {
  start: { card: "bg-plum text-white", body: "text-[#E9D5E1]", rule: "border-white/25" },
  build: { card: "bg-ink text-white", body: "text-ink-muted", rule: "border-white/20" },
  extend: { card: "bg-[#F3DDE4] text-ink", body: "text-ink-soft", rule: "border-ink/20" },
};

const start: Service = {
  slug: "fractional-ai-office",
  summary:
    "AI leadership on retainer: roadmap, vendor selection, governance and board reporting, without a full-time hire. Begin here if you are not sure what to build, or whether to.",
  gets: [
    "A roadmap ranked by value and risk",
    "Vendor and model decisions, explained",
    "Board-ready governance reporting",
  ],
  visual: <SampleRoadmap />,
};

const build: Service[] = [
  {
    slug: "ai-agents-automation",
    summary:
      "Agents built around your workflows in operations, finance, sales and customer service, with human approval where it matters.",
    gets: [
      "Agents connected to your own systems",
      "Approval points your team controls",
      "A record of every action taken",
    ],
    visual: <AgentFlow />,
  },
  {
    slug: "data-foundations",
    summary: "Pipelines, warehousing, retrieval and integration that make company data usable by AI.",
    gets: [
      "Pipelines from systems you already run",
      "Retrieval that respects access rights",
      "Quality checks before a model sees data",
    ],
    visual: <DataLayers />,
  },
  {
    slug: "ai-platform-engineering",
    summary: "The software around the model: integrations, APIs, cloud infrastructure, evaluation and monitoring.",
    gets: [
      "APIs your existing applications can call",
      "Tests that catch quality drops early",
      "Monitoring of quality, cost and uptime",
    ],
    visual: <PlatformStack />,
  },
];

const extend: Service[] = [
  {
    slug: "ai-search-visibility",
    summary:
      "GEO and AEO: making your company accurately represented and cited in ChatGPT, Gemini, Perplexity and Google AI answers.",
    gets: [
      "A baseline of what AI tools say about you",
      "Fixes to content, sources and site structure",
      "Managed content operations, month to month",
    ],
    visual: <SearchAnswer />,
  },
  {
    slug: "india-ai-pods",
    summary:
      "An AI and engineering team in India, dedicated to you and managed by us, that can grow into your own capability centre. This is the one service where we hire a team for you.",
    gets: [
      "A dedicated team, not shared resources",
      "Hiring and delivery managed by us",
      "A path to full ownership when you want it",
    ],
    visual: <PodGrowth />,
  },
];

const ServiceCard = ({ service, tone }: { service: Service; tone: Tone }) => {
  const t = tones[tone];
  const name = serviceName(service.slug);
  const lead = tone === "start";

  const gets = (
    <ul aria-label="What you get" className={"mt-5 hidden md:block"}>
      {service.gets.map((item) => (
        <li key={item} className={`border-t py-2 text-[15px] leading-snug ${t.rule}`}>
          {item}
        </li>
      ))}
    </ul>
  );
  const ask = (
    <p className="mt-4 inline-flex items-center gap-2 md:mt-5 text-[17px] font-semibold underline decoration-2 underline-offset-[6px]">
      <Link
        to={`/contact?service=${service.slug}`}
        className="outline-none after:absolute after:inset-0"
        aria-label={`Ask about ${name}`}
      >
        Ask about this
      </Link>
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </p>
  );

  return (
    <article
      className={`group relative flex h-full flex-col rounded-lg p-5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-28px_rgba(42,15,38,0.7)] has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ember md:p-8 ${t.card} ${
        lead ? "lg:grid lg:grid-cols-2 lg:gap-14 lg:p-12" : ""
      }`}
    >
      <div>
        <h4
          className={`font-semibold leading-tight tracking-[-0.03em] ${lead ? "text-3xl md:text-[2.5rem]" : "text-[1.625rem] md:text-[1.75rem]"}`}
        >
          {name}
        </h4>
        <p className={`mt-3 text-base leading-relaxed md:text-[17px] md:leading-relaxed ${t.body}`}>
          {service.summary}
        </p>
        {lead && (
          <>
            {gets}
            {ask}
          </>
        )}
      </div>
      <div className={lead ? "mt-7 self-center lg:mt-0" : "mt-5 flex flex-1 flex-col justify-between"}>
        {service.visual}
        {!lead && (
          <div>
            {gets}
            {ask}
          </div>
        )}
      </div>
    </article>
  );
};

const Tier = ({ title, note, children }: { title: string; note: string; children: ReactNode }) => (
  <Reveal className="mt-8 md:mt-14">
    <div className="mb-4 md:mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <h3 className="heading-quiet">{title}</h3>
      <p className="text-base text-muted-foreground md:text-[17px]">{note}</p>
    </div>
    {children}
  </Reveal>
);

const ServicesSection = () => (
  <section id="services" className="bg-mist py-12 md:py-28">
    <div className="container mx-auto px-6">
      <Reveal className="grid gap-4 lg:grid-cols-12 lg:gap-8">
        <h2 className="heading-display lg:col-span-6">Six services, and where to start</h2>
        <p className="max-w-xl text-[17px] leading-relaxed text-muted-foreground md:text-lg md:leading-relaxed lg:col-span-6">
          Take one on its own or add them in order. Fractional AI Office, AI Search Visibility and India AI Pods are
          newer offers.
        </p>
      </Reveal>

      <Tier title="Start here" note="Decide what is worth doing">
        <ServiceCard service={start} tone="start" />
      </Tier>
      <Tier title="Build" note="Put it to work inside your systems">
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {build.map((service) => (
            <ServiceCard key={service.slug} service={service} tone="build" />
          ))}
        </div>
      </Tier>
      <Tier title="Extend" note="Go further once it runs">
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
          {extend.map((service) => (
            <ServiceCard key={service.slug} service={service} tone="extend" />
          ))}
        </div>
      </Tier>
    </div>
  </section>
);

export default ServicesSection;
