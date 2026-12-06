#!/usr/bin/env node
// IndexNow submitter (SEO plan P19). See docs/indexnow.md.
//
// Default: compares the live sitemap with the state saved by the previous run
// and submits only new URLs or URLs whose <lastmod> changed. With no previous
// state it submits only URLs whose lastmod is within BOOTSTRAP_DAYS.
//
// Usage:
//   node scripts/indexnow.mjs                 # changed URLs only
//   node scripts/indexnow.mjs --dry-run       # print what would be sent
//   node scripts/indexnow.mjs --urls "https://leaseplain.com/a,https://leaseplain.com/b"
//   node scripts/indexnow.mjs --all           # every sitemap URL (use sparingly)
//
// Never exits non-zero: IndexNow problems must not fail a deploy.

import fs from "node:fs";
import path from "node:path";

const HOST = "leaseplain.com";
const ORIGIN = `https://${HOST}`;
const KEY = "b52c484d16c8a6ef36866a18ad55a834"; // public by design; served at /b52c484d16c8a6ef36866a18ad55a834.txt
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_PER_REQUEST = 10000;
const BOOTSTRAP_DAYS = 3;
const STATE_FILE = process.env.INDEXNOW_STATE || ".indexnow-state/sitemap.json";

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const val = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : undefined; };
const dryRun = has("--dry-run");

const log = (...m) => console.log("[indexnow]", ...m);

async function fetchText(url) {
  const res = await fetch(url, { headers: { "user-agent": "LeasePlain-IndexNow/1.0" } });
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  return res.text();
}

function parseSitemap(xml) {
  const out = {};
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = m[1].match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1];
    const lastmod = m[1].match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/)?.[1] ?? "";
    if (loc) out[loc] = lastmod;
  }
  return out;
}

const onHost = (u) => { try { return new URL(u).host === HOST; } catch { return false; } };

async function main() {
  // The key file must be live before submitting, or IndexNow rejects the key.
  const keyBody = (await fetchText(KEY_LOCATION)).trim();
  if (keyBody !== KEY) { log("key file not live yet; skipping"); return; }

  const current = parseSitemap(await fetchText(`${ORIGIN}/sitemap.xml`));
  let urls;
  const manual = val("--urls") ?? process.env.INDEXNOW_URLS;
  if (manual && manual.trim()) {
    urls = manual.split(/[\s,]+/).filter(Boolean);
  } else if (has("--all")) {
    urls = Object.keys(current);
  } else {
    let previous = null;
    try { previous = JSON.parse(fs.readFileSync(STATE_FILE, "utf8")); } catch { /* first run */ }
    if (previous) {
      urls = Object.entries(current).filter(([u, lm]) => previous[u] !== lm).map(([u]) => u);
    } else {
      const cutoff = Date.now() - BOOTSTRAP_DAYS * 864e5;
      urls = Object.entries(current).filter(([, lm]) => lm && Date.parse(lm) >= cutoff).map(([u]) => u);
      log(`no previous state; bootstrap with lastmod in the last ${BOOTSTRAP_DAYS} days`);
    }
  }
  urls = [...new Set(urls)].filter(onHost);

  if (!dryRun) {
    fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
    fs.writeFileSync(STATE_FILE, JSON.stringify(current));
  }
  if (!urls.length) { log("no changed URLs; nothing to submit"); return; }
  log(`${urls.length} URL(s) to submit`);
  if (dryRun) { urls.forEach((u) => console.log(u)); return; }

  for (let i = 0; i < urls.length; i += MAX_PER_REQUEST) {
    const urlList = urls.slice(i, i + MAX_PER_REQUEST);
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
    });
    log(`submitted ${urlList.length} -> HTTP ${res.status}`);
  }
}

main().catch((e) => { log("error (ignored):", e.message); }).finally(() => process.exit(0));
