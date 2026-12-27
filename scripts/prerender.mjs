// Runs after `vite build`. Writes one HTML file per public page, so search engines,
// AI crawlers and link previews can read each page without running JavaScript.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const out = path.resolve(process.argv[2] ?? "dist");
const ssr = path.resolve(process.argv[3] ?? "dist-ssr");

const { articles, getMeta, PUBLIC_PATHS, render, renderHead, SITE_URL } = await import(
  pathToFileURL(path.join(ssr, "entry-server.js")).href
);

const template = await readFile(path.join(out, "index.html"), "utf8");
for (const marker of ["<!--head-->", "<!--/head-->", '<div id="root"></div>']) {
  if (!template.includes(marker)) throw new Error(`index.html is missing ${marker}`);
}
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const write = async (file, url, prerendered = true) => {
  const meta = getMeta(url);
  const body = prerendered ? render(url) : "";
  if (prerendered && !body.includes("<h1")) throw new Error(`${url} rendered without a main heading`);
  // Replacement functions, because page text can contain "$".
  const html = template
    .replace(/<title>.*?<\/title>/s, () => `<title>${escape(meta.title)}</title>`)
    .replace(/<!--head-->.*?<!--\/head-->/s, () => renderHead(meta))
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  const target = path.join(out, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html);
};

for (const url of PUBLIC_PATHS) await write(url === "/" ? "index.html" : `${url.slice(1)}.html`, url);
await write("404.html", "/404");
await write("demo.html", "/demo", false);
await write("login.html", "/login", false);

const lastmod = Object.fromEntries(articles.map((article) => [`/blog/${article.slug}`, article.date]));
const urls = PUBLIC_PATHS.map((url) => {
  const date = lastmod[url] ? `<lastmod>${lastmod[url]}</lastmod>` : "";
  return `  <url><loc>${SITE_URL}${url}</loc>${date}</url>`;
});
await writeFile(
  path.join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);

await rm(ssr, { recursive: true, force: true });
console.log(`Prerendered ${PUBLIC_PATHS.length} pages, plus 404 and sitemap.xml`);
