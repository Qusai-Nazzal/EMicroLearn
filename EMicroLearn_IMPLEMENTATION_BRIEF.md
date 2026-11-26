# EMicroLearn Website Redesign — Implementation Brief

## 1. Project objective

Rebuild the EMicroLearn website as a complete, responsive, bilingual frontend using:

- HTML5
- Tailwind CSS
- Vanilla JavaScript (ES modules)
- CSS only where needed for custom styling
- Git and GitHub for version control

**Do not use React, Vue, Angular, or another frontend framework.**

The supplied design and requirements document is expected to be available in the project root:

`EMicroLearn_Website_Redesign_Interns_AR.pdf`

Read that PDF before implementation. It is the primary project reference. Inspect its embedded design images as well as its text. Do not treat the PDF pages as finished website assets: recreate the layouts with real HTML, CSS, and individual image assets.

The goal is a maintainable website that follows the PDF's visual identity and requirements, not a collection of static screenshots.

## 2. Source of truth and important constraints

Use the supplied PDF as the source of truth for:

- The visual identity and official color palette.
- The list of 14 page types.
- The bilingual requirement (Arabic and English).
- The responsive device widths and quality criteria.
- The six supplied visual page references.
- The implementation and delivery expectations.

The PDF describes **14 page types × 2 languages = 28 interfaces**. These are not 28 independent codebases. Reuse components and page patterns where appropriate.

The PDF includes six visual references in its appendix:

1. Home — English (PDF page 8)
2. Home — Arabic (PDF page 9)
3. About Us (PDF page 10)
4. Our Services (PDF page 11)
5. Interactive Books (PDF page 12)
6. Contact Us (PDF page 13)

The other eight page types do not have individual visual references in this document. Create coherent layouts that follow the approved design system and the page requirements, but clearly identify assumptions and content that needs approval. Do not claim those layouts are exact reproductions of supplied designs.

**Do not invent or present unverified information as official**, including company statistics, contact details, addresses, partners, testimonials, certifications, prices, or service claims. Use existing approved website content/assets if they are supplied. Otherwise use clearly marked placeholders and document what needs confirmation.

The PDF says the original logo files must be used directly. Do not redraw, recolor, distort, or substitute the logo. If the original logo assets are not present, ask for them or use a clearly temporary placeholder during development.

## 3. Brand identity and design system

The PDF's visual identity section (page 2) specifies these colors:

| Token | Hex |
|---|---|
| Primary Blue | `#0076A8` |
| Cyan | `#36C4DF` |
| Accent Pink | `#E953A0` |
| Deep Navy | `#10243D` |
| Soft Background | `#F4F8FC` |
| Pure White | `#FFFFFF` |

Typography recommendations:

- English: Inter or Plus Jakarta Sans.
- Arabic: IBM Plex Sans Arabic or Cairo.

Design direction:

- Balanced whitespace and considered gradients.
- Professional educational imagery.
- Rounded cards and buttons.
- Consistent icons and interaction states.
- Light backgrounds on internal pages.
- Use dark navy selectively, especially for banners and the footer.
- Keep colors, typography, spacing, radii, shadows, and breakpoints centralized as design tokens.
- Maintain accessible text and button contrast; target WCAG AA.

Do not overuse gradients, pink, shadows, or decorative elements. Match the visual hierarchy and overall composition of the supplied references.

## 4. Required pages

Implement each page type in both English and Arabic.

| # | English page | Arabic page | Required content/sections from the brief |
|---:|---|---|---|
| 1 | Home | الرئيسية | Hero, platform introduction, services, benefits, articles, partners, contact CTA |
| 2 | About Us | من نحن | Overview, vision, mission, values, team, partners |
| 3 | Our Services | خدماتنا | Services overview, cards, detail links, how it works |
| 4 | Interactive Books | الكتب التفاعلية | Book benefits, content examples, media, activities, request-demo CTA |
| 5 | Language Learning | تعليم اللغات | Available languages and levels, methodology, learning examples |
| 6 | Live Virtual Lessons | الحصص الافتراضية | Service explanation, lesson process, benefits, information request |
| 7 | Digital Library | المكتبة الرقمية | Categories, search, resource cards, empty-results state |
| 8 | Educational Games | الألعاب التعليمية | Game categories, images/examples, learning objectives |
| 9 | Education Strategies | استراتيجيات التعليم | Methodologies, learning objectives, teacher and institution support |
| 10 | Photo Gallery | معرض الصور | Image grid, categories, expanded image preview |
| 11 | Blog & Insights | المدونة والمقالات | Article cards, categories, search, pagination/navigation |
| 12 | Article Details | تفاصيل المقال | Title, date, article content, sharing, related articles |
| 13 | Our Partners | شركاؤنا | Approved partners, collaboration descriptions, partnership CTA |
| 14 | Contact Us | اتصل بنا | Approved contact information, contact form, map if supplied, FAQs |

Use consistent navigation, language switching, and footer links across the site. Add breadcrumbs to internal pages where appropriate.

## 5. Bilingual and RTL/LTR requirements

Arabic is a real RTL layout, not merely English layout with translated strings.

