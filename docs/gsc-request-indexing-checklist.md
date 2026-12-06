# GSC Request Indexing Checklist

A priority-ordered checklist for requesting indexing in Google Search Console
after a content push. GSC caps manual **Request Indexing** at ~10–12 URLs per
day, so this is split into three days.

## How to use

1. Go to [search.google.com/search-console](https://search.google.com/search-console) → select the **leaseplain.com** property.
2. (First, once) **Sitemaps** → resubmit `sitemap.xml` so Google re-reads all URLs.
3. For each URL below: paste it into the **URL Inspection** bar at the top →
   wait for the check → click **Request Indexing**.
4. If it says "URL is available to Google" already, you can still request a
   re-crawl to pick up new on-page changes (e.g. the Key Takeaways boxes).
5. If you hit the daily cap, it resets in 24h — continue the next day.

> Do **Day 1 first** — the seasonal posts lose value as winter passes.
> You don't need to request every page; the sitemap resubmit handles discovery
> for the rest. Request Indexing just jumps the queue for priorities.

---

## Day 1 — freshest + highest demand

- [ ] https://leaseplain.com/blog/can-you-be-evicted-in-winter-canada
- [ ] https://leaseplain.com/blog/cant-pay-rent-this-winter-canada
- [ ] https://leaseplain.com/blog/no-heat-tenant-rights-by-us-state
- [ ] https://leaseplain.com/blog/snow-removal-responsibility-canada
- [ ] https://leaseplain.com/blog/security-deposit-return-timeline-by-us-state
- [ ] https://leaseplain.com/blog/holiday-guests-how-long-can-visitors-stay-canada
- [ ] https://leaseplain.com/united-states
- [ ] https://leaseplain.com/united-states/california
- [ ] https://leaseplain.com/united-states/new-york
- [ ] https://leaseplain.com/united-states/texas

## Day 2 — US section depth

The 4 comparison hubs are the strongest AEO assets (tables are heavily cited by
AI answers), plus the remaining state guides and a city page.

- [ ] https://leaseplain.com/united-states/security-deposit-limits-by-state
- [ ] https://leaseplain.com/united-states/rent-control-by-state
- [ ] https://leaseplain.com/united-states/eviction-notice-periods-by-state
- [ ] https://leaseplain.com/united-states/landlord-entry-rules-by-state
- [ ] https://leaseplain.com/united-states/florida
- [ ] https://leaseplain.com/united-states/illinois
- [ ] https://leaseplain.com/united-states/washington
- [ ] https://leaseplain.com/united-states/georgia
- [ ] https://leaseplain.com/united-states/pennsylvania
- [ ] https://leaseplain.com/united-states/california/los-angeles

## Day 3 — top evergreen Canada (highest intent)

- [ ] https://leaseplain.com/blog/n12-eviction-ontario
- [ ] https://leaseplain.com/blog/how-to-break-a-lease-ontario
- [ ] https://leaseplain.com/blog/how-to-fight-an-illegal-eviction-ontario
- [ ] https://leaseplain.com/blog/n4-non-payment-rent-ontario
- [ ] https://leaseplain.com/blog/renoviction-canada-tenant-rights
- [ ] https://leaseplain.com/blog/ontario-rent-increase-2027-guideline
- [ ] https://leaseplain.com/blog/above-guideline-rent-increase-ontario
- [ ] https://leaseplain.com/blog/bad-faith-n12-t5-compensation-ontario
- [ ] https://leaseplain.com/united-states/new-york/new-york-city
- [ ] https://leaseplain.com/united-states/florida/miami

---

## Also outstanding (account-level, not code)

- [ ] **`www` → apex redirect** in Cloudflare — the old GSC coverage report showed
  `www.leaseplain.com` URLs 404ing because `www` doesn't resolve. Set up a redirect
  (or DNS + redirect rule) from `www.leaseplain.com` to `https://leaseplain.com`.

## Reusing this checklist

After any future content push:
1. Resubmit `sitemap.xml`.
2. Swap the URLs above for the newly added/updated pages, newest and
   highest-demand first.
