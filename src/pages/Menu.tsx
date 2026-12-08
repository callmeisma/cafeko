import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { MenuItem } from "../data/menu";
import { useMenuData } from "../hooks/useMenuData";
import { usePageMeta } from "../hooks/usePageMeta";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { VisitBanner } from "../components/ContentBlocks";
import { PAGES } from "../seo";

/** Cut-out product photos for signature items, keyed by menu item name. */
const SIGNATURE_IMAGES: Record<string, string> = {
  "Miami Sunrise": "/images/signature/smoothie-miami-sunrise.png",
  "Pink Rally": "/images/signature/smoothie-pink-rally.png",
  "Cocoa Pump": "/images/signature/smoothie-cocoa-pump.png",
  "Blue Magic": "/images/signature/smoothie-blue-magic.png",
  "Strawberry Bliss": "/images/signature/milkshake-strawberry-bliss.png",
  "Cookies & Cream Dream": "/images/signature/milkshake-cookies-cream-dream.png",
  "Golden Biscoff": "/images/signature/milkshake-golden-biscoff.png",
  "Berry Bliss": "/images/signature/icecream-berry-bliss.png",
  "Tropical Twist": "/images/signature/icecream-tropical-twist.png",
  "Strawberry Bon o Bon": "/images/signature/icecream-strawberry-bon-o-bon.png",
  "Strawberry Mango Bliss": "/images/signature/icecream-strawberry-mango-bliss.png",
  "Golden Biscoff Swirl": "/images/signature/icecream-golden-biscoff-swirl.png",
  "Oreo Cookie Crush": "/images/signature/icecream-oreo-cookie-crush.png",
};

/** Splits items into ungrouped ones and sub-groups ("Extras", "Muffin"…), keeping first-seen order. */
function groupBySubcategory(items: MenuItem[]) {
  const main: MenuItem[] = [];
  const groups = new Map<string, MenuItem[]>();

  for (const item of items) {
    if (!item.subcategory) {
      main.push(item);
      continue;
    }
    const group = groups.get(item.subcategory) ?? [];
    group.push(item);
    groups.set(item.subcategory, group);
  }

  return { main, subs: [...groups].map(([label, items]) => ({ label, items })) };
}

