import { Link } from "react-router-dom";
import { useCopy } from "../content/home";
import { Pill, Scribble, Sticker, Wave } from "./Sign";

/** Styled after the two ice cream signs: pink panel, blue type, blue pill, handwritten line, fruit cards. */
export default function IceCream() {
  const t = useCopy().iceCream;

  return (
    <section id="icecream" className="relative scroll-mt-24 bg-c-pink px-6 pb-24 pt-20 lg:px-12">
      <Wave fill="fill-c-pink" />

      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <img
            src="/images/posters/real-fruit-ice-cream.webp"
            alt={t.posterAlt}
            width={900}
            height={1355}
            loading="lazy"
            className="mx-auto h-auto w-full max-w-[520px] rotate-[-2deg] rounded-[14px] shadow-2xl"
          />
        </div>

        <div className="text-center lg:text-left">
          <p className="mb-4 font-boyrun text-3xl text-c-ink md:text-4xl">{t.badge}</p>
          <h2 className="font-chunko tracking-[0.04em] text-[clamp(3rem,7.5vw,6.5rem)] uppercase leading-[0.92] text-c-blue">
            {t.title.lines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-xl leading-relaxed text-c-ink/85 lg:mx-0">{t.text}</p>

          <Pill className="mt-8">{t.base}</Pill>
          <Scribble className="mt-6">{t.pair}</Scribble>

          <ul className="mt-5 flex flex-wrap justify-center gap-3 lg:justify-start">
            {t.fruits.map((fruit) => (
              <li key={fruit} className="rounded-[8px] bg-white px-5 py-2.5 text-base font-bold uppercase md:text-lg tracking-wide text-c-ink shadow-sm">
                {fruit}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 lg:justify-start">
            <Link to="/menu#ice-cream" className="rounded-full bg-c-blue px-8 py-4 font-boyrun text-lg uppercase md:text-xl text-c-beige transition hover:-translate-y-1">
              {t.ctaFlavors}
            </Link>
            <Link to="/real-fruit-ice-cream" className="inline-block rounded-full border-[3px] border-c-blue px-8 py-4 font-boyrun text-lg uppercase text-c-blue transition hover:-translate-y-1">
              {t.ctaLearn}
            </Link>
          </div>
        </div>
      </div>

      {/* The fruits, straight from the flavors sign */}
      <div className="relative mx-auto mt-20 max-w-[1100px]">
        <img
          src="/images/menu/fruit-options.webp"
          alt={t.fruitsAlt}
          width={1400}
          height={1085}
          loading="lazy"
          className="h-auto w-full rounded-[14px] shadow-xl"
        />
        <Sticker className="-right-4 -top-12 h-28 rotate-12 md:-right-10 md:h-40" blob="fill-c-yellow" body="fill-c-blue" />
      </div>
    </section>
  );
}
