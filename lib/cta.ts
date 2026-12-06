/*
 * Privacy / benefit lines for calls to action (P5).
 *
 * Keep these FACTUAL. Do NOT claim "your lease is never stored": as of
 * Dec 2026, app/api/analyze/route.ts calls saveAnalysis() with the lease text
 * (D1 `analyses.raw_text`), lib/r2.ts would upload PDFs if LEASE_BUCKET were
 * bound, and the text is sent to the AI provider (Anthropic) for analysis.
 * Only strengthen this wording once the code and privacy policy match.
 * The calculators under /tools/* run entirely in the browser (no fetch).
 */
export const CTA_PRIVACY = {
  lease: "Free · no account needed",
  tool: "Free · no account needed · runs in your browser",
  lawyer: "Free to browse · no sign-up",
} as const;

/** Privacy/benefit line for "start a free lease check" CTAs. */
export const LEASE_CHECK_PRIVACY = CTA_PRIVACY.lease;
