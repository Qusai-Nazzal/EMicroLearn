/**
 * Site-wide configuration and content registry.
 *
 * IMPORTANT (Phase 1):
 * - Navigation is intentionally configurable here. Reorder/edit items without
 *   touching templates. Final navigation structure is pending approval.
 * - `baseUrl` is intentionally empty. Do NOT invent the production domain.
 *   Set it when the real domain is approved; canonical + hreflang tags are
 *   only emitted when it is present.
 * - Contact details, social links, stats, partners and testimonials in the
 *   design PDF are demo content. They are represented as placeholders here.
 */

export const site = {
  name: 'MICRO LEARN',
  tagline: 'Inherit the Future',
  // TODO: set to the approved production origin, e.g. 'https://example.com'
  baseUrl: '',
  defaultLang: 'en',
  languages: {
    en: {
      code: 'en',
      dir: 'ltr',
      label: 'English',
      short: 'EN',
      ogLocale: 'en_US',
      ogLocaleAlt: 'ar_AR',
    },
    ar: {
      code: 'ar',
      dir: 'rtl',
      label: 'العربية',
      short: 'AR',
      ogLocale: 'ar_AR',
      ogLocaleAlt: 'en_US',
    },
  },
  logo: {
    // TEMPORARY: low-res rasters extracted from the design PDF. Replace with the
    // official original logo files (light + dark) when supplied. Do not redraw.
    light: 'assets/logos/microlearn-logo-light.png',
    dark: 'assets/logos/microlearn-logo-dark.png',
    width: 260,
    height: 60,
    darkWidth: 260,
    darkHeight: 87,
    alt: 'MICRO LEARN',
  },
  navigation: [
    {
      key: 'home',
      page: 'home',
      label: { en: 'Home', ar: 'الرئيسية' },
    },
    {
      key: 'about',
      page: 'about',
      label: { en: 'About Us', ar: 'من نحن' },
      children: [{ page: 'about' }, { page: 'partners' }],
    },
    {
      key: 'services',
      page: 'services',
      label: { en: 'Services', ar: 'خدماتنا' },
      children: [
        { page: 'interactive-books' },
        { page: 'language-learning' },
        { page: 'virtual-lessons' },
        { page: 'digital-library' },
        { page: 'educational-games' },
        { page: 'education-strategies' },
      ],
    },
    {
      key: 'gallery',
      page: 'gallery',
      label: { en: 'Gallery', ar: 'معرض الصور' },
    },
    {
      key: 'blog',
      page: 'blog',
      label: { en: 'Blog', ar: 'المدونة' },
    },
    {
      key: 'contact',
      page: 'contact',
      label: { en: 'Contact Us', ar: 'اتصل بنا' },
    },
  ],
  footer: {
    quick: ['home', 'about', 'services', 'gallery', 'blog', 'contact'],
    services: [
      'interactive-books',
      'language-learning',
      'virtual-lessons',
      'digital-library',
      'educational-games',
      'education-strategies',
    ],
    legal: ['privacy', 'terms', 'sitemap'],
    social: [
      { key: 'facebook', label: 'Facebook', href: null },
      { key: 'linkedin', label: 'LinkedIn', href: null },
      { key: 'youtube', label: 'YouTube', href: null },
      { key: 'instagram', label: 'Instagram', href: null },
      { key: 'x', label: 'X', href: null },
    ],
  },
  // Demo values are intentionally null. The footer shows clearly marked
  // placeholders instead of presenting unverified details as official.
  contact: {
    email: null,
    phone: null,
    address: null,
    hours: null,
  },
  cta: {
    getStarted: 'contact',
    login: null,
  },
};

const descEn = (title) =>
  `${title} — ${site.name}. Placeholder page description pending approval.`;
const descAr = (title) =>
  `${title} — ${site.name}. وصف الصفحة مؤقت بانتظار الاعتماد.`;

const makePage = (slug, file, navKey, en, ar, options = {}) => ({
  slug,
  file,
  navKey,
  title: { en, ar },
  description: {
    en: options.enDesc || descEn(en),
    ar: options.arDesc || descAr(ar),
  },
  breadcrumb: options.breadcrumb ?? [slug],
  showBreadcrumb: options.showBreadcrumb ?? true,
});

