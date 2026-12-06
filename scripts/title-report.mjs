#!/usr/bin/env node
// Title-length report.
//
// Lists every route whose final <title> (including the " | LeasePlain" suffix)
// is longer than the limit (default 65 characters).
//
// Usage:
//   node scripts/title-report.mjs                 # walk built HTML in .next/server/app (run after `npm run build`)
//   node scripts/title-report.mjs --dir <path>    # walk a different directory of .html files
//   node scripts/title-report.mjs --url <base>    # fetch <base>/sitemap.xml and check every URL in it
//   node scripts/title-report.mjs --max 60        # change the limit
//   add --all to print every title, --json for machine-readable output,
//   --fail to exit 1 when any title is over the limit.

import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i === -1 ? undefined : args[i + 1];
};
const max = Number(flag("--max") ?? 65);
const showAll = args.includes("--all");
const asJson = args.includes("--json");
const failOnLong = args.includes("--fail");
const baseUrl = flag("--url");
const dir = flag("--dir") ?? join(process.cwd(), ".next", "server", "app");

const TITLE_RE = /<title\b[^>]*>([\s\S]*?)<\/title>/i;
const ROBOTS_RE = /<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i;

function decode(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .trim();
}

function extract(html) {
  const m = html.match(TITLE_RE);
  const robots = html.match(ROBOTS_RE)?.[1] ?? "";
  return { title: m ? decode(m[1]) : null, noindex: /noindex/i.test(robots) };
}

async function walk(d) {
  const out = [];
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}

function routeFromFile(file) {
  let r = "/" + relative(dir, file).split(sep).join("/").replace(/\.html$/, "");
  if (r === "/index") r = "/";
  return r;
}

async function fromDir() {
  const files = await walk(dir);
  const rows = [];
  for (const f of files) {
    const route = routeFromFile(f);
    if (route === "/_not-found" || route.startsWith("/_global-error")) continue;
    rows.push({ route, ...extract(await readFile(f, "utf8")) });
  }
  return rows;
}

async function fromUrl() {
  const base = baseUrl.replace(/\/$/, "");
  const xml = await (await fetch(`${base}/sitemap.xml`)).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const rows = [];
  for (const u of urls) {
    const path = new URL(u).pathname;
    try {
      const res = await fetch(`${base}${path}`);
      rows.push({ route: path, ...extract(await res.text()) });
    } catch (err) {
      rows.push({ route: path, title: null, noindex: false, error: String(err) });
    }
  }
  return rows;
}

const rows = (baseUrl ? await fromUrl() : await fromDir()).sort((a, b) =>
  a.route.localeCompare(b.route),
);
const withLen = rows.map((r) => ({ ...r, length: r.title ? [...r.title].length : 0 }));
const long = withLen.filter((r) => r.length > max);
const missing = withLen.filter((r) => !r.title);
const list = showAll ? withLen : long;

if (asJson) {
  console.log(JSON.stringify({ max, total: withLen.length, over: long.length, routes: list }, null, 2));
} else {
  for (const r of list.sort((a, b) => b.length - a.length)) {
    console.log(`${String(r.length).padStart(3)}  ${r.route}${r.noindex ? " [noindex]" : ""}\n     ${r.title ?? "(no title)"}`);
  }
  if (missing.length) console.log(`\nRoutes with no <title>: ${missing.map((r) => r.route).join(", ")}`);
  console.log(`\n${long.length} of ${withLen.length} titles exceed ${max} characters (suffix included).`);
}

if (failOnLong && long.length) process.exit(1);
