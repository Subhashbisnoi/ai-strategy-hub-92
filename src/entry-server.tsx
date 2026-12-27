import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

export { getMeta, PUBLIC_PATHS, renderHead, SITE_URL } from "@/lib/seo";
export { articles } from "@/content/blog";

export const render = (path: string) =>
  renderToString(<App router={(children) => <StaticRouter location={path}>{children}</StaticRouter>} />);
