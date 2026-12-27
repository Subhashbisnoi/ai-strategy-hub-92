/** The six services, in the order they are shown. Slugs are used in /contact?service=<slug>. */
export const SERVICES = [
  { slug: "fractional-ai-office", name: "Fractional AI Office" },
  { slug: "ai-agents-automation", name: "AI Agents & Automation" },
  { slug: "data-foundations", name: "Data Foundations" },
  { slug: "ai-platform-engineering", name: "AI Platform Engineering" },
  { slug: "ai-search-visibility", name: "AI Search Visibility" },
  { slug: "india-ai-pods", name: "India AI Pods" },
] as const;

export type ServiceSlug = (typeof SERVICES)[number]["slug"];

export const serviceName = (slug: ServiceSlug) => SERVICES.find((service) => service.slug === slug)!.name;
