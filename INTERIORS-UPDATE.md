# Interiors page and catalogue update

## Scope

Redesigned `/interiors` at the user's request, retaining the site's navy branding, floating navigation and footer. The page now presents a design catalogue library, residential room galleries, furniture/storage categories, commercial interiors, finishes, the existing process, FAQs and client experiences. The existing `/interiors#designs` anchor remains available.

The existing six service descriptions, image galleries, FAQs, client reviews and interior statistics were retained from the repository. Room-detail dialogs and enlarged-image views are keyboard accessible. Commercial categories and the 400 wall-panel / 100 roof-panel options come from the user's supplied list; no new prices, testimonials, certifications or project claims were introduced.

## Supplied catalogues

| Source file | Pages retained | Web copy | Download size |
| --- | --- | --- | --- |
| Living room Catalogue.pdf | 103 | `/catalogs/interiors/living-room-catalogue.pdf` | 18.9 MB |
| Master Bedroom Catalogue.pdf | 103 | `/catalogs/interiors/master-bedroom-catalogue.pdf` | 18.9 MB |
| Kids Bedroom Catalogue.pdf | 104 | `/catalogs/interiors/kids-bedroom-catalogue.pdf` | 21.6 MB |
| Parents Bedroom Catalogue.pdf | 103 | `/catalogs/interiors/parents-bedroom-catalogue.pdf` | 21.3 MB |
| Balcony Design Catalogue.pdf | 53 | `/catalogs/interiors/balcony-catalogue.pdf` | 13.7 MB |

The supplied originals total 853.4 MB. Web copies total 94.4 MB and retain all 466 pages, page dimensions and extracted text. Embedded photographs were recompressed for screen use; source files in Downloads were not modified. Covers and first/middle/end sample pages were rendered and visually compared. All files are below GitHub's per-file size limit.

Each available catalogue has **Open PDF**, **Preview** and **Download** actions. Preview is opt-in: none of the PDF files are requested during normal page browsing. The existing PDF reader is reused with an optional on-demand page-fetch mode for these larger documents. Existing callers, including Hardwares and catalogue popups, retain their previous defaults.

## Missing catalogue files

No TV Unit, Shoe Rack, Kitchen, bedroom/children's cupboard, wall-panel, roof-panel or wallpaper PDFs were supplied or found in the repository. These categories are presented with genuine enquiry links rather than fabricated or broken PDF links. They can receive direct Open PDF actions when the corresponding files are provided. The master bedroom PDF is used for the general Bedroom Catalogue section.

## Architecture, SEO and performance

- Next.js App Router and all existing public URLs are preserved. The new page is server rendered, with small client components for catalogue previews and room dialogs. The previous always-running carousel/marquee and floating hero animation are replaced by a static design grid and native horizontal review scrolling.
- All new room images use `next/image`. The hero has a reserved aspect ratio and loading priority; below-fold images are lazy. A broken living-room cover reference was replaced with an existing valid room image without changing the original public asset.
- Page-specific description now includes actual catalogue and commercial content. Canonical, social-image configuration, Organization/Service/Breadcrumb schema, sitemap and robots behavior are preserved. One primary H1 and descriptive section headings remain.
- Responsive navigation, catalogue cards, PDF scrolling, dialogs, Escape handling and focus management were checked. Existing fonts and assets elsewhere are unchanged. No APIs, forms, payments, mailers, bookings or business integration logic were modified.

## Verification

- Production build: passed.
- Full lint: zero errors, 64 existing warnings (down from 73 after removing raw images from this page).
- Four existing automated tests and the source SEO audit: passed.
- Eight viewport widths: 320, 375, 390, 414, 768, 1024, 1280 and 1440px, with no horizontal page overflow.
- All six room detail dialogs, their gallery images and enlarged-image views: passed.
- All five PDF previews: first and last pages rendered on mobile, with correct page counts and internal scrolling. Hardwares PDF preview also passed after the optional reader change.
- Runtime checker: all 14 page URLs, metadata, canonical/social tags, JSON-LD, sitemap, robots, API headers, five new PDF MIME types and HTTP byte-range support passed. No live submissions or payments were made.

Remaining work is the missing catalogue content above and the site's existing image/accessibility warnings outside this scope. Field Core Web Vitals and Hostinger delivery should be checked after deployment; local verification is not a promise about search rankings.


## Review, statistics and PDF-reader refinements

