// SEO plan P16: legal reviewers. Leave EMPTY until a real, licensed reviewer has
// confirmed in writing that they reviewed the pages. Never invent a reviewer.
// When this is empty, ReviewedBy and /about/reviewers render nothing and no
// reviewedBy schema is emitted.
export interface Reviewer {
  id: string;
  name: string;
  credential: string;        // e.g. "Licensed paralegal (P1)" or "Lawyer"
  licenceBody: string;       // e.g. "Law Society of Ontario"
  licenceNumber: string;
  licenceDirectoryUrl: string; // public directory entry used for sameAs
  bio: string;
  photo?: string;            // /public path
  profileUrl?: string;
  jurisdictions: string[];   // e.g. ["ON"]
}

export const REVIEWERS: Reviewer[] = [];

// Pages a reviewer has actually reviewed, with the date of that review.
export const PAGE_REVIEWS: Record<string, { reviewerId: string; lastReviewed: string }> = {};

export function getReview(path: string): { reviewer: Reviewer; lastReviewed: string } | undefined {
  const r = PAGE_REVIEWS[path];
  if (!r) return undefined;
  const reviewer = REVIEWERS.find((x) => x.id === r.reviewerId);
  return reviewer ? { reviewer, lastReviewed: r.lastReviewed } : undefined;
}
