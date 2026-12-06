import { getPageSources } from "@/lib/pageSources";
import { getReview } from "@/lib/reviewers";

interface ArticleSchemaProps {
  headline: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  keywords?: string[];
  imageUrl?: string;
}

export default function ArticleSchema({
  headline,
  description,
  url,
  datePublished,
  dateModified = "2026-05-15",
  keywords = [],
  imageUrl = "https://leaseplain.com/opengraph-image.png",
}: ArticleSchemaProps) {
  const path = url.replace(/^https?:\/\/(www\.)?leaseplain\.com/, "").replace(/\/$/, "") || "/";
  const sources = getPageSources(path);
  const review = getReview(path);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url,
    ...(datePublished ? { datePublished } : {}),
    dateModified: review?.lastReviewed ?? dateModified,
    keywords: keywords.join(", "),
    image: { "@type": "ImageObject", url: imageUrl, width: 1200, height: 630 },
    author: {
      "@type": "Organization",
      name: "LeasePlain Editorial Team",
      url: "https://leaseplain.com/about",
      // Transparency signal for YMYL legal content: bylines point at the
      // documented research/review process rather than a bare name.
      publishingPrinciples: "https://leaseplain.com/editorial-policy",
    },
    publisher: {
      "@type": "Organization",
      name: "LeasePlain",
      url: "https://leaseplain.com",
      logo: { "@type": "ImageObject", url: "https://leaseplain.com/logo.png", width: 400, height: 120 },
    },
    // SEO plan P16: citations for the official sources shown on the page.
    ...(sources?.length
      ? { citation: sources.map((src) => ({ "@type": "CreativeWork", name: src.label, url: src.href })) }
      : {}),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
      // reviewedBy only when a real reviewer is on file (lib/reviewers.ts).
      ...(review
        ? {
            reviewedBy: {
              "@type": "Person",
              name: review.reviewer.name,
              jobTitle: review.reviewer.credential,
              sameAs: [review.reviewer.licenceDirectoryUrl, ...(review.reviewer.profileUrl ? [review.reviewer.profileUrl] : [])],
            },
            lastReviewed: review.lastReviewed,
          }
        : {}),
    },
    isPartOf: { "@type": "WebSite", name: "LeasePlain", url: "https://leaseplain.com" },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
