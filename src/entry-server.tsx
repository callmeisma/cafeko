/* eslint-disable react-refresh/only-export-components -- build-time entry, never hot-reloaded */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";

import { AppRoutes } from "./App";
import { PAGES, SITE_URL, businessJsonLd } from "./seo";
import * as menu from "./data/menu";
import type { MenuItem } from "./data/menu";
import { FAQ_EN, FAQ_ES, ICE_CREAM_FAQ, type Faq } from "./content/faq";

export { PAGES, SITE_URL };

/** Renders a route to HTML at build time (see scripts/prerender.mjs). */
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  );
}

function menuSection(name: string, items: MenuItem[]) {
  return {
    "@type": "MenuSection",
    name,
    hasMenuItem: items
      // Add-ons ("+$0.75") aren't dishes; leave them out of the schema
      .filter((item) => item.price && !item.price.startsWith("+"))
      .map((item) => ({
        "@type": "MenuItem",
        name: item.name,
        ...(item.description && { description: item.description }),
        offers: {
          "@type": "Offer",
          price: item.price.replace(/[^0-9.]/g, ""),
          priceCurrency: "USD",
        },
      })),
  };
}

/**
 * schema.org blocks for a page's <head>. The menu uses the static data in data/menu.ts;
 * the live Google Sheet only loads in the browser, so keep that file reasonably current.
 */
function faqPage(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

const FAQ_BY_PATH: Record<string, Faq[]> = {
  [PAGES.home.path]: FAQ_EN,
  [PAGES.es.path]: FAQ_ES,
  [PAGES.iceCream.path]: ICE_CREAM_FAQ,
};

export function structuredData(path: string): object[] {
  const faq = FAQ_BY_PATH[path];
  if (faq) return [businessJsonLd, faqPage(faq)];
  if (path !== PAGES.menu.path) return [businessJsonLd];

  return [
    businessJsonLd,
    {
      "@context": "https://schema.org",
      "@type": "Menu",
      "@id": `${SITE_URL}/menu#menu`,
      name: "CAFÉKO Menu",
      url: `${SITE_URL}/menu`,
      inLanguage: "en",
      hasMenuSection: [
        menuSection("Coffee & Matcha", menu.coffee),
        menuSection("Smoothies", menu.smoothies),
        menuSection("Real Fruit Ice Cream", menu.iceCream),
        menuSection("Milkshakes", menu.milkshakes),
        menuSection("Food & Bakery", menu.food),
        menuSection("Combos", menu.combos),
        menuSection("Drinks", menu.drinks),
      ].filter((section) => section.hasMenuItem.length > 0),
    },
  ];
}
