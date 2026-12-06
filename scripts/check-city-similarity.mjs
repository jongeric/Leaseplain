// SEO plan P15: flags tenant-lawyer city pages whose body text is too similar.
// Usage: node scripts/check-city-similarity.mjs [maxPct=40]   (run after `npm run build`)
// Similarity = shared 5-word shingles / shingles of the smaller page (containment), on <main> text.
import fs from "node:fs";
import path from "node:path";

const dir = ".next/server/app/tenant-lawyer";
const max = Number(process.argv[2] ?? 40);
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".html"));
const shingles = (html) => {
  const m = html.match(/<main[\s\S]*?<\/main>/);
  const text = (m ? m[0] : html)
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .toLowerCase()
    .replace(/[^a-z0-9à-ÿ' ]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const s = new Set();
  for (let i = 0; i + 5 <= text.length; i++) s.add(text.slice(i, i + 5).join(" "));
  return { s, words: text.length };
};
const pages = files.map((f) => ({ f: path.basename(f, ".html"), ...shingles(fs.readFileSync(path.join(dir, f), "utf8")) }));
let worst = [];
for (let i = 0; i < pages.length; i++)
  for (let j = i + 1; j < pages.length; j++) {
    const a = pages[i], b = pages[j];
    let inter = 0;
    for (const x of a.s) if (b.s.has(x)) inter++;
    const pct = (100 * inter) / Math.min(a.s.size, b.s.size);
    worst.push({ a: a.f, b: b.f, pct });
  }
worst.sort((x, y) => y.pct - x.pct);
const over = worst.filter((w) => w.pct > max);
console.log(`check-city-similarity: ${pages.length} pages, ${worst.length} pairs, ${over.length} over ${max}%`);
for (const w of worst.slice(0, 10)) console.log(`  ${w.pct.toFixed(1)}%  ${w.a} ~ ${w.b}`);
console.log(`  words/page: ${pages.map((p) => `${p.f}=${p.words}`).join(" ")}`);
process.exit(over.length ? 1 : 0);
