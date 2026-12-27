import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getMeta } from "@/lib/seo";

const setTag = (selector: string, create: () => HTMLElement, attribute: string, value: string | null) => {
  let tag = document.head.querySelector<HTMLElement>(selector);
  if (value === null) {
    tag?.remove();
    return;
  }
  if (!tag) {
    tag = create();
    document.head.appendChild(tag);
  }
  tag.setAttribute(attribute, value);
};

const make = (name: string, attributes: Record<string, string>) => () => {
  const element = document.createElement(name);
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
  return element;
};

/** Keeps the title, description, canonical link and robots tag right when moving between pages. */
const PageHead = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getMeta(pathname);
    document.title = meta.title;
    setTag('meta[name="description"]', make("meta", { name: "description" }), "content", meta.description);
    setTag('link[rel="canonical"]', make("link", { rel: "canonical" }), "href", meta.canonical);
    setTag('meta[name="robots"]', make("meta", { name: "robots" }), "content", meta.canonical ? null : "noindex");
  }, [pathname]);

  return null;
};

export default PageHead;
