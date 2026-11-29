# Security and SEO implementation report

Date: 29 November 2026. Scope: the current local Simmply Perfect Group checkout. **The Hostinger deployment has not been changed by this session.**

## Dependency vulnerabilities

The initial full npm audit reported **10 affected package records: one high and nine moderate**. These include transitive impact records, so this count differs from Hostinger's seven displayed findings. After updating the lockfile and a clean `npm ci --include=dev`, npm reports **zero known vulnerabilities**, including development dependencies.

| Dependency | Before | Tested version | Reason and compatibility |
| --- | --- | --- | --- |
| Next.js | 16.4.1 | 16.4.6 | Patched release in the same major; resolves the published cache, image and response-disclosure advisories affecting the older release. |
| eslint-config-next | 16.4.1 | 16.4.6 | Matches the installed framework version. |
| Nodemailer | 10.1.1 | 10.6.1 | Same major; fixes the three address-parser advisories shown by Hostinger. Normal recipients, HTML and PDF attachments pass the compatibility test. |
| Zod, transitive | 4.4.3 | 4.6.7 | Compatible 4.x resolution above the advisory's patched threshold of 4.6.6. |
| TypeScript ESLint, transitive | 8.64.0 | 8.74.0 | Compatible 8.x tooling update which requests the patched minimatch API. |
| minimatch used by TypeScript ESLint | 10.2.5 | 11.0.9 | Upgraded through its compatible parent dependency, rather than a blanket override. |

**Hostinger's minimatch 3.1.5 row needs separate interpretation.** The published [CVE-2026-118764 advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249) lists `>=7.0.0 <11.0.1` as affected. The 3.x copies used by ESLint/plugins are outside that range and remain because those consumers require the older callable API. Forcing minimatch 11 globally would break those consumers. If Hostinger still flags 3.1.5 after a fresh deployment, provide that advisory and the fresh audit result to Hostinger support; do not hide the finding with an incompatible dependency override.

