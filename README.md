# MICRO LEARN — bilingual website (Phase 1 foundation)

Static, bilingual (English / Arabic) marketing site for MICRO LEARN. Built with semantic HTML, Tailwind CSS 3.4, and vanilla ES modules. Shared header, navigation, footer, breadcrumbs, buttons, cards, and form patterns are assembled at build time.

> **Phase 1 status:** foundation and component preview only. Page content is scaffolded; final pages, approved assets, and copy are implemented in later phases. Placeholder content is clearly marked.

## Requirements

- Node.js 20+ (tested with Node 22)
- npm
- Chrome or Edge for the optional screenshot/console check. `puppeteer-core` uses the installed browser; it does not download Chromium.

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000/>. The dev server rebuilds when files under `src/`, `assets/`, or `tools/` change and serves the generated `dist/` output.

Useful URLs:

- `/` — language / preview chooser
- `/en/` and `/ar/` — scaffolded sites
- `/en/styleguide.html` and `/ar/styleguide.html` — component and style guide
- `/en/sitemap.html` and `/ar/sitemap.html` — page inventory

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Build, serve `dist/` on port 3000, and watch for changes. |
| `npm run build` | Production build with minified CSS. |
| `npm run build:dev` | Build without minifying CSS. |
| `npm run serve` | Serve `dist/` on <http://localhost:4173/>. |
| `npm run preview` | Alias for `serve`. |
| `npm run screenshots` | Build if needed, capture EN/AR screenshots, and write the console report. |

## Project structure

```text
src/
  content/en, ar/        Page content fragments (fallback: _placeholder.html)
  data/site.mjs          Site config, navigation, page registry, EN/AR UI strings
  data/styleguide.mjs    Style-guide copy
  js/                    Browser ES modules (header, search, forms, accordion, year)
  layouts/base.html      Base HTML shell
  styles/main.css        Tailwind entry, fonts, and components
tools/
  build.mjs              Static build + Tailwind CLI
  dev.mjs                Dev server + watcher
  serve.mjs              Static file server
  screenshot.mjs         Screenshots + console check
  lib/                   Build-time components, icons, and style guide
assets/                  Fonts, logos, icons, images (copied to dist/assets)
dist/                    Generated output (ignored by git)
```

## Adding a page

1. Add an entry to `pages` in `src/data/site.mjs`:

   ```js
   makePage('new-page', 'new-page', 'services', 'New Page', 'صفحة جديدة', {
     breadcrumb: ['services', 'new-page'],
     enDesc: 'Page description.',
     arDesc: 'وصف الصفحة.',
   });
   ```

   - `slug` — stable identifier.
   - `file` — output filename without `.html`.
   - `navKey` — highlights the matching navigation item.
   - `breadcrumb` — array of slugs; `home` is prepended automatically.

2. Add the page to `site.navigation` if it belongs in the menu, and to `site.footer.quick` or `site.footer.services` if it belongs in the footer.

3. Create content:

   - `src/content/en/<file>.html`
   - `src/content/ar/<file>.html`

   If a language-specific file is missing, the build uses `src/content/<lang>/_placeholder.html` and replaces these tokens:

   `{{PAGE_TITLE}}`, `{{PAGE_DESCRIPTION}}`, `{{PENDING_BADGE}}`, `{{PAGE_PENDING_BODY}}`, `{{BACK_HOME}}`, `{{VIEW_STYLEGUIDE}}`, `{{DEMO_NOTICE}}`.

4. Run `npm run build`, or keep `npm run dev` running.

5. Update `renderSitemap` groups in `tools/build.mjs` if the page introduces a new category.

## Language and direction

- English pages use `<html lang="en" dir="ltr">`; Arabic pages use `<html lang="ar" dir="rtl">`.
- Prefer logical Tailwind utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`) over left/right utilities.
- Direction-aware icons use `rtl:rotate-180` (or explicit rotation inside mixed-direction style-guide cards).
- Arabic display classes switch to Cairo in `src/styles/main.css`. English text inside an explicitly English region (`lang="en"`) keeps Plus Jakarta Sans.
- The language switcher links to the equivalent page in the other language: `../en/<file>.html` or `../ar/<file>.html`.

## Content, assets, and placeholders

Phase 1 deliberately avoids inventing official content:

- **Logo:** temporary low-resolution rasters extracted from the supplied PDF (`assets/logos/`). Replace them with the original light/dark logo files when supplied. Do not redraw.
- **Favicon:** temporary brand mark at `assets/icons/favicon.svg`. Replace it with the official favicon.
- **Photography, illustrations, gallery, and blog images:** not supplied. Use approved originals; do not reuse PDF screenshots as page images.
- **Stats, partners, testimonials, contact details, and legal copy:** demo or placeholder only. The footer shows `info@example.com [placeholder]`, `+000 000 0000 [placeholder]`, and `Address pending approval`.
- **Social links:** rendered disabled with a “pending approval” title.
- **Forms:** frontend validation only. Demo messages explicitly state that no data is sent. Do not connect an unapproved endpoint.
- **Login / Get Started destinations:** Login is disabled pending approval; Get Started points to the contact page.

The style guide includes a “Placeholder & approval status” table, and the sitemap marks scaffolded pages.

## SEO

- Titles and descriptions are generated per page.
- `site.baseUrl` is empty by default. Canonical and `hreflang` tags are only emitted when it is set to the approved production origin.
- The search index is embedded as JSON in each page; no runtime fetch is required.

## Fonts

Self-hosted under `assets/fonts` (OFL):

- Inter — English body
- Plus Jakarta Sans — English display
- IBM Plex Sans Arabic — Arabic body
- Cairo — Arabic display

## Screenshots and checks

```bash
npm run build
npm run screenshots
```

Outputs to `screenshots/`:

- `styleguide-en-desktop.png`, `styleguide-ar-desktop.png`
- `styleguide-en-mobile.png`, `styleguide-ar-mobile.png`
- `home-en-desktop.png`, `home-ar-desktop.png`
- `header-en-desktop.png`, `header-ar-desktop.png`
- `mobile-menu-en.png`, `mobile-menu-ar.png`
- `console-report.txt` — console errors, page errors, failed requests, and warnings

The screenshot script uses `CHROME_PATH` if set; otherwise it looks for Chrome or Edge in the standard Windows locations.

## Known limitations (Phase 1)

- Only foundation pages are implemented. The 14 final page designs are Phase 2 and later.
- The official logo originals, photography, service illustrations, approved stats/partners/contact details, legal copy, and form backend are still missing.
- `npm audit` reports high-severity advisories in development dependencies only; `npm audit --omit=dev` reports 0.
- The build uses the Tailwind CLI. No framework or client-side routing is used.
