import { Link, useNavigate, useLocation } from "react-router-dom";
import EkoPoseA from "./EkoPoseA";
import LogoIcon from "./Logo";
import { useCopy } from "../content/home";
import { homePath, useLang } from "../i18n";

/** EN <-> ES toggle: switches between the English ("/") and Spanish ("/es") home page. */
function LangSwitch() {
  const inSpanish = useLang() === "es";
  return (
    <Link
      to={inSpanish ? "/" : "/es"}
      hrefLang={inSpanish ? "en" : "es"}
      lang={inSpanish ? "en" : "es"}
      className="link font-boyrun text-lg uppercase text-c-blue lg:text-xl"
      title={inSpanish ? "English" : "Español"}
    >
      {inSpanish ? "EN" : "ES"}
    </Link>
  );
}

export default function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const lang = useLang();
  const home = homePath(lang);
  const t = useCopy().nav;

  /** Section links scroll on the home page, or navigate to it from other pages. */
  const sectionLink = (hash: string, label: string) => (
    <a
      href={`${home}${hash}`}
      onClick={(e) => {
        e.preventDefault();
        if (pathname !== home) navigate(`${home}${hash}`);
        else document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }}
      className="link"
    >
      {label}
    </a>
  );

  return (
    <nav aria-label="Main" className="flex w-full items-center justify-between px-6 py-4 md:px-12">
      <Link
        to={home}
        aria-label={t.home}
        title={t.home}
        className="-mt-1.5 rounded pb-2 pr-1 outline-c-orange outline-offset-2 hover:outline-2 focus:outline-2"
      >
        <span className="sr-only">{t.home}</span>
        <div className="flex items-end justify-center">
          <EkoPoseA
            className="relative z-10 -mr-3 h-10 w-auto overflow-visible"
            blobClassName="fill-c-beige"
            charClassName="fill-c-orange"
          />
          <LogoIcon className="relative z-0 h-12 w-auto fill-c-orange" />
        </div>
      </Link>

      {/* Phones: the section links are hidden, so keep the menu one tap away */}
      <div className="flex items-center gap-4 md:hidden">
        <LangSwitch />
        <Link to="/menu" className="rounded-full bg-c-orange px-6 py-3 font-boyrun text-base uppercase text-c-beige">
          {t.menu}
        </Link>
      </div>

      <div className="hidden items-center gap-8 font-boyrun text-lg uppercase text-c-ink md:flex lg:text-xl">
        <Link to="/menu" className="link">{t.menu}</Link>
        <Link to="/real-fruit-ice-cream" className="link">{t.iceCream}</Link>
        {sectionLink("#about", t.story)}
        {sectionLink("#visit", t.visit)}
        <LangSwitch />
      </div>
    </nav>
  );
}
