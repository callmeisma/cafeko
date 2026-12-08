/**
 * Build step: turns the single-page app into real HTML pages search engines can read.
 *
 * For every public page in src/seo.ts this writes a static HTML file containing the
 * rendered content plus page-specific <title>, description, canonical and JSON-LD.
 * The browser then hydrates it into the normal React app.
 *
 *   /      -> dist/index.html
 *   /menu  -> dist/menu.html   (GitHub Pages serves /menu from menu.html with a 200)
 *
 * Also writes sitemap.xml and robots.txt. Runs after `vite build` and the SSR build.
 */
import { readFile, writeFile, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dist = resolve("dist");
const ssrDir = resolve("dist-ssr");

const { render, structuredData, PAGES, SITE_URL } = await import(
  pathToFileURL(resolve(ssrDir, "entry-server.js")).href
);

const template = await readFile(resolve(dist, "index.html"), "utf8");
const HEAD_BLOCK = /<!--head:start-->[\s\S]*?<!--head:end-->/;
const APP_SLOT = "<!--app-html-->";
if (!HEAD_BLOCK.test(template) || !template.includes(APP_SLOT)) {
  throw new Error("index.html is missing the <!--head:start/end--> or <!--app-html--> markers");
}

const attr = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const text = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Stop "</script>" inside the data from closing the tag early.
const json = (data) => JSON.stringify(data).replace(/</g, "\\u003c");

function headFor(page) {
  const url = SITE_URL + page.path;
  return [
    `<title>${text(page.title)}</title>`,
    `<meta name="description" content="${attr(page.description)}" />`,
    `<meta name="robots" content="${page.noindex ? "noindex, nofollow" : "index, follow"}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${attr(page.title)}" />`,
    `<meta property="og:description" content="${attr(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    ...Object.entries(page.alternates ?? {}).map(
      ([lang, path]) => `<link rel="alternate" hreflang="${lang}" href="${SITE_URL}${path}" />`,
    ),
    ...structuredData(page.path).map(
      (data) => `<script type="application/ld+json">${json(data)}</script>`,
    ),
  ].join("\n    ");
}

const pages = Object.values(PAGES);

for (const page of pages) {
  const lang = page.lang ?? "en";
  const html = template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('content="en_US"', `content="${lang === "es" ? "es_US" : "en_US"}"`)
    .replace(HEAD_BLOCK, () => headFor(page))
    .replace(APP_SLOT, () => render(page.path));

  const file = page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`;
  await writeFile(resolve(dist, file), html);
  console.log(`prerendered ${page.path} -> dist/${file}`);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((p) => !p.noindex)
  .map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
await writeFile(resolve(dist, "sitemap.xml"), sitemap);

await writeFile(
  resolve(dist, "robots.txt"),
  `User-agent: *
Allow: /
# In-store TV screens
Disallow: /tv/

Sitemap: ${SITE_URL}/sitemap.xml
`,
);

await rm(ssrDir, { recursive: true, force: true });
console.log("wrote sitemap.xml and robots.txt");