- Client reviews now use a compact continuous carousel. Desktop cards measure about 202px tall, with a smaller quote layout and no visible scrollbar. Auto-scrolling pauses on hover, keyboard focus and touch interaction, and stops off-screen, in hidden tabs or for reduced-motion preferences. Repeated copies are hidden from assistive technology. Review wording and names are unchanged.
- Hero statistics use the existing Geist family, tabular numerals, consistent separators and responsive sizing. The original values (1,200+, 10+, 98.20%) are unchanged and fit all eight checked widths.
- The Interiors PDF preview has a compact header, Open PDF / Download actions, catalogue switching, page-number entry, previous/next page buttons, zoom and fit-to-width. Expanded reading mode fits the mobile viewport above floating site controls, locks background scrolling, traps keyboard focus and supports Escape. The same page remains selected when zooming, expanding or rotating.
- The enhanced reader is opt-in through a variant prop. The Hardwares/default reader keeps its existing appearance and behavior, verified by a browser regression check. PDF files, other pages, navigation, APIs and business forms are unchanged.
- Verification: production build, four existing tests, full lint (zero errors, 64 existing warnings), runtime route/SEO/PDF checks, responsive layouts, review playback controls, PDF navigation/zoom/switching and expanded mobile reading all pass. Standalone TypeScript checking also passes after the build's generated types are available.

## Compact side preview

At the user's request, the inline reader now follows the Hardwares page's two-column presentation: a narrower PDF preview on the left, with catalogue-specific introductory text, reference-selection guidance and an existing contact link on the right. Desktop reader height is 640px; below 901px the content stacks and the reader height adapts to the viewport. Expanded reading remains available.

The toolbar responds to the reader's own width, so controls fit a narrow desktop column as well as mobile screens. Expanding reserves the original column height to avoid shifting the surrounding content. Open PDF, download, catalogue switching, page navigation and the current page across expansion are retained. The enhanced toolbar remains opt-in; the Hardwares/default PDF reader, PDF files, other pages and business integrations are unchanged.

Verified the side layout and absence of horizontal page overflow at 320, 375, 390, 414, 768, 1024, 1280 and 1440px, plus page preservation, catalogue switching and close behavior without browser exceptions. Production build, existing automated tests, lint, TypeScript and route/SEO/PDF checks were repeated for this refinement.

## Preview zoom and review speed

The Interiors reader starts at 80% zoom and adjusts in 20-percentage-point steps, with an 80% minimum and 200% maximum. Fit width still selects 100%; opening another catalogue starts at 80%. The default reader used by Hardwares and catalogue popups continues to start at 100%.

The visible review pause/resume button was removed at the user's request. Scrolling speed increased from 26 to 52 pixels per second. Hover, focus, gesture and reduced-motion behavior remains available, as do off-screen and hidden-tab animation suspension.

Validation: clean production build and route/SEO/PDF checks passed. Lint has zero errors and 64 existing warnings. Browser checks verified the rendered 80% scale across all eight viewport widths, zoom limits and steps, fit width, page preservation during expansion, catalogue reset and the unchanged Hardwares default. Review speed measured 51.5px/s; focus pause, reduced-motion and off-screen suspension passed without browser exceptions.

## Hostinger PDF preview compatibility

Reproduced the deployed failure in a desktop browser. Both PDF.js `.mjs` worker URLs returned HTTP 200 with `Content-Type: text/plain`; the browser rejected the module workers with a strict MIME-type error. The PDF itself returned valid `application/pdf` and HTTP 206 byte ranges. Hostinger serves existing `.js` support assets as `application/x-javascript`, which the browser accepts.

The build asset-sync script now also creates `.js` copies of both pinned worker modules, and the shared reader uses those URLs. The module bytes and PDF.js version are unchanged. Original `.mjs` URLs remain available for compatibility. The runtime validator checks both worker URLs and accepts valid JavaScript MIME types, including Hostinger's legacy type. No security protections were relaxed; PDFs, page design, zoom settings, forms and APIs are unchanged.

Validation: clean build, all four existing tests and lint (zero errors, 60 existing warnings) passed. Read-only site checks passed directly and through a local proxy reproducing Hostinger's MIME handling. Browser tests through that proxy rendered the first and last pages of all five Interiors catalogues, including the 104-page children's catalogue, plus the Hardwares reader; the mobile children's preview also fit without overflow. There were no browser or module-worker errors. Hostinger must deploy this commit before the production site uses the new worker URLs; these local checks do not verify deployment completion.
