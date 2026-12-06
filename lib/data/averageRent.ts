// Average asking rent snapshot for /average-rent-by-city-canada.
// Monthly refresh (see docs/data-refresh.md): copy the latest Rentals.ca
// National Rent Report figures (all property types), then update every field
// below together, plus the sitemap lastmod for /average-rent-by-city-canada.
// Never estimate or interpolate a figure: if a city is missing from the
// report, drop it from CITIES.

export const AVERAGE_RENT_SOURCE = {
  name: "Rentals.ca National Rent Report",
  edition: "November 2026",
  published: "2026-11-05",
  url: "https://rentals.ca/national-rent-report",
};

/** Data month the report covers (shown on the page). */
export const SNAPSHOT = "October 2026";
/** Month this page was last refreshed (shown in the title). */
export const UPDATED = "December 2026";
/** ISO month of the data, used in Dataset.temporalCoverage. */
export const TEMPORAL_COVERAGE = "2026-10";

export const NATIONAL_1BR = 1755;
export const NATIONAL_2BR = 2138;

// Approximate average ASKING rent for a one-bedroom (all property types),
// rounded to the nearest $10, listed from most to least expensive.
export const CITIES: Array<{ city: string; prov: string; href?: string; oneBed: number }> = [
  { city: "Vancouver", prov: "BC", href: "/canada/british-columbia/vancouver", oneBed: 2380 },
  { city: "Toronto", prov: "ON", href: "/canada/ontario/toronto", oneBed: 2230 },
  { city: "Halifax", prov: "NS", oneBed: 2060 },
  { city: "Ottawa", prov: "ON", href: "/canada/ontario/ottawa", oneBed: 1960 },
  { city: "Montreal", prov: "QC", href: "/canada/quebec/montreal", oneBed: 1720 },
  { city: "Calgary", prov: "AB", href: "/canada/alberta/calgary", oneBed: 1500 },
  { city: "Winnipeg", prov: "MB", oneBed: 1420 },
  { city: "Edmonton", prov: "AB", href: "/canada/alberta/edmonton", oneBed: 1270 },
];
