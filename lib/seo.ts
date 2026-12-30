import type { Metadata } from "next";

export const SITE_URL = "https://leaseplain.com";
export const SITE_NAME = "LeasePlain";
import { X_HANDLE } from "./brand";

// twitter:site is only emitted when a real handle is set in lib/brand.ts.
export const TWITTER_SITE: string | undefined = X_HANDLE ? `@${X_HANDLE.replace(/^@/, "")}` : undefined;

export interface SeoImage {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
}

/**
 * Site-wide fallback share image. app/opengraph-image.png is served at
 * /opengraph-image.png (200). Never point at "/opengraph-image" without the
 * extension; that path 404s.
 */
export const DEFAULT_OG_IMAGE: SeoImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "LeasePlain – Understand Your Lease in Plain English",
};

export interface BuildMetadataOptions
  extends Omit<Metadata, "title" | "description" | "openGraph" | "twitter"> {
  /** Full <title> (and default og:title / twitter:title). */
  title: string;
  description: string;
  /** Path ("/blog/foo") or absolute URL; used for canonical and og:url. */
  path: string;
  /** Share image. Defaults to the site-wide card. */
  image?: string | SeoImage;
  /** Override og:title / twitter:title when it differs from <title>. */
  ogTitle?: string;
  /** Override og:description / twitter:description. */
  ogDescription?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  if (path === "" || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Page metadata with a complete social block. Next.js merges metadata
 * shallowly, so a page-level `openGraph`/`twitter` object replaces the root
 * layout's entirely (dropping og:image). Always build page metadata through
 * this helper so every page carries og:image, twitter:image, a
 * summary_large_image card and a canonical URL.
 *
 * A route-level opengraph-image.png file still takes precedence for og:image;
 * pass its plain URL as `image` so twitter:image matches.
 */
export function buildMetadata({
  title,
  description,
  path,
  image,
  ogTitle,
  ogDescription,
  type = "website",
  publishedTime,
  modifiedTime,
  alternates,
  ...rest
}: BuildMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const img: SeoImage =
    image === undefined
      ? DEFAULT_OG_IMAGE
      : typeof image === "string"
        ? { url: image, width: 1200, height: 630 }
        : image;
  const cleanTitle = metaTitle(title, 60);
  const cleanDescription = metaDescription(description, 158);
  const socialTitle = ogTitle ?? cleanTitle;
  const socialDescription = ogDescription ?? cleanDescription;

  const common = {
    title: socialTitle,
    description: socialDescription,
    url,
    siteName: SITE_NAME,
    images: [img],
  };

  return {
    ...rest,
    title: cleanTitle,
    description: cleanDescription,
    alternates: { ...alternates, canonical: url },
    openGraph:
      type === "article"
        ? { ...common, type: "article", publishedTime, modifiedTime }
        : { ...common, type: "website" },
    twitter: {
      card: "summary_large_image",
      ...(TWITTER_SITE ? { site: TWITTER_SITE } : {}),
      title: socialTitle,
      description: socialDescription,
      images: [img.alt ? { url: img.url, alt: img.alt } : img.url],
    },
  };
}

/**
 * Shortens long text for a meta description: keeps whole sentences up to `max`
 * characters; if the first sentence is already longer, cuts at a word boundary
 * and adds an ellipsis. Short text is returned unchanged.
 */
/**
 * Shortens overly long <title> strings to stay within SERP display limits
 * (default 60 chars). Drops a trailing "| LeasePlain" suffix first, then trims
 * secondary pipe segments or cuts at a clean word boundary. Short titles are
 * returned unchanged.
 */
export function metaTitle(raw: string, max = 60): string {
  let t = raw.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  t = t.replace(/\s*[|–—-]\s*LeasePlain$/i, "").trim();
  if (t.length <= max) return t;
  // Drop trailing pipe segment (e.g. "... | Statute Details") if primary segment is descriptive
  while (t.length > max && t.includes(" | ")) {
    const idx = t.lastIndexOf(" | ");
    const candidate = t.slice(0, idx).trim();
    if (candidate.length >= 24) {
      t = candidate;
    } else {
      break;
    }
  }
  if (t.length <= max) return t;
  // Cut at word boundary without dangling prepositions/conjunctions
  let cut = t.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > 24) cut = cut.slice(0, lastSpace);
  cut = cut.replace(/[\s,;:—–|&(-]+$/, "");
  cut = cut.replace(/\s+(?:and|or|for|to|in|of|on|the|a|an|with|by|&)$/i, "");
  return cut.trim();
}

export function metaDescription(text: string, max = 160): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  // Find the last *real* sentence boundary at or before `max`, and return the
  // contiguous prefix up to there. A boundary is a .!? followed by whitespace,
  // excluding decimals (a digit follows the period) and abbreviations (the
  // dotted token is a lone letter, an initialism, or a known short form like
  // "Fla.", "Stat.", "a.m.", "No."). Scanning for a prefix — rather than
  // stitching regex-matched sentences — guarantees we never drop the middle of
  // the text or emit abbreviation fragments like "m. m.".
  const ABBR = new Set([
    "no", "inc", "ltd", "co", "corp", "st", "ave", "rd", "blvd", "mr", "mrs",
    "ms", "dr", "vs", "etc", "fla", "stat", "prop", "civ", "gen", "rev", "ann",
    "art", "sec", "cal", "tex", "va", "ont", "ala", "u.s", "e.g", "i.e",
    "a.m", "p.m", "approx", "dept", "gov", "no.",
  ]);
  let best = -1;
  for (let i = 1; i <= max && i < t.length; i++) {
    const ch = t[i - 1];
    if (ch !== "." && ch !== "!" && ch !== "?") continue;
    if (!/\s/.test(t[i] ?? " ")) continue; // must be followed by whitespace
    const token = (t.slice(0, i - 1).match(/(\S+)$/)?.[1] ?? "").toLowerCase();
    if (/^[a-z]$/.test(token)) continue; // lone letter: "a.", "m.", initials
    if (ABBR.has(token) || ABBR.has(token.replace(/^[^a-z]+/, ""))) continue;
    best = i; // index just after the punctuation
  }
  if (best >= 70) return t.slice(0, best).trim();
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—–-]+$/, "") + "…";
}
