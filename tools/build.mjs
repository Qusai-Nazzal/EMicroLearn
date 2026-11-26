import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import {
  site,
  pages,
  legalPages,
  styleguidePage,
  ui,
} from '../src/data/site.mjs';
import {
  renderHeader,
  renderFooter,
  renderBreadcrumbs,
  esc,
} from './lib/components.mjs';
import { renderStyleguide } from './lib/styleguide.mjs';
import { icon } from './lib/icons.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SRC = path.join(ROOT, 'src');
const ASSETS = path.join(ROOT, 'assets');
const MINIFY = process.argv.includes('--minify');
const LANGS = Object.keys(site.languages);

const allEntries = [
  ...pages.map((page) => ({ page, kind: 'page' })),
  ...legalPages.map((page) => ({ page, kind: 'legal' })),
  { page: styleguidePage, kind: 'styleguide' },
];

function resolvePage(slug) {
  const found =
    pages.find((page) => page.slug === slug) ||
    legalPages.find((page) => page.slug === slug) ||
    (slug === styleguidePage.slug ? styleguidePage : null);
  if (!found) throw new Error(`Unknown page slug: ${slug}`);
  return found;
}

function fillStrict(template, map) {
  return template.replace(/\{\{([A-Z0-9_]+)\}\}/g, (_, key) => {
    if (!(key in map)) throw new Error(`Missing template value: {{${key}}}`);
    return map[key];
  });
}

function fillContent(template, map) {
  return template.replace(/\{\{([A-Z0-9_]+)\}\}/g, (match, key) =>
    key in map ? map[key] : match,
  );
}

function buildSearchIndex() {
  const entries = [...pages, ...legalPages].map((page) => {
    const description =
      page.description || {
        en: `${page.title.en} — ${site.name}. ${ui.en.legalPending}`,
        ar: `${page.title.ar} — ${site.name}. ${ui.ar.legalPending}`,
      };
    return {
      title: page.title,
      description,
      href: {
        en: `../en/${page.file}.html`,
        ar: `../ar/${page.file}.html`,
      },
    };
  });
  return JSON.stringify(entries).replace(/</g, '\\u003c');
}

function seoLinks(lang, file) {
  if (!site.baseUrl) return { canonical: '', hreflang: '' };
  const base = site.baseUrl.replace(/\/$/, '');
  return {
    canonical: `<link rel="canonical" href="${base}/${lang}/${file}.html" />`,
    hreflang: [
      `<link rel="alternate" hreflang="en" href="${base}/en/${file}.html" />`,
      `<link rel="alternate" hreflang="ar" href="${base}/ar/${file}.html" />`,
      `<link rel="alternate" hreflang="x-default" href="${base}/en/${file}.html" />`,
    ].join('\n    '),
  };
}

function fontPreloads(lang) {
  const files =
    lang === 'ar'
      ? ['ibm-plex-sans-arabic-arabic-400.woff2', 'cairo-arabic-700.woff2']
      : ['inter-latin-400.woff2', 'plus-jakarta-sans-latin-700.woff2'];
  return files
    .map(
      (file) =>
        `<link rel="preload" href="../assets/fonts/${file}" as="font" type="font/woff2" crossorigin />`,
    )
    .join('\n    ');
}

function breadcrumbItems(lang, page, kind) {
  if (page.slug === 'home') return [];
  const base =
    kind === 'legal'
      ? ['home', page.slug]
      : kind === 'styleguide'
        ? ['home', 'styleguide']
        : page.breadcrumb || [page.slug];
  const slugs = base[0] === 'home' ? base : ['home', ...base];
  return slugs.map((slug, index) => {
    const target = resolvePage(slug);
    const isLast = index === slugs.length - 1;
    return {
      label: target.title[lang],
      href: isLast ? null : `./${target.file}.html`,
    };
  });
}

function renderPageContent(lang, page) {
  const specific = path.join(SRC, 'content', lang, `${page.file}.html`);
  const fallback = path.join(SRC, 'content', lang, '_placeholder.html');
  const template = fs.existsSync(specific)
    ? fs.readFileSync(specific, 'utf8')
    : fs.readFileSync(fallback, 'utf8');

  return fillContent(template, {
    PAGE_TITLE: esc(page.title[lang]),
    PAGE_DESCRIPTION: esc(page.description[lang]),
    PENDING_BADGE: esc(ui[lang].pendingBadge),
    PAGE_PENDING_BODY: esc(ui[lang].pagePendingBody),
    BACK_HOME: esc(ui[lang].backHome),
    VIEW_STYLEGUIDE: esc(ui[lang].viewStyleguide),
    DEMO_NOTICE: esc(ui[lang].demoNotice),
  });
}