export const pages = [
  makePage('home', 'index', 'home', 'Home', 'الرئيسية', {
    showBreadcrumb: false,
    breadcrumb: [],
    enDesc:
      'Bilingual digital learning platform for schools, teachers and learners. Placeholder description — pending approval.',
    arDesc:
      'منصة تعلم رقمي ثنائية اللغة للمدارس والمعلمين والمتعلمين. وصف مؤقت بانتظار الاعتماد.',
  }),
  makePage('about', 'about', 'about', 'About Us', 'من نحن', {
    breadcrumb: ['about'],
  }),
  makePage('services', 'services', 'services', 'Our Services', 'خدماتنا', {
    breadcrumb: ['services'],
  }),
  makePage(
    'interactive-books',
    'interactive-books',
    'services',
    'Interactive Books',
    'الكتب التفاعلية',
    { breadcrumb: ['services', 'interactive-books'] },
  ),
  makePage(
    'language-learning',
    'language-learning',
    'services',
    'Language Learning',
    'تعليم اللغات',
    { breadcrumb: ['services', 'language-learning'] },
  ),
  makePage(
    'virtual-lessons',
    'virtual-lessons',
    'services',
    'Live Virtual Lessons',
    'الحصص الافتراضية',
    { breadcrumb: ['services', 'virtual-lessons'] },
  ),
  makePage(
    'digital-library',
    'digital-library',
    'services',
    'Digital Library',
    'المكتبة الرقمية',
    { breadcrumb: ['services', 'digital-library'] },
  ),
  makePage(
    'educational-games',
    'educational-games',
    'services',
    'Educational Games',
    'الألعاب التعليمية',
    { breadcrumb: ['services', 'educational-games'] },
  ),
  makePage(
    'education-strategies',
    'education-strategies',
    'services',
    'Education Strategies',
    'استراتيجيات التعليم',
    { breadcrumb: ['services', 'education-strategies'] },
  ),
  makePage('gallery', 'gallery', 'gallery', 'Photo Gallery', 'معرض الصور', {
    breadcrumb: ['gallery'],
  }),
  makePage('blog', 'blog', 'blog', 'Blog & Insights', 'المدونة والمقالات', {
    breadcrumb: ['blog'],
  }),
  makePage('article', 'article', 'blog', 'Article Details', 'تفاصيل المقال', {
    breadcrumb: ['blog', 'article'],
  }),
  makePage('partners', 'partners', 'about', 'Our Partners', 'شركاؤنا', {
    breadcrumb: ['about', 'partners'],
  }),
  makePage('contact', 'contact', 'contact', 'Contact Us', 'اتصل بنا', {
    breadcrumb: ['contact'],
  }),
];

export const legalPages = [
  {
    slug: 'privacy',
    file: 'privacy',
    title: { en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
  },
  {
    slug: 'terms',
    file: 'terms',
    title: { en: 'Terms of Use', ar: 'شروط الاستخدام' },
  },
  {
    slug: 'sitemap',
    file: 'sitemap',
    title: { en: 'Sitemap', ar: 'خريطة الموقع' },
  },
];

export const styleguidePage = {
  slug: 'styleguide',
  file: 'styleguide',
  title: { en: 'Component & Style Guide', ar: 'دليل المكونات والأنماط' },
  description: {
    en: 'Development preview of the MICRO LEARN design system. Not part of the public site.',
    ar: 'معاينة تطويرية لنظام تصميم MICRO LEARN. ليست جزءاً من الموقع العام.',
  },
  navKey: '',
  showBreadcrumb: true,
  breadcrumb: ['home', 'styleguide'],
};

export function getPage(slug) {
  const page = pages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Unknown page slug: ${slug}`);
  return page;
}

export function getLegalPage(slug) {
  const page = legalPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Unknown legal page slug: ${slug}`);
  return page;
}

