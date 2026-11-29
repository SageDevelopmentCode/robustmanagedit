# Robust Managed IT — website

New marketing site for Robust Managed IT (RJ Computers, since 1989). Next.js 16 + Tailwind CSS 4, exported as a static site.

## Site structure

| Route | File | Notes |
| --- | --- | --- |
| `/` | `src/app/(site)/page.tsx` | Homepage |
| `/services` | `src/app/(site)/services/page.tsx` | Services overview (Protect / Manage / Comply) |
| `/services/<slug>` | `src/app/(site)/services/[slug]/page.tsx` | One template for all 7 services, driven by `src/content/services.ts` |
| `/our-*-services`, `/all-services` | `src/app/[legacy]/page.tsx` | Redirect stubs for the old robustmanagedit.com URLs |

The header, footer and breach-hotline bar come from `src/app/(site)/layout.tsx`.

**Design system:** `.claude/skills/robust-design-system/SKILL.md` covers brand, colors, type, components, page recipes and content rules. Read it before adding pages.

Copy lives in `src/content/`. Values marked `[TBD: …]` (stats, vendor partners) are placeholders to replace before launch.
Stock photos are in `public/img/` (Unsplash License; see `public/img/CREDITS.md`). The logo is in `public/brand/`.
**SEO:**
- Everything is generated from `src/lib/seo.ts`: per-page titles and descriptions, canonical URLs, Open Graph/Twitter cards, JSON-LD (business, website, services, breadcrumbs, FAQs), `sitemap.xml`, `robots.txt`, a web manifest, and share images at `/og/*.png`.
- The production domain is `https://www.robustmanagedit.com`.
- **Launch switch:** the site is `noindex` and `robots.txt` blocks crawling until you build with `NEXT_PUBLIC_SITE_INDEXABLE=true`.
- See the SEO section of the design-system skill for the go-live checklist.

The three earlier homepage design directions (V1–V3) are preserved in git history at commit `5705c26`.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out — deployable to any static host
```

## Known placeholders

- The contact form has no backend yet. Submitting opens the visitor's email app addressed to info@rjcomputers.com.
- Team photos and client logos could not be recovered from the archive. Stock photos stand in for imagery, and client names are set as text.
- The "16 Questions" guide PDF isn't recovered. Its CTA asks for a copy via the contact form.
