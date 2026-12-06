// SEO plan P14: verified, sourced deep-dive sections for the province rent-increase posts.
// Every figure below was checked against the official source listed with it (December 2026).
// Do not add a figure here without an official source.

export type DeepDiveKey = "PE" | "NS" | "MB" | "AB" | "ON-2018";

export interface DeepDive {
  noticeTitle: string;
  notice: string[];
  exemptionsTitle: string;
  exemptions: string[];
  disputeTitle: string;
  dispute: string[];
  example: { title: string; lines: string[] };
  table: { title: string; caption: string; head: [string, string]; rows: [string, string][]; more?: { label: string; href: string } };
  sources: { label: string; href: string }[];
}

export const RENT_INCREASE_POSTS: { key: DeepDiveKey; label: string; href: string }[] = [
  { key: "ON-2018", label: "Ontario: the post-2018 exemption", href: "/blog/post-2018-rent-control-exemption-ontario" },
  { key: "AB", label: "Alberta rent increase rules", href: "/blog/alberta-rent-increase-rules" },
  { key: "MB", label: "Manitoba rent increase rules", href: "/blog/manitoba-rent-increase-rules" },
  { key: "NS", label: "Nova Scotia rent increase rules", href: "/blog/nova-scotia-rent-increase-rules" },
  { key: "PE", label: "PEI rent increase rules", href: "/blog/pei-rent-increase-rules" },
];

