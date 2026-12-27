import { articles, getArticle } from "@/content/blog";
import { CONTACT_EMAIL } from "@/data/contact";
import { SERVICES } from "@/data/services";

export const SITE_URL = "https://www.collabup.co.in";
const SHARE_IMAGE = `${SITE_URL}/share.png`;

export interface PageMeta {
  title: string;
  description: string;
  type: "website" | "article";
  /** Absolute address, or null for pages search engines should not index. */
  canonical: string | null;
  published?: string;
  jsonLd: object[];
}

const FIRM = "An AI consulting and execution firm for mid-market and enterprise leaders. We set the strategy, build the systems and run them alongside your team.";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "CollabUp",
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  description: FIRM,
  email: CONTACT_EMAIL,
  sameAs: ["https://www.linkedin.com/company/collabuplive"],
  founder: [
    {
      "@type": "Person",
      name: "Subhash Bishnoi",
      jobTitle: "Co-founder, AI Engineering",
      sameAs: "https://linkedin.com/in/subhash-bishnoi-a068a42b1",
    },
    {
      "@type": "Person",
      name: "Rishit Rastogi",
      jobTitle: "Co-founder, AI Strategy and Operations",
      sameAs: "https://linkedin.com/in/rishit-rastogi-1aa545208",
    },
  ],
  makesOffer: SERVICES.map((service) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: service.name },
  })),
};

const pages: Record<string, { title: string; description: string }> = {
  "/": {
    title: "CollabUp | AI consulting and execution firm",
    description: `CollabUp is ${FIRM.charAt(0).toLowerCase()}${FIRM.slice(1)}`,
  },
  "/about": {
    title: "About the founders | CollabUp",
    description:
      "CollabUp is run by Subhash Bishnoi and Rishit Rastogi. See where they have worked, what they built there and how they work with clients.",
  },
  "/blog": {
    title: "Guidance for people who approve AI budgets | CollabUp",
    description: "Plain guidance on which AI projects to fund, what to settle first and what to be sceptical of.",
  },
  "/contact": {
    title: "Write to the founders | CollabUp",
    description: "Tell Subhash and Rishit what you are trying to change. A founder reads every message and replies.",
  },
  "/privacy": {
    title: "Privacy | CollabUp",
    description: "What CollabUp collects through this website, why, and how to have it deleted.",
  },
};

/** Every address that is prerendered and listed in the sitemap. */
export const PUBLIC_PATHS = [...Object.keys(pages), ...articles.map((article) => `/blog/${article.slug}`)];

const breadcrumb = (title: string, url: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Blog", item: `${SITE_URL}/blog` },
    { "@type": "ListItem", position: 2, name: title, item: url },
  ],
});

export const getMeta = (pathname: string): PageMeta => {
  const path = pathname.replace(/\/+$/, "") || "/";
  const canonical = `${SITE_URL}${path}`;

  const article = path.startsWith("/blog/") ? getArticle(path.slice("/blog/".length)) : undefined;
  if (article) {
    return {
      title: `${article.title} | CollabUp`,
      description: article.summary,
      type: "article",
      canonical,
      published: article.date,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.summary,
          datePublished: article.date,
          image: SHARE_IMAGE,
          mainEntityOfPage: canonical,
          author: article.author
            ? { "@type": "Person", name: article.author }
            : { "@type": "Organization", name: "CollabUp", url: SITE_URL },
          publisher: { "@type": "Organization", name: "CollabUp", url: SITE_URL, logo: `${SITE_URL}/icon-512.png` },
        },
        breadcrumb(article.title, canonical),
      ],
    };
  }

  const page = Object.prototype.hasOwnProperty.call(pages, path) ? pages[path] : undefined;
  if (page) return { ...page, type: "website", canonical, jsonLd: path === "/" || path === "/about" ? [organization] : [] };

  const portal = path === "/demo" || path === "/login";
  return {
    title: portal ? "FinAI demo portal" : "Page not found | CollabUp",
    description: portal ? "Sign-in for the FinAI demo." : "There is no page at this address.",
    type: "website",
    canonical: null,
    jsonLd: [],
  };
};

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Head tags for the prerendered HTML. The title is replaced separately. */
export const renderHead = (meta: PageMeta) =>
  [
    `<meta name="description" content="${escape(meta.description)}" />`,
    meta.canonical
      ? `<link rel="canonical" href="${escape(meta.canonical)}" />`
      : `<meta name="robots" content="noindex" />`,
    `<meta property="og:site_name" content="CollabUp" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:title" content="${escape(meta.title)}" />`,
    `<meta property="og:description" content="${escape(meta.description)}" />`,
    meta.canonical && `<meta property="og:url" content="${escape(meta.canonical)}" />`,
    `<meta property="og:image" content="${SHARE_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="CollabUp. We carry your AI agenda into production." />`,
    meta.published && `<meta property="article:published_time" content="${meta.published}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...meta.jsonLd.map(
      (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`,
    ),
  ]
    .filter(Boolean)
    .join("\n    ");
