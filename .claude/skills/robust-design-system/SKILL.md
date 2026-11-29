---
name: robust-design-system
description: Design system and build rules for the Robust Managed IT / RJ Computer Networks website. Use before creating or changing ANY page, section, component, copy or image on this site (new pages, industry pages, about, contact, blog, edits to services or the homepage), so everything stays consistent with the approved "Black & Signal" (V1) direction.
---

# Robust Managed IT design system

The site's approved direction is **V1 "Black & Signal"**: an enterprise-security look (CrowdStrike-like discipline) built on the company's own logo. Black and white canvases, one crimson, the swoosh. Every new page is composed from the components below. Don't invent new visual patterns when an existing one fits.

Live references:
- Homepage: `src/app/(site)/page.tsx`
- Service template: `src/app/(site)/services/[slug]/page.tsx`
- Services overview: `src/app/(site)/services/page.tsx`
- Industry template: `src/app/(site)/industries/[slug]/page.tsx`
- Industries overview: `src/app/(site)/industries/page.tsx`
- How it works: `src/app/(site)/how-it-works/page.tsx`
- Client stories: `src/app/(site)/client-stories/page.tsx` and `[slug]/page.tsx`
- About us: `src/app/(site)/about-us/page.tsx`
- Blog: `src/app/(site)/blog/page.tsx` and `[slug]/page.tsx`

---

## 1. Brand

| Element | Value |
| --- | --- |
| Primary name (header, titles) | **Robust Managed IT** |
| Legal / parent name (second line, footer, copyright) | **RJ Computer Networks, Inc.** |
| Descriptor (from the logo lockup) | **IT-Managed Service Provider** |
| Founded / based | 1989, Whittier, CA (13215 E Penn St, Suite 210) |
| Phone / email | (562) 464-3644 · info@rjcomputers.com (use `contact` from `src/content/site.ts`; never hard-code) |

**Logo files** (`public/brand/`):
- `robust-mark.png`: the swoosh, a transparent 500×500 PNG in its native crimson→coral gradient. Use it on black or white.
- `robust-icon.png`: white swoosh on red (app icon). It's already the favicon and apple-touch icon via `src/app/icon.png` and `apple-icon.png`.
- `rj-lockup.webp`: the official full lockup. **White backgrounds only**, always through `<OfficialLockup>`, which crops the file's padding.

**Logo rules:**
- In the header and footer, always use `<Lockup tone="dark|light|onBrand">` (`src/components/shared/Lockup.tsx`).
- On brand-red surfaces, the mark turns white with the `.mark-white` class. Never recolor it any other way.
- Never stretch, rotate, outline or add effects to the mark. Keep clear space of at least the mark's width.
- The decorative watermark is the white mark at 12–14% opacity bleeding off the right edge of a red band (see `CtaBand`). Use it only there.

## 2. Color

The tokens are defined in `src/app/globals.css` `@theme`. Use the Tailwind classes, never raw hex, in JSX. For canvas or SVG code, use `BRAND` from `src/components/site/theme.ts`.

| Token / class | Hex | Use |
| --- | --- | --- |
| `brand` (`bg-brand`, `text-brand`, `border-brand`) | #EB0B45 | Primary buttons, accents on white, active states |
| `brand-deep` | #C4093A | Hover/pressed for `bg-brand` |
| `brand-coral` | #F45C43 | The red for **text on black** (links, eyebrows, hover) |
| `brand-mid` | #EE3045 | Gradient midpoint only |
| `brand-hot` | #FF0B43 | App-icon red; avoid in UI |
| `.bg-brand-gradient` | crimson→coral, 225° | The logo's own gradient: one brand band per page, plus the hero swoosh |
| Black | #0a0a0a (`bg-[#0a0a0a]`) | Dark sections |
| Panel | #161616 | Cards/forms on black |
| Grey | #f4f4f4 | Quiet light sections (team, proof) |

**Measured contrast (WCAG):**

