// Renders static OpenGraph card PNGs for blog posts using next/og in Node.
// Dynamic next/og routes 500 on the Cloudflare edge runtime, so we prerender
// to committed opengraph-image.png files (matching the existing posts).
import pkg from "next/dist/server/og/image-response.js";
const { ImageResponse } = pkg;
import { writeFileSync, mkdirSync } from "node:fs";
import { card, SIZE } from "./og-card.mjs";

const posts = [
  ["frozen-pipes-rental-who-pays-canada", "Frozen or Burst Pipes in a Rental: Who Pays?"],
  ["move-in-inspection-report-canada", "Move-In Inspection Reports: Protect Your Deposit"],
  ["massachusetts-security-deposit-move-in-costs", "Massachusetts Security Deposit & Move-In Costs", "United States"],
  ["oregon-rent-increase-cap-2027", "Oregon Rent Increase Cap 2027: The 10% Limit", "United States"],
  ["illegal-lease-clauses-canada", "Illegal Lease Clauses in Canada: What Landlords Can't Enforce"],
  ["breaking-a-lease-early-us-tenant-rights", "Breaking a Lease Early in the U.S.: Legal Reasons & Costs", "United States"],
  ["when-to-hire-a-tenant-lawyer-canada", "When Do You Need a Tenant Lawyer or Paralegal in Canada?"],
  ["when-to-hire-a-tenant-rights-attorney-us", "When to Hire a Tenant Rights Attorney in the U.S.", "United States"],
  ["can-you-be-evicted-in-winter-canada", "Can You Be Evicted in Winter in Canada?"],
  ["snow-removal-responsibility-canada", "Snow Removal: Is It the Landlord's or Tenant's Job?"],
  ["no-heat-tenant-rights-by-us-state", "No Heat in Your Apartment? Tenant Rights by U.S. State", "United States"],
  ["cant-pay-rent-this-winter-canada", "Can't Pay Rent This Winter? Your Options Before Eviction"],
  ["security-deposit-return-timeline-by-us-state", "How Long Does a Landlord Have to Return Your Deposit? (By U.S. State)", "United States"],
  ["holiday-guests-how-long-can-visitors-stay-canada", "Holiday Guests: How Long Can Visitors Stay?"],
  ["tenant-lawyer-cost-canada", "How Much Does a Tenant Lawyer Cost in Canada?"],
  ["rental-application-what-landlords-can-ask-canada", "What Can a Landlord Legally Ask For on a Rental Application?"],
  ["how-to-avoid-rental-scams-canada", "How to Spot and Avoid Rental Scams in Canada"],
  ["cosigner-guarantor-lease-rights-canada", "Co-signers & Guarantors on a Lease: Your Rights"],
  ["quiet-enjoyment-noise-complaints-canada", "Quiet Enjoyment & Noise Complaints: Your Rights"],
  ["landlord-must-provide-heat-canada", "Is My Landlord Required to Provide Heat?"],
  ["n12-own-use-eviction-family-member-canada", "Can My Landlord Evict Me to Move In a Family Member?"],
  ["ontario-rent-increase-2027-guideline", "Ontario Rent Increase Guideline 2027: 1.9%"],
  ["last-months-rent-deposit-ontario", "Last Month's Rent Deposit in Ontario: Rules, Interest & Refunds"],
  ["no-pet-clause-ontario", "Can Your Landlord Say “No Pets” in Ontario?"],
  ["subletting-assignment-ontario", "Subletting & Assigning Your Lease in Ontario"],
  ["notice-to-move-out-ontario", "How Much Notice to Move Out in Ontario?"],
  ["ltb-wait-times-2026", "How Long Does the LTB Take in 2026?"],
  ["n4-non-payment-rent-ontario", "Got an N4 in Ontario? Non-Payment of Rent, Explained"],
  ["landlord-heat-air-conditioning-ontario", "Is Your Landlord Required to Provide Heat & AC in Ontario?"],
  ["post-2018-rent-control-exemption-ontario", "Why Isn't My Rent Capped? The Post-2018 Exemption"],
  ["withholding-rent-repairs-ontario", "Can I Withhold Rent Over Repairs in Ontario?"],
  ["bad-faith-n12-t5-compensation-ontario", "Bad-Faith N12: What If Your Landlord Didn't Move In?"],
  ["how-to-break-a-lease-ontario", "How to Break a Lease in Ontario (Legally)"],
  ["bed-bugs-pests-landlord-ontario", "Bed Bugs & Pests: Who's Responsible in Ontario?"],
  ["roommates-co-tenants-ontario", "Roommates & Co-Tenants: Who's Liable in Ontario?"],
  ["illegal-basement-apartment-ontario", "Illegal Basement Apartment: Your Rights in Ontario"],
  ["landlord-harassment-ontario", "Landlord Harassment in Ontario: How to Stop It"],
  ["tenant-insurance-ontario", "Is Tenant Insurance Mandatory in Ontario?"],
  ["cash-for-keys-ontario", "Cash for Keys in Ontario: Should You Take the Deal?"],
  ["bc-security-deposit-rules", "BC Security Deposit Rules: Getting It Back"],
  ["bc-notice-to-end-tenancy", "How Much Notice to End a Tenancy in BC?"],
  ["bc-eviction-notices-rtb", "Can My Landlord Evict Me in BC?"],
  ["bc-rent-increase-rules", "BC Rent Increase Rules: Limits & Notice"],
  ["bc-breaking-a-lease", "Breaking a Lease in BC"],
  ["bc-landlord-repairs-maintenance", "Landlord Repairs & Maintenance in BC"],
  ["alberta-security-deposit-rules", "Alberta Security Deposit Rules & Refunds"],
  ["alberta-rent-increase-rules", "Alberta Rent Increase Rules: No Cap, Real Limits"],
  ["alberta-notice-to-end-tenancy", "How Much Notice to End a Tenancy in Alberta?"],
  ["alberta-eviction-process", "The Alberta Eviction Process Explained"],
  ["alberta-breaking-a-lease", "Breaking a Lease in Alberta"],
  ["alberta-landlord-repairs-maintenance", "Landlord Repairs & Maintenance in Alberta"],
  ["mould-in-a-rental-ontario", "Mould in a Rental: Whose Problem Is It?"],
  ["no-written-lease-tenant-rights-ontario", "No Written Lease in Ontario? Your Rights"],
  ["rooming-house-tenant-rights-ontario", "Rooming House Tenant Rights in Ontario"],
  ["rent-bank-arrears-help-ontario", "Behind on Rent? Rent Banks & Arrears Help"],
  ["how-to-dispute-a-rent-increase-ontario", "How to Dispute a Rent Increase in Ontario"],
  ["quebec-security-deposit-rules", "Can a Landlord Ask for a Deposit in Quebec?"],
  ["quebec-rent-increase-rules", "Quebec Rent Increase Rules: Refuse & Stay"],
  ["quebec-ending-your-lease", "Ending a Lease in Quebec"],
  ["quebec-repossession-eviction", "Repossession & Eviction in Quebec"],
  ["quebec-lease-assignment-sublet", "Assigning or Subletting a Lease in Quebec"],
  ["quebec-landlord-repairs", "Landlord Repairs & Maintenance in Quebec"],
  ["manitoba-security-deposit-rules", "Manitoba Security Deposit Rules"],
  ["manitoba-rent-increase-rules", "Manitoba Rent Increase Rules & Guideline"],
  ["manitoba-notice-to-end-tenancy", "How Much Notice to End a Tenancy in Manitoba?"],
  ["manitoba-eviction-process", "The Manitoba Eviction Process"],
  ["nova-scotia-security-deposit-rules", "Nova Scotia Security Deposit Rules"],
  ["nova-scotia-rent-increase-rules", "Nova Scotia Rent Increase Rules: The 5% Cap"],
  ["nova-scotia-notice-to-end-tenancy", "How Much Notice to End a Tenancy in Nova Scotia?"],
  ["nova-scotia-eviction-process", "The Nova Scotia Eviction Process"],
  ["saskatchewan-security-deposit-rules", "Saskatchewan Security Deposit Rules"],
  ["saskatchewan-rent-increase-rules", "Saskatchewan Rent Increase Rules"],
  ["saskatchewan-notice-to-end-tenancy", "How Much Notice to End a Tenancy in Saskatchewan?"],
  ["saskatchewan-eviction-process", "The Saskatchewan Eviction Process"],
  ["new-brunswick-security-deposit-rules", "New Brunswick Security Deposit Rules"],
  ["new-brunswick-rent-increase-rules", "New Brunswick Rent Increase Rules"],
  ["new-brunswick-notice-to-end-tenancy", "How Much Notice to End a Tenancy in New Brunswick?"],
  ["new-brunswick-eviction-process", "The New Brunswick Eviction Process"],
  ["pei-security-deposit-rules", "PEI Security Deposit Rules"],
  ["pei-rent-increase-rules", "PEI Rent Increase Rules: The IRAC Allowable Increase"],
  ["pei-notice-to-end-tenancy", "How Much Notice to End a Tenancy in PEI?"],
  ["pei-eviction-process", "The PEI Eviction Process"],
  ["newfoundland-security-deposit-rules", "Newfoundland Security Deposit Rules"],
  ["newfoundland-rent-increase-rules", "Newfoundland Rent Increase Rules"],
  ["newfoundland-notice-to-end-tenancy", "How Much Notice to End a Tenancy in Newfoundland?"],
  ["newfoundland-eviction-process", "The Newfoundland Eviction Process"],
  ["above-guideline-rent-increase-ontario", "Above-Guideline Rent Increases (AGI) in Ontario"],
  ["how-to-fight-an-illegal-eviction-ontario", "How to Fight an Illegal Eviction in Ontario"],
  ["landlord-entry-notice-canada", "Can a Landlord Enter Without Notice in Canada?"],
  ["landlord-repair-obligations-canada", "How to Get Your Landlord to Fix Something"],
  ["landlord-selling-property-tenant-rights", "Landlord Selling? Your Rights as a Tenant"],
  ["lease-red-flags-to-watch-for", "7 Lease Red Flags Every Canadian Renter Should Know"],
  ["month-to-month-vs-fixed-term-lease", "Month-to-Month vs Fixed-Term Lease in Canada"],
  ["n12-eviction-ontario", "Got an N12? Your Rights When a Landlord Wants the Unit Back"],
  ["ontario-standard-lease-explained", "The Ontario Standard Lease, Explained"],
  ["renoviction-canada-tenant-rights", "Renoviction in Canada: How to Fight Back"],
  ["renting-without-credit-history-canada", "Renting in Canada With No Credit History"],
  ["right-to-rent-canada", "When Can a Landlord Refuse to Rent to You?"],
  ["right-to-rent-uk-vs-canada", "“Right to Rent”: UK Checks vs Canadian Rules"],
];

// Optional: pass slugs to regenerate only those cards, e.g.
//   node scripts/gen-blog-og.mjs n12-eviction-ontario
const only = new Set(process.argv.slice(2));

for (const [slug, title, category] of posts) {
  if (only.size && !only.has(slug)) continue;
  const res = new ImageResponse(card(title, category ?? "Canada"), { ...SIZE });
  const buf = Buffer.from(await res.arrayBuffer());
  const dir = `app/blog/${slug}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/opengraph-image.png`, buf);
  console.log(`wrote ${dir}/opengraph-image.png (${buf.length} bytes)`);
}
