import type { ReactNode } from "react";
import type { Faq } from "../content/faq";
import InstagramIcon from "./InstagramIcon";
import { Wave } from "./Sign";
import { ADDRESS_LINE, HOURS_EN, HOURS_ES, INSTAGRAM_URL, MAPS_URL, PHONE_DISPLAY, PHONE_TEL } from "../seo";

/** Flat sign colors a section can use. Each non-beige one gets a matching wave on top. */
const PANEL = {
  beige: { bg: "bg-c-beige", wave: "fill-c-beige" },
  pink: { bg: "bg-c-pink", wave: "fill-c-pink" },
  yellow: { bg: "bg-c-yellow", wave: "fill-c-yellow" },
} as const;
export type Panel = keyof typeof PANEL;

/** Big page title block used at the top of content pages. */
export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="mx-auto max-w-[1100px] px-6 pb-14 pt-8 text-center lg:px-12">
      <p className="font-boyrun text-3xl text-c-ink md:text-4xl">{eyebrow}</p>
      <h1 className="mt-4 font-chunko tracking-[0.04em] text-[clamp(3.2rem,9vw,7.5rem)] uppercase leading-[0.92] text-c-orange">{title}</h1>
      {children && <div className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-c-ink/85">{children}</div>}
    </header>
  );
}

/** Section with a handwritten eyebrow + giant heading, on one flat sign color. */
export function ContentSection({
  id,
  eyebrow,
  title,
  children,
  panel = "beige",
  titleClass = "text-c-orange",
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  children: ReactNode;
  panel?: Panel;
  titleClass?: string;
}) {
  const p = PANEL[panel];
  return (
    <section id={id} className={`relative scroll-mt-24 px-6 py-20 lg:px-12 ${p.bg}`}>
      {panel !== "beige" && <Wave fill={p.wave} />}
      <div className="mx-auto max-w-[1200px]">
        {eyebrow && <p className="mb-3 font-boyrun text-3xl text-c-ink md:text-4xl">{eyebrow}</p>}
        <h2 className={`font-chunko tracking-[0.04em] text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.95] ${titleClass}`}>{title}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

/** White cards with a bold label, like the fruit cards on the flavors sign. */
export function CardGrid({ items, columns = 3 }: { items: { title: string; text: string }[]; columns?: 2 | 3 }) {
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((item) => (
        <li key={item.title} className="rounded-[10px] bg-white p-7 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.25)]">
          <h3 className="text-xl font-bold uppercase tracking-wide text-c-orange md:text-2xl">{item.title}</h3>
          <p className="mt-3 text-lg leading-relaxed text-c-ink/80">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** FAQ list using native <details>. Keep in sync with FAQPage schema via content/faq.ts. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-3">
      {items.map(({ q, a }) => (
        <details key={q} className="group rounded-[10px] bg-white px-6 py-5 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.3)]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold text-c-ink">
            <h3>{q}</h3>
            <span aria-hidden="true" className="font-chunko tracking-[0.04em] text-3xl text-c-orange transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-lg leading-relaxed text-c-ink/80">{a}</p>
        </details>
      ))}
    </div>
  );
}

/** Orange "come visit" banner with address, phone, hours, directions + Instagram. */
export function VisitBanner({
  title,
  text,
  directionsLabel,
  lang = "en",
}: {
  title: string;
  text: string;
  directionsLabel: string;
  lang?: "en" | "es";
}) {
  return (
    <section className="px-4 pb-14 sm:px-6 lg:px-12">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 rounded-[24px] bg-c-orange px-8 py-12 text-c-beige md:flex-row lg:px-14">
        <div>
          <h2 className="font-chunko tracking-[0.04em] text-4xl uppercase leading-[0.9] md:text-6xl">{title}</h2>
          <p className="mt-3 text-lg">{text}</p>
          <address className="mt-3 not-italic opacity-95">
            {ADDRESS_LINE} ·{" "}
            <a href={`tel:${PHONE_TEL}`} className="underline underline-offset-2">
              {PHONE_DISPLAY}
            </a>
            <br />
            {lang === "es" ? HOURS_ES : HOURS_EN}
          </address>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-full bg-c-beige px-8 py-4 font-boyrun text-lg uppercase md:text-xl text-c-orange"
          >
            {directionsLabel} →
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border-[3px] border-c-beige px-8 py-4 font-boyrun text-lg uppercase md:text-xl"
          >
            <InstagramIcon /> @cafeko.us
          </a>
        </div>
      </div>
    </section>
  );
}
