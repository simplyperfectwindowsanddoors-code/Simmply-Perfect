/** Read-only validation of the built application. Never submits forms or sends email. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = new URL(process.argv[2] || "http://127.0.0.1:3100");
const production = "https://simmplyperfect.com";
const walk = directory => fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
  const file = path.join(directory, entry.name);
  return entry.isDirectory() ? walk(file) : [file];
});
const routes = walk(path.join(root, "app")).filter(file => /\/page\.tsx$/.test(file)).map(file =>
  path.relative(path.join(root, "app"), file).replace(/\/page\.tsx$|^page\.tsx$/, "").replace(/^/, "/")
).sort();
const decode = value => value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(([, key, a, b]) => [key, decode(a ?? b)]));
const request = pathname => fetch(new URL(pathname, base), { signal: AbortSignal.timeout(30000) });
const expectedCsp = ["base-uri 'self'", "object-src 'none'", "frame-ancestors 'self'", "form-action 'self'"];
function security(response, label) {
  assert.equal(response.headers.get("x-content-type-options"), "nosniff", `${label}: MIME protection`);
  assert.equal(response.headers.get("x-frame-options"), "SAMEORIGIN", `${label}: frame protection`);
  assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin", `${label}: referrer policy`);
  assert.match(response.headers.get("permissions-policy") || "", /geolocation=\(self\)/, `${label}: booking location access`);
  for (const directive of expectedCsp) assert.ok((response.headers.get("content-security-policy") || "").includes(directive), `${label}: ${directive}`);
  assert.match(response.headers.get("strict-transport-security") || "", /max-age=31536000/, `${label}: HTTPS policy`);
  assert.equal(response.headers.get("x-powered-by"), null, `${label}: framework disclosure`);
}
const indexable = [], titles = new Set(), descriptions = new Set();
for (const route of routes) {
  const response = await request(route);
  assert.equal(response.status, 200, route);
  security(response, route);
  assert.equal(response.headers.get("x-robots-tag"), null, `${route}: unexpected indexing restriction`);
  const html = await response.text();
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "");
  const metadata = [...html.matchAll(/<meta\b[^>]*>/gi)].map(match => attributes(match[0]));
  const description = metadata.find(item => item.name === "description")?.content;
  const canonical = [...html.matchAll(/<link\b[^>]*>/gi)].map(match => attributes(match[0])).filter(item => item.rel === "canonical");
  assert.ok(title.length > 5 && !titles.has(title), `${route}: missing/duplicate title`);
  assert.ok(description?.length > 20 && !descriptions.has(description), `${route}: missing/duplicate description`);
  titles.add(title); descriptions.add(description);
  assert.equal(canonical.length, 1, `${route}: canonical count`);
  const url = new URL(route, production).href;
  assert.equal(new URL(canonical[0].href).href, url, `${route}: canonical URL`);
  const socialUrl = metadata.find(item => item.property === "og:url")?.content;
  assert.ok(socialUrl, `${route}: missing social URL`);
  assert.equal(new URL(socialUrl).href, url, `${route}: social URL`);
  assert.ok(metadata.some(item => item.property === "og:image"), `${route}: social image`);
  assert.ok(metadata.some(item => item.name === "twitter:card"), `${route}: Twitter metadata`);
  const robots = metadata.find(item => item.name === "robots")?.content || "";
  if (/noindex/.test(robots)) {
    assert.equal(route, "/book-service", "Unexpected public page excluded from indexing");
    continue;
  }
  indexable.push(url);
  assert.equal((html.match(/<h1\b/gi) || []).length, 1, `${route}: primary heading`);
  const graph = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(match => attributes(match[1]).type === "application/ld+json")
    .flatMap(match => { const json = JSON.parse(match[2]); return json["@graph"] || [json]; });
  assert.ok(graph.some(node => node["@type"] === "Organization"), `${route}: organization graph`);
  assert.ok(graph.some(node => node["@type"] === "WebPage" && node.url === url), `${route}: page graph`);
  if (route !== "/") {
    const breadcrumb = graph.find(node => node["@type"] === "BreadcrumbList");
    assert.deepEqual(breadcrumb?.itemListElement.map(item => [item.position, item.item]), [[1, production + "/"], [2, url]], `${route}: breadcrumb hierarchy`);
  }
  console.log(`PASS ${route}: headers, metadata, canonical, headings and JSON-LD`);
}
const robotsResponse = await request("/robots.txt");
assert.equal(robotsResponse.status, 200);
const robots = await robotsResponse.text();
assert.match(robots, /Allow: \/(?:\r?\n|$)/);
assert.match(robots, /Disallow: \/api\//);
assert.ok(!/^Disallow:\s*\/\s*$/m.test(robots), "Root crawling blocked");
assert.ok(robots.includes(`${production}/sitemap.xml`));
const sitemapResponse = await request("/sitemap.xml");
assert.equal(sitemapResponse.status, 200);
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, value]) => new URL(decode(value)).href);
assert.deepEqual(urls.sort(), indexable.sort(), "Sitemap must match indexable public pages exactly");
for (const file of walk(path.join(root, "app/api")).filter(file => file.endsWith("/route.ts"))) {
  const route = "/api/" + path.relative(path.join(root, "app/api"), file).replace(/\/route.ts$/, "");
  const response = await request(route); // GET only: no mail, payment, or data mutation.
  assert.equal(response.status, 405, `${route}: POST-only route`);
  security(response, route);
  assert.match(response.headers.get("cache-control") || "", /no-store/, `${route}: no private caching`);
  assert.match(response.headers.get("x-robots-tag") || "", /noindex/, `${route}: no indexing`);
}
const discovery = await request("/llms.txt");
assert.equal(discovery.status, 200);
const discoveryText = await discovery.text();
const discoveryLinks = [...discoveryText.matchAll(/\[[^\]]+\]\((https?:\/\/[^)]+)\)/g)]
  .map(([, url]) => new URL(url).href);
assert.ok(discoveryLinks.includes(`${production}/hardwares`));
assert.deepEqual([...new Set(discoveryLinks)].sort(), indexable.sort(), "llms.txt must link to the indexable pages using Markdown links");
const pdfVersion = JSON.parse(fs.readFileSync(path.join(root, "node_modules/pdfjs-dist/package.json"), "utf8")).version;
for (const [file, mime] of [
  ["/videos/simmply-perfect-hero-clear.mp4", /^video\/mp4/],
  ["/catalogs/hardwares/Simmply-Perfect-UPVC-Hardwares.pdf", /^application\/pdf/],
  ...["interiors", "metal-works"].flatMap(directory => fs.readdirSync(path.join(root, "public/catalogs", directory))
    .filter(file => file.endsWith(".pdf")).map(file => [`/catalogs/${directory}/${file}`, /^application\/pdf/])),
  [`/vendor/pdfjs/${pdfVersion}/pdf.worker.min.js`, /^(application|text)\/(x-)?javascript\b/],
  [`/vendor/pdfjs/${pdfVersion}/pdf.renderer.min.js`, /^(application|text)\/(x-)?javascript\b/],
]) {
  const response = await fetch(new URL(file, base), { method: "HEAD", signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200, file);
  assert.match(response.headers.get("content-type") || "", mime, `${file}: MIME type with nosniff`);
  if (file.startsWith("/catalogs/interiors/") || file.startsWith("/catalogs/metal-works/")) {
    const range = await fetch(new URL(file, base), { headers: { Range: "bytes=0-4" }, signal: AbortSignal.timeout(30000) });
    assert.equal(range.status, 206, `${file}: byte-range support for on-demand PDF pages`);
    assert.equal(await range.text(), "%PDF-", `${file}: valid PDF header`);
  }
}
console.log(`PASS ${routes.length} pages, ${indexable.length} sitemap entries, robots, API policies and media/PDF assets`);