export const DEEP_DIVES: Record<DeepDiveKey, DeepDive> = {
  PE: {
    noticeTitle: "Notice and the Approved Form",
    notice: [
      "A landlord can raise rent only once every 12 months, and must give at least three months' written notice for an increase within the allowable amount.",
      "The notice has to be on the form approved by the Residential Tenancy Office (part of IRAC). A text message or a note that isn't on the approved form isn't a proper notice.",
      "For a bigger increase, the landlord must file Form 9 (Landlord Application to Request Additional Rent Increase) with the Rental Office and give you a copy within 10 days. Under the Residential Tenancy Act, the increase above the allowable amount can't be more than 3%.",
    ],
    exemptionsTitle: "Rent Stays With the Unit",
    exemptions: [
      "PEI is one of the few provinces where rent control is tied to the unit, not the tenant. In IRAC's words, landlords cannot legally increase rent when a new tenant moves in. So a new tenant should pay the same rent the last tenant paid, plus any allowable increase that was due.",
      "The 2026 allowable increase (2.0%) applies to all residential units, whether heated or unheated, and to mobile home sites in a mobile home park.",
    ],
    disputeTitle: "How to Dispute an Improper Increase",
    dispute: [
      "If your landlord raised the rent above the allowable amount, or less than 12 months after the last increase, you can file Form 2(A), Tenant Application to Determine Dispute, with the Rental Office.",
      "On the form, choose part (b), a request for a return of rent because of an unlawful rent increase. Bring evidence of the earlier rent, such as the former tenant's rental agreement or an old listing showing the previous rent.",
      "If your landlord applies for an additional increase, you get a copy of the application and can respond before the Rental Office decides.",
    ],
    example: {
      title: "Worked Example",
      lines: [
        "Your rent is $1,200 a month and your last increase was on April 1, 2025.",
        "For an April 1, 2026 increase, the most allowed is 2.0%: $1,200 × 2% = $24, so the new rent is $1,224. The approved-form notice must reach you by January 1, 2026 (three months ahead).",
        "In 2027 the allowable increase is 2.1%: $1,224 × 2.1% = $25.70, for a rent of $1,249.70 from April 1, 2027.",
      ],
    },
    table: {
      title: "PEI Allowable Rent Increase History",
      caption: "Allowable annual increase for heated and unheated units, as published by IRAC's Residential Tenancy Office.",
      head: ["Year", "Allowable increase"],
      rows: [
        ["2027", "2.1%"],
        ["2026", "2.0%"],
        ["2025", "2.3%"],
        ["2024", "3.0%"],
        ["2023", "0% (set by legislation)"],
        ["2022", "1.0%"],
        ["2021", "1.0%"],
        ["2020", "1.3%"],
      ],
    },
    sources: [
      { label: "PEI Rental Office: Rent increases", href: "https://peirentaloffice.ca/rent-increases/" },
      { label: "PEI Rental Office: Allowable rent increases (history)", href: "https://peirentaloffice.ca/allowable-rent-increases/" },
      { label: "PEI Rental Office: 2027 allowable annual rent increase", href: "https://peirentaloffice.ca/2027-maximum-annual-allowable-rent-increase/" },
    ],
  },
  NS: {
    noticeTitle: "Notice Rules Under Section 11",
    notice: [
      "Under section 11 of the Residential Tenancies Act, rent can't go up at all in the first 12 months of a tenancy, and never more than once in a 12-month period.",
      "The written notice must state the amount of the increase and the date it takes effect. It must arrive at least four months ahead for a year-to-year or month-to-month lease, and eight weeks ahead for a week-to-week lease.",
      "For a fixed-term lease, the lease itself must set out the amount and dates of any increase.",
      "Since February 3, 2023, a landlord can give the notice at any time of year, not only ahead of the lease anniversary.",
    ],
    exemptionsTitle: "What the Cap Covers, and What It Doesn't",
    exemptions: [
      "The cap applies to existing tenants, including a tenant who signs a new fixed-term lease for the same unit. A landlord can't avoid the cap by switching you to a new lease.",
      "Taking away a service (such as parking) or charging separately for something that used to be included (such as heat or power) counts as a rent increase, and it must fit within the 5%.",
      "The cap doesn't apply to new tenants signing a new lease, to public housing where rent is based on income, or to lot fees in land-lease communities such as mobile home parks, which have their own process.",
    ],
    disputeTitle: "How to Dispute an Increase",
    dispute: [
      "If you think your landlord charged more than the cap allows, you can apply to the Director of Residential Tenancies through the Residential Tenancies Program for an order that the landlord pay back the extra rent.",
      "The right to apply for repayment of rent collected above the cap runs to December 31, 2028, one year after the cap itself expires.",
      "Keep copies of the old and new rent amounts, the notice and your payment records.",
    ],
    example: {
      title: "Worked Example",
      lines: [
        "Your month-to-month rent is $1,500 and your tenancy started on July 1, 2025.",
        "The first increase can take effect no earlier than July 1, 2026, and the notice must reach you at least four months before, by about the end of February 2026.",
        "The most it can rise is 5%: $1,500 × 5% = $75, so the new rent is $1,575. This matches the Province's own example.",
      ],
    },
    table: {
      title: "Nova Scotia Rent Cap History",
      caption: "Maximum increase for existing tenants under the Interim Residential Rental Increase Cap Act.",
      head: ["Period", "Cap"],
      rows: [
        ["2026 to Dec 31, 2027", "5% (set in the Act)"],
        ["2024 to 2025", "5% (set by regulation)"],
        ["Nov 2020 to Dec 31, 2023", "2%"],
      ],
    },
    sources: [
      { label: "Nova Scotia: Temporary rent cap and rent increases (2026 guide, PDF)", href: "https://www.novascotia.ca/sites/default/files/documents/1-4301/residential-tenancies-program-temporary-rent-cap-and-rent-increases-en.pdf" },
      { label: "Nova Scotia Legislature: Residential Tenancies Act (PDF)", href: "https://www.nslegislature.ca/sites/default/files/legc/statutes/residential%20tenancies.pdf" },
      { label: "Interim Residential Rental Increase Cap Act (CanLII)", href: "https://www.canlii.org/en/ns/laws/stat/sns-2021-c-22/latest/sns-2021-c-22.html" },
      { label: "Nova Scotia news release: Rent cap extended to 2027 (Sept 2024)", href: "https://news.novascotia.ca/en/2024/09/06/changes-rent-cap-residential-tenancies-act" },
    ],
  },
  MB: {
    noticeTitle: "What the Notice Must Say",
    notice: [
      "Your landlord must give at least three months' written notice, and rent can usually rise only once every 12 months. For a January 1 increase, the notice must reach you by September 30.",
      "According to the Residential Tenancies Branch, the notice must show the date of the increase, your current rent, the new rent, and the increase in both dollars and percent.",
      "It must also state the annual guideline, that the increase isn't allowed without three months' notice, and that you have the right to object if the increase is above the guideline.",
    ],
    exemptionsTitle: "Which Units Are Exempt",
    exemptions: [
      "In 2026, the guideline doesn't apply to units renting for $1,670 or more a month. From January 1, 2027, the threshold rises to $2,000, based on the rent payable on December 31 of the year before. So more units come under rent control in 2027.",
      "Buildings built and first occupied after March 7, 2005 are exempt from the guideline for 20 years.",
      "Units owned or run by or for a government, various social and co-operative housing, non-profit life-lease units, and approved rehabilitated units are also exempt. So are caretaker units, hotel and motel units, personal care homes and student housing.",
    ],
    disputeTitle: "How to Object",
    dispute: [
      "If the increase is at or below the guideline, the Branch says you can't object to it, though the notice and once-a-year rules still apply.",
      "If your landlord applies for an above-guideline increase, you can send an objection to the Residential Tenancies Branch once you receive the rent increase notice. You can see and comment on the landlord's application before the Branch sets your rent.",
      "If you've signed a renewal while an above-guideline application is pending, you can still end your tenancy with notice of two rental payment periods. You can do that up to 14 days after the decision.",
    ],
    example: {
      title: "Worked Example",
      lines: [
        "Your rent-controlled rent is $1,200 and your last increase took effect on January 1, 2026 (1.8%).",
        "For January 1, 2027, the guideline is 3%: $1,200 × 3% = $36, for a new rent of $1,236. The notice must reach you by September 30, 2026.",
        "If your rent was $1,900 on December 31, 2026, your unit was exempt in 2026 (at $1,670 or more), but it's under the guideline in 2027 because it's below the new $2,000 threshold.",
      ],
    },
    table: {
      title: "Manitoba Rent Increase Guideline History",
      caption: "Annual guideline published by Manitoba's Residential Tenancies Branch.",
      head: ["Year", "Guideline"],
      rows: [
        ["2027", "3%"],
        ["2026", "1.8%"],
        ["2025", "1.7%"],
        ["2024", "3%"],
        ["2023", "0%"],
        ["2022", "0%"],
        ["2021", "1.6%"],
        ["2020", "2.4%"],
      ],
    },
    sources: [
      { label: "Manitoba RTB: Rent increase FAQ", href: "https://www.gov.mb.ca/cca/rtb/faqsrent.html" },
      { label: "Manitoba RTB fact sheet: rent increase guidelines by year", href: "https://www.gov.mb.ca/cca/rtb/resource_list/sdinterestrate.html" },
      { label: "Manitoba news release: $2,000 threshold and 3% guideline for 2027 (Sept 3, 2026)", href: "https://news.gov.mb.ca/news/index.html?item=75138" },
      { label: "Residential Rent Regulation, M.R. 156/92", href: "https://web2.gov.mb.ca/laws/regs/current/156-92.php" },
    ],
  },
  AB: {
    noticeTitle: "What a Valid Notice Looks Like",
    notice: [
      "Section 14 of the Residential Tenancies Act says the notice must be in writing, show the date the increase takes effect, and be dated and signed by the landlord.",
      "It must be served on each tenant. Service Alberta's handbook says posting a notice in a common area isn't enough.",
      "The minimum notice is 12 full tenancy weeks for a weekly tenancy, 3 full tenancy months for a monthly tenancy, and 90 days for any other periodic tenancy. If your agreement promises longer notice, the longer period applies.",
      "A notice that doesn't meet these rules is void. Rent can't go up until a proper notice is served and the full notice period has passed.",
    ],
    exemptionsTitle: "Fixed Terms and Other Limits",
    exemptions: [
      "At least 365 days must pass from the start of the tenancy or the last increase, whichever is later. If the 365th day falls during a fixed term, rent can't go up until that fixed term ends. This holds even if the lease has a clause for an automatic increase mid-term.",
      "For a new fixed term with the same tenant, the rent is negotiated, but only once the 365-day minimum has passed.",
      "No increase is allowed for a periodic tenant who has been served a notice to end the tenancy because the unit is being converted to a condominium or needs major renovations that require it to be empty.",
    ],
    disputeTitle: "If You Paid an Invalid Increase",
    dispute: [
      "If you paid an increase under a notice that didn't follow section 14, you can recover the extra amount by applying to the Residential Tenancy Dispute Resolution Service (RTDRS) or to court.",
      "For a periodic tenancy, if you don't give notice to end the tenancy before the increase takes effect, the law treats you as having agreed to the new rent. So decide early whether to stay, negotiate or move.",
    ],
    example: {
      title: "Worked Example",
      lines: [
        "Your month-to-month tenancy began September 1, 2026 at $1,600, with rent due on the 1st.",
        "The first increase can't take effect before September 1, 2027 (365 days). The signed, dated notice has to be served by May 31, 2027, giving three full tenancy months (June, July and August).",
        "There's no cap on the amount, so the notice period is your chance to negotiate or find another place.",
      ],
    },
    table: {
      title: "Alberta Notice Periods at a Glance",
      caption: "Minimum written notice of a rent increase under section 14 of Alberta's Residential Tenancies Act.",
      head: ["Tenancy type", "Minimum notice"],
      rows: [
        ["Weekly periodic", "12 full tenancy weeks"],
        ["Monthly periodic", "3 full tenancy months"],
        ["Other periodic", "90 days"],
        ["Fixed term", "No increase during the term"],
      ],
    },
    sources: [
      { label: "Alberta.ca: During a tenancy (rent increases)", href: "https://www.alberta.ca/during-a-tenancy" },
      { label: "Residential Tenancies Act, SA 2004, c R-17.1 (Alberta King's Printer)", href: "https://kings-printer.alberta.ca/1266.cfm?display=html&isbncln=9780779844135&leg_type=Acts&page=R17P1.cfm" },
      { label: "Service Alberta RTA handbook: Rent increases (PDF)", href: "https://servicealberta.gov.ab.ca/pdf/RTA/Rent_increases.pdf" },
    ],
  },
  "ON-2018": {
    noticeTitle: "Notice Still Applies to Exempt Units",
    notice: [
      "Whether or not your unit is exempt, rent can go up only if at least 12 months have passed since the last increase or the start of the tenancy.",
      "The landlord must give written notice on the proper Landlord and Tenant Board form at least 90 days before the increase takes effect. For most units that's Form N1, Notice of Rent Increase.",
      "A notice that's late or not on the proper form doesn't start the clock.",
    ],
    exemptionsTitle: "Exactly What Ontario Exempts",
    exemptions: [
      "Ontario's guideline doesn't apply to new buildings, additions to existing buildings, or most new basement apartments occupied for the first time for residential purposes after November 15, 2018.",
      "It also doesn't apply when a tenancy turns over, since the landlord and the new tenant agree on the rent. Community housing, long-term care homes and commercial properties are also excluded.",
      "In care homes such as retirement homes, the guideline applies only to the rent part of the bill, not to services such as meals, nursing or cleaning.",
    ],
    disputeTitle: "How to Dispute an Increase",
    dispute: [
      "If the notice wasn't proper, or you believe the rent went up by an improper amount, you can dispute it at the Landlord and Tenant Board within 12 months after the new amount was first charged.",
      "After 12 months without a challenge, the increase is generally treated as lawful, so don't wait.",
      "If your landlord says your unit is exempt, ask when it was first occupied for residential purposes and keep their answer in writing.",
    ],
    example: {
      title: "Worked Example: Exempt vs. Rent-Controlled",
      lines: [
        "Two tenants each pay $2,000 and are due for an increase on June 1, 2027.",
        "Unit A was first occupied in 2015, so the 2027 guideline of 1.9% applies: at most $38, for $2,038, unless the LTB approves more.",
        "Unit B is in a building first occupied in 2020, so it's exempt from the guideline: the landlord could ask for $2,300. Both landlords must still serve proper notice at least 90 days ahead, by about March 3, 2027, and wait 12 months between increases.",
      ],
    },
    table: {
      title: "Ontario Guideline Since the Exemption Began",
      caption: "The annual guideline that applies to rent-controlled units (it doesn't apply to post-November 15, 2018 units). Source: ontario.ca.",
      head: ["Year", "Guideline"],
      rows: [
        ["2027", "1.9%"],
        ["2026", "2.1%"],
        ["2025", "2.5%"],
        ["2024", "2.5%"],
        ["2023", "2.5%"],
        ["2022", "1.2%"],
        ["2021", "0% (rent freeze)"],
        ["2020", "2.2%"],
        ["2019", "1.8%"],
      ],
      more: { label: "Full Ontario rent increase history since 1991", href: "/ontario-rent-increase-history" },
    },
    sources: [
      { label: "Ontario.ca: Residential rent increases", href: "https://www.ontario.ca/page/residential-rent-increases" },
      { label: "Tribunals Ontario: LTB forms (Form N1)", href: "https://tribunalsontario.ca/ltb/forms/" },
    ],
  },
};
