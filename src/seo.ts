/**
 * Single source of truth for page metadata.
 * Used at build time (scripts/prerender.mjs writes it into each page's static HTML)
 * and at runtime (usePageMeta keeps <head> in sync during client-side navigation).
 */

export const SITE_URL = "https://cafeko.us";
export const SITE_NAME = "CAFÉKO";
export const OG_IMAGE = `${SITE_URL}/images/og-cafeko.jpg`;
export const INSTAGRAM_URL = "https://instagram.com/cafeko.us";
export const MAPS_URL = "https://maps.app.goo.gl/5WrhFSkjyFGNb2368";

// Must match the Google Business Profile exactly (name, address, phone consistency helps local ranking).
export const ADDRESS = {
  street: "11401 NW 12th St, 2nd Floor",
  city: "Miami",
  region: "FL",
  zip: "33172",
};
export const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.zip}`;
export const PHONE_DISPLAY = "(786) 828-0181";
export const PHONE_TEL = "+17868280181";
export const HOURS_EN = "Open daily, 9 AM – 10 PM";
export const HOURS_ES = "Abierto todos los días, 9 AM – 10 PM";

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  /** Page language. Defaults to "en". */
  lang?: "en" | "es";
  /** hreflang alternates: language code (or "x-default") -> path */
  alternates?: Record<string, string>;
};

const HOME_ALTERNATES = { en: "/", es: "/es", "x-default": "/" };

export const PAGES = {
  home: {
    path: "/",
    title: "CAFÉKO | Coffee & Real Fruit Ice Cream at Dolphin Mall, Miami",
    description:
      "CAFÉKO is the café inside EKO Padel & Pickle at Dolphin Mall, Miami: coffee, matcha, 16 oz smoothies, New Zealand–style Real Fruit Ice Cream, Biscoff & Oreo milkshakes and fresh bakery. Open daily 9 AM–10 PM.",
    alternates: HOME_ALTERNATES,
  },
  menu: {
    path: "/menu",
    title: "Menu | CAFÉKO: Coffee, Real Fruit Ice Cream, Bakery & Milkshakes",
    description:
      "CAFÉKO menu with prices: lattes & matcha, protein smoothies, build-your-own or signature Real Fruit Ice Cream, Biscoff & Oreo milkshakes, croissants, cachitos, tequeños and combos.",
  },
  iceCream: {
    path: "/real-fruit-ice-cream",
    title: "New Zealand Real Fruit Ice Cream in Miami | CAFÉKO",
    description:
      "New Zealand Real Fruit Ice Cream in Miami: build your own with strawberry, mango, pineapple, Oreo or Bon o Bon, or try Berry Bliss and Golden Biscoff Swirl. Vegan option at CAFÉKO, Dolphin Mall.",
  },
  es: {
    path: "/es",
    lang: "es",
    title: "CAFÉKO | Café y Helado de Fruta Real en Dolphin Mall, Miami",
    description:
      "CAFÉKO es la cafetería dentro de EKO Padel & Pickle en Dolphin Mall, Miami: café, matcha, smoothies de 16 oz, helado de fruta real estilo Nueva Zelanda, milkshakes de Biscoff y Oreo y panadería. Abierto todos los días de 9 AM a 10 PM.",
    alternates: HOME_ALTERNATES,
  },
} satisfies Record<string, PageMeta>;

export const TV_META: PageMeta = {
  path: "/tv",
  title: "CAFÉKO TV",
  description: "In-store screen.",
  noindex: true,
};

/** schema.org data for the business. Shown in Google's local / knowledge panel results. */
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "@id": `${SITE_URL}/#cafe`,
  name: SITE_NAME,
  alternateName: "Cafeko",
  url: SITE_URL,
  image: OG_IMAGE,
  logo: `${SITE_URL}/favicon.svg`,
  description: PAGES.home.description,
  servesCuisine: ["Coffee", "Ice Cream", "Bakery"],
  priceRange: "$",
  hasMenu: `${SITE_URL}/menu`,
  sameAs: [INSTAGRAM_URL],
  hasMap: MAPS_URL,
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.7869711,
    longitude: -80.3807141,
  },
  telephone: PHONE_TEL,
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.city,
    addressRegion: ADDRESS.region,
    postalCode: ADDRESS.zip,
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:00",
      closes: "22:00",
    },
  ],
  containedInPlace: {
    "@type": "SportsActivityLocation",
    name: "EKO Padel & Pickle",
    containedInPlace: { "@type": "ShoppingCenter", name: "Dolphin Mall" },
  },
};
