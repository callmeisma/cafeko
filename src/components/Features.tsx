import { Link } from "react-router-dom";
import { useCopy } from "../content/home";
import { Pill, Scribble, Wave } from "./Sign";

/** "Fuel your morning — the CAFÉKO way" (cream sign with croissants and a latte). */
export function FuelMorning() {
  const t = useCopy().fuel;

  return (
    <section className="relative overflow-hidden bg-c-beige pt-24">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-6 lg:grid-cols-[1.2fr_1fr] lg:px-12">
        <div className="text-center lg:text-left">
          <h2 className="font-chunko tracking-[0.04em] text-[clamp(3.5rem,10vw,8.5rem)] uppercase leading-[0.92] text-c-orange">
            {t.title.lines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </h2>
          <Pill className="mt-6 -rotate-2 px-8 font-boyrun !text-2xl">{t.pill}</Pill>
          <p className="mx-auto mt-8 max-w-xl text-xl leading-relaxed text-c-ink/85 lg:mx-0">{t.text}</p>
          <Link to="/menu#coffee" className="mt-8 inline-block rounded-full bg-c-orange px-8 py-4 font-boyrun text-lg uppercase text-c-beige transition hover:-translate-y-1">
            {t.cta}
          </Link>
        </div>
        <img
          src="/images/menu/croissant.webp"
          alt={t.croissantAlt}
          width={700}
          height={528}
          loading="lazy"
          className="mx-auto h-auto w-full max-w-[520px] rotate-6"
        />
      </div>

      {/* Croissants over the orange ribbon, cropped from the sign (same cream background) */}
      <img
        src="/images/menu/croissants-banner.webp"
        alt={t.bannerAlt}
        width={1400}
        height={687}
        loading="lazy"
        className="mx-auto mt-10 block h-auto w-full max-w-[1400px]"
      />
    </section>
  );
}

/** "Served cold" (yellow iced matcha sign). */
export function ServedCold() {
  const t = useCopy().cold;

  return (
    <section className="relative bg-c-yellow px-6 pb-0 pt-20 lg:px-12">
      <Wave fill="fill-c-yellow" />
      <div className="mx-auto grid max-w-[1400px] items-end gap-6 lg:grid-cols-2">
        <div className="pb-12 text-center lg:pb-24 lg:text-left">
          <Scribble>{t.scribble}</Scribble>
          <h2 className="mt-4 font-chunko tracking-[0.04em] text-[clamp(4rem,12vw,10rem)] uppercase leading-[0.92] text-c-orange">
            {t.title.lines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </h2>
          <p className="mx-auto mt-8 max-w-lg text-xl leading-relaxed text-c-ink/85 lg:mx-0">{t.text}</p>
          <Link to="/menu#coffee" className="mt-8 inline-block rounded-full bg-c-orange px-8 py-4 font-boyrun text-lg uppercase text-c-beige transition hover:-translate-y-1">
            {t.cta}
          </Link>
        </div>
        {/* Matcha cutout sits on the same yellow as the sign, so it reads as a cut-out */}
        <img
          src="/images/menu/iced-matcha.webp"
          alt={t.imageAlt}
          width={800}
          height={1012}
          loading="lazy"
          className="mx-auto block h-auto w-full max-w-[480px]"
        />
      </div>
    </section>
  );
}
