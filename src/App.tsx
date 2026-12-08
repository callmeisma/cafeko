import type { ComponentType } from "react";
import { BrowserRouter, Routes, Route, useParams, useSearchParams } from "react-router-dom";

import Home from "./pages/Home";
import ScrollToTop from "./components/ScrollToTop";
import Menu from "./pages/Menu";
import TvMenu from "./pages/TvMenu";
import RealFruitIceCream from "./pages/RealFruitIceCream";
import CafekoSlideshow from "./pages/CafekoSlideshow";
import EkoSlideshow from "./pages/EkoSlideshow";
import NotFound from "./pages/NotFound";
import TvScreen, { parseRotation } from "./components/TvScreen";
import { usePageMeta } from "./hooks/usePageMeta";
import { TV_META } from "./seo";

/** Every TV screen: the key is the name used in the URL (/tv/<key>) */
const SCREENS: Record<string, ComponentType> = {
  cafeko: CafekoSlideshow,
  eko: EkoSlideshow,
};

function TvRoute() {
  const { screen = "", orientation } = useParams();
  const [searchParams] = useSearchParams();
  usePageMeta(TV_META);

  const Screen = SCREENS[screen.toLowerCase()];
  if (!Screen) return <NotFound />;

  const rotation = parseRotation(orientation ?? searchParams.get("rotate"), 90);

  return (
    <TvScreen rotation={rotation}>
      <Screen />
    </TvScreen>
  );
}

/** Route table, shared by the browser (BrowserRouter) and the build-time prerender (StaticRouter). */
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/real-fruit-ice-cream" element={<RealFruitIceCream />} />
        {/* Same home page, in Spanish */}
        <Route path="/es" element={<Home />} />

        {/* In-store screens. Not linked from the site, and kept out of search results. */}
        <Route path="/tv/menu" element={<TvMenu />} />
        <Route path="/tv/:screen" element={<TvRoute />} />
        <Route path="/tv/:screen/:orientation" element={<TvRoute />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
