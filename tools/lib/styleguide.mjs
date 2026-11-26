import { styleguideCopy } from '../../src/data/styleguide.mjs';
import { ui } from '../../src/data/site.mjs';
import { icon, iconNames } from './icons.mjs';
import { esc } from './components.mjs';

const BRAND_ICONS = ['facebook', 'linkedin', 'youtube', 'instagram', 'x'];

const sectionHead = (eyebrow, title, intro) => `<div class="max-w-3xl">
  <span class="eyebrow">${esc(eyebrow)}</span>
  <h2 class="section-title mt-3">${esc(title)}</h2>
  ${intro ? `<p class="lead mt-3">${esc(intro)}</p>` : ''}
</div>`;

const wrap = (id, content, tone = 'white') => `<section id="${id}" class="section-tight border-t border-brand-navy/5 ${tone === 'soft' ? 'bg-brand-soft' : 'bg-white'}">
  <div class="container-page">${content}</div>
</section>`;

const swatchCard = ({ name, token, hex, className }) => `<div class="card overflow-hidden">
  <div class="h-16 ${className} ring-1 ring-inset ring-black/5"></div>
  <div class="p-4">
    <p class="font-display text-sm font-bold text-brand-navy">${esc(name)}</p>
    <code class="mt-1 block text-[11px] text-slate-500">${esc(token)}</code>
    <p class="mt-0.5 text-[11px] text-slate-400">${esc(hex)}</p>
  </div>
</div>`;

function renderColors(c) {
  const brandTokens = [
    { name: 'Brand Blue', token: 'brand.blue', hex: '#0076A8', className: 'bg-brand-blue' },
    { name: 'Brand Blue 700', token: 'brand.blue-700', hex: '#00527A', className: 'bg-brand-blue-700' },
    { name: 'Brand Cyan', token: 'brand.cyan', hex: '#36C4DF', className: 'bg-brand-cyan' },
    { name: 'Brand Cyan 600', token: 'brand.cyan-600', hex: '#1FA9C4', className: 'bg-brand-cyan-600' },
    { name: 'Brand Pink', token: 'brand.pink', hex: '#E953A0', className: 'bg-brand-pink' },
    { name: 'Pink Strong', token: 'brand.pink-strong', hex: '#CE3B81', className: 'bg-brand-pink-strong' },
    { name: 'Pink Deep', token: 'brand.pink-deep', hex: '#A82A6B', className: 'bg-brand-pink-deep' },
    { name: 'Brand Navy', token: 'brand.navy', hex: '#10243D', className: 'bg-brand-navy' },
    { name: 'Navy 800', token: 'brand.navy-800', hex: '#0B1A2D', className: 'bg-brand-navy-800' },
    { name: 'Brand Soft', token: 'brand.soft', hex: '#F4F8FC', className: 'bg-brand-soft' },
  ];
  const neutralTokens = [
    { name: 'White', token: 'white', hex: '#FFFFFF', className: 'bg-white' },
    { name: 'Slate 50', token: 'slate-50', hex: '#F8FAFC', className: 'bg-slate-50' },
    { name: 'Slate 100', token: 'slate-100', hex: '#F1F5F9', className: 'bg-slate-100' },
    { name: 'Slate 500', token: 'slate-500', hex: '#64748B', className: 'bg-slate-500' },
    { name: 'Slate 700', token: 'slate-700', hex: '#334155', className: 'bg-slate-700' },
    { name: 'Slate 900', token: 'slate-900', hex: '#0F172A', className: 'bg-slate-900' },
  ];

  const contrastRows = c.contrast
    .map(
      (row) => `<li class="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between">
        <span class="text-sm text-slate-700">${esc(row.label)}</span>
        <span class="flex items-center gap-2">
          <span class="badge font-mono">${esc(row.value)}</span>
          <span class="text-xs text-slate-500">${esc(row.note)}</span>
        </span>
      </li>`,
    )
    .join('');

  return wrap(
    'colors',
    `${sectionHead(c.color.eyebrow, c.color.title, c.color.intro)}
    <div class="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">${brandTokens.map(swatchCard).join('')}</div>
    <div class="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">${neutralTokens.map(swatchCard).join('')}</div>
    <div class="card mt-8 overflow-hidden">
      <div class="border-b border-slate-200 p-5">
        <h3 class="font-display text-lg font-bold text-brand-navy">${esc(c.color.contrastTitle)}</h3>
      </div>
      <ul class="divide-y divide-slate-100">${contrastRows}</ul>
    </div>`,
  );
}