References: [Next.js advisory and patched threshold](https://github.com/vercel/next.js/security/advisories/GHSA-mfr8-8qww-v76h), [Zod advisory](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5), [Nodemailer nested comments](https://github.com/advisories/GHSA-8c8m-p3m8-cjg8), [quoted separators](https://github.com/advisories/GHSA-m943-m63m-w62w), [quoted angle characters](https://github.com/advisories/GHSA-85x2-q946-cp5h).

## Application security changes

`next.config.ts` now serves these native Next.js response-header rules:

- `X-Content-Type-Options: nosniff` prevents incorrect MIME interpretation.
- `X-Frame-Options: SAMEORIGIN` and CSP `frame-ancestors 'self'` restrict cross-origin framing.
- `Referrer-Policy: strict-origin-when-cross-origin` limits cross-origin referrer detail.
- Permissions Policy retains first-party geolocation, camera, microphone and payment capability, while disabling browsing topics. Booking geolocation remains permitted.
- CSP constrains document base URLs, object/plugin embedding and form destinations. It deliberately does not impose script, worker, image, or frame source lists that could break Next.js hydration, PDF.js, Maps or YouTube. This is scoped hardening, not a complete script-level XSS policy.
- Production HSTS uses `max-age=31536000` for the serving host. It does not opt unverified subdomains into HSTS or request preload.
- `/api/*` responses use `Cache-Control: no-store, max-age=0` and `X-Robots-Tag: noindex, nofollow, nosnippet`.

The public HTTPS homepage returned 200 during the baseline check, but lacked these application protections apart from Hostinger's existing `upgrade-insecure-requests` policy. Local production responses now pass the header checks. Hostinger/CDN responses must be verified again after redeployment; an edge layer can add or replace application headers.

## Required final audit categories

| # | Category | Result, safety and UI/functionality impact |
| --- | --- | --- |
| 1 | Repository architecture | Next.js 16 App Router, React 19, TypeScript and Tailwind 4. Public pages are statically rendered; six POST-only Node.js API routes handle business submissions. Metadata uses native Next.js APIs, `next/font` is already present, and there is no Pages Router. |
| 2 | Files modified | `package.json`, `package-lock.json`, `next.config.ts`, `app/layout.tsx`, `app/contact/layout.tsx`, `app/llms.txt/route.ts`, `components/seo/PageStructuredData.tsx`, `tests/dependency-compatibility.test.mjs`, `README.md`. Changes from earlier website work are preserved. |
| 3 | Files created | `scripts/validate-site.mjs` and this report. A deployment ZIP is generated outside the repository. |
| 4 | SEO changes | Added factual breadcrumbs and page-language relationships to existing page graphs. Added the already-existing hardware route to the machine-readable page directory; this does not imply a Google ranking benefit from llms.txt. |
| 5 | Metadata changes | Root social/fallback descriptions and contact metadata now include the existing hardware business. Native titles, unique descriptions and social tags pass rendered validation. No visible business copy changed. |
| 6 | Canonical changes | Existing production metadataBase and canonical generation are preserved. Every public page has one matching canonical on `https://simmplyperfect.com`. Equivalent homepage trailing-slash serialization is normalized by the checker. |
| 7 | Sitemap changes | Implementation preserved. All 13 indexable public pages are present, with no APIs, query URLs or booking transaction page. Exact coverage passes the rendered checker. |
| 8 | Robots changes | robots.txt preserved: public pages allowed, `/api/` disallowed, production sitemap linked. New API-only response headers prevent indexing of API responses. No public-page noindex header was introduced. |
| 9 | Structured data | Added a two-item Home → current-page BreadcrumbList using existing routes/titles, and `inLanguage: en-IN`. Organization, verified founder and existing Service entities remain intact. JSON parses correctly; no ratings, reviews, dates, services, addresses or claims were invented. |
| 10 | Internal linking | Existing visible links/navigation preserved. Breadcrumb relationships are machine-readable; no visible link blocks were added. |
| 11 | Images | Image assets, alt text, appearance and loading behavior unchanged. Video, PDF and PDF-worker MIME types pass checks under nosniff. |
| 12 | Fonts | Existing font families, weights, CSS and next/font integration preserved. |
| 13 | JavaScript | No client interaction code or dependencies removed. Framework and mailer updated to compatible patched releases. The new HTTP checker is a development/deployment tool, not a client bundle. |
| 14 | Client/server components | No boundaries converted. Metadata and structured-data changes stay server-rendered. |
| 15 | Core Web Vitals | Static rendering and existing compression retained. No nonce policy forcing dynamic rendering, arbitrary preload, animation change or unmeasured CWV claim. Field LCP/INP/CLS were not measured in this session. |
| 16 | Accessibility | No visible controls changed. Every indexable page has one primary H1 in rendered HTML. Existing labels and forms remain unchanged. |
| 17 | Mobile | Browser checks at 375, 390, 414, 768, 1024, 1280 and 1440px passed: no horizontal overflow, hero/navbar alignment retained, video ready and looping. |
| 18 | Build result | Clean `.next` production build passed with Next.js 16.4.6 on Node.js 22.22.3. The prior framework security interruption no longer occurs. |
| 19 | Lint result | Initial validation reported 38 existing errors and 73 warnings. The subsequent pre-push cleanup now passes full lint with zero errors and 73 warnings; see the follow-up below. |
| 20 | Routes verified | All 14 page URLs, six POST-only API endpoints via harmless GET/405 checks, robots.txt, sitemap.xml, llms.txt and media/PDF assets passed. No existing URL was removed or renamed. |
| 21 | Remaining SEO opportunities | Editorially improve article metadata and links only where source content supports it. Do not invent individual article URLs, authors, publication dates or FAQ/review schema. Monitor indexing and rich-result eligibility after deployment. |
| 22 | Remaining performance opportunities | Audit actual browser delivery of 55 source images over 500KB and the existing client-component graph before changing assets or boundaries. Source file size is not actual Next.js image transfer size. Collect Lighthouse/CrUX evidence after deployment before claiming CWV improvements. |

## Validation evidence

- Clean lockfile installation: passed, zero known vulnerabilities.
- Four automated tests passed: recipient parser regressions, matching React renderer, existing Next.js glob compatibility, and mail HTML/PDF attachment compatibility. Tests use in-memory JSON transport; no SMTP emails were sent.
- `npm run seo`: zero source-audit findings.
- `npm run check:site`: 14 page checks, 13 exact sitemap entries, robots, six API header policies and video/PDF/worker MIME checks passed.
- Browser integration checks: responsive hero, video loop flags, YouTube modal, Google Maps iframe, booking geolocation policy, catalogue popup and actual PDF canvas rendering passed. No observed CSP violations or browser exceptions.
- Source hashes confirm all UI components, API handlers, forms, styles, business data and existing content stayed unchanged except the listed metadata/structured-data files. No valid submission, payment, booking or email was triggered during verification.

## Deployment and operational follow-up

See [README.md](README.md) for Hostinger settings and commands. Deploy the updated source **and lockfile**, select the supported patched Node.js 22 runtime, rebuild and restart the Node.js app, then rerun the Hostinger vulnerability scan. The included source archive omits secrets, node_modules, .next and generated PDF.js assets; prebuild regenerates those assets from the pinned dependency.

After deployment run `npm run check:site -- https://simmplyperfect.com` against the real Hostinger responses. The [Hostinger redeployment guide](https://www.hostinger.com/support/how-to-redeploy-a-node-js-application/) describes applying updated code/build settings. The running website has not been redeployed from this session; no hosting account, DNS or environment variables were changed.

Remaining security work requiring hosting/application policy decisions: current Node.js/OS patches, edge/API abuse limits matching real traffic, body/upload limits matching existing forms, and a separately tested strict script-level CSP rollout. This dependency/header audit is not a penetration test or a guarantee against future vulnerabilities.

## Pre-push validation follow-up

The user subsequently requested a repository check and Git push, after the authorized hardware, contact and responsive hero changes. The original security audit above records that phase; the final checkout also includes those requested UI changes.

The 38 existing lint errors were resolved without changing runtime behavior: JSX quotes/apostrophes are entity-escaped, carousel/modal values use types inferred from existing data, mail attachments use Nodemailer types, and caught exceptions use unknown with existing message access preserved through type assertions. Three line-scoped lint exceptions document intentional hydration, job-change and route-change state resets; those existing lifecycle behaviors were retained. No global lint rule was weakened.

The follow-up touches app/about/page.tsx, app/api/contact/route.ts, app/api/quotes/route.ts, app/book-service/page.tsx, app/interiors/page.tsx, app/metal-works/page.tsx, app/renovation/page.tsx, app/windows-doors/page.tsx, components/careers/JobApplicationForm.tsx, components/home/Footer.tsx, components/home/Services.tsx, components/layout/Navbar.tsx and components/ui/Testimonials.tsx. TypeScript compilation of all 13 affected files, with comments removed, produces byte-identical JavaScript before and after the cleanup, including both API handlers. Requests, responses, submissions and business logic are unchanged.

Full lint now passes with **zero errors and 73 existing warnings**, principally image optimization and unused-value notices. TypeScript checking, all four tests, the source SEO audit and npm security audit pass; npm reports zero known vulnerabilities. The hero video now has equal phone margins, its native aspect ratio and an unclipped image. No environment files or generated PDF.js/build assets are included in the commit.
