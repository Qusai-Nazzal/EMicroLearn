import { articles, getArticle } from './article-data.js';

const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
const params = new URLSearchParams(window.location.search);
const article = getArticle(params.get('id'));

const titleEl = document.getElementById('article-title');
const categoryEl = document.getElementById('article-category');
const authorEl = document.getElementById('article-author');
const dateEl = document.getElementById('article-date');
const contentEl = document.getElementById('article-content');
const relatedEl = document.getElementById('related-articles');
const breadcrumbEl = document.getElementById('article-breadcrumb');

function t(value) {
  return value[lang];
}

if (titleEl) titleEl.textContent = t(article.title);
if (breadcrumbEl) breadcrumbEl.textContent = t(article.title);
if (categoryEl) categoryEl.textContent = article.category;
if (authorEl) authorEl.textContent = 'Author pending approval';
if (dateEl) dateEl.textContent = 'Publication date pending approval';

if (contentEl) {
  contentEl.innerHTML = t(article.content).map((block) => {
    if (block.type === 'h2') return '<h2 class="mt-8 font-display text-2xl font-bold text-brand-navy">' + block.text + '</h2>';
    if (block.type === 'ul') return '<ul class="mt-4 list-disc space-y-2 ps-5 text-slate-700">' + block.items.map((item) => '<li>' + item + '</li>').join('') + '</ul>';
    return '<p class="mt-4 leading-relaxed text-slate-700">' + block.text + '</p>';
  }).join('');
}

if (relatedEl) {
  relatedEl.innerHTML = articles
    .filter((item) => item.id !== article.id)
    .map((item) => '<article class="card flex h-full flex-col p-6">' +
      '<span class="chip">' + item.category + '</span>' +
      '<h3 class="mt-3 font-display text-lg font-bold text-brand-navy">' + t(item.title) + '</h3>' +
      '<p class="mt-2 flex-1 text-sm leading-relaxed text-slate-600">' + t(item.excerpt) + '</p>' +
      '<a class="mt-4 text-sm font-semibold text-brand-blue" href="./article.html?id=' + encodeURIComponent(item.id) + '">Read article</a>' +
      '</article>').join('');
}
