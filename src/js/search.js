import { closeMobileMenu, closeDropdowns, closeLangMenus } from './header.js';

const ARROW =
  '<svg class="h-4 w-4 shrink-0 text-brand-blue rtl:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&#39;';
    }
  });

const isTyping = (target) =>
  target instanceof HTMLElement &&
  (target.tagName === 'INPUT' ||
    target.tagName === 'TEXTAREA' ||
    target.tagName === 'SELECT' ||
    target.isContentEditable);

const normalize = (value) => value.toLocaleLowerCase().normalize('NFKD');

let dialog = null;
let input = null;
let results = null;
let entries = [];
let lastTrigger = null;
let noResults = 'No results found.';
let resultsLabel = 'Search results';

function render(query) {
  if (!results) return;
  const value = normalize(query.trim());
  if (!value) {
    results.innerHTML = '';
    return;
  }

  const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  const matches = entries
    .filter((entry) => {
      const title = normalize(entry.title?.[lang] || '');
      const description = normalize(entry.description?.[lang] || '');
      return title.includes(value) || description.includes(value);
    })
    .slice(0, 8);

  if (!matches.length) {
    results.innerHTML = `<p class="rounded-2xl border border-brand-navy/10 bg-brand-soft px-4 py-3 text-sm text-slate-600">${escapeHtml(noResults)}</p>`;
    return;
  }

  const items = matches
    .map(
      (entry) => `<li>
        <a class="dropdown-link" href="${entry.href[lang]}">
          <span>${escapeHtml(entry.title[lang])}</span>
          ${ARROW}
        </a>
      </li>`,
    )
    .join('');

  results.innerHTML = `<p class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">${escapeHtml(resultsLabel)}</p><ul class="space-y-1">${items}</ul>`;
}

function open() {
  if (!dialog) return;
  lastTrigger = document.activeElement;
  closeMobileMenu();
  closeDropdowns();
  closeLangMenus();
  dialog.classList.remove('hidden');
  dialog.setAttribute('aria-hidden', 'false');
  document.body.classList.add('overflow-hidden');
  window.setTimeout(() => input?.focus(), 0);
  render(input?.value || '');
}

function close() {
  if (!dialog || dialog.classList.contains('hidden')) return;
  dialog.classList.add('hidden');
  dialog.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('overflow-hidden');

  const fallback = document.querySelector('[data-mobile-toggle]');
  const target =
    lastTrigger instanceof HTMLElement && lastTrigger.offsetParent !== null
      ? lastTrigger
      : fallback;
  target?.focus();
}

function trapFocus(event) {
  if (!dialog) return;
  const focusables = dialog.querySelectorAll(
    'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
  );
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

export function initSearch() {
  dialog = document.querySelector('[data-search-dialog]');
  if (!dialog) return;

  input = dialog.querySelector('[data-search-input]');
  results = dialog.querySelector('[data-search-results]');
  noResults = dialog.dataset.noResults || noResults;
  resultsLabel = dialog.dataset.resultsLabel || resultsLabel;

  const indexEl = document.getElementById('site-search-index');
  try {
    entries = JSON.parse(indexEl?.textContent || '[]');
  } catch {
    entries = [];
  }

  document
    .querySelectorAll('[data-search-open]')
    .forEach((button) => button.addEventListener('click', open));

  dialog
    .querySelectorAll('[data-search-close]')
    .forEach((button) => button.addEventListener('click', close));

  dialog.querySelector('[data-search-form]')?.addEventListener('submit', (event) => {
    event.preventDefault();
    render(input?.value || '');
  });

  input?.addEventListener('input', () => render(input.value));

  document.addEventListener('keydown', (event) => {
    const isOpen = !dialog.classList.contains('hidden');
    if (event.key === 'Escape' && isOpen) close();
    if (event.key === 'Tab' && isOpen) trapFocus(event);
    if (event.key === '/' && !isOpen && !isTyping(event.target)) {
      event.preventDefault();
      open();
    }
  });
}
