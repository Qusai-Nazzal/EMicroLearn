import { articles } from './article-data.js';

const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
const pageSize = 3;
let visibleCount = pageSize;
let activeCategory = 'all';
let query = '';

const grid = document.getElementById('blog-grid');
const featured = document.getElementById('featured-article');
const empty = document.getElementById('blog-empty');
const search = document.getElementById('blog-search');
const loadMore = document.getElementById('load-more');
const filters = Array.from(document.querySelectorAll('[data-blog-filter]'));

function t(value) {
  return value[lang];
}

function articleHref(article) {
  return './article.html?id=' + encodeURIComponent(article.id);
}

function card(article) {
  return '<article class="card flex h-full flex-col p-6">' +
    '<div class="aspect-[16/9] rounded-xl bg-gradient-to-br from-brand-soft to-white"></div>' +
    '<span class="chip mt-4">' + article.category + '</span>' +
    '<h3 class="mt-3 font-display text-lg font-bold text-brand-navy">' + t(article.title) + '</h3>' +
    '<p class="mt-2 flex-1 text-sm leading-relaxed text-slate-600">' + t(article.excerpt) + '</p>' +
    '<p class="mt-3 text-xs text-slate-500">Publication date pending approval</p>' +
    '<a class="mt-4 text-sm font-semibold text-brand-blue" href="' + articleHref(article) + '">Read article</a>' +
    '</article>';
}

function featuredCard(article) {
  if (!featured || !article) return;
  featured.innerHTML = '<div class="grid items-center gap-8 lg:grid-cols-2">' +
    '<div class="aspect-[16/9] rounded-2xl bg-gradient-to-br from-brand-soft to-white"></div>' +
    '<div>' +
    '<span class="chip">' + article.category + '</span>' +
    '<h2 class="mt-4 font-display text-2xl font-bold text-brand-navy">' + t(article.title) + '</h2>' +
    '<p class="mt-3 text-slate-600">' + t(article.excerpt) + '</p>' +
    '<p class="mt-3 text-xs text-slate-500">Publication date pending approval</p>' +
    '<a class="btn btn-primary mt-6" href="' + articleHref(article) + '">Read article</a>' +
    '</div>' +
    '</div>';
}

function filteredArticles() {
  const normalizedQuery = query.trim().toLowerCase();
  return articles.filter((article) => {
    const matchesCategory = activeCategory === 'all' || article.category === activeCategory;
    const haystack = (t(article.title) + ' ' + t(article.excerpt)).toLowerCase();
    const matchesQuery = normalizedQuery === '' || haystack.includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });
}

function render() {
  const visible = filteredArticles().slice(0, visibleCount);
  grid.innerHTML = visible.map(card).join('');
  empty.classList.toggle('hidden', visible.length !== 0);
  loadMore.classList.toggle('hidden', visible.length >= filteredArticles().length);
}

if (search) {
  search.addEventListener('input', (event) => {
    query = event.target.value;
    visibleCount = pageSize;
    render();
  });
}

filters.forEach((button) => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.blogFilter;
    visibleCount = pageSize;
    filters.forEach((item) => {
      const isActive = item === button;
      item.setAttribute('aria-pressed', String(isActive));
      item.classList.toggle('border-brand-blue', isActive);
      item.classList.toggle('text-brand-blue', isActive);
    });
    render();
  });
});

if (loadMore) {
  loadMore.addEventListener('click', () => {
    visibleCount += pageSize;
    render();
  });
}

featuredCard(articles[0]);
render();
