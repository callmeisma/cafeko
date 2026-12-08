import { useLocation } from "react-router-dom";

export type Lang = "en" | "es";

/** The home page exists in two languages: "/" (English) and "/es" (Spanish). Same layout, translated copy. */
export function useLang(): Lang {
  const { pathname } = useLocation();
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

export const homePath = (lang: Lang) => (lang === "es" ? "/es" : "/");
