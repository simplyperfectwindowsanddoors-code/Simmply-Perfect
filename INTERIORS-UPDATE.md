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
