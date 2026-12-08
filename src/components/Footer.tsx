import { Link } from "react-router-dom";
import InstagramIcon from "./InstagramIcon";
import { Wave } from "./Sign";
import { useCopy } from "../content/home";
import { homePath, useLang } from "../i18n";
import { ADDRESS_LINE, HOURS_EN, HOURS_ES, INSTAGRAM_URL, MAPS_URL, PHONE_DISPLAY, PHONE_TEL } from "../seo";

export default function Footer() {
  const lang = useLang();
  const home = homePath(lang);
  const copy = useCopy();
  const t = copy.footer;

  return (
    <footer className="relative mt-10 bg-c-blue px-6 pb-14 pt-16 text-c-beige lg:px-12">
      <Wave fill="fill-c-blue" />
      <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-10 md:flex-row">
        <div>
          <p className="font-chunko tracking-[0.04em] text-6xl">CAFÉKO</p>
          <p className="mt-3 font-boyrun text-xl">{t.tagline}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed opacity-90">{t.blurb}</p>
          <address className="mt-4 text-sm not-italic leading-relaxed">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="link">
              {ADDRESS_LINE}
            </a>
            <br />
            <a href={`tel:${PHONE_TEL}`} className="link">{PHONE_DISPLAY}</a>
            <br />
            {lang === "es" ? HOURS_ES : HOURS_EN}
          </address>
        </div>

        <div className="flex flex-wrap gap-12 text-sm">
          <nav aria-label="Footer">
            <p className="mb-3 font-boyrun text-lg">{t.explore}</p>
            <div className="flex flex-col gap-2">
              <Link to="/menu" className="link">{copy.nav.menu}</Link>
              <Link to="/real-fruit-ice-cream" className="link">{t.realFruit}</Link>
              <Link to={`${home}#about`} className="link">{copy.nav.story}</Link>
              <Link to={`${home}#faq`} className="link">{t.faq}</Link>
              <Link to={`${home}#visit`} className="link">{copy.nav.visit}</Link>
              <Link
                to={lang === "es" ? "/" : "/es"}
                hrefLang={lang === "es" ? "en" : "es"}
                lang={lang === "es" ? "en" : "es"}
                className="link"
              >
                {t.otherLang}
              </Link>
            </div>
          </nav>

          <div>
            <p className="mb-3 font-boyrun text-lg">{t.follow}</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center gap-1.5"
            >
              <InstagramIcon />
              @cafeko.us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
