import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CardGrid, ContentSection, FaqList, VisitBanner } from "../components/ContentBlocks";
import { Pill, Scribble, Sticker, Wave } from "../components/Sign";
import { usePageMeta } from "../hooks/usePageMeta";
import { useMenuData } from "../hooks/useMenuData";
import { ICE_CREAM_FAQ } from "../content/faq";
import { PAGES } from "../seo";

const FLAVORS = ["Strawberry", "Mango", "Pineapple", "Mixed Berries", "Peach", "Banana", "Oreo", "Bon o Bon"];

const STEPS = [
  { title: "1. Pick your base", text: "Vanilla ice cream (regular or vegan) or frozen yogurt." },
  { title: "2. Pick your flavor", text: "Strawberry, mango, pineapple, mixed berries, peach, banana, Oreo or Bon o Bon. Add more flavors or toppings if you like." },
  { title: "3. We blend it fresh", text: "Base and real fruit go through the blender right when you order. Thick, creamy and full of fruit." },
];

export default function RealFruitIceCream() {
  usePageMeta(PAGES.iceCream);
  const { iceCream, milkshakes } = useMenuData();
  // No prices on this page (they live on /menu): show signatures only, not add-ons.
  const signatureCups = iceCream.filter((i) => i.subcategory === "Signature");
  const signatureShakes = milkshakes.filter((m) => m.subcategory === "Signature");

  return (
    <>
      <Navbar />

      <main className="overflow-x-clip">
        {/* HERO: pink panel + poster, like the ice cream sign */}
        <section className="relative bg-c-pink px-6 pb-24 pt-14 lg:px-12">
          <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div className="text-center lg:text-left">
              <Scribble>Our signature, now in Miami</Scribble>
              <h1 className="mt-4 font-chunko tracking-[0.04em] text-[clamp(3.2rem,8.5vw,7rem)] uppercase leading-[0.92] text-c-blue">
                Real fruit
                <br />
                ice cream
              </h1>
              <Pill className="mt-7">Base of vanilla (regular or vegan) or frozen yogurt</Pill>
              <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-c-ink/85 lg:mx-0">
                The New Zealand classic: your base and real fruit blended together the moment you
                order, so every cup is fresh, thick and bursting with flavor. Find it at CAFÉKO, inside
                EKO Padel &amp; Pickle at Dolphin Mall.
              </p>
            </div>
            <img
              src="/images/posters/real-fruit-ice-cream.webp"
              alt="CAFÉKO sign: blueberry Real Fruit Ice Cream with sprinkles and a wafer roll"
              width={900}
              height={1355}
              fetchPriority="high"
              className="mx-auto h-auto w-full max-w-[460px] rotate-2 rounded-[14px] shadow-2xl"
            />
          </div>
        </section>

        {/* FRUITS: the flavors sign */}
        <section className="relative bg-c-beige px-6 py-20 lg:px-12">
          <Wave fill="fill-c-beige" />
          <div className="mx-auto max-w-[1100px] text-center">
            <Scribble>That you can pair with…</Scribble>
            <h2 className="mt-3 font-chunko tracking-[0.04em] text-[clamp(2.8rem,7vw,5.5rem)] uppercase leading-[0.95] text-c-orange">
              Pick your flavor
            </h2>
            <ul className="mt-8 flex flex-wrap justify-center gap-3">
              {FLAVORS.map((f) => (
                <li key={f} className="rounded-[8px] bg-white px-5 py-2.5 text-base font-bold uppercase tracking-wide shadow-sm md:text-lg">
                  {f}
                </li>
              ))}
            </ul>
            <div className="relative mt-12">
              <img
                src="/images/menu/fruit-options.webp"
                alt="The six fruits you can choose: strawberry, blueberry, pineapple, banana, peach and mango"
                width={1400}
                height={1085}
                loading="lazy"
                className="h-auto w-full rounded-[14px] shadow-xl"
              />
              <Sticker className="-left-4 -top-12 h-28 -rotate-12 md:-left-10 md:h-40" blob="fill-c-yellow" body="fill-c-blue" />
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-c-ink/85">
              Real fruit and cookie favorites, made to order with no preservatives. Want more? Add an
              extra flavor or topping.
            </p>
          </div>
        </section>

        {/* WHAT IS IT: heading + text on the left, photo on the right */}
        <section className="relative bg-c-yellow px-6 py-16 lg:px-12">
          <Wave fill="fill-c-yellow" />
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
            <div>
              <p className="font-boyrun text-3xl text-c-ink md:text-4xl">What is it?</p>
              <h2 className="mt-3 font-chunko text-[clamp(2.4rem,5vw,4rem)] uppercase leading-[0.95] tracking-[0.04em] text-c-orange">
                Not soft serve.
                <br />
                <span className="text-c-blue">Not a smoothie.</span>
              </h2>
              <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-c-ink/85">
                <p>
                  Real Fruit Ice Cream is a summer staple in New Zealand: ice cream and real fruit pushed
                  through a special blender to make a swirl that's creamier than a smoothie and fruitier
                  than regular ice cream.
                </p>
                <p>
                  At CAFÉKO you choose the base: classic vanilla, vegan vanilla or frozen yogurt. It's
                  the perfect post-match treat, and it's why people who don't even play stop by.
                </p>
              </div>
            </div>
            <img
              src="/images/menu/icecream_berry.webp"
              alt="Real Fruit Ice Cream with sprinkles and a wafer roll in a CAFÉKO cup"
              width={675}
              height={900}
              loading="lazy"
              className="mx-auto h-auto w-56 rotate-3 rounded-[14px] shadow-xl md:w-72"
            />
          </div>
        </section>

        {/* SIGNATURE CUPS */}
        {signatureCups.length > 0 && (
          <ContentSection eyebrow="Can't decide?" title="Signature ice creams" panel="pink" titleClass="text-c-blue">
            <CardGrid items={signatureCups.map((c) => ({ title: c.name, text: c.description ?? "" }))} />
            <Link
              to="/menu#ice-cream"
              className="mt-8 inline-block rounded-full bg-c-blue px-8 py-4 font-boyrun text-lg uppercase text-c-beige transition hover:-translate-y-1"
            >
              See prices on the menu →
            </Link>
          </ContentSection>
        )}

        {/* HOW IT WORKS */}
        <ContentSection eyebrow="How it works" title="Three steps to happy">
          <CardGrid items={STEPS} />
        </ContentSection>

        {/* MILKSHAKES */}
        {signatureShakes.length > 0 && (
          <ContentSection eyebrow="Prefer to sip it?" title="Signature milkshakes" panel="yellow">
            <ul className="grid gap-5 sm:grid-cols-2">
              {signatureShakes.map((m) => (
                <li key={m.name} className="rounded-[10px] bg-white p-7 shadow-sm">
                  <h3 className="text-xl font-bold uppercase tracking-wide md:text-2xl">{m.name}</h3>
                  {m.description && <p className="mt-2 text-c-ink/80">{m.description}</p>}
                </li>
              ))}
            </ul>
            <Link to="/menu" className="mt-8 inline-block rounded-full bg-c-blue px-8 py-4 font-boyrun text-lg uppercase text-c-beige transition hover:-translate-y-1">
              See the full menu →
            </Link>
          </ContentSection>
        )}

        <ContentSection eyebrow="Good to know" title="FAQ">
          <FaqList items={ICE_CREAM_FAQ} />
        </ContentSection>

        <VisitBanner
          title="Cold cup, warm welcome."
          text="Real Fruit Ice Cream inside EKO Padel & Pickle at Dolphin Mall."
          directionsLabel="Get directions"
        />
      </main>

      <Footer />
    </>
  );
}
