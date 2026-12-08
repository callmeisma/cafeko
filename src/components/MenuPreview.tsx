import { Link } from "react-router-dom";
import { useCopy } from "../content/home";
import { Wave } from "./Sign";

/** Visual settings per category card; the text comes from content/home.ts (same order). */
const CARD_STYLES = [
  // Cut-out products on flat sign-color panels, so every card is framed the same way
  { image: "/images/menu/icecream-mango.webp", href: "/menu#ice-cream", panel: "bg-c-pink", imageClass: "object-contain p-6 drop-shadow-lg" },
  { image: "/images/menu/iced-matcha.webp", href: "/menu#coffee", panel: "bg-c-yellow", imageClass: "object-contain object-bottom pt-6" },
  { image: "/images/menu/croissant.webp", href: "/menu#food", panel: "bg-c-beige", imageClass: "object-cover" },
];

export default function MenuPreview() {
  const t = useCopy().menuPreview;

  return (
    <section id="menu" className="relative scroll-mt-24 bg-c-yellow px-6 pb-28 pt-20 lg:px-12">
      <Wave fill="fill-c-yellow" />
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 font-boyrun text-3xl text-c-ink md:text-4xl">{t.eyebrow}</p>
            <h2 className="font-chunko tracking-[0.04em] text-[clamp(2.8rem,7vw,6rem)] uppercase leading-[0.92] text-c-orange">
              {t.title.lines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </h2>
          </div>

          <Link to="/menu" className="rounded-full bg-c-blue px-8 py-4 font-boyrun text-lg uppercase md:text-xl text-c-beige transition hover:-translate-y-1">
            {t.fullMenu}
            <span className="sr-only">{t.fullMenuSr}</span> →
          </Link>
        </div>

        {/* White cards, like the fruit cards on the flavors sign */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.categories.map((category, index) => {
            const style = CARD_STYLES[index];
            return (
              <Link
                to={style.href}
                key={category.title}
                className="group overflow-hidden rounded-[10px] bg-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)] transition hover:-translate-y-2"
              >
                <div className={`flex h-72 items-center justify-center overflow-hidden md:h-80 ${style.panel}`}>
                  <img
                    src={style.image}
                    alt={category.alt}
                    loading="lazy"
                    className={`h-full w-full transition duration-500 group-hover:scale-105 ${style.imageClass}`}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold uppercase tracking-wide text-c-ink md:text-2xl">{category.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-c-ink/75">{category.description}</p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Text overview of the whole menu */}
        <h3 className="mt-20 font-chunko tracking-[0.04em] text-4xl uppercase text-c-orange md:text-5xl">{t.allTitle}</h3>
        <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {t.all.map((item) => (
            <li key={item.title} className="border-t-[3px] border-c-orange/40 pt-4">
              <h4 className="font-boyrun text-2xl text-c-ink">{item.title}</h4>
              <p className="mt-1 text-lg leading-relaxed text-c-ink/80">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
