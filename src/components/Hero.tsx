import { useCopy } from "../content/home";
import { Pill, Sticker, Wave } from "./Sign";

export default function Hero() {
  const t = useCopy().hero;

  return (
    <div className="overflow-x-clip">
      <section className="flex w-full flex-col gap-10 px-6 pb-20 pt-8 md:min-h-[82vh] md:flex-row md:items-center md:gap-4 md:px-10 md:pb-24 lg:px-16">
        <div className="flex w-full flex-col items-center gap-7 text-center md:w-[55%] md:items-start md:text-left">
          <Pill>{t.badge}</Pill>

          <h1 className="font-chunko tracking-[0.04em] text-[clamp(3.5rem,10vw,8.5rem)] uppercase leading-[0.92] text-c-orange">
            {t.title.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-c-ink/85 md:text-xl">{t.intro}</p>

          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
            <a
              href="#menu"
              className="rounded-full bg-c-orange px-8 py-4 font-boyrun text-lg uppercase md:text-xl text-c-beige transition hover:-translate-y-1 focus-visible:-translate-y-1"
            >
              {t.ctaMenu}
            </a>
            <a
              href="#visit"
              className="rounded-full border-[3px] border-c-orange px-8 py-4 font-boyrun text-lg uppercase md:text-xl text-c-orange transition hover:-translate-y-1 focus-visible:-translate-y-1"
            >
              {t.ctaVisit}
            </a>
          </div>
        </div>

        {/* Product collage, like the signs: cut-out product on a flat color shape + sticker */}
        <div className="flex w-full items-center justify-center md:w-[45%]">
          <div className="relative aspect-square w-[78%] max-w-[560px]">
            <div className="absolute inset-[8%] rounded-full bg-c-pink" />
            <img
              src="/images/menu/icecream-mango.webp"
              alt={t.imageAlt}
              width={796}
              height={900}
              fetchPriority="high"
              className="absolute left-1/2 top-0 z-10 h-[94%] w-auto -translate-x-1/2 object-contain drop-shadow-xl"
            />
            <div className="absolute left-[4%] top-[12%] z-20 -rotate-12 rounded-full bg-c-blue px-[5%] py-[2.5%] font-chunko tracking-[0.04em] text-[clamp(12px,1.6vw,22px)] text-c-beige">
              {t.yum}
            </div>
            <div className="absolute bottom-[2%] right-0 z-20 rotate-6 rounded-[1.2rem] bg-c-yellow px-[5%] py-[3.5%] font-chunko tracking-[0.04em] text-[clamp(11px,1.5vw,20px)] uppercase leading-tight text-c-orange shadow-lg">
              {t.vibes[0]}
              <br />
              {t.vibes[1]}
            </div>
            <Sticker className="-left-[6%] bottom-[4%] z-30 h-[34%] -rotate-12" blob="fill-c-beige" body="fill-c-orange" />
          </div>
        </div>
      </section>

      {/* Orange band with wavy edges, like the bottom of the flavors sign */}
      <section className="relative bg-c-orange px-6 py-12 text-c-beige md:py-14">
        <Wave fill="fill-c-orange" />
        <ul className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-6 gap-y-10 text-center md:grid-cols-4">
          {t.badges.map(([icon, text]) => (
            <li key={text} className="flex flex-col items-center">
              <span aria-hidden="true" className="mb-3 text-5xl md:text-6xl">{icon}</span>
              <span className="font-chunko text-[clamp(1.5rem,2.6vw,2.4rem)] uppercase leading-[0.95] tracking-[0.04em]">
                {text}
              </span>
            </li>
          ))}
        </ul>
        <Wave fill="fill-c-orange" position="bottom" />
      </section>
    </div>
  );
}
