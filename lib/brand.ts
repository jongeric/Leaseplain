// Brand and entity data used by the Organization JSON-LD and the /about page.
//
// OWNER TO FILL IN. Only add facts you can stand behind publicly:
// - profiles: full URLs of profiles LeasePlain actually owns (BRAND_PROFILE_LIST
//   below). They feed Organization sameAs on every page and on /about.
// - foundingDate: ISO year or date (e.g. "2026"). Left empty: the old schema said
//   "2024", but the leaseplain.com domain was registered on 2026-05-05.
// - founder: leave null until you want a public founder section. Nothing
//   renders on /about and no founder is added to schema while it is null.

export const BRAND_NAME = "LeasePlain";
export const SITE_URL = "https://leaseplain.com";

export interface BrandProfile {
  /** Display name of the platform. */
  label: string;
  /** Full public profile URL. */
  url: string;
  /** Primary profiles are also linked from the site footer. */
  primary: boolean;
}

// Official LeasePlain profiles, verified Dec 26, 2026. Pinterest and private
// Dribbble are intentionally excluded. X (@LeasePlain) is intentionally left
// out: the account exists but is an empty shell (default avatar, no bio, no
// website link, 0 posts), so it is not treated as a live branded profile.
export const BRAND_PROFILE_LIST: BrandProfile[] = [
  { label: "LinkedIn", url: "https://www.linkedin.com/company/leaseplain/", primary: true },
  { label: "YouTube", url: "https://www.youtube.com/@leaseplain", primary: true },
  { label: "Instagram", url: "https://www.instagram.com/leaseplainapp/", primary: true },
  { label: "Facebook", url: "https://www.facebook.com/profile.php?id=61597913405129", primary: true },
  { label: "Threads", url: "https://www.threads.com/@leaseplainapp", primary: true },
  { label: "Reddit", url: "https://www.reddit.com/user/leaseplain/", primary: true },
  { label: "Bluesky", url: "https://bsky.app/profile/leaseplain.bsky.social", primary: true },
  { label: "Mastodon", url: "https://mastodon.social/@leaseplain", primary: false },
  { label: "Substack", url: "https://substack.com/@leaseplain", primary: false },
  { label: "Medium", url: "https://medium.com/@leaseplain", primary: false },
  { label: "Tumblr", url: "https://www.tumblr.com/leaseplain", primary: false },
  { label: "DEV", url: "https://dev.to/leaseplain", primary: false },
  { label: "Flickr", url: "https://www.flickr.com/photos/leaseplain/", primary: false },
  { label: "Minds", url: "https://www.minds.com/leaseplain", primary: false },
];

/** Profiles linked from the site footer. */
export const FOOTER_SOCIAL_PROFILES: BrandProfile[] = BRAND_PROFILE_LIST.filter((p) => p.primary);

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
  return BRAND_PROFILE_LIST.map((p) => p.url).filter((u) => /^https:\/\//.test(u));
}
