import { useCopy } from "../content/home";
import { useLang } from "../i18n";
import AccentLines from "./AccentLines";
import { Pill } from "./Sign";
import { ADDRESS_LINE, HOURS_EN, HOURS_ES, INSTAGRAM_URL, MAPS_URL, PHONE_DISPLAY, PHONE_TEL } from "../seo";

export default function Visit() {
  const t = useCopy().visit;
  const hours = useLang() === "es" ? HOURS_ES : HOURS_EN;

  return (
    <section id="visit" className="mx-auto grid max-w-[1400px] scroll-mt-24 gap-12 px-6 pb-24 pt-32 lg:grid-cols-2 lg:px-12">
      <div className="flex items-center">
        <div className="flex flex-col items-start gap-4">
          <p className="font-boyrun text-3xl text-c-ink md:text-4xl">{t.eyebrow}</p>
          <h2 className="font-chunko tracking-[0.04em] text-[clamp(3.5rem,9vw,7.5rem)] uppercase leading-[0.92] text-c-orange">
            <AccentLines {...t.title} accentClass="text-c-blue" />
          </h2>

          <p className="mt-4 max-w-lg text-xl leading-relaxed text-c-ink/85">{t.text}</p>

          <Pill className="mt-4 !text-left">
            <span className="font-bold">{t.place}</span>
            <br />
            {ADDRESS_LINE}
          </Pill>

          <address className="mt-2 space-y-3 font-boyrun text-2xl not-italic text-c-ink">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="link block">📍 Google Maps →</a>
            <a href={`tel:${PHONE_TEL}`} className="link block">📞 {PHONE_DISPLAY}</a>
            <span className="block">🕘 {hours}</span>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="link block">📸 @cafeko.us</a>
          </address>
        </div>
      </div>

      <div className="overflow-hidden rounded-[24px] shadow-xl">
        <img
          src="/images/cafeko-location.webp"
          alt={t.imageAlt}
          width={1200}
          height={900}
          loading="lazy"
          className="h-full min-h-[420px] w-full object-cover"
        />
      </div>
    </section>
  );
}
