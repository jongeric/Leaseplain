#!/usr/bin/env node
// SEO plan P20: keeps public/llms.txt and public/llms-full.txt in step with the
// sitemap. Run after `npm run build`. Fails if either file lists a leaseplain.com
// URL that is not in the built sitemap (removed, redirected or noindex pages),
// or if llms.txt grows past 10 KB.
import fs from "node:fs";

const SITEMAP = ".next/server/app/sitemap.xml.body";
const FILES = ["public/llms.txt", "public/llms-full.txt"];
const ALLOW = new Set(["https://leaseplain.com/llms.txt", "https://leaseplain.com/llms-full.txt"]);
const norm = (u) => (u.length > "https://leaseplain.com/".length ? u.replace(/\/$/, "") : u);

if (!fs.existsSync(SITEMAP)) {
  console.error(`check-llms: ${SITEMAP} not found; run npm run build first`);
  process.exit(1);
}
const sitemap = new Set([...fs.readFileSync(SITEMAP, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => norm(m[1])));

let failing = 0;
for (const f of FILES) {
  const text = fs.readFileSync(f, "utf8");
  const urls = new Set([...text.matchAll(/https:\/\/leaseplain\.com[^\s)\]>"']*/g)].map((m) => norm(m[0].replace(/[.,]+$/, ""))));
  const missing = [...urls].filter((u) => !ALLOW.has(u) && !sitemap.has(u));
  if (missing.length) {
    failing += missing.length;
    console.error(`${f}: ${missing.length} URL(s) not in sitemap:\n  ${missing.join("\n  ")}`);
  }
  console.log(`${f}: ${urls.size} URLs, ${Buffer.byteLength(text)} bytes`);
}
const size = Buffer.byteLength(fs.readFileSync("public/llms.txt"));
if (size > 10240) { failing++; console.error(`public/llms.txt is ${size} bytes (limit 10240)`); }
console.log(`check-llms: ${failing ? failing + " problem(s)" : "ok"}`);
process.exit(failing ? 1 : 0);
