import { site, ui, getPage, getLegalPage } from '../../src/data/site.mjs';
import { icon } from './icons.mjs';

const ESCAPE = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ESCAPE[char]);
}

const sameLangHref = (page) => `./${page.file}.html`;
const otherLangHref = (lang, file) => `../${lang}/${file}.html`;
const homeHref = (lang) => sameLangHref(getPage('home'));
const contactHref = (lang) => sameLangHref(getPage(site.cta.getStarted));
const langHref = (lang, currentLang, file) =>
  lang === currentLang ? `./${file}.html` : otherLangHref(lang, file);

function renderNavItem(lang, page, item) {
  const t = ui[lang];
  const label = esc(item.label[lang]);
  const active = item.key === page.navKey;
  const target = getPage(item.page);
  const href = sameLangHref(target);

  if (item.children?.length) {
    const children = item.children
      .map((child) => {
        const childPage = getPage(child.page);
        const isCurrent = childPage.slug === page.slug;
        return `<li>
          <a class="dropdown-link${isCurrent ? ' text-brand-blue' : ''}" href="${sameLangHref(childPage)}"${isCurrent ? ' aria-current="page"' : ''}>
            <span>${esc(childPage.title[lang])}</span>
            ${icon('arrow-right', 'h-4 w-4 shrink-0 rtl:rotate-180')}
          </a>
        </li>`;
      })
      .join('');

    return `<li class="relative" data-dropdown>
      <button type="button" class="nav-link${active ? ' nav-link-active' : ''}" aria-expanded="false" aria-haspopup="true" aria-controls="nav-panel-${item.key}" data-dropdown-toggle>
        <span>${label}</span>
        ${icon('chevron-down', 'h-4 w-4 transition-transform duration-200')}
      </button>
      <div id="nav-panel-${item.key}" class="dropdown-panel hidden start-0" data-dropdown-panel>
        <ul class="space-y-0.5">${children}</ul>
      </div>
    </li>`;
  }

  return `<li>
    <a class="nav-link${active ? ' nav-link-active' : ''}" href="${href}"${active ? ' aria-current="page"' : ''}>${label}</a>
  </li>`;
}

function renderMobileNavItem(lang, page, item) {
  const label = esc(item.label[lang]);
  const active = item.key === page.navKey;
  const target = getPage(item.page);

  if (item.children?.length) {
    const children = item.children
      .map((child) => {
        const childPage = getPage(child.page);
        const isCurrent = childPage.slug === page.slug;
        return `<li>
          <a class="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-brand-navy/80 hover:bg-brand-soft hover:text-brand-blue${isCurrent ? ' text-brand-blue' : ''}" href="${sameLangHref(childPage)}"${isCurrent ? ' aria-current="page"' : ''}>
            <span>${esc(childPage.title[lang])}</span>
            ${icon('arrow-right', 'h-4 w-4 shrink-0 rtl:rotate-180')}
          </a>
        </li>`;
      })
      .join('');

    return `<li>
      <details class="group">
        <summary class="nav-link flex w-full list-none items-center justify-between gap-2${active ? ' nav-link-active' : ''}">
          <span>${label}</span>
          ${icon('chevron-down', 'h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180')}
        </summary>
        <ul class="mt-1 space-y-0.5 border-s-2 border-brand-navy/10 ps-2">${children}</ul>
      </details>
    </li>`;
  }

  return `<li>
    <a class="nav-link flex w-full${active ? ' nav-link-active' : ''}" href="${sameLangHref(target)}"${active ? ' aria-current="page"' : ''}>${label}</a>
  </li>`;
}

