# Windows & Doors frame colours and finish magnifier

Added two scoped, responsive colour sections after Materials. Solid is first, with White, Brown, Gun Metal Grey and Black. Laminated follows with Walnut, Golden Oak, Red Oak, Gun Metal Grey and Jet Black. The original hero JSX is unchanged; existing page sections, data, forms, metadata and business integrations are untouched.

The implementation is in `components/companies/FrameColours.tsx` and its CSS module, imported once by `app/windows-doors/page.tsx`. Both groups share their headings, card styling and contact link. Solid uses an automatically scrolling strip. Laminated uses five columns on desktop, three on tablet and compact full-width rows on mobile, with a static rounded corner close-up on the left and its name and detail label on the right. Images use `next/image` with reserved dimensions and lazy loading.

Solid samples use lightweight CSS fills selected visually from the supplied reference, without claiming pixel-exact or physical-colour matching. White has a subtle visible border. All samples have visible names; decorative fills and repeated carousel copies are hidden from assistive technology. Sections have distinct IDs and named lists. The carousel uses the existing visible-animation hook without new dependencies.

## Reference imagery

The inline colour-chart image has no accessible source file in the workspace. The implemented frame illustrations come from the site's existing catalogue and are not exact pixel extractions from the supplied chart.

Frame examples were rendered from the existing `public/catalogs/UPVC-windows/Casement Windows.pdf`: Walnut page 9, Golden Oak page 5, Red Oak page 8, Dark Metal Grey page 3 and Jet Black page 7. The fourth label follows the user's Gun Metal Grey wording; the catalogue source calls its example Dark Metal Grey, so its equivalence to the supplied swatch is unconfirmed. Source PDFs were not changed.

## Validation completed

- Clean production build and TypeScript compilation passed.
- Full lint: zero errors and 60 existing warnings.
- Browser checks at 320, 375, 390, 414, 768, 1024, 1280 and 1440px: five images loaded, requested labels in order, Jet Black last, one H1, valid Contact link, no horizontal overflow and no browser exceptions.
- Desktop/mobile screenshots inspected at `/tmp/frame-colours/preview-1440.png` and `/tmp/frame-colours/preview-390.png`.
- No forms, APIs, booking/payment/email behavior, metadata, canonicals, sitemap or robots were modified.

## Initial Solid section validation

- Clean production build and TypeScript compilation passed; lint remains at zero errors and 60 existing warnings.
- Eight browser widths (320, 375, 390, 414, 768, 1024, 1280 and 1440px) passed: Solid appears immediately above Laminated, all nine labels are in order, White is bounded, Black remains in the same mobile row as Gun Metal Grey, and there is no horizontal overflow.
- Distinct accessible section headings, one page H1, valid Contact links, lazy image loading and absence of browser exceptions were verified. Desktop/mobile screenshots were inspected.
- Independent read-only code review found no material issues. The hero JSX was compared against the committed version and is unchanged.

## Laminated finish magnifier

Added `LaminatedFramePreview.tsx` and its scoped CSS module for the five laminated cards. Hovering over a frame edge displays an 8× close-up and a source-position ring. The hit region accounts for image padding and object-fit letterboxing; the empty frame centre and outside margins do not trigger it. The Solid group and hero are unchanged.

The floating preview uses a body portal to avoid card clipping and stays within viewport bounds. Click/tap can pin or dismiss it; outside clicks, Escape, page scrolling and resizing dismiss it. Focus opens a default edge sample, arrow keys inspect the four edges and Tab moves naturally between finishes. Only one inspector can be open at a time. Scroll events from the existing unrelated carousels do not dismiss it.

Pointer updates use refs and one queued animation frame rather than React state updates on every movement. Global listeners exist only while an inspector is open. Five 1227×1627 detail WebPs were rendered from the same source catalogue pages and total about 0.5 MB; they load on inspection, not during ordinary page browsing. Detail reflects the source catalogue imagery and is not an extraction of the unavailable reference chart or AI-generated surface detail.

