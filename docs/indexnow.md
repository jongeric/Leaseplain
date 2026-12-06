# IndexNow

IndexNow tells Bing, Yandex, Seznam, Naver and other participating engines that a
URL changed, so they recrawl it quickly. Bing's index also feeds ChatGPT search,
Copilot, DuckDuckGo, Yahoo and Ecosia.

## Pieces

- **Key file:** `public/b52c484d16c8a6ef36866a18ad55a834.txt`, served at
  https://leaseplain.com/b52c484d16c8a6ef36866a18ad55a834.txt. The key is public by
  design. It only proves we control the host.
- **Script:** `scripts/indexnow.mjs`. It reads the live `sitemap.xml` and compares
  each URL's `<lastmod>` with the state saved by the previous run. It submits only
  new URLs or URLs whose lastmod changed, up to 10,000 per request, to
  https://api.indexnow.org/indexnow. The first run has no saved state, so it only
  submits URLs with a lastmod in the last 3 days. It always exits 0.
- **Workflow:** `.github/workflows/indexnow.yml` runs after each successful
  "Deploy to Cloudflare Workers" run. It keeps the sitemap state in the Actions
  cache. It uses no secrets and doesn't touch `deploy.yml`. Because it's
  `continue-on-error`, it can never fail a deploy.

## Getting a page resubmitted

A page is only submitted when its lastmod in `app/sitemap.ts` changes. Bump the
lastmod whenever a page's content really changes. Don't bump it otherwise, or the
engines will learn to ignore our signals.

## Manual runs

- Actions → IndexNow → Run workflow. Leave `urls` blank for changed URLs only, or
  give a comma-separated list.
- Locally: `node scripts/indexnow.mjs --dry-run` shows what would be sent.
  `--urls "<url>,<url>"` submits specific URLs. Use `--all` sparingly.

## Crawler Hints

Cloudflare Crawler Hints sends IndexNow automatically. Turning it on is a
dashboard-only step (Caching → Configuration → Crawler Hints). If it's turned on,
this workflow and script can be removed. Keep the key file until then.

## Checking it works

- Look at the workflow log for `submitted N -> HTTP 200` or `202`. A 202 means
  the key is still being validated.
- In Bing Webmaster Tools → IndexNow you can see the submitted URLs.
