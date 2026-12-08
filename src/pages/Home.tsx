import Hero from "../components/Hero";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import About from "../components/About";
import MenuPreview from "../components/MenuPreview";
import IceCream from "../components/IceCream";
import Visit from "../components/Visit";
import Cta from "../components/Cta";
import { BrandStory, HomeFaq } from "../components/BrandStory";
import { FuelMorning, ServedCold } from "../components/Features";
import { usePageMeta } from "../hooks/usePageMeta";
import { useLang } from "../i18n";
import { PAGES } from "../seo";

/** Home page. Served at "/" (English) and "/es" (Spanish) with the same layout. */
export default function Home() {
  const lang = useLang();
  usePageMeta(lang === "es" ? PAGES.es : PAGES.home);

  return (
    <>
      <Navbar />
      <main className="relative flex min-h-screen w-full flex-col overflow-x-clip">
        <Hero />
        <About />
        <MenuPreview />
        <IceCream />
        <FuelMorning />
        <ServedCold />
        <BrandStory />
        <Visit />
        <HomeFaq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
