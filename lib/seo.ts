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
  const socialTitle = ogTitle ?? title;
  const socialDescription = ogDescription ?? description;

  const common = {
    title: socialTitle,
    description: socialDescription,
    url,
    siteName: SITE_NAME,
    images: [img],
  };

  return {
    ...rest,
    title,
    description,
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
export function metaDescription(text: string, max = 160): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const sentences = t.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? [];
  let out = "";
  for (const s of sentences) {
    const next = (out + s).trim();
    if (next.length > max) break;
    out = next + " ";
  }
  out = out.trim();
  if (out.length >= 70) return out;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—–-]+$/, "") + "…";
}
