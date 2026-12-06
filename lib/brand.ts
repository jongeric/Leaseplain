// Brand and entity data used by the Organization JSON-LD and the /about page.
//
// OWNER TO FILL IN. Only add facts you can stand behind publicly:
// - profiles: full URLs of profiles LeasePlain actually owns. Each must load
//   publicly. Empty strings are skipped. (Checked 2026-12-06: the X handle
//   @leaseplain does not exist, so it was removed from sameAs.)
// - foundingDate: ISO year or date (e.g. "2026"). Left empty: the old schema said
//   "2024", but the leaseplain.com domain was registered on 2026-05-05.
// - founder: leave null until you want a public founder section. Nothing
//   renders on /about and no founder is added to schema while it is null.

export const BRAND_NAME = "LeasePlain";
export const SITE_URL = "https://leaseplain.com";

export const BRAND_PROFILES: Record<string, string> = {
  x: "", // e.g. https://x.com/<handle>
  linkedin: "", // e.g. https://www.linkedin.com/company/<slug>
  crunchbase: "",
  productHunt: "",
  github: "",
};

export const FOUNDING_DATE = "" as string;

export interface Founder {
  name: string;
  role: string; // e.g. "Founder"
  bio: string; // one or two factual sentences: who built it and why
  url?: string; // a public profile you own, used for sameAs
}

export const FOUNDER = null as Founder | null;

/** Regions the product and guides cover. */
export const AREA_SERVED = ["Canada", "United States"];

/** Social handle for twitter:site; empty means no twitter:site tag. */
export const X_HANDLE = "" as string;

export function brandSameAs(): string[] {
  return Object.values(BRAND_PROFILES).filter((u) => /^https:\/\//.test(u));
}