| Pairing | Ratio | Rule |
| --- | --- | --- |
| White on `brand` | 4.5:1 | Only bold or ≥18px text (buttons, headings) |
| `brand` on white | 4.5:1 | Eyebrows and labels must be semibold+ |
| `brand-coral` on black | 6.1:1 | The red for any text on dark backgrounds |
| `brand-coral` on white | 3.3:1 | **Never** for text on white |
| Neutral text on white | — | `text-neutral-600`; never `neutral-400` (fails) |
| Neutral text on black | — | `text-neutral-300` / `text-neutral-400` |

## 3. Typography

The fonts are loaded once in `src/app/layout.tsx`:
- **Inter Tight**: `font-display`, for headings, numbers and card titles
- **Inter**: `font-sans`, for body copy

| Role | Classes |
| --- | --- |
| H1 (homepage hero) | `font-display text-[2.9rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5.4rem]` |
| H1 (inner page hero) | `font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]` |
| Hero sub-headline | `font-display text-2xl font-semibold leading-snug tracking-[-0.015em] sm:text-3xl` |
| H2 (section) | use `<SectionHeading>`: `font-display text-4xl font-semibold tracking-[-0.025em] sm:text-5xl` |
| H3 (card/item) | `font-display text-2xl font-semibold tracking-tight` |
| Lead | `text-lg` (hero `sm:text-xl`), `text-neutral-600` on white / `text-neutral-300–400` on black |
| Body | `leading-relaxed text-neutral-600` |
| Eyebrow | use `<Eyebrow>`: `text-sm font-semibold uppercase tracking-[0.14em]`, crimson on light, coral on dark |
| Index numbers | `font-display text-sm font-semibold text-brand` with `"01"` zero-padding |
| Stat numerals | `font-display text-7xl sm:text-8xl font-semibold tracking-[-0.04em]` + suffix `text-3xl text-brand` |

Rules:
- Semibold (600) is the heading weight. Never use italic display type or a serif.
- Tight negative tracking on display sizes only.

## 4. Layout and rhythm

- **Container:** `<Container>` = `mx-auto max-w-[1440px] px-5 lg:px-10`. Never hand-roll widths.
- **Sections:** `<Section tone="black|white|grey">` with default `py-24 lg:py-28`. Alternate tones so no two adjacent sections share a background, except deliberate pairs: the hero followed by a black section, and white sections divided by a `border-t`.
- **Page skeleton:**
  1. black hero
  2. alternating content sections
  3. one `CtaBand` (gradient)
  4. a black `ContactSection` last (so `#contact` works on every page)
  5. the footer (from the layout)
- **Radii:** 4px on buttons and inputs (`rounded-[4px]`), 6px on cards and panels. Nothing larger.
- **Structure through rules, not boxes:** prefer a `border-t-2 border-black` (or `border-brand` for the active or first item) above list items. Use full-bleed photo tiles separated by `gap-px` on a `bg-white/10` grid.
- **Grids:** 3 columns for capabilities and cards, 4 for process steps and industries, `lg:grid-cols-[1fr_2fr]` for heading-left / content-right.
- **Shadows:** only the featured engagement card (`shadow-[0_20px_50px_-25px_rgba(0,0,0,0.35)]`) and the mega-menu panel.

## 5. Components