function renderType(c) {
  const latin = styleguideCopy.en.type;
  const samples = [
    { label: latin.display1, cls: 'display-1', sample: latin.displaySample },
    { label: latin.display2, cls: 'display-2', sample: latin.display2Sample },
    { label: latin.section, cls: 'section-title', sample: latin.sectionSample },
    { label: latin.lead, cls: 'lead', sample: latin.leadSample },
    { label: latin.body, cls: 'body-text', sample: latin.bodySample },
    { label: latin.small, cls: 'text-sm text-slate-500', sample: latin.smallSample },
  ];

  const rows = samples
    .map(
      (row) => `<div class="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">${esc(row.label)}</span>
          <code class="text-[11px] text-slate-400">${esc(row.cls)}</code>
        </div>
        <p class="mt-2 ${row.cls}">${esc(row.sample)}</p>
      </div>`,
    )
    .join('');

  return wrap(
    'type',
    `${sectionHead(c.type.eyebrow, c.type.title, c.type.intro)}
    <div class="mt-8 grid gap-4 lg:grid-cols-2">
      <div class="card space-y-4 p-6 font-sans lg:p-8" dir="ltr" lang="en">${rows}</div>
      <div class="card p-6 lg:p-8" dir="rtl" lang="ar">
        <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">${esc(c.type.arabicTitle)}</p>
        <p class="mt-3 font-arabic-display text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl">${esc(c.type.arabicDisplay)}</p>
        <p class="mt-4 font-arabic text-base leading-loose text-slate-600">${esc(c.type.arabicLead)}</p>
        <p class="mt-3 font-arabic text-sm leading-loose text-slate-500">${esc(c.type.arabicBody)}</p>
        <div class="mt-6 flex flex-wrap gap-2">
          <span class="chip">Cairo 600–800</span>
          <span class="chip">IBM Plex Sans Arabic 400–700</span>
        </div>
      </div>
    </div>`,
    'soft',
  );
}

function renderButtons(c) {
  return wrap(
    'buttons',
    `${sectionHead(c.buttons.eyebrow, c.buttons.title, c.buttons.intro)}
    <div class="mt-8 grid gap-4 lg:grid-cols-3">
      <div class="card p-6">
        <h3 class="font-display text-lg font-bold text-brand-navy">${esc(c.buttons.title)}</h3>
        <div class="mt-4 flex flex-wrap items-center gap-3">
          <a class="btn btn-primary" href="#buttons">${esc(c.buttons.primary)}</a>
          <a class="btn btn-secondary" href="#buttons">${esc(c.buttons.secondary)}</a>
          <a class="btn btn-outline" href="#buttons">${esc(c.buttons.outline)}</a>
          <a class="btn btn-ghost" href="#buttons">${esc(c.buttons.ghost)}</a>
          <span class="btn btn-primary cursor-not-allowed opacity-50" aria-disabled="true">${esc(c.buttons.disabled)}</span>
        </div>
      </div>
      <div class="card p-6">
        <h3 class="font-display text-lg font-bold text-brand-navy">${esc(c.buttons.small)} / ${esc(c.buttons.large)}</h3>
        <div class="mt-4 flex flex-wrap items-center gap-3">
          <a class="btn btn-primary btn-sm" href="#buttons">${esc(c.buttons.small)}</a>
          <a class="btn btn-primary" href="#buttons">${esc(c.buttons.primary)}</a>
          <a class="btn btn-primary btn-lg" href="#buttons">${esc(c.buttons.large)}</a>
          <button type="button" class="icon-btn" aria-label="${esc(c.buttons.icon)}" data-search-open aria-haspopup="dialog">${icon('search', 'h-5 w-5')}</button>
        </div>
      </div>
      <div class="card bg-brand-navy p-6 text-white">
        <h3 class="font-display text-lg font-bold text-white">${esc(c.buttons.onNavyTitle)}</h3>
        <div class="mt-4 flex flex-wrap items-center gap-3">
          <a class="btn btn-primary" href="#buttons">${esc(c.buttons.onNavyPrimary)}</a>
          <a class="btn btn-on-dark" href="#buttons">${esc(c.buttons.onNavyOutline)}</a>
        </div>
      </div>
    </div>`,
  );
}

