#!/usr/bin/env node
// Broken internal link check on the built site (run after `npm run build`).
// Every internal <a href> and canonical in .next/server/app/**/*.html must point
// at a built page. Links to redirected or removed URLs show up as failures.
// Usage: node scripts/check-links.mjs [--live]  (--live also fetches each target
// from https://leaseplain.com without following redirects; must return 200).
import fs from "node:fs";
import path from "node:path";

const ROOT = ".next/server/app";
const ORIGIN = "https://leaseplain.com";
const live = process.argv.includes("--live");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith(".html") ? [path.join(dir, e.name)] : []);
}
const files = walk(ROOT);
const route = (f) => { const p = "/" + path.relative(ROOT, f).slice(0, -5).split(path.sep).join("/"); return p === "/index" ? "/" : p; };
const pages = new Map(files.map((f) => [route(f), f]));
for (const p of ["/_not-found", "/_global-error"]) pages.delete(p);

const targets = new Map();
const add = (u, from) => {
  if (u.startsWith(ORIGIN)) u = u.slice(ORIGIN.length) || "/";
  if (!u.startsWith("/") || u.startsWith("//")) return;
  u = u.split("#")[0].split("?")[0].replace(/&amp;/g, "&");
  if (!u) return;
  if (!targets.has(u)) targets.set(u, new Set());
  targets.get(u).add(from);
};
for (const [p, f] of pages) {
  const html = fs.readFileSync(f, "utf8");
  const [head, body = ""] = html.split("</head>");
  for (const m of body.matchAll(/<a[^>]+href="([^"]+)"/g)) add(m[1], p);
  const canon = head.match(/<link rel="canonical" href="([^"]+)"/);
  if (canon) add(canon[1], p);
}
const STATIC_OK = (u) => fs.existsSync(path.join("public", u)); // e.g. /llms.txt, /badges/listed.svg
let failing = 0;
for (const [u, from] of targets) {
  const norm = u.length > 1 ? u.replace(/\/$/, "") : u;
  if (!pages.has(norm) && !STATIC_OK(u)) {
    failing++;
    console.error(`no page for ${u} (linked from ${[...from].slice(0, 3).join(", ")}${from.size > 3 ? ", …" : ""})`);
  }
}
if (live) {
  const list = [...targets.keys()];
  for (let i = 0; i < list.length; i += 10) {
    await Promise.all(list.slice(i, i + 10).map(async (u) => {
      try {
        const r = await fetch(ORIGIN + u, { redirect: "manual", headers: { "user-agent": "LeasePlain-linkcheck" } });
        if (r.status !== 200) { failing++; console.error(`live ${r.status} ${u} ${r.headers.get("location") ?? ""}`); }
      } catch (e) { failing++; console.error(`live error ${u}: ${e.message}`); }
    }));
  }
}
console.log(`check-links: ${pages.size} pages, ${targets.size} internal targets, ${failing} problem(s)`);
process.exit(failing ? 1 : 0);
