# Company hero consistency update

Updated the `/windows-doors`, `/renovation` and `/metal-works` heroes to follow the existing `/interiors` reference: a breadcrumb, serif headline with navy italic emphasis, aligned actions, service tags and rounded photography.

## Files and architecture

- Existing Next.js App Router client pages: `app/windows-doors/page.tsx`, `app/renovation/page.tsx` and `app/metal-works/page.tsx` now use a shared, hook-free `components/companies/CompanyHero.tsx`.
- `components/companies/CompanyHero.module.css` scopes the shared presentation to those heroes. No global CSS, layout or navigation files changed.
- This report is the only other new file. No dependencies were added or removed.

## Presentation and behavior

- Retained the three existing headlines, introductory descriptions, hero image assets and action destinations. The Windows & Doors online shop action remains available with its safe external-link attributes.
- Restyled the existing Windows & Doors and Renovation statistics as a compact row using the current Geist font and tabular numerals, matching Interiors. Values remain 3,000+, 18+, 99.12% and 1,000+, 10+, 97.57%, respectively. No statistics were added to Metal Works.
- Preserved the Renovation before/after reveal and Metal Works image enlargement. The latter now opens from a named keyboard-operable button.
- Hero photographs use `next/image`, responsive sizes and reserved aspect ratios. The visible hero images have loading priority; existing public assets and URLs are unchanged. Introductory copy and statistics render immediately instead of waiting for entrance/counter effects.
- The narrow layout stacks the text, actions and image. Tablet and desktop layouts retain the two-column presentation. The existing website fonts, navy colors and Interiors styling are reused visually.

## Scope and SEO safety

Source comparisons confirm that all sections below the heroes are byte-for-byte unchanged. Existing service data, galleries, reviews, FAQs, navigation, footer, forms, API routes, bookings, payments and email logic are unchanged.

Each page retains one primary H1 and its existing page metadata, canonical, social metadata and structured data. Breadcrumbs add an ordinary Home link. Sitemap, robots, indexability and public routes are unchanged. No new founder, location, business-performance or review claims were introduced.

This is a requested hero presentation change, not a whole-page redesign. It adds no client hooks or animation loop to the shared hero. Remaining image/accessibility warnings and field Core Web Vitals outside these heroes remain separate opportunities; no measured field-score improvement is claimed.

## Validation

- Clean production build and TypeScript compilation passed; all existing generated routes remain.
- Full lint: zero errors, 60 existing warnings, down from 64 after replacing the four raw hero images.
- Browser checks passed for all three pages at 320, 375, 390, 414, 640, 768, 1024, 1280 and 1440px: no horizontal page or headline overflow, correctly sized actions, working anchor destinations, correct statistics and loaded hero images.
- Desktop/mobile screenshots were inspected. Before/after reveal, external shop link, image enlargement and close behavior passed without browser exceptions.
- Read-only runtime validation passed for all 14 pages, 13 sitemap entries, metadata/canonicals, JSON-LD, robots, API policies and PDF/media delivery. No live business submissions were made.

## Hero caption removal

Removed the image caption boxes from Windows & Doors, Interiors, Renovation, Metal Works and Hardwares at the user's request. Removed the unused shared caption prop and associated desktop/tablet CSS. Image dimensions, crops, hero headings, actions, statistics, the Renovation before/after labels and reveal, and Metal Works enlargement remain intact. No PDF, review, form, API or navigation behavior changed.

Validation: clean production build, full lint (zero errors, 60 existing warnings) and read-only route/metadata/PDF checks passed. Browser checks confirmed absent captions, loaded images and no horizontal overflow on all five pages at 390px and 1440px, without browser exceptions. Desktop Interiors and Hardwares screenshots were inspected.

## About hero desktop fit

Adjusted the About hero shown in the user's screenshot. It previously measured 1,020px tall at both 1440×900 and 1366×650, with a fixed 700px image and 192px/128px desktop padding. `app/about/AboutHero.module.css` now scopes viewport-height-based image sizing, spacing and headline sizing to this hero. The desktop section uses a viewport minimum height and intrinsic content sizing, so content can grow when needed rather than being clipped by a fixed section height.

The existing type family, colors, copy, image, four statistics, counter and entrance animations, links and all content below the About hero are preserved. No other pages, shared styles, metadata, canonical, schema, robots, sitemap, APIs or business integrations changed. No dependencies or browser resize listeners were added.

Browser checks verified the complete hero, both actions and statistics within 13 desktop viewports from 1024×540 to 1920×1080, with no navbar overlap or horizontal text overflow. The section now measures 900px at 1440×900 and 650px at 1366×650. Existing stacked layouts were checked at 768×1024, 390×844 and 320×740. Desktop screenshots at 1440×900 and 1366×650 were visually inspected. Clean build, TypeScript compilation, full lint (zero errors, 60 existing warnings) and all read-only runtime route/SEO/PDF checks passed; there were no browser exceptions.
