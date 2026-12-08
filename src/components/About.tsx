import { useCopy } from "../content/home";
import AccentLines from "./AccentLines";

export default function About() {
  const t = useCopy().about;

  return (
    <section id="about" className="mx-auto grid max-w-[1400px] scroll-mt-24 gap-12 px-6 pb-24 pt-28 lg:grid-cols-2 lg:px-12">
      <div>
        <p className="mb-4 font-boyrun text-3xl text-c-ink md:text-4xl">{t.eyebrow}</p>
        <h2 className="font-chunko tracking-[0.04em] text-[clamp(2.8rem,6.5vw,5.5rem)] uppercase leading-[0.95] text-c-orange">
          <AccentLines {...t.title} accentClass="text-c-blue" />
        </h2>
      </div>

      <div className="flex items-center">
        <div className="space-y-5 text-xl leading-relaxed text-c-ink/85">
          {t.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
