import { useEffect } from "react";
import { SITE_URL, type PageMeta } from "../seo";

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

/**
 * Keeps <head> in sync on client-side navigation.
 * The static HTML for each page already has the same tags (see scripts/prerender.mjs);
 * this covers moving between pages without a full reload.
 */
export function usePageMeta(meta: PageMeta) {
  useEffect(() => {
    const url = SITE_URL + meta.path;
    document.title = meta.title;
    document.documentElement.lang = meta.lang ?? "en";
    setMeta("name", "description", meta.description);
    setMeta("name", "robots", meta.noindex ? "noindex, nofollow" : "index, follow");
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", url);

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = url;
  }, [meta]);
}
