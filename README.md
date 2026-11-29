# Simmply Perfect Group

Next.js App Router website for https://simmplyperfect.com/.

## Local development

Use a current patched Node.js 22 release (at least 22.13, below 23). The PDF renderer requires this runtime range.

```sh
npm ci --include=dev
npm run dev
```

## Validation

```sh
npm test
npm run security
npm run seo
npm run build
```

For HTTP-level security and SEO checks, start the production application in one terminal:

```sh
npm run start -- --hostname 127.0.0.1 --port 3100
```

Then run in another terminal:

```sh
npm run check:site -- http://127.0.0.1:3100
```

The checker only reads pages and makes GET requests. It never submits a form, sends email, creates a booking, or processes a payment. It checks canonical/social metadata, unique titles and descriptions, headings, JSON-LD and breadcrumbs, exact sitemap coverage, robots, security headers and API caching/indexing policies.

`npm run lint` passes with zero errors and 73 existing warnings, mainly image optimization notices. The pre-push cleanup preserves emitted JavaScript; see SECURITY-SEO-REPORT.md.

## Hostinger deployment

Deploy this as a **Node.js / Next.js application**, not a static HTML export: forms, email, support tickets and booking APIs require the Node.js server.

- Select the latest patched **Node.js 22** runtime offered by Hostinger.
- Include the updated **package.json and package-lock.json** with the rest of the source.
- Install from the lockfile with `npm ci --include=dev`; build with `npm run build` and start with `npm run start`. Keep Hostinger's assigned `PORT` environment variable.
- Build-time development dependencies are required for Tailwind and TypeScript. Do not omit them before building.
- `prebuild` copies assets from the pinned PDF.js dependency into `public/vendor/pdfjs`. Keep that script and include `scripts/sync-pdfjs-assets.mjs` in the deployed source.
- Set SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASS in Hostinger environment variables. Preserve any existing CAREERS_RECEIVER_EMAIL setting. Do not upload `.env.local`, `.git`, `node_modules`, or local build caches in a source ZIP.
- For GitHub-based hosting, deploy the reviewed source and lockfile through the existing connected branch. For ZIP-based hosting, upload a fresh source ZIP with the updated files and retain the existing environment variables.
- Redeploy using the application's Deployments section, then rerun Hostinger's vulnerability scan. Changing local files does not patch the running application.

Official instructions: [deploy a Node.js website](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/) and [redeploy a Node.js application](https://www.hostinger.com/support/how-to-redeploy-a-node-js-application/).

After deployment verify the homepage, company dropdown, hardware PDF catalogue, contact/map page and booking flow. Run the read-only HTTP checker against `https://simmplyperfect.com` to check actual Hostinger responses. Hostinger's CDN may add its own headers; verify the final browser response rather than assuming local configuration has reached production.

## Security maintenance

- Run `npm run security` before deployments; never use `npm audit fix --force` indiscriminately.
- Keep Next.js and eslint-config-next on the same patched release.
- Keep the lockfile committed or included with deployment uploads so fresh installations reproduce the tested dependency tree.
- The minimatch 3.x lint dependencies are outside the affected range of [CVE-2026-118764](https://github.com/advisories/GHSA-g3hv-75wg-m249), which affects versions 7–10. Do not force minimatch 11 into packages that require the callable 3.x API. The affected TypeScript ESLint dependency now resolves to patched minimatch 11.
- Production headers protect against MIME sniffing and cross-origin framing, restrict base/form/plugin use, limit referrer disclosure, enable HSTS for this host, and prevent API responses being cached or indexed. HSTS does not enable includeSubDomains or preload.
- The CSP deliberately leaves JavaScript sources, PDF workers, Google Maps, YouTube and images unrestricted by source directives to preserve existing integrations. It is not a complete script-level XSS policy. Roll out stricter script policies only after nonce/hash and integration testing.
- Keep hosting/runtime patches current. Configure API abuse and upload/body-size controls at the hosting/edge layer after checking legitimate form traffic and existing upload limits. Do not block all API POST requests.