| Component | Path | Use |
| --- | --- | --- |
| `UtilityBar` | `components/shared/UtilityBar.tsx` | Breach-hotline bar; already in the layout |
| `MegaHeader` | `components/shared/MegaHeader.tsx` | Header with Services/Industries mega-menus and mobile drawer; menu items come from `src/content/nav.ts` |
| `SiteFooter` | `components/shared/SiteFooter.tsx` | Footer; columns built from content files, `SocialLinks` under the blurb, legal links (from `legal.ts`) in the bottom bar |
| `SocialLinks` | `components/shared/SocialLinks.tsx` | LinkedIn + Instagram marks (inline SVG, 44px targets); URLs from `contact` in `site.ts` |
| `Lockup` / `OfficialLockup` | `components/shared/` | Logo (see §1) |
| `ContactForm` | `components/shared/ContactForm.tsx` | Composes a mailto (no backend yet). `defaultHelp` preselects a topic. Any element with `data-help="<helpOptions value>"` preselects it on click |
| `CountUp` | `components/shared/CountUp.tsx` | Animated stat numbers (only `real: true` stats) |
| `JsonLd` | `components/shared/JsonLd.tsx` | With no `data`: site-wide Organization + WebSite (rendered once by the root layout). With `data`: page schema built by `src/lib/seo.ts` |
| `Container`, `Section`, `SectionHeading`, `Eyebrow`, `Breadcrumbs` | `components/site/ui.tsx` | Layout primitives: always use these |
| `btnPrimary`, `btnPrimaryLg`, `btnOutlineDark`, `btnDark`, `btnWhite`, `headerTheme`, `footerTheme`, `contactFormDark`, `BRAND` | `components/site/theme.ts` | The only button styles and theme objects |
| `RibbonField` | `components/site/RibbonField.tsx` | Animated logo swoosh. Black heroes only, with the standard overlay gradient (copy it from an existing hero) |
| `DefenseRings` | `components/site/DefenseRings.tsx` | Signature diagram. `initialLayer`, `currentService`; layers link to services via `layerService` |
| `StoryCarousel` | `components/site/StoryCarousel.tsx` | Homepage multi-quote proof |
| `HeroCtas` | `components/site/sections.tsx` | Primary CTA + phone pair for black heroes |
| `IndustryTiles` | 〃 | Black section of full-bleed photo tiles, each linking to `/industries/<slug>`; `ids` for a subset |
| `ProcessSteps` | 〃 | 4-step onboarding summary (white), from `steps` in `how-it-works.ts`. Links to `/how-it-works` by default; pass `more={false}` to drop the link |
| `EngagementModels` | 〃 | On-demand / managed / security cards (white) |
| `ProofSplit` | 〃 | One testimonial + photo (grey). Adds a "Read the … story" link when `stories.ts` has a story for that org; `storyLink={false}` on the story page itself |
| `FaqList` | 〃 | `<details>` accordion (white); pair it with FAQPage JSON-LD |
| `RelatedServices` | 〃 | 3 linked service cards (white). Default `pad` assumes a white section above; pass `pad="py-24 lg:py-28"` after a dark one |
| `CtaBand` | 〃 | The single gradient band per page |
| `ContactSection` | 〃 | Final black contact block (phone, email, hours, address, form); `title`, `lead`, `defaultHelp` |
| `ArticleBody` | 〃 | Long-form text from content `blocks` (`h2`/`h3`/`p`/`ul`), `max-w-3xl`, white sections only. Blog posts and client stories |
| `TeamSection` | 〃 | Team grid (grey, `id="team"`) from `team` in `site.ts`; `more` adds an "About us" link |
| `LegacyRedirect` | `components/site/LegacyRedirect.tsx` | Old-URL stub (meta refresh + fallback link) and `legacyRedirectMetadata(to)`. Used by `[legacy]` and the nested old blog paths |
| `PageSkeleton` | `components/site/Skeleton.tsx` | Loading state for `loading.tsx`: black hero bars + a white section (`variant="page"` ruled 3-col cards, `"article"` paragraph lines). `role="status"`, pulses only under `motion-safe` |
| `NotFoundSuggestion` | `components/site/NotFoundSuggestion.tsx` | 404 "Were you looking for …?": closest real route to the mistyped path (edit distance), nothing when no route is close |
| `LegalPage` | `components/site/LegalPage.tsx` | Policy pages: short black hero (no RibbonField) with "Last updated", `ArticleBody`, ContactSection |
| `ServiceLinkRow` | 〃 | Plain text links to every service plus "All services" (black sections); internal linking |

## 6. Page recipes

**Homepage:**
1. hero (swoosh, news strip)
2. DefenseRings
3. EngagementModels
4. Stats
5. StoryCarousel
6. IndustryTiles
7. ProcessSteps
8. Team (grey)
9. CtaBand (guide)
10. ContactSection

**Service page** (template, driven by `src/content/services.ts`):
1. hero (breadcrumbs, pillar eyebrow, H1, headline, intro, `HeroCtas`)
2. media band photo
3. capabilities (6, numbered)
4. DefenseRings at the service's layer
5. ProcessSteps
6. IndustryTiles (subset)
7. ProofSplit
8. FaqList
9. RelatedServices
10. CtaBand
11. ContactSection

