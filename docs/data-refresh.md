# Data refresh checklist

Time-sensitive figures live in data modules so each refresh is one edit. Only use
official or named primary sources. Never estimate, interpolate or carry a figure
forward without re-checking it. If a figure can't be verified, remove it.

After any refresh:
1. Bump the page's `dateModified` / `modifiedTime` and its `ReviewedByline`.
2. Bump the page's lastmod in `app/sitemap.ts`.
3. Run `npm run build` and `npm run check:jsonld`.

## Monthly

| Page | Data file | Source | What to update |
|---|---|---|---|
| /average-rent-by-city-canada | `lib/data/averageRent.ts` | Rentals.ca National Rent Report (https://rentals.ca/national-rent-report), published early each month | `AVERAGE_RENT_SOURCE` (edition and publish date), `SNAPSHOT` (data month), `UPDATED`, `TEMPORAL_COVERAGE`, `NATIONAL_1BR`, `NATIONAL_2BR`, every `CITIES` figure |

## Quarterly, and whenever Tribunals Ontario announces a change

| Page | Data file | Source | What to update |
|---|---|---|---|
| /ltb-fees-timeline | `lib/data/ltbFees.ts` | https://tribunalsontario.ca/ltb/forms-filing-and-fees/ | Every fee, `FEES_CHECKED`, `FEES_CHECKED_ISO` |
| /blog/ltb-wait-times-2026 | page copy | Tribunals Ontario annual reports and LTB news | The page is deliberately qualitative. Only add a number if it is quoted from an official report, with the report named and linked. |

LTB fees also appear in page copy on: /canada/ontario, /canada/ontario/brampton,
/tenant-rights/ontario, /tenant-rights/canada, /tenant-rights/repairs-maintenance,
/blog/how-to-fight-an-illegal-eviction-ontario and `lib/lawyerCities.ts`
(`TRIBUNAL_INFO`). Search for `$53`, `$48`, `$186` and `$201` when fees change.

## Yearly

| Item | When | Source | Where |
|---|---|---|---|
| Ontario rent increase guideline | Announced around June; Gazette notice follows | https://www.ontario.ca/page/residential-rent-increases | New `/blog/ontario-rent-increase-<year>-guideline` post; `app/ontario-rent-increase-history`; `lib/answers.ts`; `lib/blogPosts.ts`; rent increase calculators |
| PEI, Manitoba, BC and other provincial guidelines | Each province's announcement | Official provincial pages (see `lib/pageSources.ts`) | `lib/rentIncreaseDeepDive.ts`, `app/rent-increase-rules-canada`, history pages |
| Nova Scotia rent cap | Before it expires on Dec 31, 2027 | novascotia.ca | `lib/rentIncreaseDeepDive.ts` |
| Other tribunal fees | Yearly | Official tribunal pages | `lib/lawyerCities.ts` (`TRIBUNAL_INFO`), `app/tenant-rights/canada` |
