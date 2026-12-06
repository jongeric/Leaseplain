// Ontario Landlord and Tenant Board filing fees, used by /ltb-fees-timeline.
// Source: Tribunals Ontario "Forms, filing and fees" page (see LTB_FEES_SOURCE).
// Refresh (see docs/data-refresh.md): re-read the official page, update every
// fee below and FEES_CHECKED together, and bump the page's dateModified and the
// sitemap lastmod for /ltb-fees-timeline. Never estimate a fee.

export const LTB_FEES_SOURCE = {
  name: "Tribunals Ontario: LTB forms, filing and fees",
  url: "https://tribunalsontario.ca/ltb/forms-filing-and-fees/",
};

/** Month the fees below were last checked against the official page. */
export const FEES_CHECKED = "December 2026";
export const FEES_CHECKED_ISO = "2026-12-06";

export interface LtbFee {
  code: string;
  name: string;
  who: "Tenant" | "Landlord" | "Tenant or landlord";
  /** Fee for a paper filing (mail, email, courier or in person). */
  paper: string;
  /** Fee through the Tribunals Ontario Portal, when it differs. */
  portal?: string;
  slug?: string;
}

export const LTB_FEES: LtbFee[] = [
  { code: "T1", name: "Tenant application for a rebate (e.g. illegal charges, deposit)", who: "Tenant", paper: "$53", portal: "$48" },
  { code: "T2", name: "About tenant rights (harassment, illegal entry, interference)", who: "Tenant", paper: "$53", portal: "$48", slug: "t2" },
  { code: "T5", name: "Landlord gave a notice in bad faith", who: "Tenant", paper: "$53", portal: "$48", slug: "t5" },
  { code: "T6", name: "Maintenance and repairs", who: "Tenant", paper: "$53", portal: "$48" },
  { code: "T3", name: "Rent reduction (e.g. reduced services or lower taxes)", who: "Tenant", paper: "$53" },
  { code: "L1", name: "Evict for non-payment and collect rent", who: "Landlord", paper: "$201", portal: "$186" },
  { code: "L2", name: "End a tenancy and evict for other reasons", who: "Landlord", paper: "$201", portal: "$186" },
  { code: "Review", name: "Request to review an order", who: "Tenant or landlord", paper: "$58" },
];

export function feeLabel(f: LtbFee): string {
  return f.portal ? `${f.paper} (${f.portal} online)` : f.paper;
}