function renderLegalPage(lang, page) {
  const t = ui[lang];
  const headings =
    lang === 'ar'
      ? ['نظرة عامة', 'حقوقك', 'التواصل']
      : ['Overview', 'Your rights', 'Contact'];

  const sections = headings
    .map(
      (heading) => `<div>
        <h2 class="font-display text-xl font-bold text-brand-navy">${esc(heading)}</h2>
        <p class="body-text mt-2">${esc(t.pagePendingBody)}</p>
      </div>`,
    )
    .join('');

  return `<section class="section">
    <div class="container-page">
      <div class="mx-auto max-w-3xl">
        <span class="eyebrow">${esc(t.pendingBadge)}</span>
        <h1 class="display-2 mt-3">${esc(page.title[lang])}</h1>
        <div class="note-banner mt-6 flex items-start gap-2">
          ${icon('info', 'mt-0.5 h-4 w-4 shrink-0')}
          <p>${esc(t.legalPending)}</p>
        </div>
        <div class="mt-8 space-y-6">${sections}</div>
        <a class="btn btn-outline mt-8" href="./index.html">
          ${icon('arrow-right', 'h-4 w-4 rotate-180 rtl:rotate-0')}
          ${esc(t.backHome)}
        </a>
      </div>
    </div>
  </section>`;
}

function renderSitemap(lang) {
  const t = ui[lang];
  const groups = [
    {
      title: { en: 'Main pages', ar: 'الصفحات الرئيسية' },
      slugs: ['home', 'about', 'services', 'gallery', 'blog', 'contact'],
    },
    {
      title: { en: 'Services', ar: 'الخدمات' },
      slugs: [
        'interactive-books',
        'language-learning',
        'virtual-lessons',
        'digital-library',
        'educational-games',
        'education-strategies',
      ],
    },
    {
      title: { en: 'Legal', ar: 'قانوني' },
      slugs: ['privacy', 'terms', 'sitemap'],
    },
    {
      title: { en: 'Development', ar: 'التطوير' },
      slugs: ['styleguide'],
    },
  ];

  const groupsHtml = groups
    .map((group) => {
      const items = group.slugs
        .map((slug) => {
          const target = resolvePage(slug);
          const isDev = target.slug === 'styleguide';
          return `<li>
            <a class="card flex items-center justify-between gap-3 p-4 transition-shadow hover:shadow-card" href="./${target.file}.html">
              <span class="flex flex-wrap items-center gap-2">
                <span class="font-semibold text-brand-navy">${esc(target.title[lang])}</span>
                <span class="chip">${esc(isDev ? t.styleguide : t.pendingBadge)}</span>
              </span>
              ${icon('arrow-right', 'h-4 w-4 shrink-0 text-brand-blue rtl:rotate-180')}
            </a>
          </li>`;
        })
        .join('');
      return `<div>
        <h2 class="font-display text-xl font-bold text-brand-navy">${esc(group.title[lang])}</h2>
        <ul class="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">${items}</ul>
      </div>`;
    })
    .join('');

  return `<section class="section">
    <div class="container-page">
      <div class="max-w-3xl">
        <span class="eyebrow">${esc(t.sitemap)}</span>
        <h1 class="display-2 mt-3">${esc(t.sitemap)}</h1>
        <p class="lead mt-3">${esc(t.sitemapIntro)}</p>
      </div>
      <div class="mt-8 space-y-8">${groupsHtml}</div>
    </div>
  </section>`;
}

function renderPreviewPage() {
  const year = new Date().getFullYear();
  return `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>MICRO LEARN — Development Preview</title>
    <meta name="robots" content="noindex, nofollow" />
    <meta name="theme-color" content="#10243D" />
    <link rel="icon" href="./assets/icons/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="./assets/css/main.css" />
  </head>
  <body class="min-h-screen bg-brand-soft">
    <main class="container-page flex min-h-screen flex-col justify-center py-12">
      <div class="mx-auto w-full max-w-4xl">
        <div class="text-center">
          <img src="./assets/logos/microlearn-logo-light.png" width="260" height="60" alt="MICRO LEARN" class="mx-auto h-12 w-auto" />
          <span class="eyebrow mt-6 justify-center">Phase 1 — Foundation</span>
          <h1 class="display-2 mt-3">Development preview</h1>
          <p class="lead mx-auto mt-3 max-w-2xl">Bilingual foundation build. Choose a language, then open the component and style guide to review the design system.</p>
        </div>

        <div class="mt-8 grid gap-4 sm:grid-cols-2">
          <div class="card p-6">
            <span class="badge">EN</span>
            <h2 class="mt-3 font-display text-xl font-bold text-brand-navy">English (LTR)</h2>
            <p class="body-text mt-2">Scaffolded English site with shared header, navigation and footer.</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <a class="btn btn-primary" href="./en/index.html">
                Open site
                ${icon('arrow-right', 'h-4 w-4')}
              </a>
              <a class="btn btn-outline" href="./en/styleguide.html">Style guide</a>
            </div>
          </div>

          <div class="card p-6" dir="rtl" lang="ar">
            <span class="badge">AR</span>
            <h2 class="mt-3 font-arabic-display text-xl font-bold text-brand-navy">العربية (RTL)</h2>
            <p class="mt-2 font-arabic text-sm leading-loose text-slate-600">موقع عربي مجهّز بترويسة وتنقل وتذييل مشتركين.</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <a class="btn btn-primary font-arabic" href="./ar/index.html">
                افتح الموقع
                ${icon('arrow-right', 'h-4 w-4 rotate-180')}
              </a>
              <a class="btn btn-outline font-arabic" href="./ar/styleguide.html">دليل الأنماط</a>
            </div>
          </div>
        </div>

        <div class="note-banner mt-6 flex items-start gap-2">
          ${icon('info', 'mt-0.5 h-4 w-4 shrink-0')}
          <p>Phase 1 foundation preview. Placeholder content is used throughout. Final pages, approved assets and copy will be implemented in later phases.</p>
        </div>

        <p class="mt-6 text-center text-xs text-slate-500">© ${year} MICRO LEARN. Development preview — not the final public site.</p>
      </div>
    </main>
  </body>
</html>`;
}

