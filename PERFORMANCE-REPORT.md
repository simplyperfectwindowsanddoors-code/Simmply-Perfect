# Performance and technical SEO report

Date: 2026-08-24

## LCP findings

- The homepage hero renders a muted autoplay video (`public/videos/hero-video.mp4`, approximately 2 MB) with `preload="metadata"`.
- Source inspection identifies the hero video and the hero H1 as the likely initial LCP candidates. A browser performance trace was not available in this environment, so no runtime LCP element or score is claimed.
- The hero loading strategy was deliberately preserved: adding `preload="auto"`, a priority image, or a poster without measurement could compete for bandwidth or change first-frame rendering.
- The large specialty images in `components/home/Companies.tsx` are below the hero and now no longer compete for initial network bandwidth.

## INP findings

- The largest client-side modules are interactive pages and shared form/navigation components. They use Framer Motion, event handlers, state, and modal/form behaviour.
- No client-to-server conversion or code splitting was applied because those changes would require interaction regression testing and could affect navigation, booking, careers, or modals.

## CLS findings

- The deferred homepage images retain their existing fixed-height containers (`h-[600px]` desktop and `h-[400px]` mobile), so lazy loading does not change page geometry.
- Raw images elsewhere remain a follow-up opportunity; intrinsic dimensions must be introduced one image at a time after visual checks rather than through a bulk migration.

## Image optimization

- Added `loading="lazy"` and `decoding="async"` to both desktop and mobile render paths for the four homepage specialty images.
- Existing service video thumbnails and carousels were already lazy-loaded; no redundant change was made.
- No assets were renamed, removed, recompressed, or visually altered.

## Font optimization

- Removed the `Geist_Mono` `next/font` request after source inspection confirmed no `font-mono` consumer exists.
- Preserved the visual fallback contract by mapping the unused mono design token to the already-loaded Geist Sans font.
- The visible site font remains Geist Sans; no typography class, weight, or spacing was changed.

## JavaScript and client/server optimization

- No dependencies were removed and no interactive components were converted.
- This avoids changing Framer Motion animation, form, booking, payment, catalogue, career, partner, or affiliate behaviour.

## CSS and third-party resources

- No global CSS import or styling rule was removed.
- YouTube remains interaction-triggered; Google Maps already lazy-loads; PDF previews only mount when a visitor opens one.

## Mobile optimization

- The image deferral applies to both the desktop and mobile image variants. Existing responsive dimensions and layout order are unchanged.
- No responsive layout changes were made for the requested viewport widths.

## SEO and accessibility

- Existing canonical, metadata, robots, sitemap, Organization/WebSite/Person schema, and public affiliate/partner crawlability changes remain intact.
- No additional schema was added because the repository does not support verified Article or LocalBusiness fields for it.

## Files modified in Phase 2

- `app/layout.tsx`
- `app/globals.css`
- `components/home/Companies.tsx`
- `PERFORMANCE-REPORT.md`

## Files intentionally not modified

- Hero video, large route Client Components, APIs, forms, booking/payment/email flows, public assets, third-party integration behaviour, and page copy.

## Validation

- `rm -rf .next && npm run build`: passed.
- `git diff --check`: passed before final report creation; it must be re-run in the final review.
- `npm run lint`: still reports the pre-existing 39 errors and 80 warnings. No new lint errors arise from the changed implementation files.

## Remaining bottlenecks

- Field or browser-lab Core Web Vitals data is needed before changing hero video loading.
- Large source images, raw image elements without explicit intrinsic dimensions, and large interactive client modules remain candidates for separately measured, route-by-route work.

## Scroll, mobile menu and Agentic Browsing follow-up — 29 November 2026

This section supersedes earlier hero/measurement observations for the current checkout. The site remains a Next.js 16 App Router application. Business content, routes, APIs, forms, mail, payments, bookings, font families, media assets, metadata, canonicals, sitemap and robots rules are unchanged by this follow-up.

### Verified causes and changes

- Global transitions applied to every element were competing with Framer Motion's inline transform/opacity updates. Removed that blanket rule and excluded animation-owned inline properties from CSS transitions. Existing hover styles and native smooth anchor scrolling remain. Removed forced 3D promotion of every image and permanent layer hints on generic cards; image appearance and assets are preserved.
- A shared visibility-aware animation hook now suspends home, windows/doors and interiors carousel loops off-screen, in background tabs and for reduced-motion preferences. Motion steps use elapsed time, and observers/listeners are cleaned up on unmount. Existing drag behavior and carousel contents remain.
- The navbar uses a passive scroll listener and calls React state setters only when crossing its 30px styling threshold.
- The mobile drawer keeps its slide animation without a competing CSS transform transition. Its full-viewport backdrop no longer applies an expensive live blur. The panel/backdrop now appear above the floating contact controls, and panel scrolling is contained. Escape, focus containment/restoration, expanded states and accessible names make the menu operable by keyboard and agents.
- A shared MotionConfig respects the user's reduced-motion preference. The native hero video pauses off-screen, behind scroll-lock overlays, in hidden tabs and under reduced motion; it resumes at its existing playback position when visible again. The video source, dimensions, poster, layout and muted looping remain.
- llms.txt already existed but used bare URL lists. The actual Lighthouse failure was “File does not appear to contain any links.” Its existing public directory now uses named Markdown links. The read-only site validator checks those links against all indexable routes. No fake WebMCP tools or new business endpoints were added.

### Reproducible local measurements

Chrome 158.0.8127.38, local production server, 390×844 viewport, device scale factor 1, 4× CPU throttle for the menu measurement. These are controlled lab observations, not field Core Web Vitals or a guarantee of timing on every phone.

| Check | Before | After |
| --- | --- | --- |
| Mobile menu reaches its settled position within 0.5 CSS pixels | 696 ms | 374 ms |
| JavaScript animation callbacks in a 1.2-second idle sample at the top of the homepage | 144 | 0 |
| Lighthouse 13.6 Agentic Browsing | 2/3 | 3/3 |
| Lighthouse accessibility, unchanged baseline issues | 96 | 96 |

The Agentic Browsing fix addresses an actual failing audit. [Chrome's scoring documentation](https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring) describes this experimental category as readiness checks, not a search ranking score. WebMCP audits remain not applicable because this site does not register tools.

### Validation and remaining work

The production build and all four existing tests pass. Lint passes with zero errors and 73 existing warnings. Runtime validation checks all 14 public pages, the 13 sitemap/discovery entries, robots, API security headers and media MIME types. Browser checks cover menu focus/Tab/Escape/companies, body scroll locking, overlay stacking, video pause/resume, carousel pause/resume, reduced motion and scrolling on home/about/windows-and-doors/interiors/hardwares/contact/gallery. No live forms, emails, payments or bookings were submitted.

Changes are in app/globals.css, app/layout.tsx, app/llms.txt/route.ts, app/interiors/page.tsx, app/windows-doors/page.tsx, components/layout/Navbar.tsx, components/home/ReferenceHero.tsx, components/home/Services.tsx and scripts/validate-site.mjs. New files are components/common/MotionPreferences.tsx, components/home/HeroVideo.tsx and lib/use-visible-animation.ts. No interactive components were converted to server components.

Remaining opportunities: existing contrast/accessibility-name findings and image warnings require separately scoped fixes. Profile field LCP/INP/CLS and image delivery on the real Hostinger deployment before further optimizations. These results do not establish a higher Google ranking or a field performance score.