function renderLanguageMenu(lang, page) {
  const t = ui[lang];
  const current = site.languages[lang];
  const options = Object.values(site.languages)
    .map((language) => {
      const isCurrent = language.code === lang;
      return `<li><a class="dropdown-link${isCurrent ? ' text-brand-blue' : ''}" href="${langHref(language.code, lang, page.file)}" hreflang="${language.code}" lang="${language.code}"${isCurrent ? ' aria-current="true"' : ''}>
        <span class="flex items-center gap-2">
          <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-soft text-[10px] font-bold text-brand-blue">${language.short}</span>
          <span>${esc(language.label)}</span>
        </span>
        ${isCurrent ? icon('check', 'h-4 w-4 shrink-0 text-brand-blue') : ''}
      </a></li>`;
    })
    .join('');

  return `<div class="relative" data-lang-menu>
    <button type="button" class="nav-link" aria-expanded="false" aria-haspopup="true" aria-controls="lang-panel" data-lang-toggle aria-label="${esc(t.language)}: ${esc(current.label)}">
      ${icon('globe', 'h-4 w-4')}
      <span>${current.short}</span>
      ${icon('chevron-down', 'h-4 w-4 transition-transform duration-200')}
    </button>
    <div id="lang-panel" class="dropdown-panel hidden end-0" data-lang-panel>
      <ul class="space-y-0.5">${options}</ul>
    </div>
  </div>`;
}

function renderLogin(lang, extraClass = '') {
  const t = ui[lang];
  return `<span class="nav-link cursor-not-allowed opacity-60 ${extraClass}" aria-disabled="true" title="${esc(t.loginPending)}" data-placeholder="login">
    ${esc(t.login)}
  </span>`;
}

function renderSearchDialog(lang) {
  const t = ui[lang];
  return `<div id="search-dialog" class="fixed inset-0 z-[80] hidden" data-search-dialog data-no-results="${esc(t.searchNoResults)}" data-results-label="${esc(t.searchResultsLabel)}" aria-hidden="true">
    <div class="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" data-search-close></div>
    <div class="relative mx-auto mt-20 w-[calc(100%-2rem)] max-w-2xl rounded-3xl bg-white p-5 shadow-card sm:mt-28 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="search-dialog-title">
      <div class="flex items-start justify-between gap-4">
        <div>
          <h2 id="search-dialog-title" class="font-display text-xl font-bold text-brand-navy">${esc(t.search)}</h2>
          <p class="mt-1 text-sm text-slate-500">${esc(t.searchHint)}</p>
        </div>
        <button type="button" class="icon-btn shrink-0" data-search-close aria-label="${esc(t.close)}">
          ${icon('close', 'h-5 w-5')}
        </button>
      </div>
      <form class="mt-4 flex flex-col gap-2 sm:flex-row" data-search-form role="search">
        <label class="sr-only" for="site-search-input">${esc(t.search)}</label>
        <input id="site-search-input" class="form-input" type="search" placeholder="${esc(t.searchPlaceholder)}" autocomplete="off" data-search-input />
        <button class="btn btn-primary sm:w-auto" type="submit">
          ${icon('search', 'h-4 w-4')}
          <span>${esc(t.search)}</span>
        </button>
      </form>
      <div class="mt-4 max-h-[50vh] overflow-y-auto" data-search-results aria-live="polite"></div>
    </div>
  </div>`;
}

