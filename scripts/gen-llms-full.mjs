// Generates public/llms-full.txt — the complete machine-readable index of
// every indexable LeasePlain page from the built sitemap, grouped by section.
// Run after `npm run build`:
//   node scripts/gen-llms-full.mjs
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const BASE = "https://leaseplain.com";
const SITEMAP = ".next/server/app/sitemap.xml.body";

if (!existsSync(SITEMAP)) {
  console.error(`gen-llms-full: ${SITEMAP} not found; run npm run build first`);
  process.exit(1);
}

const sitemapXml = readFileSync(SITEMAP, "utf8");
const urls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].trim())
  .map((u) => (u.length > BASE.length + 1 ? u.replace(/\/$/, "") : u));

const uniqueUrls = [...new Set(urls)];

function extractTitle(path) {
  const htmlPath = ".next/server/app" + (path === "/" ? "/index" : path) + ".html";
  if (!existsSync(htmlPath)) return path;
  const html = readFileSync(htmlPath, "utf8");
  const m = html.match(/<title>([^<]+)<\/title>/);
  if (!m) return path;
  return m[1]
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s*\|\s*LeasePlain$/i, "")
    .trim();
}

const SECTION_RULES = [
  {
    name: "Lease Analysis & Product",
    match: (p) =>
      ["/", "/upload", "/lease-analyzer", "/how-it-works", "/pricing", "/example-report", "/widgets", "/partners"].includes(p) ||
      p.startsWith("/lease-review"),
  },
  {
    name: "Tenant Rights — Canada (Provinces & Cities)",
    match: (p) =>
      p === "/locations" ||
      p === "/canadian-lease-laws" ||
      p === "/renting-in-canada" ||
      p.startsWith("/canada"),
  },
  {
    name: "Tenant Rights — United States (States & Cities)",
    match: (p) => p.startsWith("/united-states"),
  },
  {
    name: "Comparison Data Tables & Rent History",
    match: (p) =>
      [
        "/security-deposit-limits-canada",
        "/rent-increase-rules-canada",
        "/eviction-notice-periods-canada",
        "/average-rent-by-city-canada",
        "/landlord-entry-rules-canada",
        "/breaking-a-lease-canada",
        "/pet-rules-by-province-canada",
        "/ontario-rent-increase-history",
        "/bc-rent-increase-history",
      ].includes(p),
  },
  {
    name: "Tenant Rights Topic Guides",
    match: (p) => p.startsWith("/tenant-rights"),
  },
  {
    name: "Lease Clause Guides",
    match: (p) => p === "/lease-clauses" || p.startsWith("/lease-clause/"),
  },
  {
    name: "Free Tools & Calculators",
    match: (p) => p.startsWith("/tools"),
  },
  {
    name: "Ontario LTB Forms & Fees",
    match: (p) => p.startsWith("/ltb-forms") || p === "/ltb-fees-timeline",
  },
  {
    name: "Tenant Lawyers & Legal Help Directories",
    match: (p) =>
      p.startsWith("/tenant-lawyer") ||
      p.startsWith("/tenant-legal-help") ||
      p === "/for-lawyers" ||
      p === "/for-attorneys",
  },
  {
    name: "Letter Templates & Checklists",
    match: (p) => p.startsWith("/letters") || p.startsWith("/checklists"),
  },
  {
    name: "Quick Answers (Q&A)",
    match: (p) => p.startsWith("/answers"),
  },
  {
    name: "Lease Glossary",
    match: (p) => p.startsWith("/glossary"),
  },
  {
    name: "Guides & Resources",
    match: (p) => p.startsWith("/resources"),
  },
  {
    name: "Blog Guides",
    match: (p) => p.startsWith("/blog"),
  },
  {
    name: "About, Editorial Policy & Reference",
    match: () => true,
  },
];

const buckets = new Map(SECTION_RULES.map((r) => [r.name, []]));

for (const u of uniqueUrls) {
  const path = u.replace(BASE, "") || "/";
  const title = extractTitle(path);
  const sec = SECTION_RULES.find((r) => r.match(path));
  buckets.get(sec.name).push({ url: u, path, title });
}

const out = [];
out.push(`# LeasePlain — Complete Index

> LeasePlain is a free AI-powered lease analysis tool and plain-English tenant-rights library for residential renters in Canada and the United States. This file lists all ${uniqueUrls.length} indexable pages from the LeasePlain sitemap, grouped by section, for AI agents and crawlers. For a concise curated overview, see https://leaseplain.com/llms.txt. All content is general educational information, not legal advice.`);

for (const [name, items] of buckets.entries()) {
  if (!items.length) continue;
  items.sort((a, b) => a.path.localeCompare(b.path));
  const lines = items.map((it) => `- [${it.title}](${it.url})`);
  out.push(`## ${name} (${items.length})\n${lines.join("\n")}`);
}

const content = out.join("\n\n") + "\n";
writeFileSync("public/llms-full.txt", content, "utf8");
console.log(`wrote public/llms-full.txt (${uniqueUrls.length} URLs, ${Buffer.byteLength(content)} bytes)`);
