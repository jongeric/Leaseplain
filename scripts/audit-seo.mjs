#!/usr/bin/env node
// SEO audit of the built site (run after `npm run build`).
// For every URL in the built sitemap it reports:
//   - missing or duplicate meta descriptions
//   - pages with a visible FAQ section but no FAQPage JSON-LD
//   - visible breadcrumb nav without BreadcrumbList JSON-LD (or the reverse)
//   - more than one FAQPage / BreadcrumbList
// Usage: node scripts/audit-seo.mjs [--json out.json] [--strict]
// --strict exits 1 on missing or duplicate descriptions or duplicate schema.
import fs from "node:fs";
import path from "node:path";

const APP = ".next/server/app";
const ORIGIN = "https://leaseplain.com";
const args = process.argv.slice(2);
const jsonOut = args.includes("--json") ? args[args.indexOf("--json") + 1] : null;
const strict = args.includes("--strict");

const sitemap = fs.readFileSync(path.join(APP, "sitemap.xml.body"), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
function fileFor(u) {
  const p = new URL(u).pathname.replace(/\/$/, "");
  const f = path.join(APP, p === "" ? "index.html" : `${p}.html`);
  return fs.existsSync(f) ? f : null;
}

const pages = [];
for (const u of urls) {
  const f = fileFor(u);
  if (!f) { pages.push({ url: u, missingHtml: true }); continue; }
  const html = fs.readFileSync(f, "utf8");
  const head = html.split("</head>")[0];
  const desc = head.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("\n");
  const count = (t) => (ld.match(new RegExp(`"@type":"${t}"`, "g")) || []).length;
  const body = html.split("<body")[1] || "";
  pages.push({
    url: u,
    description: desc ? decode(desc) : null,
    faqPage: count("FAQPage"),
    breadcrumbList: count("BreadcrumbList"),
    visibleFaq: /<h2[^>]*>[^<]*(Frequently Asked Questions|FAQ)[^<]*<\/h2>/i.test(body),
    visibleBreadcrumb: /aria-label="Breadcrumb"/.test(body),
    noindex: /<meta name="robots" content="[^"]*noindex/.test(head),
  });
}

const byDesc = new Map();
for (const p of pages) if (p.description) byDesc.set(p.description, [...(byDesc.get(p.description) || []), p.url]);
const dupes = [...byDesc.entries()].filter(([, v]) => v.length > 1);
const missingDesc = pages.filter((p) => !p.missingHtml && !p.description).map((p) => p.url);
const faqGap = pages.filter((p) => p.visibleFaq && p.faqPage === 0).map((p) => p.url);
const crumbGap = pages.filter((p) => p.visibleBreadcrumb && p.breadcrumbList === 0).map((p) => p.url);
const crumbNoNav = pages.filter((p) => !p.visibleBreadcrumb && p.breadcrumbList > 0).map((p) => p.url);
const noCrumb = pages.filter((p) => !p.missingHtml && !p.visibleBreadcrumb && p.breadcrumbList === 0 && new URL(p.url).pathname !== "/").map((p) => p.url);
const multi = pages.filter((p) => p.faqPage > 1 || p.breadcrumbList > 1).map((p) => p.url);

const report = { pages: pages.length, missingHtml: pages.filter((p) => p.missingHtml).map((p) => p.url), missingDesc, duplicateDesc: dupes.map(([d, v]) => ({ description: d, urls: v })), faqVisibleNoSchema: faqGap, breadcrumbNavNoSchema: crumbGap, breadcrumbSchemaNoNav: crumbNoNav, noBreadcrumbAtAll: noCrumb, multipleSchema: multi };
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(report, null, 2));
const line = (k, v) => console.log(`${k}: ${Array.isArray(v) ? v.length : v}`);
for (const [k, v] of Object.entries(report)) line(k, v);
for (const d of report.duplicateDesc) console.log(`  dup (${d.urls.length}): ${d.urls.join(", ")}`);
for (const u of missingDesc) console.log(`  no description: ${u}`);
process.exit(strict && (missingDesc.length || dupes.length || multi.length) ? 1 : 0);