export function renderHeader({ lang, page }) {
  const t = ui[lang];
  const desktopNav = site.navigation
    .map((item) => renderNavItem(lang, page, item))
    .join('');
  const mobileNav = site.navigation
    .map((item) => renderMobileNavItem(lang, page, item))
    .join('');

  const mobileLanguages = Object.values(site.languages)
    .map((language) => {
      const isCurrent = language.code === lang;
      return `<a class="chip${isCurrent ? ' border-brand-blue text-brand-blue' : ''}" href="${langHref(language.code, lang, page.file)}" hreflang="${language.code}" lang="${language.code}"${isCurrent ? ' aria-current="true"' : ''}>
        <span class="font-bold">${language.short}</span>
        <span>${esc(language.label)}</span>
      </a>`;
    })
    .join('');

  return `<a class="skip-link" href="#main">${esc(t.skip)}</a>
  <header class="site-header sticky top-0 z-40 border-b border-brand-navy/5 bg-white/90 backdrop-blur" data-site-header>
    <div class="container-page flex h-16 items-center justify-between gap-3 lg:h-20">
      <a class="flex shrink-0 items-center gap-2" href="${homeHref(lang)}" aria-label="${esc(site.logo.alt)} — ${esc(t.home)}">
        <img src="../${site.logo.light}" width="${site.logo.width}" height="${site.logo.height}" alt="${esc(site.logo.alt)}" class="h-9 w-auto sm:h-10" decoding="async" />
      </a>

      <nav class="hidden lg:flex lg:items-center" aria-label="Primary">
        <ul class="flex items-center gap-1">${desktopNav}</ul>
      </nav>

      <div class="hidden items-center gap-1 lg:flex">
        <button type="button" class="icon-btn" data-search-open aria-label="${esc(t.search)}" aria-haspopup="dialog">
          ${icon('search', 'h-5 w-5')}
        </button>
        ${renderLanguageMenu(lang, page)}
        ${renderLogin(lang)}
        <a class="btn btn-primary btn-sm ms-1" href="${contactHref(lang)}">
          ${esc(t.getStarted)}
          ${icon('arrow-right', 'h-4 w-4 rtl:rotate-180')}
        </a>
      </div>

      <button type="button" class="icon-btn lg:hidden" data-mobile-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="${esc(t.menu)}" data-label-menu="${esc(t.menu)}" data-label-close="${esc(t.close)}">
        <span data-icon-menu>${icon('menu', 'h-6 w-6')}</span>
        <span data-icon-close>${icon('close', 'h-6 w-6')}</span>
      </button>
    </div>

    <div id="mobile-menu" class="hidden border-t border-brand-navy/10 bg-white lg:hidden" data-mobile-menu>
      <div class="container-page py-4">
        <nav aria-label="Mobile primary">
          <ul class="space-y-1">${mobileNav}</ul>
        </nav>
        <div class="mt-4 space-y-3 border-t border-brand-navy/10 pt-4">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">${esc(t.language)}</span>
            ${mobileLanguages}
          </div>
          <button type="button" class="btn btn-outline w-full" data-search-open aria-haspopup="dialog">
            ${icon('search', 'h-4 w-4')}
            <span>${esc(t.search)}</span>
          </button>
          ${renderLogin(lang, 'justify-center rounded-full border border-brand-navy/10 w-full')}
          <a class="btn btn-primary w-full" href="${contactHref(lang)}">
            ${esc(t.getStarted)}
            ${icon('arrow-right', 'h-4 w-4 rtl:rotate-180')}
          </a>
        </div>
      </div>
    </div>
  </header>
  ${renderSearchDialog(lang)}`;
}

function renderFooterColumn(lang, title, links) {
  const items = links
    .map(({ href, label }) => `<li><a class="footer-link" href="${href}">${esc(label)}</a></li>`)
    .join('');
  return `<div>
    <h2 class="footer-heading">${esc(title)}</h2>
    <ul class="mt-4 space-y-2.5">${items}</ul>
  </div>`;
}

