import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import App from "./App";
import "./index.css";

// Deep links to pages without a static HTML file (e.g. /tv/cafeko) land on 404.html,
// which stores the path and bounces to "/". Restore the original path here.
const redirect = sessionStorage.getItem("redirect");
let redirected = false;

if (redirect) {
  sessionStorage.removeItem("redirect");

  const current =
    window.location.pathname +
    window.location.search +
    window.location.hash;

  if (redirect !== current) {
    window.history.replaceState(null, "", redirect);
    redirected = true;
  }
}

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Prerendered pages ship real HTML: hydrate it. After a redirect the HTML belongs to a
// different page, so render from scratch instead.
if (root.firstElementChild && !redirected) {
  hydrateRoot(root, app);
} else {
  root.replaceChildren();
  createRoot(root).render(app);
}
