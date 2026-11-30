# Metal Works catalogue update

Added a compact catalogue library immediately below the existing Metal Works hero. The hero JSX is unchanged. All original About, Services, Process, Materials, FAQ, review and contact sections remain in place. The enhancement consists of three catalogue cards and a selected-document reader with practical reference guidance alongside it.

## Supplied PDFs

| Original | Public web copy | Pages | Size |
| --- | --- | --- | --- |
| MS Maingate catalogue.pdf | `/catalogs/metal-works/ms-main-gate-catalogue.pdf` | 29 | 1.9 MB |
| MS Safety Door Catalogue.pdf | `/catalogs/metal-works/ms-safety-door-catalogue.pdf` | 20 | 8.7 MB |
| Window Grills Catalogue.pdf | `/catalogs/metal-works/window-grills-catalogue.pdf` | 28 | 10.7 MB |

All 77 pages are retained. SHA-256 comparisons confirm that the web copies are byte-for-byte identical to the supplied PDFs. Source files in Downloads are unchanged. Cover thumbnails were rendered from each supplied PDF and converted to WebP; no replacement design imagery was invented.

## Implementation

- `components/metalworks/MetalCatalogues.tsx` adds the section, using the site's existing navy palette and Interiors catalogue presentation.
- `data/metalwork-catalogues.ts` contains the three verified catalogue entries. Cards offer Open PDF, Preview and Download, including actual page counts and rounded download sizes.
- `components/interiors/CatalogueExplorer.tsx` accepts optional catalogue data and a Metal Works context. Existing Interiors data, text and behavior remain the defaults. The Metal Works view supplies its own reference-selection guidance and an existing contact link.
- Scoped additions in `components/interiors/Interiors.module.css` provide three desktop cards, compact mobile cards and a scroll offset below the floating navbar. The selected preview remains slim and beside its guidance on desktop, with stacked content on mobile.
- The existing PDF reader retains 80% starting zoom, page entry, previous/next, fit width, download, catalogue switching and expanded reading with Escape/focus management. The Hostinger-compatible worker URLs are reused. No PDF is fetched before the user requests a preview.
- `scripts/validate-site.mjs` also validates the new files' MIME types, PDF signatures and HTTP byte-range responses.

No dependencies, metadata, canonicals, sitemap, robots, schema, public page routes, navigation, business information, forms, API routes, payments, bookings or email logic changed. New headings describe the catalogue content and preserve one primary H1. No new ratings, performance claims or product specifications were introduced.

## Verification

- Clean production build and TypeScript compilation passed; lint has zero errors and 60 existing warnings. All four existing automated tests passed.
- Cards and previews passed at 320, 375, 390, 414, 768, 1024, 1280 and 1440px without horizontal page overflow. Desktop/mobile screenshots were visually inspected.
- All three PDFs rendered their first and last pages. Download/open links and covers were present, page counts matched, and no PDF requests occurred before Preview.
- Expanded mobile reading preserved the current page; Escape restored the inline view and background scrolling. Close and catalogue switching worked without browser exceptions.
- The existing Interiors preview was checked after the shared component change and retained its original catalogue and guidance.
- Read-only runtime checks passed for all 14 pages, 13 sitemap entries, robots, metadata/canonicals, JSON-LD, API policies and PDF/media delivery, including the three new PDFs.

Hostinger must deploy the updated main branch to publish these assets. Local checks do not establish that a production deployment has completed. Existing performance/accessibility warnings elsewhere remain outside this update.