function renderBadges(c) {
  return wrap(
    'badges',
    `${sectionHead(c.badges.eyebrow, c.badges.title, c.badges.intro)}
    <div class="mt-8 flex flex-wrap items-center gap-3">
      <span class="badge">${esc(c.badges.badge)}</span>
      <span class="badge badge-pink">${esc(c.badges.pink)}</span>
      <span class="badge badge-cyan">${esc(c.badges.cyan)}</span>
      <span class="badge badge-navy">${esc(c.badges.navy)}</span>
      <span class="chip">${esc(c.badges.chip)}</span>
      <span class="eyebrow">${esc(c.badges.eyebrowLabel)}</span>
    </div>`,
    'soft',
  );
}

function renderCards(c) {
  const services = [
    { title: c.cards.service1, body: c.cards.service1Body, iconName: 'book', tile: '' },
    { title: c.cards.service2, body: c.cards.service2Body, iconName: 'globe', tile: 'icon-tile-pink' },
    { title: c.cards.service3, body: c.cards.service3Body, iconName: 'users', tile: 'icon-tile-cyan' },
  ];

  const serviceCards = services
    .map(
      (item) => `<article class="service-card">
        <span class="icon-tile ${item.tile}">${icon(item.iconName, 'h-6 w-6')}</span>
        <h3 class="font-display text-lg font-bold text-brand-navy">${esc(item.title)}</h3>
        <p class="text-sm leading-relaxed text-slate-600">${esc(item.body)}</p>
        <a class="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-brand-blue" href="#cards">
          ${esc(c.cards.learnMore)}
          ${icon('arrow-right', 'h-4 w-4 rtl:rotate-180')}
        </a>
      </article>`,
    )
    .join('');

  const stats = [
    [c.cards.stat1, c.cards.stat1Label],
    [c.cards.stat2, c.cards.stat2Label],
    [c.cards.stat3, c.cards.stat3Label],
    [c.cards.stat4, c.cards.stat4Label],
  ];

  const statCards = stats
    .map(
      ([value, label]) => `<div class="card p-5">
        <p class="stat-value">${esc(value)}</p>
        <p class="stat-label mt-1">${esc(label)}</p>
      </div>`,
    )
    .join('');

  return wrap(
    'cards',
    `${sectionHead(c.cards.eyebrow, c.cards.title, c.cards.intro)}
    <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${serviceCards}</div>
    <h3 class="mt-10 font-display text-xl font-bold text-brand-navy">${esc(c.cards.statTitle)}</h3>
    <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">${statCards}</div>
    <article class="card mt-8 overflow-hidden sm:flex">
      <div class="relative flex min-h-[180px] items-center justify-center bg-brand-gradient-soft sm:w-2/5">
        <div class="pixel-pattern absolute inset-0 opacity-70" aria-hidden="true"></div>
        <span class="icon-tile icon-tile-navy relative">${icon('book', 'h-6 w-6')}</span>
      </div>
      <div class="p-6 sm:w-3/5">
        <span class="badge badge-cyan">${esc(c.badges.badge)}</span>
        <h3 class="mt-3 font-display text-xl font-bold text-brand-navy">${esc(c.cards.contentTitle)}</h3>
        <p class="body-text mt-2">${esc(c.cards.contentBody)}</p>
        <a class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue" href="#cards">
          ${esc(c.cards.readMore)}
          ${icon('arrow-right', 'h-4 w-4 rtl:rotate-180')}
        </a>
      </div>
    </article>`,
  );
}

