#!/usr/bin/env node
// Structured-data hygiene check.
//
// Fails (exit 1) if any page has:
//   - more than one FAQPage
//   - more than one BreadcrumbList
//   - any Product
//   - any <script type="application/ld+json"> whose body fails JSON.parse
//
// Usage:
//   node scripts/check-jsonld.mjs                 # walk built HTML in .next/server/app (run after `npm run build`)
//   node scripts/check-jsonld.mjs --dir <path>    # walk a different directory of .html files
//   node scripts/check-jsonld.mjs --url <base>    # fetch <base>/sitemap.xml and check every URL in it
//                                                 # (e.g. a preview deployment or http://localhost:3000)
//   add --verbose to list every page checked.

import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i === -1 ? undefined : args[i + 1];
};
const verbose = args.includes("--verbose");
const baseUrl = flag("--url");
const dir = flag("--dir") ?? join(process.cwd(), ".next", "server", "app");

const SCRIPT_RE = /<script\b[^>]*type=["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi;

// Recursively collect @type values from a JSON-LD value (handles arrays, @graph, nesting).
function collectTypes(node, out) {
  if (Array.isArray(node)) {
    for (const n of node) collectTypes(n, out);
    return;
  }
  if (!node || typeof node !== "object") return;
  const t = node["@type"];
  if (typeof t === "string") out.push(t);
  else if (Array.isArray(t)) for (const x of t) if (typeof x === "string") out.push(x);
  for (const [k, v] of Object.entries(node)) {
    if (k === "@type") continue;
    if (v && typeof v === "object") collectTypes(v, out);
  }
}

// Only count top-level entities (and @graph members) for FAQPage/BreadcrumbList,
// but flag Product anywhere.
function topLevelEntities(parsed) {
  const roots = Array.isArray(parsed) ? parsed : [parsed];
  const out = [];
  for (const r of roots) {
    if (r && typeof r === "object" && Array.isArray(r["@graph"])) out.push(...r["@graph"]);
    else out.push(r);
  }
  return out;
}

const typesOf = (e) => {
  if (!e || typeof e !== "object") return [];
  const t = e["@type"];
  return typeof t === "string" ? [t] : Array.isArray(t) ? t : [];
};

function checkHtml(html) {
  const problems = [];
  let faq = 0;
  let crumbs = 0;
  let blocks = 0;
  for (const m of html.matchAll(SCRIPT_RE)) {
    blocks++;
    const body = m[1].trim();
    let parsed;
    try {
      parsed = JSON.parse(body);
    } catch (e) {
      problems.push(`invalid JSON-LD (${e.message}): ${body.slice(0, 120)}…`);
      continue;
    }
    for (const e of topLevelEntities(parsed)) {
      const t = typesOf(e);
      if (t.includes("FAQPage")) faq++;
      if (t.includes("BreadcrumbList")) crumbs++;
    }
    const all = [];
    collectTypes(parsed, all);
    if (all.includes("Product")) problems.push("contains Product");
  }
  if (faq > 1) problems.push(`${faq} FAQPage blocks`);
  if (crumbs > 1) problems.push(`${crumbs} BreadcrumbList blocks`);
  return { problems, blocks, faq, crumbs };
}

async function* walk(d) {
  let entries;
  try {
    entries = await readdir(d, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    const p = join(d, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.isFile() && e.name.endsWith(".html")) yield p;
  }
}

async function pagesFromDir() {
  const pages = [];
  for await (const file of walk(dir)) {
    let route = "/" + relative(dir, file).split(sep).join("/").replace(/\.html$/, "");
    route = route.replace(/\/index$/, "") || "/";
    if (route === "/_not-found" || route === "/_global-error" || route.startsWith("/_")) continue;
    pages.push({ id: route, load: () => readFile(file, "utf8") });
  }
  return pages;
}

async function pagesFromSitemap() {
  const base = baseUrl.replace(/\/$/, "");
  const res = await fetch(`${base}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap fetch failed: ${res.status}`);
  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1]);
  return urls.map((u) => {
    // Rewrite production origin to the preview origin so a preview can be checked.
    const path = new URL(u).pathname;
    const target = base + path;
    return {
      id: path,
      load: async () => {
        const r = await fetch(target, { redirect: "follow" });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.text();
      },
    };
  });
}

const pages = baseUrl ? await pagesFromSitemap() : await pagesFromDir();
if (pages.length === 0) {
  console.error(`check-jsonld: no pages found${baseUrl ? ` in ${baseUrl}/sitemap.xml` : ` under ${dir} (run \`npm run build\` first)`}`);
  process.exit(1);
}

let failed = 0;
let checked = 0;
const CONCURRENCY = baseUrl ? 8 : 32;
let idx = 0;
async function worker() {
  while (idx < pages.length) {
    const page = pages[idx++];
    let html;
    try {
      html = await page.load();
    } catch (e) {
      failed++;
      console.error(`FAIL ${page.id}: ${e.message}`);
      continue;
    }
    checked++;
    const r = checkHtml(html);
    if (r.problems.length) {
      failed++;
      console.error(`FAIL ${page.id}: ${r.problems.join("; ")}`);
    } else if (verbose) {
      console.log(`ok   ${page.id} (blocks=${r.blocks} FAQPage=${r.faq} BreadcrumbList=${r.crumbs})`);
    }
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

console.log(`check-jsonld: ${checked} page(s) checked, ${failed} failing`);
process.exit(failed ? 1 : 0);