Every page must declare the correct document language and direction:

```html
<!-- English -->
<html lang="en" dir="ltr">

<!-- Arabic -->
<html lang="ar" dir="rtl">
```

Requirements:

- Use logical CSS properties where possible (`margin-inline`, `padding-inline`, `inset-inline`, etc.).
- Use Tailwind RTL-aware variants or direction-aware styles where appropriate.
- Check alignment, navigation order, icons, arrows, breadcrumbs, forms, and spacing in both directions.
- Use the correct font for each language.
- The language switcher should navigate to the equivalent page in the other language, not always send users to the homepage.
- Preserve the current page when switching languages whenever the corresponding translation exists.
- Ensure mixed Arabic/English text, email addresses, phone numbers, and numbers display correctly.
- Do not duplicate interaction logic just because a page has two language versions.

Keep translations/content separate from layout and interaction logic where practical. Avoid scattering hard-coded language checks throughout components.

## 6. Responsive requirements

The PDF's acceptance widths are:

- 360px
- 390px
- 768px
- 1024px
- 1440px

All pages must work at these widths.

Acceptance requirements:

- No unintended horizontal scrolling.
- No overlapping or clipped content.
- Navigation adapts to smaller screens and remains usable.
- Cards and grids reflow naturally.
- Images preserve appropriate aspect ratios and do not become distorted.
- Forms remain usable on mobile.
- Touch targets are comfortable to use.
- Test both Arabic RTL and English LTR at mobile, tablet, and desktop widths.

Use responsive layouts rather than maintaining separate duplicated implementations for each device.

## 7. Suggested technical architecture

Use a static multi-page website with shared components and JavaScript modules. Keep the architecture simple and suitable for vanilla JavaScript.

A suggested structure (adapt it to the existing repository if one exists):

```text
emicrolearn/
├── index.html
├── en/
│   ├── index.html
│   ├── about.html
│   ├── services.html
│   ├── interactive-books.html
│   ├── language-learning.html
│   ├── virtual-lessons.html
│   ├── digital-library.html
│   ├── educational-games.html
│   ├── education-strategies.html
│   ├── gallery.html
│   ├── blog.html
│   ├── article.html
│   ├── partners.html
│   └── contact.html
├── ar/
│   └── [equivalent 14 Arabic pages]
├── src/
│   ├── components/
│   ├── data/
│   ├── js/
│   └── styles/
├── assets/
│   ├── logos/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── package.json
├── tailwind.config.js
├── README.md
└── dist/
```

This is a proposal, not a requirement to force a particular structure. First inspect the repository and choose a structure that works with its existing setup. Avoid unnecessary duplication.

Implementation guidance:

- Use semantic HTML5: `header`, `nav`, `main`, `section`, `article`, and `footer`.
- Use ES modules for shared JavaScript.
- Build reusable components for the navbar, footer, breadcrumbs, hero sections, buttons, cards, CTA sections, newsletter, and other genuinely shared patterns.
- Avoid building a complex custom component framework. Keep the vanilla JavaScript straightforward.
- Use a Tailwind build process and document the development/build commands.
- Do not rely on JavaScript `fetch()` to inject shared HTML fragments if the site is expected to be opened directly with `file://`. Run it through a local development server/build workflow.
- Keep page-specific sections independent when their designs differ.
- Do not put an entire design screenshot into the page as a background image.
- Do not turn text into images.

If the repository is empty, set up the smallest practical build workflow. If it already has a build tool or conventions, inspect and preserve them unless there is a clear reason to change.

## 8. Shared components and interactions

Build and test common components before implementing all pages:

- Header/navbar with responsive mobile navigation.
- Logo variants on the correct backgrounds.
- Navigation links and dropdowns, if required.
- Language switcher.
- Footer with grouped links and social links only when approved details/assets exist.
- Breadcrumbs.
- Buttons and CTA patterns.
- Reusable service/content cards.
- Newsletter form presentation.
- Contact form presentation.
- FAQ accordion.
- Gallery lightbox/expanded preview.
- Blog category/search/pagination controls where required.

Every visible control must have a defined behavior. Do not add decorative buttons that do nothing.

Important form behavior:

- The project scope is frontend implementation unless a backend is separately approved.
- Do not pretend a contact or newsletter form has been sent successfully without a working backend/service integration.
- If there is no backend, provide honest frontend validation and a clear demo/placeholder submission state, or explicitly mark the form as awaiting integration.
- Do not collect or transmit real user data to an unapproved endpoint.

## 9. Images, icons, and assets

- Search the project for existing approved assets before creating or sourcing replacements.
- Use the original logo assets.
- Use individual image files for hero imagery, cards, articles, and gallery items.
- Prefer optimized WebP/AVIF when suitable, with sensible fallbacks.
- Lazy-load below-the-fold images; do not lazy-load the primary hero image unnecessarily.
- Provide meaningful `alt` text for informative images and empty alt text for purely decorative images.
- Keep image aspect ratios consistent with their intended layouts.
- Do not use the PDF page screenshot as a full-page website image.
- Do not use generated logos or generated text embedded in images.

If an asset is missing, use a clearly documented placeholder rather than implying it is an official EMicroLearn asset.