function renderForms(c, t) {
  return wrap(
    'forms',
    `${sectionHead(c.forms.eyebrow, c.forms.title, c.forms.intro)}
    <div class="mt-8 grid gap-4 lg:grid-cols-2">
      <div class="card p-6 lg:p-8">
        <h3 class="font-display text-xl font-bold text-brand-navy">${esc(c.forms.formTitle)}</h3>
        <form class="mt-5 space-y-4" data-demo-form data-msg-success="${esc(c.forms.success)}" data-msg-invalid="${esc(c.forms.invalid)}" novalidate>
          <div>
            <label class="form-label" for="sg-name">${esc(c.forms.name)}</label>
            <input id="sg-name" class="form-input" type="text" name="name" autocomplete="name" required />
          </div>
          <div>
            <label class="form-label" for="sg-email">${esc(c.forms.email)}</label>
            <input id="sg-email" class="form-input" type="email" name="email" autocomplete="email" required />
          </div>
          <div>
            <label class="form-label" for="sg-subject">${esc(c.forms.subject)}</label>
            <input id="sg-subject" class="form-input" type="text" name="subject" />
          </div>
          <div>
            <label class="form-label" for="sg-message">${esc(c.forms.message)}</label>
            <textarea id="sg-message" class="form-textarea" name="message" required></textarea>
          </div>
          <button class="btn btn-primary w-full" type="submit">${esc(c.forms.submit)}</button>
          <p class="form-note hidden" data-form-message role="status" aria-live="polite"></p>
        </form>
      </div>
      <div class="card p-6 lg:p-8">
        <h3 class="font-display text-xl font-bold text-brand-navy">${esc(c.forms.newsletterTitle)}</h3>
        <p class="body-text mt-2">${esc(c.forms.newsletterText)}</p>
        <form class="mt-5 space-y-2" data-newsletter-form data-msg-invalid="${esc(c.forms.newsletterInvalid)}" data-msg-demo="${esc(c.forms.newsletterDemo)}" novalidate>
          <label class="sr-only" for="sg-newsletter">${esc(t.emailPlaceholder)}</label>
          <div class="flex flex-col gap-2 sm:flex-row">
            <input id="sg-newsletter" class="form-input" type="email" name="email" placeholder="${esc(t.emailPlaceholder)}" autocomplete="email" required />
            <button class="btn btn-primary shrink-0" type="submit">${esc(t.subscribe)}</button>
          </div>
          <p class="form-note hidden" data-newsletter-message role="status" aria-live="polite"></p>
        </form>
      </div>
    </div>`,
    'soft',
  );
}

function renderIcons(c) {
  const outlineNames = iconNames.filter((name) => !BRAND_ICONS.includes(name));
  const outline = outlineNames
    .map(
      (name) => `<div class="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 text-center">
        <span class="text-brand-blue">${icon(name, 'h-5 w-5')}</span>
        <code class="text-[10px] leading-tight text-slate-500">${esc(name)}</code>
      </div>`,
    )
    .join('');
  const brands = BRAND_ICONS.map(
    (name) => `<span class="inline-flex items-center gap-2 rounded-full border border-brand-navy/10 bg-white px-3 py-1.5 text-sm font-medium text-brand-navy">
      <span class="text-brand-blue">${icon(name, 'h-4 w-4')}</span>
      ${esc(name)}
    </span>`,
  ).join('');

  return wrap(
    'icons',
    `${sectionHead(c.icons.eyebrow, c.icons.title, c.icons.intro)}
    <div class="mt-8 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">${outline}</div>
    <div class="mt-6 flex flex-wrap gap-3">${brands}</div>`,
  );
}

function renderRtl(c) {
  return wrap(
    'rtl',
    `${sectionHead(c.rtl.eyebrow, c.rtl.title, c.rtl.intro)}
    <div class="mt-8 grid gap-4 lg:grid-cols-2">
      <div class="card p-6 font-sans" dir="ltr" lang="en">
        <div class="flex items-center justify-between gap-3">
          <h3 class="font-display text-lg font-bold text-brand-navy">${esc(c.rtl.ltrTitle)}</h3>
          <span class="badge">dir="ltr"</span>
        </div>
        <p class="body-text mt-3">${esc(c.rtl.ltrBody)}</p>
        <div class="mt-4 flex items-center gap-3 rounded-2xl bg-brand-soft p-4">
          <span class="icon-tile">${icon('book', 'h-5 w-5')}</span>
          <span class="text-sm font-medium text-brand-navy">${esc(c.rtl.ltrBody)}</span>
        </div>
        <a class="btn btn-secondary mt-4" href="#rtl">
          ${esc(c.rtl.ltrCta)}
          ${icon('arrow-right', 'h-4 w-4')}
        </a>
      </div>
      <div class="card p-6" dir="rtl" lang="ar">
        <div class="flex items-center justify-between gap-3">
          <h3 class="font-arabic-display text-lg font-bold text-brand-navy">${esc(c.rtl.rtlTitle)}</h3>
          <span class="badge">dir="rtl"</span>
        </div>
        <p class="mt-3 font-arabic text-sm leading-loose text-slate-600">${esc(c.rtl.rtlBody)}</p>
        <div class="mt-4 flex items-center gap-3 rounded-2xl bg-brand-soft p-4">
          <span class="icon-tile">${icon('book', 'h-5 w-5')}</span>
          <span class="font-arabic text-sm font-medium leading-loose text-brand-navy">${esc(c.rtl.rtlBody)}</span>
        </div>
        <a class="btn btn-secondary mt-4 font-arabic" href="#rtl">
          ${esc(c.rtl.rtlCta)}
          ${icon('arrow-right', 'h-4 w-4 rotate-180')}
        </a>
      </div>
    </div>`,
    'soft',
  );
}