function runTailwind() {
  const args = [
    path.join(ROOT, 'node_modules', 'tailwindcss', 'lib', 'cli.js'),
    '-i',
    path.join(SRC, 'styles', 'main.css'),
    '-o',
    path.join(DIST, 'assets', 'css', 'main.css'),
  ];
  if (MINIFY) args.push('--minify');

  const result = spawnSync(process.execPath, args, { cwd: ROOT, stdio: 'inherit' });
  if (result.status !== 0) {
    throw new Error('Tailwind CSS build failed.');
  }
}

function build() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(path.join(DIST, 'assets', 'css'), { recursive: true });
  fs.mkdirSync(path.join(DIST, 'assets', 'js'), { recursive: true });

  if (fs.existsSync(ASSETS)) {
    fs.cpSync(ASSETS, path.join(DIST, 'assets'), { recursive: true });
  }
  if (fs.existsSync(path.join(SRC, 'js'))) {
    fs.cpSync(path.join(SRC, 'js'), path.join(DIST, 'assets', 'js'), {
      recursive: true,
    });
  }

  const base = fs.readFileSync(path.join(SRC, 'layouts', 'base.html'), 'utf8');
  const searchIndex = buildSearchIndex();

  for (const lang of LANGS) {
    fs.mkdirSync(path.join(DIST, lang), { recursive: true });

    for (const { page, kind } of allEntries) {
      const isHome = page.slug === 'home';
      const title = isHome
        ? `${site.name} — ${site.tagline}`
        : `${page.title[lang]} — ${site.name}`;
      const description =
        page.description?.[lang] ||
        `${page.title[lang]} — ${site.name}. ${ui[lang].legalPending}`;
      const { canonical, hreflang } = seoLinks(lang, page.file);
      const showBreadcrumb = page.showBreadcrumb !== false && !isHome;
      const crumbs = showBreadcrumb
        ? renderBreadcrumbs({
            lang,
            items: breadcrumbItems(lang, page, kind),
          })
        : '';

      const content =
        kind === 'styleguide'
          ? renderStyleguide(lang)
          : kind === 'legal'
            ? page.slug === 'sitemap'
              ? renderSitemap(lang)
              : renderLegalPage(lang, page)
            : renderPageContent(lang, page);

      const html = fillStrict(base, {
        LANG: lang,
        DIR: site.languages[lang].dir,
        TITLE: esc(title),
        DESCRIPTION: esc(description),
        CANONICAL: canonical,
        HREFLANG: hreflang,
        OG_TITLE: esc(title),
        OG_DESCRIPTION: esc(description),
        OG_LOCALE: site.languages[lang].ogLocale,
        OG_LOCALE_ALT: site.languages[lang].ogLocaleAlt,
        FONT_PRELOADS: fontPreloads(lang),
        SEARCH_INDEX: searchIndex,
        HEADER: renderHeader({ lang, page }),
        BREADCRUMBS: crumbs,
        CONTENT: content,
        FOOTER: renderFooter({ lang }),
      });

      fs.writeFileSync(
        path.join(DIST, lang, `${page.file}.html`),
        html,
        'utf8',
      );
    }
  }

  fs.writeFileSync(path.join(DIST, 'index.html'), renderPreviewPage(), 'utf8');

  runTailwind();

  console.log(
    `Built ${allEntries.length * LANGS.length} HTML pages (${allEntries.length} per language) → dist/en, dist/ar`,
  );
  console.log('Preview → dist/index.html');
  console.log(`CSS → dist/assets/css/main.css${MINIFY ? ' (minified)' : ''}`);
  if (!site.baseUrl) {
    console.warn(
      'Note: site.baseUrl is empty — canonical and hreflang tags are disabled.',
    );
  }
  console.warn(
    'Reminder: logo, photography, stats, partners, contact details and legal copy are placeholders.',
  );
}

try {
  build();
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
