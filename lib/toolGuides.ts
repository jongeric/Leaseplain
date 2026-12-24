// SEO plan P12: server-rendered explainer content for each /tools/* page.
// Every rule and figure here was checked against the linked official source
// (December 2026). Update `checked` when you re-verify.

export interface ToolGuideDef {
  example: { title: string; text: string };
  sources: Array<{ label: string; url: string }>;
  guides: Array<{ label: string; href: string }>;
}

const ON_RTA = { label: "Residential Tenancies Act, 2006 (Ontario e-Laws)", url: "https://www.ontario.ca/laws/statute/06r17" };
const ON_RENT = { label: "ontario.ca: Residential rent increases", url: "https://www.ontario.ca/page/residential-rent-increases" };
const LTB_GUIDE = { label: "LTB: A Guide to the Residential Tenancies Act", url: "https://tribunalsontario.ca/documents/ltb/Brochures/Guide%20to%20RTA%20(English).html" };
const LTB_END = { label: "LTB: How a tenant can end their tenancy", url: "https://tribunalsontario.ca/documents/ltb/brochures/how%20a%20tenant%20can%20end%20their%20tenancy%20(en).html" };
const BC_DEPOSITS = { label: "BC government: Tenancy deposits and fees", url: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/starting-a-tenancy/deposits-fees" };
const BC_END = { label: "BC government: Options for a tenant to end tenancy", url: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/ending-a-tenancy/options-for-tenant" };
const AB_TENANCY = { label: "Alberta.ca: During a tenancy", url: "https://www.alberta.ca/during-a-tenancy" };
const QC_TAL = { label: "Tribunal administratif du logement (Quebec)", url: "https://www.tal.gouv.qc.ca/en" };

export const TOOL_GUIDES: Record<string, ToolGuideDef> = {
  "agi-checker": {
    example: {
      title: "Example: an AGI application in Ontario",
      text: "Your rent is $2,000 and the 2026 guideline is 2.1%, so a guideline increase is at most $42. If your landlord applies to the Landlord and Tenant Board for an above-guideline increase for major repairs, the Board can allow at most 3% above the guideline in a year for capital expenditures or security services (up to $60 more on $2,000). Anything justified beyond that is phased in over up to three years. Increases for higher municipal taxes have no 3% cap.",
    },
    sources: [ON_RENT, LTB_GUIDE, ON_RTA],
    guides: [
      { label: "Above-guideline rent increases in Ontario", href: "/blog/above-guideline-rent-increase-ontario" },
      { label: "Ontario 2027 guideline (1.9%)", href: "/blog/ontario-rent-increase-2027-guideline" },
      { label: "Ontario rent increase history", href: "/ontario-rent-increase-history" },
    ],
  },
  "clause-checker": {
    example: {
      title: "Example: a clause that has no legal effect",
      text: "An Ontario lease says \"No pets allowed. Tenant will be evicted if a pet is found.\" Under the Residential Tenancies Act a no-pets provision in a tenancy agreement is void, so the scanner flags it. That doesn't mean anything goes: a landlord can still apply to the Landlord and Tenant Board if a pet causes serious problems such as damage or allergies.",
    },
    sources: [ON_RTA, LTB_GUIDE],
    guides: [
      { label: "Lease red flags to watch for", href: "/blog/lease-red-flags-to-watch-for" },
      { label: "No-pets clauses explained", href: "/lease-clause/pets" },
    ],
  },
  "deposit-calculator": {
    example: {
      title: "Example: getting a deposit back in BC",
      text: "Your BC rent is $1,500, so the security deposit can be at most $750 (half a month's rent). Your tenancy ends June 30 and you give your forwarding address in writing the same day. The landlord has 15 days, until July 15, to return the deposit with any interest owed or apply to the Residential Tenancy Branch to keep part of it. If they do neither, you can apply and the landlord may be ordered to pay double.",
    },
    sources: [BC_DEPOSITS, LTB_GUIDE, AB_TENANCY],
    guides: [
      { label: "Security deposit limits by province", href: "/security-deposit-limits-canada" },
      { label: "BC security deposit rules", href: "/blog/bc-security-deposit-rules" },
    ],
  },
  "deposit-interest-calculator": {
    example: {
      title: "Example: interest on a last month's rent deposit",
      text: "You paid a $2,000 last month's rent deposit in Ontario. Each year the landlord must pay you interest at the rent increase guideline in effect when the payment is due: 2.1% for 2026 ($42) or 1.9% for 2027 ($38). Instead of paying it out, the landlord may keep the interest to top up the deposit so it matches your new rent after a lawful increase.",
    },
    sources: [LTB_GUIDE, ON_RENT, ON_RTA],
    guides: [
      { label: "Last month's rent deposits in Ontario", href: "/blog/last-months-rent-deposit-ontario" },
      { label: "Security deposit limits by province", href: "/security-deposit-limits-canada" },
    ],
  },
  "eviction-notice-checker": {
    example: {
      title: "Example: checking an N12",
      text: "Your Ontario landlord gives you an N12 because they want to move in. The termination date must be at least 60 days after the notice is given and the last day of a rental period (or the end of a fixed term). An N12 alone doesn't make you leave: only a Landlord and Tenant Board order can, and you can keep living there until a hearing. If you do move out under an N12, the landlord owes you one month's rent as compensation (or another acceptable unit), unless the notice is for the landlord's own use (not a purchaser's) and gives at least 120 days' notice (for notices given on or after September 21, 2026).",
    },
    sources: [LTB_GUIDE, ON_RTA],
    guides: [
      { label: "N12 eviction in Ontario", href: "/blog/n12-eviction-ontario" },
      { label: "Eviction notice periods by province", href: "/eviction-notice-periods-canada" },
    ],
  },
  "landlord-quiz": {
    example: {
      title: "Example: a landlord wants to come in",
      text: "Your Alberta landlord wants to inspect the unit. They need your consent, or a written, signed notice served at least 24 hours ahead that states the reason and a time between 8 a.m. and 8 p.m., not on a holiday or your day of worship. A text the night before asking to drop by the next morning isn't proper notice, so you can say no unless it's an emergency.",
    },
    sources: [AB_TENANCY, LTB_GUIDE],
    guides: [
      { label: "Landlord entry rules by province", href: "/landlord-entry-rules-canada" },
      { label: "Tenant rights by province", href: "/tenant-rights/canada" },
    ],
  },
  "lease-break-calculator": {
    example: {
      title: "Example: leaving an Ontario lease early",
      text: "You have five months left on a $2,000-a-month Ontario lease and move out without a legal exit such as an assignment or an agreement with the landlord. You can owe rent until the earlier of the date the unit is re-rented or the earliest date a proper notice could have ended the tenancy, and the landlord must try to re-rent. If a new tenant moves in six weeks later, your exposure is about $3,000, not $10,000.",
    },
    sources: [LTB_END, BC_END, ON_RTA],
    guides: [
      { label: "How to break a lease in Ontario", href: "/tenant-rights/breaking-a-lease" },
      { label: "Breaking a lease in Canada, by province", href: "/breaking-a-lease-canada" },
    ],
  },
  "move-in-cost-calculator": {
    example: {
      title: "Example: move-in costs in Ontario",
      text: "For a $2,000-a-month Ontario apartment, a landlord can ask for the first month's rent and a last month's rent deposit of no more than one month's rent: $4,000 in total. Ontario doesn't allow damage deposits. A refundable key deposit is allowed if it's no more than the cost of replacing the keys.",
    },
    sources: [LTB_GUIDE, ON_RTA, BC_DEPOSITS],
    guides: [
      { label: "First apartment checklist (Canada)", href: "/blog/first-apartment-checklist-canada" },
      { label: "Security deposit limits by province", href: "/security-deposit-limits-canada" },
    ],
  },
  "move-out-notice-calculator": {
    example: {
      title: "Example: an Ontario move-out date",
      text: "You pay rent on the 1st and want to leave on January 31. Ontario monthly tenants need at least 60 days' notice on Form N9, ending on the last day of a rental period. Don't count the day you deliver the notice, but do count the termination date, so hand it over by December 2. If you mail it, add 5 days.",
    },
    sources: [LTB_END, ON_RTA],
    guides: [
      { label: "Notice to end a tenancy, by province", href: "/eviction-notice-periods-canada" },
      { label: "How to break a lease in Ontario", href: "/tenant-rights/breaking-a-lease" },
    ],
  },
  "notice-period-calculator": {
    example: {
      title: "Example: a BC month-to-month tenancy",
      text: "Your BC rent is due on the 1st and you want to move out at the end of May. Your written notice must be received at least one full rental month before the effective date and before the day rent is due, so the landlord must have it by April 30. It's a complete rental month, not just 30 days.",
    },
    sources: [BC_END, LTB_END],
    guides: [
      { label: "Notice periods by province", href: "/eviction-notice-periods-canada" },
      { label: "Breaking a lease in BC", href: "/blog/bc-breaking-a-lease" },
    ],
  },
  "rent-increase-calculator": {
    example: {
      title: "Example: a 2026 guideline increase in Ontario",
      text: "Your rent-controlled Ontario rent is $2,000. The 2026 guideline is 2.1%, so the most it can rise without Landlord and Tenant Board approval is $42, to $2,042. The landlord needs to give at least 90 days' written notice and can raise rent only once every 12 months. The 2027 guideline is 1.9%. Units first occupied after November 15, 2018 are exempt from the guideline, but the notice rules still apply.",
    },
    sources: [ON_RENT, LTB_GUIDE],
    guides: [
      { label: "Ontario rent increase history", href: "/ontario-rent-increase-history" },
      { label: "Post-2018 rent control exemption", href: "/blog/post-2018-rent-control-exemption-ontario" },
      { label: "Rent increase rules by province", href: "/rent-increase-rules-canada" },
      { label: "Alberta rent increase rules", href: "/blog/alberta-rent-increase-rules" },
      { label: "Manitoba rent increase rules", href: "/blog/manitoba-rent-increase-rules" },
      { label: "Nova Scotia rent increase rules", href: "/blog/nova-scotia-rent-increase-rules" },
      { label: "PEI rent increase rules", href: "/blog/pei-rent-increase-rules" },
    ],
  },
  "rent-increase-date-calculator": {
    example: {
      title: "Example: when the next increase can start",
      text: "Your last Ontario rent increase took effect on March 1, 2026. The next one can't take effect before March 1, 2027, because increases are limited to once every 12 months. Counting 90 days back, the landlord's written notice must reach you by December 1, 2026.",
    },
    sources: [ON_RENT, LTB_GUIDE],
    guides: [
      { label: "How much can my landlord raise my rent in Ontario?", href: "/answers/how-much-can-my-landlord-raise-my-rent-in-ontario" },
      { label: "Rent increase rules", href: "/tenant-rights/rent-increase-rules" },
      { label: "Ontario post-2018 rent control exemption", href: "/blog/post-2018-rent-control-exemption-ontario" },
      { label: "Rent increase rules by province", href: "/rent-increase-rules-canada" },
      { label: "Alberta rent increase rules", href: "/blog/alberta-rent-increase-rules" },
      { label: "Manitoba rent increase rules", href: "/blog/manitoba-rent-increase-rules" },
      { label: "Nova Scotia rent increase rules", href: "/blog/nova-scotia-rent-increase-rules" },
      { label: "PEI rent increase rules", href: "/blog/pei-rent-increase-rules" },
    ],
  },
  "tenant-rights-lookup": {
    example: {
      title: "Example: deposits differ a lot by province",
      text: "In BC a landlord can take a security deposit of up to half a month's rent, in Ontario only a last month's rent deposit (and no damage deposit), and in Quebec landlords can't require a security deposit at all. Pick your province above to see the rules that apply to you.",
    },
    sources: [BC_DEPOSITS, LTB_GUIDE, QC_TAL],
    guides: [
      { label: "Tenant rights by province", href: "/tenant-rights/canada" },
      { label: "Security deposit limits by province", href: "/security-deposit-limits-canada" },
    ],
  },
};