export const ui = {
  en: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    search: 'Search',
    searchPlaceholder: 'Search pages…',
    searchHint: 'Search pages, services and articles in the current language.',
    searchNoResults: 'No results found. Try another keyword.',
    searchResultsLabel: 'Search results',
    language: 'Language',
    login: 'Login',
    loginPending: 'Login destination pending approval',
    getStarted: 'Get Started',
    footerTagline:
      'A bilingual digital learning platform for schools, teachers and lifelong learners. [Placeholder copy — pending approval]',
    quickLinks: 'Quick Links',
    ourServices: 'Our Services',
    contactUs: 'Contact Us',
    newsletterTitle: 'Subscribe to Our Newsletter',
    newsletterText:
      'Get product updates and educational insights. [Demo form — no data is sent.]',
    emailPlaceholder: 'Enter your email address',
    subscribe: 'Subscribe',
    newsletterDemo: 'Demo only: newsletter service is not connected yet.',
    newsletterInvalid: 'Please enter a valid email address.',
    socialPending: 'Social link pending approval',
    emailPending: 'info@example.com [placeholder]',
    phonePending: '+000 000 0000 [placeholder]',
    addressPending: 'Address pending approval',
    hoursPending: 'Office hours pending approval',
    rights: 'All rights reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    sitemap: 'Sitemap',
    home: 'Home',
    styleguide: 'Style Guide',
    pendingBadge: 'Placeholder',
    pagePendingTitle: 'Page content pending',
    pagePendingBody:
      'This page is scaffolded so navigation, language switching and RTL/LTR behaviour can be tested. The final content and layout will be implemented in a later phase.',
    styleguideTitle: 'Component & Style Guide',
    legalPending:
      'Placeholder page. Approved legal copy is required before launch.',
    sitemapIntro:
      'Every page in the current build. Placeholder pages are marked and will be implemented in later phases.',
    demoNotice:
      'Development preview. Placeholder content is used throughout and is not official company information.',
    backHome: 'Back to home',
    viewStyleguide: 'View style guide',
    noData: 'No content yet.',
  },
  ar: {
    skip: 'تخطَّ إلى المحتوى',
    menu: 'القائمة',
    close: 'إغلاق',
    search: 'بحث',
    searchPlaceholder: 'ابحث في الصفحات…',
    searchHint: 'ابحث في الصفحات والخدمات والمقالات باللغة الحالية.',
    searchNoResults: 'لا توجد نتائج. جرّب كلمة أخرى.',
    searchResultsLabel: 'نتائج البحث',
    language: 'اللغة',
    login: 'تسجيل الدخول',
    loginPending: 'وجهة تسجيل الدخول بانتظار الاعتماد',
    getStarted: 'ابدأ الآن',
    footerTagline:
      'منصة تعليم رقمي ثنائية اللغة للمدارس والمعلمين والمتعلمين مدى الحياة. [نص مؤقت — بانتظار الاعتماد]',
    quickLinks: 'روابط سريعة',
    ourServices: 'خدماتنا',
    contactUs: 'اتصل بنا',
    newsletterTitle: 'اشترك في نشرتنا البريدية',
    newsletterText:
      'احصل على آخر التحديثات والرؤى التعليمية. [نموذج تجريبي — لا يتم إرسال أي بيانات.]',
    emailPlaceholder: 'أدخل بريدك الإلكتروني',
    subscribe: 'اشترك',
    newsletterDemo: 'تجريبي فقط: خدمة النشرة البريدية غير متصلة بعد.',
    newsletterInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
    socialPending: 'رابط التواصل الاجتماعي بانتظار الاعتماد',
    emailPending: 'info@example.com [مؤقت]',
    phonePending: '+000 000 0000 [مؤقت]',
    addressPending: 'العنوان بانتظار الاعتماد',
    hoursPending: 'ساعات العمل بانتظار الاعتماد',
    rights: 'جميع الحقوق محفوظة.',
    privacy: 'سياسة الخصوصية',
    terms: 'شروط الاستخدام',
    sitemap: 'خريطة الموقع',
    home: 'الرئيسية',
    styleguide: 'دليل الأنماط',
    pendingBadge: 'مؤقت',
    pagePendingTitle: 'محتوى الصفحة قيد الإعداد',
    pagePendingBody:
      'تم تجهيز هذه الصفحة لاختبار التنقل وتبديل اللغة وسلوك RTL/LTR. سيتم تنفيذ المحتوى والتصميم النهائيين في مرحلة لاحقة.',
    styleguideTitle: 'دليل المكونات والأنماط',
    legalPending:
      'صفحة مؤقتة. يلزم توفير النصوص القانونية المعتمدة قبل الإطلاق.',
    sitemapIntro:
      'كل الصفحات في النسخة الحالية. الصفحات المؤقتة معلّمة وسيتم تنفيذها في مراحل لاحقة.',
    demoNotice:
      'معاينة تطويرية. يُستخدم محتوى مؤقت في جميع الأنحاء ولا يمثل معلومات رسمية للشركة.',
    backHome: 'العودة للرئيسية',
    viewStyleguide: 'عرض دليل الأنماط',
    noData: 'لا يوجد محتوى بعد.',
  },
};
