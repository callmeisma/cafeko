import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** On navigation: scroll to the #hash target if there is one, otherwise to the top. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Wait a tick so the new page has laid out before measuring.
    const id = setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "smooth" });
    }, 0);
    return () => clearTimeout(id);
  }, [pathname, hash]);

  return null;
}