**Services overview:**
1. hero
2. Protect / Manage / Comply rows
3. DefenseRings
4. EngagementModels
5. CtaBand
6. ContactSection

**Industry page** (template, driven by `src/content/industries.ts`):
1. hero (breadcrumbs Home / Industries / name, industry-name eyebrow, H1 = `h1`, `headline`, intro, `HeroCtas` with the industry's `help`)
2. media band photo
3. risks (white): heading left, 4 risks in a 2-col ruled grid right
4. how we protect (black): 6 numbered capabilities, coral numbers, `border-white/20` rules (first `border-brand`)
5. RelatedServices (`services`, full `pad`)
6. compliance focus (black): heading + Compliance Assistance link left, ruled list right, dashed `complianceTbd` note while a TBD is open
7. ProofSplit (`proofOrg`, `proofNote`, `proofImage`)
8. FaqList
9. CtaBand
10. ContactSection (`defaultHelp` = `help`)

**Industries overview:**
1. hero
2. IndustryTiles (all)
3. white per-industry rows (Services-overview row pattern: index, name, headline left; intro, compliance focus, services that apply, "Explore" link right)
4. CtaBand
5. ContactSection

**How it works** (driven by `src/content/how-it-works.ts`):
1. hero
2. steps in detail (white): one row per step (`lg:grid-cols-[1fr_2fr]`, ruled, first `border-brand`), `id` anchors such as `#free-assessment`, `Check` bullets for `details`
3. the protection cycle (black): `lifecycle` as 5 numbered items, dark numbered-list markup
4. EngagementModels
5. ProofSplit
6. FaqList (the general `faq` from `site.ts`)
7. CtaBand
8. ContactSection (`defaultHelp="Free security assessment"`)

**Client stories** (`/client-stories`, driven by `src/content/stories.ts`): hero → case-study cards (white, ruled 2-col, outcomes with `Check`) → all testimonials (grey, ruled quote grid) + client names → CtaBand → ContactSection.

**Client story** (`/client-stories/<slug>`): hero (industry · client since eyebrow, H1 client, title, summary, HeroCtas with the industry's `help`) → at a glance (black: facts + outcomes, link to the industry page) → the story (`ArticleBody`) → year-by-year timeline (white, ruled 4-col) → ProofSplit (`storyLink={false}`) → RelatedServices → CtaBand → ContactSection. No photo band: stock photos must never stand in for a client's site.

**About us** (`/about-us`, `src/content/company.ts`): hero → mission (`#mission`) → values (black, `#values`) → history (`#history`, verified milestones; TBD entries render dashed) → TeamSection → office & service area → careers (`#careers`) → CtaBand → ContactSection.

**Blog** (`/blog`, `src/content/blog.ts`): hero → ruled post rows (date · author left; title, excerpt, "Read the post" right) → CtaBand → ContactSection.

**Blog post** (`/blog/<slug>`): hero (date eyebrow, article H1 `text-4xl sm:text-6xl lg:text-[4.25rem]` because titles run long, optional subtitle, byline "Name, Role") → `ArticleBody` + optional source → two more posts → CtaBand → ContactSection. **Add a post:** add one entry at the top of `posts` (author must be in `team`); page, index row, share image, sitemap entry and JSON-LD derive from it.

**Legal pages** (`/privacy-policy`, `/terms-of-use`, `/accessibility`, content in `src/content/legal.ts`): `LegalPage` only. They're drafts for legal review. **Adding analytics, cookies, a form backend, chat or any third-party embed means updating the privacy policy first** (today the site sets no cookies and loads no trackers). Heading blocks can carry an `id` for deep links (`/privacy-policy#cookies`).

**Blog feed:** `/blog/feed.xml` (RSS 2.0, `src/app/blog/feed.xml/route.ts`) is built from `posts`; blog pages advertise it with `pageMetadata({ …, rss: true })`.

**Loading states:** `src/app/(site)/loading.tsx` shows `<PageSkeleton />` for every page during in-site navigation (header and footer stay). Long-form templates (`blog/[slug]`, `client-stories/[slug]`) have their own `loading.tsx` with `variant="article"`. A new template whose layout differs a lot from "hero + cards" gets its own `loading.tsx` with the closest variant. Photo areas on light backgrounds get `bg-neutral-200` so they don't flash white while the image loads; dark ones already sit on black.

**404** (`src/app/not-found.tsx`, copy in `notFoundPage` in `site.ts`): its own chrome (UtilityBar, MegaHeader, SiteFooter, since it sits outside `(site)`) → black hero (404 eyebrow, H1, lead, `NotFoundSuggestion`, HeroCtas) → "Popular pages" cards (white) → ContactSection. `noindex, follow`. New top-level pages go in `notFoundPage.popular` only if they're primary destinations; every page from the content files is already in the suggestion list.

**Add an industry:** add one entry to `industries` in `src/content/industries.ts` with all fields; `help` must match `helpOptions`, `proofOrg` must match a testimonial, `services` are service slugs. The page, tile, menu item, footer link, legacy redirect, share image, sitemap entry and static params all derive from it. Overview copy lives in `industriesOverview`.

**Add a service:** add one entry to `services` in `src/content/services.ts` with all fields; `help` must match `helpOptions` and `proofOrg` must match a testimonial. The page, menu item, footer link, legacy redirect and static params all derive from it. Nothing else to edit.

**Add a new page** (e.g. industries, about, contact):
1. Create `src/app/(site)/<route>/page.tsx` so it inherits the header and footer.
2. Put copy in `src/content/` (a new file if it's a collection), never inline in JSX.
3. Export `metadata` (title + description) and add JSON-LD where a schema type fits.
4. Compose it: black hero (`Breadcrumbs`, `Eyebrow`, H1, lead, `HeroCtas`, `RibbonField`) → sections → `CtaBand` → `ContactSection`.
5. Link it from `src/content/nav.ts` (menus) and the footer columns.
6. If an old robustmanagedit.com URL maps to it, add it to `legacyRedirects` (`src/content/redirects.ts`).

## 7. Content and truth rules

- **Single source of truth:** `src/content/site.ts` (brand, contact, testimonials, team, stats), `services.ts`, `industries.ts`, `how-it-works.ts` (engagement steps, protection cycle), `stories.ts` (case studies), `company.ts` (mission, values, history), `blog.ts` (posts), `nav.ts`, `redirects.ts`.
- **Never invent numbers, clients, certifications or claims.** Use `TBD("what's needed")` placeholders and render them as visibly unfinished (dashed "TBD"). Report open TBDs when you finish.
- **Verified facts you may use:**
  - founded 1989, incorporated 1995, Whittier CA
  - service area: Greater LA, Orange County, select San Bernardino cities
  - Microsoft Certified Partner
  - **24/7 support and monitoring** (confirmed by the owner)
  - office hours Mon–Fri 8am–5pm (`contact.officeHours`; also in the structured data)
  - on-demand hourly/project support
  - HIPAA work (Spiritt, client since 2006), Department of Defense requirements (Mitchell Laboratories, client since 2002)
  - American Baptist Churches 30+ years
  - the 7 testimonials in `site.ts`, verbatim except for light grammar fixes
- **Stock photos** (`public/img/`, credits in `CREDITS.md`) are generic. Never caption or position one as a specific client, employee or facility.
- **Voice:** short, declarative, concrete. Name the industry, the place (Southern California / Whittier) and the outcome. No filler ("cutting-edge", "seamless", "unlock", "elevate"). Headlines are statements, not questions, except the FAQ.
- **CTA vocabulary:** "Get a free (security) assessment", "Book my assessment", "Talk to us for pricing", the phone number. One primary CTA style per view.

## 8. Never do this (anti-slop checklist)

- No gradient text, glow shadows, or multi-color gradients other than the logo gradient.
- No icon-in-rounded-square feature grids, `rounded-2xl` or larger, or glassmorphism cards.
- No marquees, fake dashboards or "live" consoles, emoji bullets, or star ratings.
- No more than one `CtaBand` per page, and no red large backgrounds elsewhere.
- No new fonts, colors or button styles. Extend `theme.ts`/`ui.tsx` if something is truly missing, then document it here.
- No copy written inside components (it goes in `src/content/`), and no hard-coded phone or email.

## 9. Accessibility and performance

- The skip link and `#main` come from the layouts. Each page has one `h1`, and headings stay in order.
- The focus ring is a 2px crimson outline (`--focus`); don't remove outlines.
- Interactive patterns:
  - menus use `aria-expanded`, Escape closes them and returns focus
  - the drawer is a focus-trapped `role="dialog"`
  - tabs and rings are keyboard-operable buttons with `aria-pressed`
  - FAQs use native `<details>`
- Canvases (`RibbonField`) use `useCanvasLoop`: they pause offscreen and when the tab is hidden, and draw a static frame under `prefers-reduced-motion`.
- Images use `next/image` with accurate `sizes`. Only the hero image gets `priority`. Alt text describes the photo generically.
- Tap targets are ≥ 44px on touch widths (< 1024px), and the phone is a `tel:` link everywhere. Standalone text links get `inline-flex min-h-11 items-center`; this covers lists, breadcrumbs, link rows and chips. Add `lg:min-h-0` only where desktop density matters (e.g. footer columns). Links inside paragraphs are exempt.
- No text smaller than 12px (`text-xs`), including the logo's second line.

## 10. SEO

All SEO lives in **`src/lib/seo.ts`** and is generated from the content files. Don't hand-write metadata, canonical tags or JSON-LD.

**Production domain:** `https://www.robustmanagedit.com` (`SITE.url`). rjcomputers.com forwards to it at the registrar.

**Launch switch:** `NEXT_PUBLIC_SITE_INDEXABLE=true`.
- While unset, every page is `noindex, nofollow` and `robots.txt` disallows everything (pre-launch).
- Set it in the production build environment only.

**Every page** exports metadata through `pageMetadata()`. That one call produces the title, description, canonical, Open Graph and Twitter card, and robots:
```ts
export const metadata = pageMetadata({ title, description, path: "/route", image? });
// dynamic routes: generateMetadata → return pageMetadata({...})
```

**Titles:**
- The page part is **≤ 39 characters**. The layout appends ` | Robust Managed IT`, giving ≤ 60 in total.
- Lead with the search phrase, then the place or differentiator: "Managed IT Services & 24/7 Help Desk", "Cybersecurity Services in Whittier, CA".
- The homepage uses `absoluteTitle: true`. Each title must be unique, with no keyword stuffing and no ALL CAPS.

**Descriptions:**
- **120–160 characters**: the service, the place (Southern California / Whittier / LA / OC) and a concrete differentiator (24/7, local engineers, since 1989, HIPAA/DoD).
- They're written for humans. They live in the content files (e.g. `metaDescription`, `seoTitle` in `services.ts`).

**Share images:**
- These are 1200×630 PNGs rendered at build by route handlers under `src/app/og/` using `renderOgImage()` (`src/lib/og.tsx`).
- The site card is `/og/home.png`; each service has `/og/services/<slug>.png` (`ogServiceImage(slug)`) and each industry `/og/industries/<slug>.png` (`ogIndustryImage(slug)`). Single pages get a fixed route such as `/og/how-it-works.png` (`OG_HOW_IT_WORKS`) or `/og/about-us.png` (`OG_ABOUT`). Posts and stories get `/og/blog/<slug>.png` (`ogBlogImage`) and `/og/client-stories/<slug>.png` (`ogStoryImage`).
- A new page type that deserves its own card gets a route handler there, and its path is passed as `image`.
- Don't use the `opengraph-image.tsx` file convention: in a static export it emits files without a `.png` extension, which some hosts serve with the wrong type.

**Structured data (JSON-LD):**
- **All pages:** `ProfessionalService`/`LocalBusiness` + `WebSite`, from the root layout. This covers NAP (name, address, phone), office hours, the 24/7 support contact point, area served and the offer catalog of all services.
- **Service pages:** `serviceJsonLd` + `breadcrumbJsonLd` + `faqJsonLd`.
- **Industry pages:** `industryServiceJsonLd` (`Service` with `areaServed` + `audience: BusinessAudience`) + `breadcrumbJsonLd` + `faqJsonLd`.
- **Listing pages** (`/services`, `/industries`): `breadcrumbJsonLd`.
- **Blog posts:** `blogPostingJsonLd` (BlogPosting, author Person + jobTitle, publisher `@id`) + `breadcrumbJsonLd`.
- **Client stories:** `caseStudyJsonLd` (Article `about` the client Organization) + `breadcrumbJsonLd`.
- **About us:** `aboutPageJsonLd` (AboutPage, `mainEntity` = the business `@id`) + `breadcrumbJsonLd`.
- **How it works:** `breadcrumbJsonLd` + `faqJsonLd`. No `HowTo` markup (Google no longer shows it).
- **Future pages:**
- Link entities with `@id` (`…/#business`, `…/#website`). All URLs go through `absoluteUrl()`.
- **Never** add `Review`/`AggregateRating` markup for our own business (self-serving reviews aren't eligible and risk a manual action), and never mark up content that isn't visible on the page.
- Name, address, phone and hours must match `contact` in `site.ts` exactly. The same values must appear on the Google Business Profile.

**Sitemap and robots:**
- `src/app/sitemap.ts` lists `/`, `/services`, `/industries`, `/how-it-works`, `/client-stories`, `/about-us`, `/blog`, the legal pages and every service, industry, story and post automatically. **When you add a new route type, add it to the sitemap.**
- Legacy redirect stubs and the 404 stay out of it.

**On-page:**
- One `h1` per page containing the primary phrase, and no skipped heading levels.
- Descriptive link text: a generic "Learn more" gets an `sr-only` suffix naming the target.
- Link every new page from the menus (`nav.ts`), the footer and at least one related page. The homepage links to all services via `ServiceLinkRow`.
- Images: descriptive `alt`, accurate `sizes`, and `priority` only on the above-the-fold LCP image. Keep `public/img` JPEGs ≤ 1600px wide and recompressed (`sips -Z 1600 -s formatOptions 62`).
- Old robustmanagedit.com URLs go in `legacyRedirects` (`src/content/redirects.ts`, derived from each entry's `legacyPath`). Old multi-segment blog URLs (`/blog/blogs-for-you-1/<old-slug>`) are handled by `src/app/blog/blogs-for-you-1/` from each post's `legacySlug`. When the host supports it, replace the stubs with 301s.

**Go-live checklist:**
1. Build with `NEXT_PUBLIC_SITE_INDEXABLE=true`.
2. Check that `/robots.txt` allows crawling and points to `/sitemap.xml`.
3. Verify the domain in Google Search Console and Bing Webmaster Tools, then submit the sitemap.
4. Update the Google Business Profile so its name, address, phone, hours and website match exactly.
5. Forward rjcomputers.com (and the bare domain) to `https://www.robustmanagedit.com` with a 301.
6. Spot-check pages in Google's Rich Results Test and a social share debugger.

## 11. Definition of done

1. `npm run lint` and `npm run build` pass (static export to `out/`).
   `output: "export"` is applied only during `next build` (see `next.config.ts`), so `npm run dev` shows the real 404 page for unknown URLs instead of an export error. Export-only problems therefore surface in the build, so always run it.
2. Browser check at **1440×900** and **375×812**: every section renders, no console errors, `scrollWidth === innerWidth` (no sideways scroll).
3. Interactions work: mega-menu (mouse and keyboard), mobile drawer, any rings/tabs/accordions, and the `data-help` / `defaultHelp` preselect.
4. Contrast spot-check of any new color pairing against §2.
5. `grep -rn "TBD" src/content` and list the open placeholders in your summary.
6. SEO check of the built HTML (`out/`) for every indexable page:
   - one `<h1>`
   - title ≤ 60 characters and description 120–165
   - an absolute canonical equal to the page URL
   - `og:title`, `og:image` (an existing `.png`) and `twitter:card`
   - every JSON-LD block parses, with the expected `@type`s and only absolute URLs
   - the page is listed in `out/sitemap.xml`