export function renderFooter({ lang }) {
  const t = ui[lang];
  const quickLinks = site.footer.quick.map((slug) => {
    const page = getPage(slug);
    return { href: sameLangHref(page), label: page.title[lang] };
  });
  const serviceLinks = site.footer.services.map((slug) => {
    const page = getPage(slug);
    return { href: sameLangHref(page), label: page.title[lang] };
  });
  const legalLinks = site.footer.legal.map((slug) => {
    const page = getLegalPage(slug);
    return { href: sameLangHref(page), label: page.title[lang] };
  });

  const social = site.footer.social
    .map((item) => {
      if (item.href) {
        return `<a class="social-link" href="${esc(item.href)}" aria-label="${esc(item.label)}">${icon(item.key, 'h-4 w-4')}</a>`;
      }
      return `<span class="social-link is-disabled" role="img" aria-label="${esc(item.label)} — ${esc(t.socialPending)}" title="${esc(t.socialPending)}">${icon(item.key, 'h-4 w-4')}</span>`;
    })
    .join('');

  const email = site.contact.email || t.emailPending;
  const phone = site.contact.phone || t.phonePending;
  const address = site.contact.address || t.addressPending;

  return `<footer class="bg-brand-navy text-white">
    <div class="container-page py-12 lg:py-16">
      <div class="grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <a class="inline-flex items-center" href="${homeHref(lang)}" aria-label="${esc(site.logo.alt)} — ${esc(t.home)}">
            <img src="../${site.logo.dark}" width="${site.logo.darkWidth}" height="${site.logo.darkHeight}" alt="${esc(site.logo.alt)}" class="h-10 w-auto" loading="lazy" decoding="async" />
          </a>
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-white/70">${esc(t.footerTagline)}</p>
          <div class="mt-5 flex flex-wrap gap-2">${social}</div>
        </div>

        <div class="lg:col-span-2">
          ${renderFooterColumn(lang, t.quickLinks, quickLinks)}
        </div>

        <div class="lg:col-span-3">
          ${renderFooterColumn(lang, t.ourServices, serviceLinks)}
        </div>

        <div class="lg:col-span-3">
          <h2 class="footer-heading">${esc(t.contactUs)}</h2>
          <ul class="mt-4 space-y-3 text-sm text-white/70">
            <li class="flex items-start gap-2">
              ${icon('mail', 'mt-0.5 h-4 w-4 shrink-0 text-brand-cyan')}
              <span dir="ltr">${esc(email)}</span>
            </li>
            <li class="flex items-start gap-2">
              ${icon('phone', 'mt-0.5 h-4 w-4 shrink-0 text-brand-cyan')}
              <span dir="ltr">${esc(phone)}</span>
            </li>
            <li class="flex items-start gap-2">
              ${icon('map-pin', 'mt-0.5 h-4 w-4 shrink-0 text-brand-cyan')}
              <span>${esc(address)}</span>
            </li>
          </ul>

          <h2 class="footer-heading mt-6">${esc(t.newsletterTitle)}</h2>
          <p class="mt-2 text-xs leading-relaxed text-white/60">${esc(t.newsletterText)}</p>
          <form class="mt-3 space-y-2" data-newsletter-form data-msg-invalid="${esc(t.newsletterInvalid)}" data-msg-demo="${esc(t.newsletterDemo)}" novalidate>
            <label class="sr-only" for="newsletter-email-${lang}">${esc(t.emailPlaceholder)}</label>
            <div class="flex gap-2">
              <input id="newsletter-email-${lang}" class="min-h-[44px] w-full rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-brand-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan/40" type="email" name="email" placeholder="${esc(t.emailPlaceholder)}" autocomplete="email" required />
              <button class="btn btn-primary btn-sm shrink-0" type="submit">${esc(t.subscribe)}</button>
            </div>
            <p class="form-note hidden border-white/20 bg-white/10 text-white/80" data-newsletter-message role="status" aria-live="polite"></p>
          </form>
        </div>
      </div>

      <div class="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© <span data-year>${new Date().getFullYear()}</span> ${esc(site.name)}. ${esc(t.rights)}</p>
        <ul class="flex flex-wrap gap-4">
          ${legalLinks
            .map(
              (link) =>
                `<li><a class="footer-link text-xs" href="${link.href}">${esc(link.label)}</a></li>`,
            )
            .join('')}
        </ul>
      </div>
    </div>
  </footer>`;
}

export function renderBreadcrumbs({ lang, items }) {
  if (!items?.length) return '';
  const rows = [];
  items.forEach((item, index) => {
    const isCurrent = index === items.length - 1;
    if (isCurrent) {
      rows.push(
        `<li><span class="breadcrumb-current" aria-current="page">${esc(item.label)}</span></li>`,
      );
    } else {
      rows.push(
        `<li><a class="breadcrumb-link" href="${item.href}">${esc(item.label)}</a></li>`,
      );
      rows.push(
        `<li aria-hidden="true">${icon('chevron-down', 'h-3.5 w-3.5 -rotate-90 text-slate-400 rtl:rotate-90')}</li>`,
      );
    }
  });

  return `<nav aria-label="Breadcrumb" class="container-page pt-6">
    <ol class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-500">${rows.join('')}</ol>
  </nav>`;
}