function renderAccordion(c) {
  const items = [
    [c.accordion.q1, c.accordion.a1],
    [c.accordion.q2, c.accordion.a2],
    [c.accordion.q3, c.accordion.a3],
  ];
  const rows = items
    .map(
      ([q, a], index) => `<details class="group"${index === 0 ? ' open' : ''}>
        <summary class="accordion-summary">
          <span>${esc(q)}</span>
          ${icon('plus', 'accordion-icon')}
        </summary>
        <div class="px-5 pb-5 text-sm leading-relaxed text-slate-600">${esc(a)}</div>
      </details>`,
    )
    .join('');

  return wrap(
    'accordion',
    `${sectionHead(c.accordion.eyebrow, c.accordion.title, '')}
    <div class="card mt-6 divide-y divide-slate-100 overflow-hidden">${rows}</div>`,
  );
}

function renderPlaceholders(c) {
  const rows = c.placeholders.items
    .map(
      ([item, status, action]) => `<tr>
        <td class="px-5 py-4 font-semibold text-brand-navy">${esc(item)}</td>
        <td class="px-5 py-4"><span class="badge badge-pink">${esc(status)}</span></td>
        <td class="px-5 py-4 text-slate-600">${esc(action)}</td>
      </tr>`,
    )
    .join('');

  return wrap(
    'placeholders',
    `${sectionHead(c.placeholders.eyebrow, c.placeholders.title, c.placeholders.intro)}
    <div class="mt-6 overflow-x-auto rounded-3xl border border-brand-navy/5 bg-white shadow-soft">
      <table class="w-full min-w-[640px] text-start text-sm">
        <thead class="bg-brand-soft text-[11px] uppercase tracking-wide text-slate-500">
          <tr>
            <th class="px-5 py-3 text-start font-semibold">${esc(c.placeholders.colItem)}</th>
            <th class="px-5 py-3 text-start font-semibold">${esc(c.placeholders.colStatus)}</th>
            <th class="px-5 py-3 text-start font-semibold">${esc(c.placeholders.colAction)}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">${rows}</tbody>
      </table>
    </div>`,
    'soft',
  );
}

export function renderStyleguide(lang) {
  const c = styleguideCopy[lang];
  const t = ui[lang];

  const toc = c.toc
    .map(
      (item) =>
        `<a class="chip hover:border-brand-blue hover:text-brand-blue" href="${item.href}">${esc(item.label)}</a>`,
    )
    .join('');

  return `<section class="relative overflow-hidden border-b border-brand-navy/5 bg-brand-soft">
    <div class="pixel-pattern absolute inset-0 opacity-60" aria-hidden="true"></div>
    <div class="container-page relative py-12 lg:py-16">
      <div class="max-w-3xl">
        <span class="eyebrow">${esc(c.eyebrow)}</span>
        <h1 class="display-2 mt-4">${esc(c.title)}</h1>
        <p class="lead mt-4">${esc(c.intro)}</p>
        <div class="mt-6 flex flex-wrap items-center gap-2">
          <span class="badge badge-pink">${esc(t.pendingBadge)}</span>
          <span class="badge badge-cyan">Phase 1</span>
          <span class="badge badge-navy">EN / AR</span>
        </div>
      </div>
      <nav class="mt-8 flex flex-wrap gap-2" aria-label="On this page">${toc}</nav>
      <div class="note-banner mt-8 flex items-start gap-2">
        ${icon('info', 'mt-0.5 h-4 w-4 shrink-0')}
        <p>${esc(c.notice)}</p>
      </div>
    </div>
  </section>
  ${renderColors(c)}
  ${renderType(c)}
  ${renderButtons(c)}
  ${renderBadges(c)}
  ${renderCards(c)}
  ${renderForms(c, t)}
  ${renderIcons(c)}
  ${renderRtl(c)}
  ${renderAccordion(c)}
  ${renderPlaceholders(c)}`;
}
