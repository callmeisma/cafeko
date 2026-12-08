# CAFÉKO website (cafeko.us)

```
npm run dev       # local dev server
npm run build     # type-check, build, then prerender public pages to static HTML
npm run deploy    # build + publish dist/ to GitHub Pages
```

## Pages

| URL | What |
| --- | --- |
| `/` | Home (English) |
| `/es` | Same home page in Spanish |
| `/real-fruit-ice-cream` | Real Fruit Ice Cream landing page |
| `/menu` | Public web menu (responsive, indexed by search engines) |
| `/tv/menu` | Landscape menu board for the in-store TV |
| `/tv/cafeko`, `/tv/eko` | TV slideshows |

TV rotation is set in the URL: `/tv/cafeko` (portrait, rotated clockwise, the default),
`/tv/cafeko/landscape`, `/tv/cafeko?rotate=ccw`, `/tv/cafeko?rotate=flip`.
TV pages are `noindex` and blocked in robots.txt.

## SEO

- Titles, descriptions, address, phone, hours and the schema.org business data live in `src/seo.ts`.
- Home page copy for both languages lives in `src/content/home.ts`; FAQ copy in `src/content/faq.ts`.
- `scripts/prerender.mjs` renders every page in `PAGES` to real HTML at build time
  (`dist/index.html`, `dist/menu.html`, …) and writes `sitemap.xml` and `robots.txt`.
  To add a public page: add it to `PAGES` in `src/seo.ts` and call `usePageMeta` in the page.
- The live menu comes from the Google Sheet (`VITE_MENU_SHEET_CSV_URL`). Sheet rows with an empty price are hidden on the site.
- `src/data/menu.ts` is the fallback shown if the sheet can't be loaded. Regenerate it after editing the sheet with `npm run menu:sync` (needs network access).

## Vite template notes

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