function ItemList({ items }: { items: MenuItem[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => {
        const image = SIGNATURE_IMAGES[item.name];
        return (
          <li key={item.name} className={image ? "flex items-center gap-4" : undefined}>
            {image && <img src={image} alt="" loading="lazy" className="h-28 w-auto shrink-0 object-contain sm:h-32" />}
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-3">
                <h3 className="font-boyrun text-xl uppercase leading-tight">{item.name}</h3>
                <span aria-hidden="true" className="flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-c-blue/30" />
                <span className="font-boyrun text-xl text-c-orange">{item.price}</span>
              </div>
              {item.description && (
                <p className="mt-0.5 text-[15px] leading-snug text-c-ink/75">{item.description}</p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

type SectionProps = {
  id: string;
  title: string;
  items: MenuItem[];
  intro?: ReactNode;
  className?: string;
  /** Tailwind order class (e.g. "order-3"): sets the mobile sequence; the two desktop columns keep their own order. */
  order?: string;
};

function MenuSection({ id, title, items, intro, className = "bg-white shadow-[0_10px_30px_-14px_rgba(0,0,0,0.25)]", order }: SectionProps) {
  const { main, subs } = groupBySubcategory(items);
  if (!items.length) return null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-24 rounded-[14px] p-6 sm:p-8 ${order ?? ""} ${className}`}
    >
      <h2 id={`${id}-title`} className="font-chunko tracking-[0.04em] text-4xl uppercase leading-none text-c-orange sm:text-5xl">
        {title}
      </h2>

      {intro}

      <div className="mt-6">
        <ItemList items={main} />
      </div>

      {subs.map(({ label, items: subItems }) => (
        <div key={label} className="mt-7">
          <p className="mb-3 font-boyrun text-lg text-c-ink">{label}</p>
          <ItemList items={subItems} />
        </div>
      ))}
    </section>
  );
}

const CATEGORIES = [
  { id: "coffee", label: "Coffee" },
  { id: "smoothies", label: "Smoothies" },
  { id: "ice-cream", label: "Ice Cream" },
  { id: "milkshakes", label: "Milkshakes" },
  { id: "food", label: "Food & Bakery" },
  { id: "combos", label: "Combos" },
  { id: "drinks", label: "Drinks" },
] as const;

export default function Menu() {
  usePageMeta(PAGES.menu);
  const { coffee, smoothies, drinks, iceCream, milkshakes, food, combos } = useMenuData();
  const counts: Record<(typeof CATEGORIES)[number]["id"], number> = {
    coffee: coffee.length,
    smoothies: smoothies.length,
    "ice-cream": iceCream.length,
    milkshakes: milkshakes.length,
    food: food.length,
    combos: combos.length,
    drinks: drinks.length,
  };

  return (
    <>
      <Navbar />

      <main className="text-c-ink">
        {/* HEADER */}
        <header className="px-6 pb-8 pt-6 text-center lg:px-12">
          <p className="font-boyrun text-3xl text-c-ink md:text-4xl">Refuel here</p>
          <h1 className="mt-2 font-chunko tracking-[0.04em] text-[clamp(3.5rem,10vw,8rem)] uppercase leading-[0.92] text-c-orange">
            The Menu
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-c-ink/85">
            Coffee and matcha, 16 oz smoothies, New Zealand–style Real Fruit Ice Cream, milkshakes and
            fresh bakery, served inside EKO Padel &amp; Pickle at Dolphin Mall. Everyone's welcome, no
            racket required.
          </p>
        </header>

        {/* CATEGORY JUMP LINKS */}
        <nav
          aria-label="Menu categories"
          className="sticky top-0 z-20 border-y-2 border-c-orange/15 bg-c-beige/95 backdrop-blur"
        >
          <ul className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-6 py-3 [scrollbar-width:none] lg:justify-center lg:px-12">
            {CATEGORIES.filter(({ id }) => counts[id] > 0).map(({ id, label }) => (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  className="block rounded-full bg-c-blue px-5 py-2 font-boyrun text-base uppercase text-c-beige transition hover:bg-c-orange focus-visible:bg-c-orange"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* SECTIONS */}
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
          <div className="contents md:flex md:flex-1 md:flex-col md:gap-6">
            <MenuSection id="coffee" title="Coffee & Matcha" items={coffee} order="order-1" />

            <MenuSection
              id="smoothies"
              title="Smoothies"
              items={smoothies}
              order="order-2"
              className="bg-c-yellow"
              intro={
                <p className="mt-4 text-[15px] leading-snug">
                  16 oz, blended to order. Pick a signature or build your own, and add protein after
                  your match.
                </p>
              }
            />

            <MenuSection id="food" title="Food & Bakery" items={food} order="order-5" />
          </div>
          <div className="contents md:flex md:flex-1 md:flex-col md:gap-6">
            <MenuSection
              id="ice-cream"
              title="Real Fruit Ice Cream"
              items={iceCream}
              order="order-3"
              className="bg-c-pink"
              intro={
                <>
                  <img
                    src="/images/menu/icecream_berry.webp"
                    alt="Real Fruit Ice Cream with sprinkles and a wafer roll"
                    width={675}
                    height={900}
                    loading="lazy"
                    className="float-right -mr-2 -mt-14 ml-2 h-auto w-28 sm:w-36"
                  />
                  <p className="mt-4 text-[15px] leading-snug">
                    Our signature, New Zealand style: blended to order on a base of vanilla (regular or
                    vegan) or frozen yogurt. Build your own or pick a signature cup.
                  </p>
                </>
              }
            />

            <MenuSection id="milkshakes" title="Milkshakes" items={milkshakes} order="order-4" />

            <MenuSection
              id="combos"
              title="Combos"
              items={combos}
              order="order-6"
              className="bg-c-beige shadow-[0_10px_30px_-14px_rgba(0,0,0,0.25)]"
            />

            <MenuSection id="drinks" title="Drinks" items={drinks} order="order-7" />
          </div>
          </div>

          <p className="mt-8 text-center text-sm text-c-ink/70">
            Prices and availability may change. Ask at the counter for today's specials.
          </p>
        </div>

        <VisitBanner
          title="Come hungry."
          text="Find us inside EKO Padel & Pickle at Dolphin Mall."
          directionsLabel="Get directions"
        />

        <section className="px-4 pb-12 sm:px-6 lg:px-12">
          <p className="mt-8 text-center">
            <Link to="/" className="inline-block rounded-full border-[3px] border-c-blue px-8 py-4 font-boyrun text-lg uppercase text-c-blue transition hover:-translate-y-1">
              ← Back to home
            </Link>
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}
