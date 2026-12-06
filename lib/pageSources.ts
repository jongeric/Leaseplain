// SEO plan P16: official statute and tribunal sources per page, rendered by
// components/PageSources.tsx and emitted as Article `citation` by ArticleSchema.
// Only official government, legislature or tribunal URLs. Each one was opened
// and checked in December 2026. Started with the top 30 pages by Search Console clicks.
export interface Source { label: string; href: string }

const S = {
  ON_RTA: { label: "Residential Tenancies Act, 2006 (Ontario e-Laws)", href: "https://www.ontario.ca/laws/statute/06r17" },
  ON_MAINT: { label: "O. Reg. 517/06: Maintenance Standards (Ontario e-Laws)", href: "https://www.ontario.ca/laws/regulation/060517" },
  ON_LTB: { label: "Landlord and Tenant Board (Tribunals Ontario)", href: "https://tribunalsontario.ca/ltb/" },
  ON_LTB_FORMS: { label: "LTB forms, filing and fees", href: "https://tribunalsontario.ca/ltb/forms-filing-and-fees/" },
  ON_RIGHTS: { label: "Ontario.ca: Renting in Ontario – your rights", href: "https://www.ontario.ca/page/renting-ontario-your-rights" },
  ON_RENT: { label: "Ontario.ca: Residential rent increases", href: "https://www.ontario.ca/page/residential-rent-increases" },
  ON_LEASE: { label: "Ontario.ca: Guide to Ontario's standard lease", href: "https://www.ontario.ca/page/guide-ontarios-standard-lease" },
  ON_LTB_SEP2026: { label: "Tribunals Ontario: LTB legislative changes effective September 21, 2026", href: "https://tribunalsontario.ca/2026/09/21/ltb-operational-update-legislative-changes-at-the-landlord-and-tenant-board-effective-september-21-2026/" },
  ON_N12: { label: "LTB: N12 notice instructions (compensation)", href: "https://tribunalsontario.ca/documents/ltb/Notices%20of%20Termination%20%26%20Instructions/N12_Instructions.html" },
  AB_RTA: { label: "Residential Tenancies Act, SA 2004, c R-17.1 (Alberta King's Printer)", href: "https://kings-printer.alberta.ca/1266.cfm?display=html&isbncln=9780779844135&leg_type=Acts&page=R17P1.cfm" },
  AB_DURING: { label: "Alberta.ca: During a tenancy", href: "https://www.alberta.ca/during-a-tenancy" },
  AB_ENDING: { label: "Alberta.ca: Ending a tenancy", href: "https://www.alberta.ca/ending-a-tenancy" },
  AB_RTDRS: { label: "Alberta.ca: RTDRS – How to apply", href: "https://www.alberta.ca/rtdrs-apply" },
  MB_RTA: { label: "The Residential Tenancies Act, C.C.S.M. c. R119 (Manitoba)", href: "https://web2.gov.mb.ca/laws/statutes/ccsm/r119.php" },
  MB_RTB: { label: "Manitoba Residential Tenancies Branch", href: "https://www.gov.mb.ca/cca/rtb/" },
    MB_REG: { label: "Residential Tenancies Regulation, M.R. 71/2010 (Manitoba)", href: "https://web2.gov.mb.ca/laws/regs/current/071-2010.php" },
  MB_RENT_FAQ: { label: "Manitoba RTB: Rent increase FAQs", href: "https://www.gov.mb.ca/cca/rtb/faqsrent.html" },
  MB_GUIDE: { label: "Manitoba RTB: Guide to the Residential Tenancies Act", href: "https://www.gov.mb.ca/cca/rtb/ot/gbook/introduction.html" },
  NB_RTA: { label: "Residential Tenancies Act, SNB c R-10.2 (New Brunswick)", href: "https://laws.gnb.ca/en/document/cs/R-10.2" },
  NB_RENT: { label: "GNB: Renting", href: "https://www.gnb.ca/en/topic/family-home-community/renting.html" },
  NB_SOLVE: { label: "GNB: Solve a renting problem", href: "https://www.gnb.ca/en/topic/family-home-community/renting/solve-problem.html" },
  NL_RTA: { label: "Residential Tenancies Act, 2018, SNL 2018 c R-14.2", href: "https://www.assembly.nl.ca/legislation/sr/statutes/r14-2.htm" },
  NL_RT: { label: "Gov NL: Residential Tenancies", href: "https://www.gov.nl.ca/gs/residential-tenancies/" },
  PE_RO: { label: "PEI Residential Tenancy Office (IRAC Rental Office)", href: "https://peirentaloffice.ca/" },
  PE_FORMS: { label: "PEI Rental Office: Forms", href: "https://peirentaloffice.ca/forms/" },
  SK_RENT: { label: "Saskatchewan: Renting and leasing", href: "https://www.saskatchewan.ca/residents/housing-and-renting/renting-and-leasing" },
  SK_DISPUTE: { label: "Saskatchewan: Settling disputes and steps to a hearing", href: "https://www.saskatchewan.ca/residents/housing-and-renting/renting-and-leasing/settling-disputes-and-steps-to-a-hearing" },
  QC_TAL: { label: "Tribunal administratif du logement (TAL)", href: "https://www.tal.gouv.qc.ca/en" },
  QC_CCQ: { label: "Civil Code of Québec, arts. 1851 and following (LégisQuébec)", href: "https://www.legisquebec.gouv.qc.ca/en/document/cs/CCQ-1991" },
  BC_RTA: { label: "Residential Tenancy Act, SBC 2002, c 78 (BC Laws)", href: "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/02078_01" },
  BC_GL50: { label: "BC RTB Policy Guideline 50: Compensation for ending a tenancy", href: "https://www2.gov.bc.ca/assets/gov/housing-and-tenancy/residential-tenancies/policy-guidelines/gl50.pdf" },
  BC_RTB: { label: "BC Residential Tenancy Branch", href: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies" },
  NS_RTA: { label: "Residential Tenancies Act (Nova Scotia Legislature, PDF)", href: "https://www.nslegislature.ca/sites/default/files/legc/statutes/residential%20tenancies.pdf" },
} satisfies Record<string, Source>;

const CANADA = [S.ON_RTA, S.BC_RTA, S.AB_RTA, S.QC_CCQ, S.MB_RTA, S.NS_RTA, S.NB_RTA, S.NL_RTA];

export const PAGE_SOURCES: Record<string, Source[]> = {
  "/blog/illegal-basement-apartment-ontario": [S.ON_RTA, S.ON_RIGHTS, S.ON_LTB],
  "/blog/tenant-maintenance-duties-ontario": [S.ON_RTA, S.ON_MAINT, S.ON_LTB_FORMS],
  "/blog/alberta-breaking-a-lease": [S.AB_RTA, S.AB_ENDING, S.AB_RTDRS],
  "/blog/above-guideline-rent-increase-ontario": [S.ON_RTA, S.ON_RENT, S.ON_LTB_FORMS],
  "/tenant-rights/repairs-maintenance": [S.ON_RTA, S.ON_MAINT, S.ON_LTB_FORMS],
  "/tenant-rights/quebec": [S.QC_CCQ, S.QC_TAL],
  "/blog/landlord-selling-property-tenant-rights": [S.ON_RTA, S.ON_LTB, S.ON_RIGHTS],
  "/lease-review/alberta": [S.AB_RTA, S.AB_DURING],
  "/blog/manitoba-eviction-process": [S.MB_RTA, S.MB_REG, S.MB_RTB, S.MB_GUIDE],
  "/lease-clause/early-termination": [S.ON_RTA, S.ON_LEASE, S.ON_LTB],
  "/lease-clause/guests": [S.ON_RTA, S.ON_LEASE],
  "/blog/quiet-enjoyment-noise-complaints-canada": [S.ON_RTA, S.BC_RTA, S.AB_RTA, S.QC_CCQ],
  "/tenant-rights/breaking-a-lease": [S.ON_RTA, S.ON_LTB_FORMS, S.ON_RIGHTS],
  "/canada/manitoba": [S.MB_RTA, S.MB_RENT_FAQ, S.MB_RTB, S.MB_GUIDE],
  "/blog/manitoba-rent-increase-rules": [S.MB_RTA, S.MB_RENT_FAQ, S.MB_RTB],
  "/blog/landlord-harassment-ontario": [S.ON_RTA, S.ON_LTB_FORMS],
  "/blog/ltb-wait-times-2026": [S.ON_LTB, S.ON_LTB_FORMS],
  "/blog/new-brunswick-notice-to-end-tenancy": [S.NB_RTA, S.NB_RENT],
  "/blog/newfoundland-rent-increase-rules": [S.NL_RTA, S.NL_RT],
  "/blog/pei-notice-to-end-tenancy": [S.PE_RO, S.PE_FORMS],
  "/blog/saskatchewan-rent-increase-rules": [S.SK_RENT, S.SK_DISPUTE],
  "/letters/notice-to-end-tenancy-letter": [S.ON_RTA, S.ON_LTB_FORMS, S.BC_RTB],
  "/blog/new-brunswick-eviction-process": [S.NB_RTA, S.NB_SOLVE],
  "/blog/new-brunswick-security-deposit-rules": [S.NB_RTA, S.NB_RENT],
  "/blog/newfoundland-notice-to-end-tenancy": [S.NL_RTA, S.NL_RT],
  "/canadian-lease-laws": CANADA,
  "/blog/alberta-notice-to-end-tenancy": [S.AB_RTA, S.AB_ENDING],
  "/blog/can-you-be-evicted-in-winter-canada": CANADA,
  "/blog/cosigner-guarantor-lease-rights-canada": [S.ON_RTA, S.BC_RTA, S.NS_RTA],
  "/blog/manitoba-notice-to-end-tenancy": [S.MB_RTA, S.MB_REG, S.MB_GUIDE],
  "/blog/newfoundland-eviction-process": [S.NL_RTA, S.NL_RT],
  "/blog/n12-eviction-ontario": [S.ON_RTA, S.ON_RIGHTS, S.ON_N12, S.ON_LTB_SEP2026],
  "/blog/bad-faith-n12-t5-compensation-ontario": [S.ON_RTA, S.ON_RIGHTS, S.ON_N12, S.ON_LTB_SEP2026],
  "/tenant-rights/eviction-notices": [S.ON_RTA, S.ON_RIGHTS, S.ON_N12, S.ON_LTB_SEP2026],
  "/tenant-rights/ontario": [S.ON_RTA, S.ON_RIGHTS, S.ON_N12, S.ON_LTB_SEP2026],
  "/canada/ontario": [S.ON_RTA, S.ON_RIGHTS, S.ON_N12, S.ON_LTB_SEP2026],
  "/canada/ontario/brampton": [S.ON_RTA, S.ON_RIGHTS, S.ON_N12, S.ON_LTB_SEP2026],
  "/blog/n12-own-use-eviction-family-member-canada": [S.ON_RTA, S.ON_RIGHTS, S.ON_N12, S.BC_GL50, S.BC_RTA],
  // P17 freshness pages
  "/blog/ontario-rent-increase-2027-guideline": [S.ON_RENT, { label: "Ontario Gazette, Vol. 159 Issue 30 (July 25, 2026): 2027 guideline notice", href: "https://www.ontario.ca/document/ontario-gazette-volume-159-issue-30-july-25-2026" }, S.ON_RTA, S.ON_LTB_FORMS],
  "/blog/ontario-rent-increase-guideline-2026": [S.ON_RENT, S.ON_RTA, S.ON_LTB_FORMS],
  "/ltb-fees-timeline": [S.ON_LTB_FORMS, S.ON_LTB],
};

export function getPageSources(pathOrUrl: string): Source[] | undefined {
  const path = pathOrUrl.replace(/^https?:\/\/(www\.)?leaseplain\.com/, "").replace(/\/$/, "") || "/";
  return PAGE_SOURCES[path];
}
