import { useCopy } from "../content/home";
import { useLang } from "../i18n";
import { FAQ_EN, FAQ_ES } from "../content/faq";
import AccentLines from "./AccentLines";
import { CardGrid, ContentSection, FaqList } from "./ContentBlocks";
import { Sticker, Wave } from "./Sign";

/** Mission & vision, pillars, audience, values and promise (from the brand manual). */
export function BrandStory() {
  const t = useCopy();

  return (
    <>
      <ContentSection
        id="story"
        eyebrow={t.story.eyebrow}
        title={<AccentLines {...t.story.title} accentClass="text-c-blue" />}
      >
        <div className="grid gap-10 text-lg leading-relaxed text-c-ink/85 md:grid-cols-2">
          <div>
            <h3 className="mb-3 text-xl font-bold uppercase tracking-wide text-c-orange">{t.story.missionTitle}</h3>
            <p>{t.story.mission}</p>
          </div>
          <div>
            <h3 className="mb-3 text-xl font-bold uppercase tracking-wide text-c-orange">{t.story.visionTitle}</h3>
            <p>{t.story.vision}</p>
          </div>
        </div>
      </ContentSection>

      <ContentSection eyebrow={t.pillars.eyebrow} title={t.pillars.title} panel="pink" titleClass="text-c-blue">
        <CardGrid items={t.pillars.items} />
      </ContentSection>

      <ContentSection eyebrow={t.audience.eyebrow} title={t.audience.title}>
        <CardGrid items={t.audience.items} columns={2} />
      </ContentSection>

      <ContentSection eyebrow={t.values.eyebrow} title={t.values.title} panel="yellow">
        <CardGrid items={t.values.items} />
      </ContentSection>

      {/* Promise on a full orange panel, like the bottom of the flavors sign */}
      <section className="relative bg-c-orange px-6 py-24 text-center text-c-beige lg:px-12">
        <Wave fill="fill-c-orange" />
        <p className="font-boyrun text-2xl">{t.promise.eyebrow}</p>
        <p className="mx-auto mt-5 max-w-5xl font-chunko tracking-[0.04em] text-[clamp(2.4rem,6vw,5rem)] uppercase leading-[0.9]">
          {t.promise.text}
        </p>
        <Sticker className="bottom-6 right-[6%] hidden h-32 rotate-12 md:block" blob="fill-c-pink" body="fill-c-orange" />
        <Wave fill="fill-c-orange" position="bottom" />
      </section>
    </>
  );
}

/** Home FAQ. Same items feed the FAQPage structured data (see entry-server.tsx). */
export function HomeFaq() {
  const t = useCopy().faq;
  const items = useLang() === "es" ? FAQ_ES : FAQ_EN;

  return (
    <ContentSection id="faq" eyebrow={t.eyebrow} title={t.title} panel="pink" titleClass="text-c-blue">
      <FaqList items={items} />
    </ContentSection>
  );
}