Validation: clean production build and TypeScript compilation passed; lint has zero errors and 60 existing warnings. Desktop browser tests passed for all five finishes and all four frame edges, centre/leave dismissal, deferred detail loading, single-popup switching, keyboard focus/arrow keys/Escape/Tab, carousel compatibility and viewport bounds at all eight listed widths. A separate fresh mobile touch session verified tap-to-open, second tap/outside dismissal and page-scroll dismissal without browser exceptions. Desktop, right-edge and mobile close-up screenshots were inspected. Read-only runtime validation passed for all 14 pages, canonical/metadata/JSON-LD, sitemap, robots, API policies and PDF assets.

## Final push validation

The user authorized pushing the implemented colour sections and magnifier. A fresh clean production build, full lint, all four existing automated tests and runtime site checks passed. Final browser checks covered all five finishes, all four frame edges, keyboard controls, one-popup switching, carousel compatibility, viewport bounds and native mobile touch.

An intermittent hover issue found during the final check was corrected: queued page-scroll events no longer dismiss an unchanged sample, and hovering can resume after actual scrolling or resizing without leaving the frame first. Regression checks verified both queued-scroll stability and actual-scroll dismissal. Independent code review found no material blockers.

Hostinger must deploy the updated main branch before the changes appear on the live site; local checks do not verify deployment completion.

## Automatic Solid strip and mobile laminated rows

`SolidColourCarousel.tsx` scrolls at 60 pixels per second, matching the existing Windows & Doors collection strips. Three repeated groups fill the viewport while wrapping at the measured group boundary. Hover and keyboard focus pause movement; mouse dragging, native mobile swiping and keyboard scrolling remain available. Gesture timing resumes autoplay after interaction. The shared hook stops work when offscreen, in a hidden tab or when reduced motion is requested. Timer cleanup is independent of measurement updates, avoiding an unintended permanent pause after a parent render.

Below 640px, laminated cards use a responsive preview column beside the finish name and inspection hints. Every finish has the same full-width alignment; the desktop/tablet grids are preserved. The existing magnifier, colour names, sample values and image assets are retained. No hero, form, API, metadata or unrelated section was edited.

Validation for this update:

- Production build and TypeScript compilation passed. Full lint has zero errors and 60 existing warnings; all four existing regression tests passed.
- Browser checks passed at 320, 375, 390, 414, 768, 1024, 1280 and 1440px: no horizontal overflow, four accessible Solid colours with hidden repeats, correct finish order, aligned mobile rows and unchanged desktop/tablet column counts.
- Measured autoplay moved 66px in 1.1 seconds. Hover/focus pause, mouse dragging, native mobile swiping with resumed autoplay, keyboard scrolling, loop wrapping, reduced-motion handling and offscreen suspension passed.
- All five laminated finishes passed desktop border inspection, keyboard controls and viewport-bound checks. A fresh mobile touch session passed magnifier open/toggle, outside dismissal and scroll dismissal. No browser exceptions were observed.
- Runtime checks passed for all 14 pages, 13 sitemap entries, metadata, robots, API policies and media/PDF assets. Desktop/mobile screenshots were inspected.

## Mobile corner close-ups

Mobile laminated cards now display rounded square close-ups of each frame's upper-right corner, following the requested reference framing. A native `picture` source selects the existing detail WebP below 640px, and CSS crops it at 4× scale without changing the original asset. The preview column scales from 112px to 148px. Desktop and tablet retain the original full-frame images and layout. No new or generated imagery was added.

Mobile previews are now static: the magnifier button, icon and popup are hidden below 640px, so the images do not open an inspector or add a keyboard stop. The image sits outside its separate desktop overlay control in a shared wrapper; this preserves its rounded crop without duplicating image requests. Measurement rejects hidden controls, and resizing to mobile dismisses an open desktop inspector. Mobile copy describes the finish detail instead of advertising tap or keyboard controls. Desktop and tablet retain the existing 8× magnifier and keyboard inspection. Lazy loading, the existing colour names and all other sections are preserved.

Production build and TypeScript compilation passed; lint remains at zero errors and 60 existing warnings. Browser checks cover 320, 375, 390, 414 and 639px static mobile close-ups, plus 640, 768, 1024, 1280 and 1440px desktop/tablet inspection. Mobile checks verify rounded crops and image loading, no page overflow, no visible magnifier controls, no focusable inspector, no tap-opened popup, and dismissal when resizing from desktop. All five desktop finishes retain edge inspection, deferred detail loading and keyboard controls. Runtime checks cover all 14 pages, 13 sitemap entries, robots, metadata, API policies and media/PDF assets.