## 10. Development workflow

Work in small, reviewable phases. Do not attempt to generate all 28 interfaces in one unreviewed operation.

### Phase 0 — Repository and asset inspection

1. Inspect the existing project files and Git status.
2. Locate and read `EMicroLearn_Website_Redesign_Interns_AR.pdf`.
3. Inspect the six design-reference pages (PDF pages 8–13) carefully.
4. Inventory available logos, fonts, images, icons, and existing content.
5. Identify missing assets and content that needs approval.
6. Report the proposed implementation structure before making large changes.

### Phase 1 — Foundation

1. Configure the project and Tailwind build.
2. Add the brand tokens and typography.
3. Establish shared layout conventions and RTL/LTR handling.
4. Implement the shared navbar, footer, buttons, and basic card patterns.
5. Verify the foundation in both languages and directions.

### Phase 2 — Homepage prototype

1. Implement the English homepage based on PDF page 8.
2. Implement the Arabic homepage based on PDF page 9.
3. Recreate the main visual sections using real HTML and assets.
4. Verify responsive behavior at the required widths.
5. Compare the implementation against the PDF references and fix visual discrepancies before expanding.

### Phase 3 — Pages with supplied references

Implement and review:

- About Us — PDF page 10.
- Our Services — PDF page 11.
- Interactive Books — PDF page 12.
- Contact Us — PDF page 13.

### Phase 4 — Remaining pages

Create the eight pages without individual references, using the PDF's page requirements and the established design system. Record assumptions and placeholder content for review.

### Phase 5 — Bilingual and responsive completion

Check all 14 page types in both languages. Verify equivalent-page language switching, RTL/LTR layout, navigation, content, and responsive behavior.

### Phase 6 — Quality assurance and delivery

Run the build, inspect the browser console, test all interactions, check accessibility and performance, and document known limitations.

## 11. Quality and acceptance criteria

Use the PDF's quality criteria (page 6) as the baseline:

| Area | Acceptance criteria |
|---|---|
| Visual identity | Original logo and approved colors/fonts; layout follows the references without literally copying screenshots |
| Responsive design | Test 360, 390, 768, 1024, and 1440px; no unintended horizontal scrolling or overlap |
| Languages | Correct `lang` and `dir`; accurate translations and direction-aware controls |
| Accessibility | Keyboard navigation, visible focus, image alt text, form labels, and WCAG AA contrast target |
| Performance | Optimized assets, lazy loading where appropriate, reduced unnecessary resources; Lighthouse performance target of 90 under agreed test conditions |
| SEO | Appropriate title and description per page; correct heading hierarchy; canonical and `hreflang` metadata when publishing |
| Functionality | Links, menus, buttons, forms, validation, and controls behave honestly and correctly |
| Code quality | Reusable components, no unhandled console errors, understandable structure, and documented setup |

Delivery evidence should include:

- Screenshots/comparisons for each page in both languages on desktop, tablet, and mobile.
- Preview/deployment URL when available.
- GitHub repository and pull request links if used.
- Test checklist and known issues.
- Source files, assets, and a README explaining how to run the project and add a page.

A page is not complete merely because it renders. It must be visually and functionally reviewed, bilingual, responsive, maintainable, and approved against the requirements.

## 12. How the coding agent should work

Follow these rules throughout the project:

1. **Inspect before editing.** Never assume the repository is empty or overwrite existing work without checking.
2. **Read the PDF.** Use the document and its embedded design references as the main project specification.
3. **Plan before large changes.** State the files/components to be created or modified.
4. **Work incrementally.** Complete one phase or clearly scoped task at a time.
5. **Preserve approved work.** Do not rewrite working components without a reason.
6. **Run checks.** After each meaningful task, run the build and relevant tests.
7. **Be transparent.** Report what was implemented, what was tested, what remains, and any assumptions.
8. **Do not fabricate content or assets.** Flag missing official material.
9. **Avoid unnecessary dependencies.** Vanilla JavaScript and Tailwind are the chosen frontend approach.
10. **Keep code understandable.** Prefer straightforward implementations over clever abstractions.

At the end of each task, provide:

- Summary of changes.
- Files created/modified.
- Commands run and whether they passed.
- Screens/pages checked and viewport sizes tested.
- Remaining issues, assumptions, or required assets.
- Recommended next task.

## 13. First task to execute

Start with **Phase 0: Repository and asset inspection**.

Do not immediately build all pages.

First:

1. Inspect the current project and its Git status.
2. Confirm that `EMicroLearn_Website_Redesign_Interns_AR.pdf` exists in the project root and read it.
3. Inspect the six reference designs on PDF pages 8–13.
4. Inventory available assets and identify missing official logo/image/content files.
5. Propose the final folder structure and the smallest suitable Tailwind build setup.
6. Report the findings and implementation plan.

After that, wait for approval before making broad implementation changes.

---

**Project principle:** Build a real, accessible, responsive, bilingual EMicroLearn website with reusable HTML/Tailwind/vanilla-JavaScript components. Match the supplied references closely where they exist, make sensible and documented designs where references are absent, and never present unverified content as official.
