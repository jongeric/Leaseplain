// Data-driven "Answers" hub — concise, directly-worded responses to the exact
// questions renters type/ask, optimized for featured snippets and AI answers
// (QAPage schema). Each answer links out to the deeper guide for detail.
import { US_ANSWERS } from "./usAnswers";

export interface AnswerBlock {
  type: "p" | "list";
  text?: string;
  items?: string[];
}

export interface AnswerDef {
  seoTitle?: string; // optional search-result title override (H1 stays the question)
  slug: string;
  question: string;
  category: "Rent" | "Eviction" | "Deposits" | "Repairs" | "Privacy" | "Moving" | "Pets";
  shortAnswer: string; // the snippet — 1-3 sentences, direct
  blocks: AnswerBlock[];
  related: Array<{ label: string; href: string }>;
  keywords: string[];
  // SEO plan P11: optional expanded-answer sections. Only add facts verified
  // against the linked official source.
  rule?: { text: string; sources: Array<{ label: string; url: string }> };
  exceptions?: string[];
  steps?: Array<{ text: string; href?: string; linkLabel?: string }>;
  example?: string;
  /** Month the expanded facts were last checked against the sources, e.g. "December 2026". */
  checked?: string;
}

export const ANSWERS: AnswerDef[] = [
  {
    slug: "how-much-can-my-landlord-raise-my-rent-in-ontario",
    question: "How much can my landlord raise my rent in Ontario?",
    category: "Rent",
    shortAnswer:
      "For most units, no more than the annual guideline — 2.1% for 2026 and 1.9% for 2027 — with at least 90 days' written notice on Form N1, and only once every 12 months. Units first occupied after November 15, 2018 are exempt from the guideline, so there's no percentage cap, but the notice and once-a-year rules still apply.",
    blocks: [
      { type: "p", text: "Ontario sets a rent increase guideline each year. For 2026 it's 2.1%. A landlord of a rent-controlled unit can't exceed that without approval from the Landlord and Tenant Board (LTB) for an above-guideline increase." },
      { type: "p", text: "Three rules always apply, guideline or not: at least 90 days' written notice on Form N1 (or Form N2 for a unit partly exempt from the guideline), no more than one increase every 12 months, and the increase can't take effect until 12 months after you moved in." },
    ],
    related: [
      { label: "2026 rent increase guideline", href: "/blog/ontario-rent-increase-guideline-2026" },
      { label: "Why isn't my rent capped? (post-2018)", href: "/blog/post-2018-rent-control-exemption-ontario" },
      { label: "Rent Increase Calculator", href: "/tools/rent-increase-calculator" },
    ],
    keywords: ["how much can landlord raise rent ontario", "rent increase limit ontario 2026"],
  },
  {
    slug: "can-my-landlord-raise-rent-more-than-once-a-year-ontario",
    question: "Can my landlord raise my rent more than once a year in Ontario?",
    category: "Rent",
    shortAnswer:
      "No. In Ontario your rent can only be increased once every 12 months, and not until at least 12 months after you moved in or after your last increase — with 90 days' written notice on Form N1.",
    blocks: [
      { type: "p", text: "This 12-month rule applies to all tenancies, including units exempt from the rent increase guideline. A second increase within the same 12-month window is not valid, even if you were given notice." },
    ],
    related: [
      { label: "2026 rent increase guideline", href: "/blog/ontario-rent-increase-guideline-2026" },
      { label: "Rent increase dispute letter", href: "/letters/rent-increase-dispute-letter" },
    ],
    keywords: ["rent increase frequency ontario", "how often can rent go up ontario"],
  },
  {
    slug: "can-my-landlord-evict-me-without-a-reason-ontario",
    question: "Can my landlord evict me without a reason in Ontario?",
    category: "Eviction",
    shortAnswer:
      "No. A landlord can only end your tenancy for a specific reason allowed by the Residential Tenancies Act, using the correct notice form — and you can only actually be evicted by an order of the Landlord and Tenant Board, enforced by the Sheriff.",
    blocks: [
      { type: "p", text: "Common grounds include non-payment of rent (N4), the landlord or a buyer needing the unit for their own use (N12), or serious problems caused by the tenant (N5/N7). Each has strict requirements." },
      { type: "p", text: "An eviction notice is not an eviction. You have the right to dispute it at the LTB, and a landlord can never lock you out or remove your belongings on their own." },
    ],
    related: [
      { label: "How to fight an illegal eviction", href: "/blog/how-to-fight-an-illegal-eviction-ontario" },
      { label: "N12 (own-use) evictions", href: "/blog/n12-eviction-ontario" },
      { label: "Got an N4?", href: "/blog/n4-non-payment-rent-ontario" },
    ],
    keywords: ["eviction without reason ontario", "can landlord evict me ontario"],
  },
  {
    slug: "what-happens-if-i-cant-pay-rent-ontario",
    question: "What happens if I can't pay my rent in Ontario?",
    category: "Eviction",
    shortAnswer:
      "Your landlord can serve an N4 notice giving you at least 7 days to pay (for N4s given on or after September 21, 2026). If you pay everything owed by the deadline, the notice is void and you stay. Even after that, you can generally 'pay and stay' by clearing the arrears plus costs before the Sheriff enforces an eviction order.",
    blocks: [
      { type: "p", text: "An N4 is only the first step — not an eviction. After the termination date, the landlord must file with the LTB and wait for a hearing, where you can propose a payment plan." },
      { type: "p", text: "Don't move out just because you received an N4, and don't ignore it either. Get advice from a community legal clinic if you can't catch up." },
    ],
    related: [
      { label: "Got an N4? Full guide", href: "/blog/n4-non-payment-rent-ontario" },
      { label: "Find a tenant lawyer or paralegal", href: "/tenant-lawyer" },
    ],
    keywords: ["cant pay rent ontario", "behind on rent ontario eviction"],
  },
  {
    slug: "can-my-landlord-charge-a-damage-deposit-ontario",
    question: "Can my landlord charge a damage deposit in Ontario?",
    category: "Deposits",
    shortAnswer:
      "No. Ontario only allows a last month's rent deposit. Damage deposits, cleaning deposits, and pet deposits are illegal, and you can apply to the LTB to recover any you were charged.",
    blocks: [
      { type: "p", text: "The one permitted deposit — last month's rent — can only be applied to your final month of rent, never to damage or cleaning. A refundable key deposit capped at the actual replacement cost is the only other allowed charge." },
      { type: "p", text: "Your landlord also owes you interest on the rent deposit every year, at the guideline rate (2.1% for 2026; 1.9% for 2027)." },
    ],
    related: [
      { label: "Last month's rent deposit rules", href: "/blog/last-months-rent-deposit-ontario" },
      { label: "Deposit interest request letter", href: "/letters/deposit-interest-letter" },
    ],
    keywords: ["damage deposit ontario illegal", "security deposit ontario"],
  },
  {
    slug: "can-my-landlord-keep-my-deposit-for-cleaning-ontario",
    question: "Can my landlord keep my deposit for cleaning in Ontario?",
    category: "Deposits",
    shortAnswer:
      "No. The last month's rent deposit can only be applied to your final month's rent — not cleaning, not damage, not arrears. If the landlord thinks you owe for damage, they must apply to the LTB and prove it.",
    blocks: [
      { type: "p", text: "Landlords also can't charge you for normal wear and tear. Document the unit with dated photos at move-out to protect yourself." },
    ],
    related: [
      { label: "Normal wear and tear vs damage", href: "/blog/normal-wear-and-tear-vs-damage-canada" },
      { label: "Moving out checklist", href: "/blog/moving-out-ontario-checklist" },
    ],
    keywords: ["landlord keep deposit cleaning ontario", "deposit deductions ontario"],
  },
  {
    slug: "can-my-landlord-enter-without-notice-ontario",
    question: "Can my landlord enter my apartment without notice in Ontario?",
    category: "Privacy",
    shortAnswer:
      "Only in a genuine emergency. Otherwise your landlord must give at least 24 hours' written notice and enter between 8 a.m. and 8 p.m. for a lawful reason, such as repairs or a scheduled showing.",
    blocks: [
      { type: "p", text: "The notice must state the reason and a time. Routine 'random' inspections or dropping by unannounced are not allowed. Repeated illegal entry can be challenged with a T2 application at the LTB." },
    ],
    related: [
      { label: "Landlord entry & your privacy", href: "/blog/landlord-entry-notice-canada" },
    ],
    keywords: ["landlord enter without notice ontario", "24 hours notice ontario"],
  },
  {
    slug: "can-my-landlord-shut-off-my-heat-or-utilities-ontario",
    question: "Can my landlord shut off my heat or utilities in Ontario?",
    category: "Repairs",
    shortAnswer:
      "No. Heat, water, electricity, and fuel are vital services. A landlord can never deliberately shut them off or interfere with them — not even if you owe rent. Heat must meet the minimum temperature set by your municipality during the heating season.",
    blocks: [
      { type: "p", text: "If a vital service fails, notify your landlord in writing, call municipal property standards, and consider a T6 application at the LTB, which can order repairs and a rent abatement." },
    ],
    related: [
      { label: "Heat & air conditioning rules", href: "/blog/landlord-heat-air-conditioning-ontario" },
      { label: "Can I withhold rent over repairs?", href: "/blog/withholding-rent-repairs-ontario" },
    ],
    keywords: ["landlord shut off utilities ontario", "no heat apartment ontario"],
  },
  {
    slug: "can-my-landlord-say-no-pets-in-ontario",
    question: "Can my landlord say no pets in Ontario?",
    category: "Rent",
    shortAnswer:
      "A 'no pets' clause in your lease is void in Ontario — it has no legal effect, even if you signed it. A landlord can refuse to rent to a pet owner before you sign, but can't evict you just for having a pet once you're a tenant.",
    blocks: [
      { type: "p", text: "There are narrow exceptions: a pet causing serious damage or disturbance, a genuine severe allergy in a small building, dangerous animals, or a condo declaration that bans a species. The landlord must prove the problem at the LTB." },
    ],
    related: [
      { label: "No-pet clauses explained", href: "/blog/no-pet-clause-ontario" },
    ],
    keywords: ["no pets clause ontario", "can landlord ban pets ontario"],
  },
  {
    slug: "how-much-notice-do-i-give-to-move-out-ontario",
    question: "How much notice do I have to give to move out in Ontario?",
    category: "Moving",
    shortAnswer:
      "Generally 60 days' written notice for a monthly tenancy, with the termination date on the last day of a rental period, using Form N9. Weekly tenancies need 28 days. A fixed-term lease usually can't be ended early just by giving notice.",
    blocks: [
      { type: "p", text: "To leave before a fixed term ends, you'd typically assign or sublet, or agree with your landlord to end early (Form N11). If you do nothing at the end of a fixed term, the tenancy simply continues month-to-month." },
    ],
    related: [
      { label: "How much notice to move out", href: "/blog/notice-to-move-out-ontario" },
      { label: "Notice to end tenancy letter", href: "/letters/notice-to-end-tenancy-letter" },
    ],
    keywords: ["notice to move out ontario", "60 day notice ontario"],
  },
  {
    slug: "can-i-sublet-my-apartment-in-ontario",
    question: "Can I sublet my apartment in Ontario?",
    category: "Moving",
    shortAnswer:
      "Yes, with your landlord's consent — which they can't unreasonably withhold. In a sublet you return before your tenancy ends; in an assignment you transfer it and leave for good. A landlord can only charge their actual costs, not a fee, and you can't charge a subtenant more than your lawful rent.",
    blocks: [
      { type: "p", text: "If the landlord unreasonably refuses or doesn't respond within seven days, you can apply to the LTB or, after asking to assign, give notice to end your tenancy on 30 days' notice." },
    ],
    related: [
      { label: "Subletting & assignment guide", href: "/blog/subletting-assignment-ontario" },
    ],
    keywords: ["can i sublet ontario", "assign lease ontario"],
  },

  // ---- Ontario: additional high-intent questions ----
  {
    slug: "does-my-landlord-have-to-give-me-a-rent-receipt-ontario",
    question: "Does my landlord have to give me a rent receipt in Ontario?",
    category: "Rent",
    shortAnswer:
      "Yes. On request, your Ontario landlord must give you a free rent receipt — and this applies even after you've moved out, for up to 12 months after the tenancy ends. They can't charge you for it.",
    blocks: [
      { type: "p", text: "A receipt should show the address, what the payment was for, the amount, the date, and the landlord's name. Receipts are useful proof for the LTB, for benefits and taxes, and if a payment is ever disputed." },
    ],
    related: [
      { label: "Last month's rent deposit rules", href: "/blog/last-months-rent-deposit-ontario" },
    ],
    keywords: ["rent receipt ontario", "does landlord have to give receipt ontario"],
  },
  {
    slug: "can-my-landlord-show-my-unit-to-buyers-ontario",
    question: "Can my landlord show my apartment to buyers or new tenants in Ontario?",
    category: "Privacy",
    shortAnswer:
      "Yes, but generally only with at least 24 hours' written notice stating a time between 8 a.m. and 8 p.m. — unless you agree to a specific showing. If the unit is being sold, the landlord (or their agent) can show it, but your privacy rights and the notice rules still apply.",
    blocks: [
      { type: "p", text: "There is a narrow exception: once either party has given notice to end the tenancy, a landlord can show the unit to prospective tenants with only reasonable effort to tell you, though good landlords still give proper notice." },
    ],
    related: [
      { label: "Landlord entry & notice rules", href: "/blog/landlord-entry-notice-canada" },
      { label: "When your landlord sells", href: "/blog/landlord-selling-property-tenant-rights" },
    ],
    keywords: ["landlord showing apartment ontario", "landlord entry to show unit ontario"],
    rule: {
      text: "Under Ontario's Residential Tenancies Act (s. 27), a landlord can enter to show your unit to a prospective buyer only after giving you written notice at least 24 hours in advance, stating the reason, the date and a time between 8 a.m. and 8 p.m. A real estate agent can enter only with the landlord's written authorization. If you or the landlord have already given notice to end the tenancy, the landlord can show the unit to prospective tenants without written notice, between 8 a.m. and 8 p.m., after informing you or making a reasonable effort to.",
      sources: [
        { label: "Residential Tenancies Act, 2006 (Ontario e-Laws)", url: "https://www.ontario.ca/laws/statute/06r17" },
        { label: "LTB Interpretation Guideline 19: Landlord's right of entry", url: "https://tribunalsontario.ca/documents/ltb/Interpretation%20Guidelines/19%20-%20The%20Landlords%20Right%20of%20Entry%20into%20a%20Rental%20Unit.html" },
      ],
    },
    exceptions: [
      "You can always agree to a specific showing time with less notice.",
      "A sale on its own doesn't end your tenancy: your lease carries on with the new owner.",
    ],
    steps: [
      { text: "Check each notice for the reason, the date and an 8 a.m. to 8 p.m. time." },
      { text: "Keep a dated log of showings and any entries without proper notice." },
      { text: "If entries become excessive or improper, you can file a T2 application with the LTB.", href: "/blog/landlord-selling-property-tenant-rights", linkLabel: "Your rights when the landlord sells" },
    ],
    example: "On Monday at 3 p.m. your landlord emails a notice: the agent will show the unit to buyers on Tuesday between 4 and 6 p.m. That is more than 24 hours' written notice with a reason and a window inside 8 a.m. to 8 p.m., so the showing can go ahead even if you're not home.",
    checked: "December 2026",
  },
  {
    slug: "how-long-does-an-eviction-take-ontario",
    question: "How long does an eviction take in Ontario?",
    category: "Eviction",
    shortAnswer:
      "Usually several months. The landlord must first serve the correct notice, then apply to the LTB, wait for a hearing, and obtain an order — and only the Sheriff can actually enforce it. Backlogs at the LTB have made the process take many months in recent years.",
    blocks: [
      { type: "p", text: "You cannot be removed the day a notice expires. Each stage has its own timeline, and you have the right to a hearing and to respond before any eviction order is made or enforced." },
    ],
    related: [
      { label: "LTB wait times in 2026", href: "/blog/ltb-wait-times-2026" },
      { label: "How to fight an illegal eviction", href: "/blog/how-to-fight-an-illegal-eviction-ontario" },
    ],
    keywords: ["how long does eviction take ontario", "ontario eviction timeline"],
  },
  {
    slug: "can-my-landlord-charge-a-late-fee-ontario",
    question: "Can my landlord charge a late fee for rent in Ontario?",
    category: "Rent",
    shortAnswer:
      "No. Ontario landlords cannot charge late fees, interest, or penalties for rent paid late. A lease clause imposing a late fee is not enforceable under the Residential Tenancies Act.",
    blocks: [
      { type: "p", text: "Persistent late payment can be a ground for the landlord to end the tenancy (Form N8, then an application to the LTB), but they still can't add monetary late-payment penalties. Since September 21, 2026, the LTB uses the definition in s. 8.1 of O. Reg. 516/06: rent paid more than seven days after the due date at least three times within a six-month period (a payment doesn't count as late just because the landlord applied it to other amounts you owed, such as arrears). The LTB may also find persistent late payment in other circumstances. If you've been charged one, you can dispute it." },
    ],
    related: [
      { label: "Got an N4? Non-payment explained", href: "/blog/n4-non-payment-rent-ontario" },
    ],
    keywords: ["late fee rent ontario", "can landlord charge late fee ontario"],
  },
  {
    slug: "can-my-landlord-refuse-to-return-my-last-months-rent-ontario",
    question: "Can my landlord keep my last month's rent deposit in Ontario?",
    category: "Deposits",
    shortAnswer:
      "No — the last month's rent (LMR) deposit must be applied to your actual last month of rent. A landlord can't keep it for cleaning, damage, or any other purpose, and they owe you interest on it every year at the rent-increase guideline rate.",
    blocks: [
      { type: "p", text: "If your rent has increased since you paid the deposit, the landlord can ask you to top it up, or apply the annual interest toward that. They can't use the LMR deposit as a damage deposit." },
    ],
    related: [
      { label: "Last month's rent deposit rules", href: "/blog/last-months-rent-deposit-ontario" },
      { label: "Deposit interest calculator", href: "/tools/deposit-interest-calculator" },
    ],
    keywords: ["last months rent deposit ontario", "can landlord keep lmr deposit ontario"],
  },
  {
    slug: "what-is-the-rent-increase-guideline-for-2027-ontario",
    question: "What is the Ontario rent increase guideline for 2027?",
    category: "Rent",
    shortAnswer:
      "The 2027 rent increase guideline is 1.9% — the lowest since 2022 (1.2%). It's the most a landlord can raise rent on most rent-controlled units in 2027 without LTB approval, with 90 days' written notice and only once every 12 months.",
    blocks: [
      { type: "p", text: "Units first occupied after November 15, 2018 are exempt from the guideline, so there's no percentage cap on them — but the 90-day notice and once-a-year rules still apply." },
    ],
    related: [
      { label: "Ontario rent increase history (2020–2027)", href: "/ontario-rent-increase-history" },
      { label: "2026 rent increase guideline", href: "/blog/ontario-rent-increase-guideline-2026" },
    ],
    keywords: ["ontario rent increase guideline 2027", "rent increase 2027 ontario"],
  },
  {
    slug: "can-my-landlord-increase-rent-on-a-new-building-ontario",
    question: "Why can my landlord raise my rent by any amount in Ontario?",
    category: "Rent",
    shortAnswer:
      "If your unit was first occupied for residential purposes after November 15, 2018, it's exempt from Ontario's rent-increase guideline, so there's no percentage cap. The landlord still needs to give 90 days' written notice and can only increase once every 12 months.",
    blocks: [
      { type: "p", text: "This exemption is why many tenants in newer buildings face large increases. Your security of tenure and all other RTA protections still apply — the exemption is only from the guideline percentage." },
    ],
    related: [
      { label: "The post-2018 rent control exemption", href: "/blog/post-2018-rent-control-exemption-ontario" },
    ],
    keywords: ["post 2018 rent exemption ontario", "no rent cap new building ontario"],
  },

  // ---- British Columbia ----
  {
    slug: "how-much-can-my-landlord-raise-my-rent-in-bc",
    question: "How much can my landlord raise my rent in BC?",
    category: "Rent",
    shortAnswer:
      "No more than the maximum allowable rent increase BC sets each year, and only once every 12 months, with at least three full months' written notice on the approved form. There's no percentage increase allowed above the annual limit except in narrow RTB-approved cases.",
    blocks: [
      { type: "p", text: "The cap applies while you stay in the unit. BC has no vacancy control, so a landlord can set any rent for a new tenant once you move out." },
    ],
    related: [
      { label: "BC rent increase rules", href: "/blog/bc-rent-increase-rules" },
      { label: "BC 2026 rent increase guide", href: "/blog/bc-rent-increase-2026" },
    ],
    keywords: ["how much can landlord raise rent bc", "bc rent increase limit"],
  },
  {
    slug: "how-much-notice-to-move-out-bc",
    question: "How much notice do I have to give to move out in BC?",
    category: "Moving",
    shortAnswer:
      "For a month-to-month tenancy, at least one full month's written notice, and it must be received before the day rent is due. A fixed-term lease commits you until the end date unless you assign, sublet, or reach an agreement to end early.",
    blocks: [
      { type: "p", text: "To leave at the end of a month, give notice before the first day of the preceding month. Keep proof of when you gave notice." },
    ],
    related: [
      { label: "How much notice to end a tenancy in BC", href: "/blog/bc-notice-to-end-tenancy" },
      { label: "Breaking a lease in BC", href: "/blog/bc-breaking-a-lease" },
    ],
    keywords: ["how much notice to move out bc", "notice to end tenancy bc"],
  },
  {
    slug: "how-much-deposit-can-a-landlord-charge-in-bc",
    question: "How much deposit can a landlord charge in BC?",
    category: "Deposits",
    shortAnswer:
      "A security deposit can be no more than half of one month's rent. If pets are allowed, the landlord can also collect a pet damage deposit of up to another half month's rent — but the two together can't exceed one month's rent.",
    blocks: [
      { type: "p", text: "Landlords can't charge extra cleaning, key, or administration deposits. Any deposit must be returned within 15 days of the tenancy ending and your giving a forwarding address, or the landlord may owe you double." },
    ],
    related: [
      { label: "BC security deposit rules", href: "/blog/bc-security-deposit-rules" },
    ],
    keywords: ["how much deposit can landlord charge bc", "damage deposit bc"],
  },
  {
    slug: "when-do-i-get-my-deposit-back-in-bc",
    seoTitle: "How Long Does a Landlord Have to Return a Deposit in BC? | LeasePlain",
    question: "When does my landlord have to return my deposit in BC?",
    category: "Deposits",
    shortAnswer:
      "Within 15 days of the later of the day your tenancy ends and the day you give your forwarding address in writing. Within that window the landlord must return the deposit (with interest) or apply to the RTB to keep part of it — otherwise they generally owe you double.",
    blocks: [
      { type: "p", text: "Give your forwarding address in writing and keep proof of when the landlord receives it — under section 38(1) of BC's Residential Tenancy Act, the 15 days run from the later of the date the tenancy ends and the date the landlord receives your forwarding address in writing. You must provide your forwarding address within 1 year of the tenancy ending (RTA s. 39), or you extinguish your right to the deposit." },
      { type: "p", text: "Your landlord cannot deduct money for alleged damage unless you agree in writing or the RTB orders it — and if the landlord failed to complete a move-in or move-out condition inspection report, they generally lose the right to claim against the deposit for damage (RTA s. 24 and s. 36). If they miss the 15-day deadline without your written consent or an RTB application, you can apply through the RTB for double the deposit." },
    ],
    related: [
      { label: "BC security deposit rules", href: "/blog/bc-security-deposit-rules" },
      { label: "British Columbia tenant rights", href: "/canada/british-columbia" },
      { label: "Deposit return calculator", href: "/tools/deposit-calculator" },
      { label: "Vancouver tenant legal help", href: "/tenant-lawyer/vancouver" },
    ],
    keywords: ["when do i get my deposit back bc", "deposit return 15 days bc"],
    rule: {
      text: "Under BC's Residential Tenancy Act, once your tenancy has ended and the landlord has your forwarding address in writing, they have 15 days to return your security deposit and any pet damage deposit, with any interest owed, or to apply to the Residential Tenancy Branch to keep some of it. They can't keep any of it on their own without your written agreement or an RTB order.",
      sources: [
        { label: "BC government: Tenancy deposits and fees", url: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/starting-a-tenancy/deposits-fees" },
        { label: "BC government: Moving out of rental units", url: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/ending-a-tenancy/moving-out-of-rental-units" },
      ],
    },
    exceptions: [
      "You can give your forwarding address up to one year after the tenancy ends. If you don't, the landlord may keep the deposit.",
      "If the landlord applies to the RTB within the 15 days, they can hold the deposit until the decision.",
      "Deposit interest set by the BC government is 0% for 2026 (0.95% for 2025), so interest is often small.",
    ],
    steps: [
      { text: "Serve your forwarding address in writing using an approved method, and keep proof of the date." },
      { text: "Wait 15 days. If nothing arrives and the landlord hasn't applied, you can make a direct request to the RTB 20 days after the tenancy ended and you gave the address." },
      { text: "The landlord may be ordered to pay you double the deposit.", href: "/tools/deposit-calculator", linkLabel: "Deposit return calculator" },
    ],
    example: "Your tenancy ends on June 30 and you email your forwarding address the same day (if email service is allowed between you). The landlord has until July 15 to return your $900 deposit or apply to the RTB. If they do neither, you can apply for a direct request and may be awarded $1,800.",
    checked: "December 2026",
  },
  {
    slug: "can-my-landlord-evict-me-without-a-reason-bc",
    question: "Can my landlord evict me without a reason in BC?",
    category: "Eviction",
    shortAnswer:
      "No. A BC landlord can only end your tenancy for a reason allowed by the Residential Tenancy Act, using the correct notice — and you can only be removed by an order of possession from the RTB, enforced by a court bailiff. Most notices can be disputed within a short deadline.",
    blocks: [
      { type: "p", text: "For the landlord's own use or renovations, longer notice and compensation apply. If they don't follow through on the stated reason, you may be entitled to significant compensation." },
    ],
    related: [
      { label: "BC eviction notices & the RTB", href: "/blog/bc-eviction-notices-rtb" },
    ],
    keywords: ["can landlord evict without reason bc", "no fault eviction bc"],
    rule: {
      text: "BC's Residential Tenancy Act only lets a landlord end a tenancy for the reasons it lists, such as unpaid rent, cause, the landlord's or a buyer's use of the unit, or renovations or demolition, and each reason has its own notice form and period. You only have to leave by the date in a valid notice you don't dispute, or under an RTB order of possession.",
      sources: [
        { label: "BC government: Types of evictions", url: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/ending-a-tenancy/evictions/types-of-evictions" },
        { label: "RTB Policy Guideline 2A: Landlord's use", url: "https://www2.gov.bc.ca/assets/gov/housing-and-tenancy/residential-tenancies/policy-guidelines/gl02a.pdf" },
        { label: "RTB Policy Guideline 50: Compensation", url: "https://www2.gov.bc.ca/assets/gov/housing-and-tenancy/residential-tenancies/policy-guidelines/gl50.pdf" },
      ],
    },
    exceptions: [
      "Landlord's use notices received on or after June 18, 2025 must give at least three months' notice, and you have 21 days to dispute. Older notices had different periods.",
      "You have 10 days to dispute a One Month Notice for cause.",
      "With a valid landlord's-use notice you're entitled to one month's rent as compensation (you can withhold it from your last month's rent). If the landlord doesn't use the unit for the stated purpose for at least 12 months, they may have to pay you 12 months' rent, except in extenuating circumstances.",
    ],
    steps: [
      { text: "Check the notice type, the date you received it and the dispute deadline printed on it." },
      { text: "If you disagree, apply for dispute resolution with the Residential Tenancy Branch before the deadline." },
      { text: "Keep paying rent while you dispute, and keep copies of everything.", href: "/blog/bc-eviction-notices-rtb", linkLabel: "BC eviction notices explained" },
    ],
    example: "You receive a Three Month Notice for Landlord's Use on July 2. You have 21 days to dispute it. If you accept it, you're owed one month's rent as compensation, and if the landlord re-rents the unit two months after you leave, you can apply to the RTB for 12 months' rent.",
    checked: "December 2026",
  },
  {
    slug: "can-my-landlord-enter-without-notice-bc",
    question: "Can my landlord enter my unit without notice in BC?",
    category: "Privacy",
    shortAnswer:
      "Generally no. A BC landlord must give at least 24 hours' written notice stating the reason and a time between 8 a.m. and 9 p.m., unless you agree, it's an emergency, or you've abandoned the unit. Repeated entry without proper notice is a violation of your rights.",
    blocks: [
      { type: "p", text: "If a landlord keeps entering without notice, document each time and apply to the RTB — the Branch can order them to stop and award compensation." },
    ],
    related: [
      { label: "Landlord entry & notice rules", href: "/blog/landlord-entry-notice-canada" },
    ],
    keywords: ["landlord enter without notice bc", "landlord entry rules bc"],
  },

  // ---- Alberta ----
  {
    slug: "is-there-rent-control-in-alberta",
    question: "Is there rent control in Alberta?",
    category: "Rent",
    shortAnswer:
      "No. Alberta has no rent control, so there's no percentage cap on how much a landlord can raise the rent. However, rent can only be increased once every 12 months, never during the first year of a tenancy, and only with proper written notice.",
    blocks: [
      { type: "p", text: "Because there's no cap, a fixed-term lease (which locks your rent for the whole term) can be valuable protection in a rising market." },
    ],
    related: [
      { label: "Alberta rent increase rules", href: "/blog/alberta-rent-increase-rules" },
    ],
    keywords: ["is there rent control in alberta", "rent increase cap alberta"],
  },
  {
    slug: "how-much-notice-for-a-rent-increase-in-alberta",
    question: "How much notice does my landlord need to raise rent in Alberta?",
    category: "Rent",
    shortAnswer:
      "For a month-to-month tenancy, at least three full tenancy months' written notice. For a weekly tenancy, at least 12 tenancy weeks' notice. For any other periodic tenancy, such as a yearly one, at least 90 days' notice. Rent can't be raised at all during a fixed term, and only once every 12 months.",
    blocks: [
      { type: "p", text: "There's no cap on the amount in Alberta, so the timing and notice rules — plus your option to move at the end of the term — are your main protections." },
    ],
    related: [
      { label: "Alberta rent increase rules", href: "/blog/alberta-rent-increase-rules" },
    ],
    keywords: ["rent increase notice alberta", "how much notice rent increase alberta"],
  },
  {
    slug: "how-much-notice-to-move-out-alberta",
    question: "How much notice do I have to give to move out in Alberta?",
    category: "Moving",
    shortAnswer:
      "For a month-to-month tenancy, at least one full tenancy month's written notice, served on or before the first day of that tenancy month. A weekly tenancy needs one tenancy week. A fixed-term lease ends on its last day without notice, even if your agreement says notice is required.",
    blocks: [
      { type: "p", text: "Leaving a fixed term early is breaking the lease — you'll want to assign, sublet, or agree with the landlord to limit what you owe." },
    ],
    related: [
      { label: "How much notice to end a tenancy in Alberta", href: "/blog/alberta-notice-to-end-tenancy" },
      { label: "Breaking a lease in Alberta", href: "/blog/alberta-breaking-a-lease" },
    ],
    keywords: ["how much notice to move out alberta", "notice to end tenancy alberta"],
  },
  {
    slug: "how-much-deposit-can-a-landlord-charge-in-alberta",
    question: "How much deposit can a landlord charge in Alberta?",
    category: "Deposits",
    shortAnswer:
      "No more than one month's rent as of the start of the tenancy. Alberta doesn't allow a separate additional pet deposit on top — the total security (damage) deposit is capped at one month's rent, and it must be held in an interest-bearing trust account.",
    blocks: [
      { type: "p", text: "The landlord must pay interest at the prescribed rate. Within 10 days of the tenant giving up possession, the landlord must return the full deposit plus interest if there are no deductions, or the balance with a statement of account or an estimate of deductions. Any final statement and money owing are due within 30 days." },
    ],
    related: [
      { label: "Alberta security deposit rules", href: "/blog/alberta-security-deposit-rules" },
    ],
    keywords: ["how much deposit can landlord charge alberta", "damage deposit alberta"],
  },
  {
    slug: "when-do-i-get-my-deposit-back-in-alberta",
    question: "When do I get my security deposit back in Alberta?",
    category: "Deposits",
    shortAnswer:
      "Within 10 days of you giving up possession, your landlord must return the full deposit plus interest if there are no deductions, or the balance with a statement of account listing the deductions (or an estimate of deductions, returning any money that won't be used). If an estimate was given, you must receive a final statement and any money owing within 30 days after the tenancy ends. Deductions can include unpaid rent, cleaning, repairs or other costs such as utilities, late fees or legal fees, but not normal wear and tear.",
    blocks: [
      { type: "p", text: "If you disagree with a deduction, ask for the itemized statement and file a claim through the RTDRS or the Alberta Court of Justice. Move-out photos and the inspection report are strong evidence." },
    ],
    related: [
      { label: "Alberta security deposit rules", href: "/blog/alberta-security-deposit-rules" },
    ],
    keywords: ["when do i get deposit back alberta", "deposit return 10 days alberta"],
  },
  {
    slug: "can-my-landlord-evict-me-without-a-reason-alberta",
    question: "Can my landlord evict me without a reason in Alberta?",
    category: "Eviction",
    shortAnswer:
      "For a monthly periodic tenancy, a landlord can end it only for reasons the Act allows (like the landlord or a relative moving in, or a completed sale where the buyer asks in writing), with at least three tenancy months' notice, or one year for major renovations that need the unit empty. For non-payment or a substantial breach, shorter notice applies. Only a court order and a bailiff can actually remove you.",
    blocks: [
      { type: "p", text: "A fixed-term lease simply ends on its last day. In all cases, a landlord can't lock you out or remove your belongings without an order from the RTDRS or the Court." },
    ],
    related: [
      { label: "The Alberta eviction process", href: "/blog/alberta-eviction-process" },
    ],
    keywords: ["can landlord evict without reason alberta", "no fault eviction alberta"],
  },

  // ---- Quebec ----
  {
    slug: "can-a-landlord-ask-for-a-deposit-in-quebec",
    question: "Can a landlord ask for a security deposit in Quebec?",
    category: "Deposits",
    shortAnswer:
      "No. Under article 1904 of the Civil Code of Québec, a landlord can't require any deposit — no damage deposit, last month's rent, pet deposit, or key deposit — and can't require post-dated cheques. The most they can ask for is the first month's rent.",
    blocks: [
      { type: "p", text: "If you paid a deposit that was demanded, you can ask for it back and, if refused, apply to the Tribunal administratif du logement (TAL). Landlords who demand illegal deposits can face penalties." },
    ],
    related: [
      { label: "Can a landlord ask for a deposit in Quebec?", href: "/blog/quebec-security-deposit-rules" },
    ],
    keywords: ["deposit illegal quebec", "can landlord ask deposit quebec"],
  },
  {
    slug: "can-i-refuse-a-rent-increase-in-quebec",
    question: "Can I refuse a rent increase in Quebec?",
    category: "Rent",
    shortAnswer:
      "Yes. Within one month of receiving the notice, you can refuse a rent increase in writing and stay in your home. Your tenancy continues at the existing rent, and the landlord must apply to the TAL to have the rent fixed.",
    blocks: [
      { type: "p", text: "Quebec has no fixed percentage cap; the TAL sets a fair increase based on the landlord's documented costs. Note that units in buildings five years old or newer may carry an 'F' clause that removes the right to contest for that period." },
    ],
    related: [
      { label: "Quebec rent increase rules", href: "/blog/quebec-rent-increase-rules" },
    ],
    keywords: ["refuse rent increase quebec", "how much can landlord raise rent quebec"],
  },
  {
    slug: "how-much-notice-to-end-my-lease-in-quebec",
    question: "How much notice do I give to end my lease in Quebec?",
    category: "Moving",
    shortAnswer:
      "Quebec leases renew automatically, so you must give written notice not to renew: for a lease of 12 months or more, between three and six months before it ends; for a shorter fixed term, one to two months; for a month-to-month lease, one to two months.",
    blocks: [
      { type: "p", text: "You generally can't break a fixed-term lease early just by giving notice. Your main options are to assign (cession de bail) or sublet, or to use one of the Civil Code's specific early-termination grounds (subsidized housing, a seniors'/care residence, or a threat to your safety)." },
    ],
    related: [
      { label: "Ending a lease in Quebec", href: "/blog/quebec-ending-your-lease" },
      { label: "Assigning or subletting in Quebec", href: "/blog/quebec-lease-assignment-sublet" },
    ],
    keywords: ["notice to end lease quebec", "quebec lease non-renewal notice"],
  },
  {
    slug: "can-my-landlord-take-back-my-apartment-in-quebec",
    question: "Can my landlord take back my apartment in Quebec?",
    category: "Eviction",
    shortAnswer:
      "Only in limited cases. An individual landlord can repossess (reprise de logement) to house themselves or a close family member, with six months' notice for a lease over six months. You can refuse, and the landlord must then get the TAL's approval — and bad-faith repossession can lead to damages in your favour.",
    blocks: [
      { type: "p", text: "Eviction to subdivide, substantially enlarge, or change the use of a dwelling is separate and entitles you to compensation. These evictions have been banned under a moratorium since June 6, 2024, and the ban now runs until June 6, 2029. Long-term senior tenants with modest income often have added protection from repossession and eviction." },
    ],
    related: [
      { label: "Repossession & eviction in Quebec", href: "/blog/quebec-repossession-eviction" },
    ],
    keywords: ["reprise de logement", "landlord take back apartment quebec"],
  },
  {
    slug: "can-i-sublet-or-assign-my-lease-in-quebec",
    question: "Can I sublet or assign my lease in Quebec?",
    category: "Moving",
    shortAnswer:
      "Yes. You notify the landlord with the proposed tenant's details, and they have 15 days to respond (no response means deemed consent). Under Bill 31 (eff. Feb 21, 2024, art. 1978.2 C.C.Q.), if the landlord refuses a lease assignment for a non-serious reason, your lease automatically ends (resiliates) on the proposed assignment date; for a sublet, they can only refuse for a serious reason. Assigning releases you from future obligations; subletting keeps you responsible.",
    blocks: [
      { type: "p", text: "The landlord can only charge reasonable expenses (like a credit check), not a fee or higher rent for agreeing. For a permanent move, assignment is usually the better choice because it ends your obligations." },
    ],
    related: [
      { label: "Assigning or subletting in Quebec", href: "/blog/quebec-lease-assignment-sublet" },
    ],
    keywords: ["cession de bail", "sublet quebec"],
  },

  // ---- Manitoba ----
  {
    slug: "how-much-can-my-landlord-raise-my-rent-in-manitoba",
    question: "How much can my landlord raise my rent in Manitoba?",
    category: "Rent",
    shortAnswer:
      "For most units, no more than the annual rent increase guideline — 3.0% for 2027 (1.8% for 2026) — once every 12 months, with at least three months' written notice. Some newer buildings and higher-rent units are exempt from the guideline.",
    blocks: [
      { type: "p", text: "A landlord who wants more than the guideline must apply to the Residential Tenancies Branch and justify it. You can object, and shouldn't pay above the guideline unless it's approved." },
    ],
    related: [
      { label: "Manitoba rent increase rules", href: "/blog/manitoba-rent-increase-rules" },
    ],
    keywords: ["manitoba rent increase 2026", "how much can landlord raise rent manitoba"],
  },
  {
    slug: "how-much-deposit-can-a-landlord-charge-in-manitoba",
    question: "How much deposit can a landlord charge in Manitoba?",
    category: "Deposits",
    shortAnswer:
      "No more than half of one month's rent, calculated on the full rent. It must be held in trust and earn interest, and returned within 14 days of the tenancy ending if the landlord has no claim against it.",
    blocks: [
      { type: "p", text: "Landlords can't charge extra cleaning or key deposits, but if they allow a pet they may charge a separate pet damage deposit of up to one month's rent (not for service animals). If your deposit isn't returned, contact the Residential Tenancies Branch." },
    ],
    related: [
      { label: "Manitoba security deposit rules", href: "/blog/manitoba-security-deposit-rules" },
    ],
    keywords: ["how much deposit manitoba", "damage deposit manitoba"],
  },
  {
    slug: "how-much-notice-to-move-out-manitoba",
    question: "How much notice do I have to give to move out in Manitoba?",
    category: "Moving",
    shortAnswer:
      "For a month-to-month tenancy, at least one full month's written notice, ending on the last day of a rental period. A written fixed-term tenancy ends on its end date if you don't renew; the landlord must offer you a renewal at least 3 months before it ends.",
    blocks: [
      { type: "p", text: "Give notice in writing and keep a copy. To leave at the end of a month, the landlord must receive your notice before that month begins." },
    ],
    related: [
      { label: "Notice to end a tenancy in Manitoba", href: "/blog/manitoba-notice-to-end-tenancy" },
    ],
    keywords: ["notice to move out manitoba", "notice to end tenancy manitoba"],
  },
  {
    slug: "can-my-landlord-evict-me-without-a-reason-manitoba",
    question: "Can my landlord evict me without a reason in Manitoba?",
    category: "Eviction",
    shortAnswer:
      "No. A landlord can only end a tenancy for a permitted reason with the correct notice — a notice for unpaid rent, which can be given once rent is three days overdue and which you can usually stop by paying in full before the move-out date, or at least three months for owner-occupation. Only the Residential Tenancies Branch process can force you out.",
    blocks: [
      { type: "p", text: "A landlord can't lock you out or remove your belongings without going through the Branch (and the Residential Tenancies Commission on appeal)." },
    ],
    related: [
      { label: "The Manitoba eviction process", href: "/blog/manitoba-eviction-process" },
    ],
    keywords: ["can landlord evict without reason manitoba", "eviction manitoba"],
  },

  // ---- Nova Scotia ----
  {
    slug: "how-much-can-my-landlord-raise-my-rent-in-nova-scotia",
    question: "How much can my landlord raise my rent in Nova Scotia?",
    category: "Rent",
    shortAnswer:
      "No more than 5% a year — a temporary rent cap extended through December 31, 2027 — and only once every 12 months, with at least four months' written notice.",
    blocks: [
      { type: "p", text: "The cap applies during your tenancy. When a new tenant moves in, the landlord can set a new starting rent, as there's no vacancy control. An increase above 5%, more than once a year, or without four months' notice isn't valid." },
    ],
    related: [
      { label: "Nova Scotia rent increase rules", href: "/blog/nova-scotia-rent-increase-rules" },
    ],
    keywords: ["nova scotia rent cap 2026", "how much can landlord raise rent nova scotia"],
  },
  {
    slug: "how-much-deposit-can-a-landlord-charge-in-nova-scotia",
    question: "How much deposit can a landlord charge in Nova Scotia?",
    category: "Deposits",
    shortAnswer:
      "No more than half of one month's rent. It must earn interest and be returned within 10 days of the tenancy ending if the landlord has no claim — otherwise they must apply to the Residential Tenancies Program to keep it.",
    blocks: [
      { type: "p", text: "Landlords can't charge extra cleaning, key, or pet deposits on top of the security deposit." },
    ],
    related: [
      { label: "Nova Scotia security deposit rules", href: "/blog/nova-scotia-security-deposit-rules" },
    ],
    keywords: ["how much deposit nova scotia", "damage deposit nova scotia"],
  },
  {
    slug: "how-much-notice-to-move-out-nova-scotia",
    question: "How much notice do I have to give to move out in Nova Scotia?",
    category: "Moving",
    shortAnswer:
      "For a month-to-month tenancy, at least one month's written notice using Form C, received before the day rent is due. Year-to-year tenancies need at least three months' notice before the anniversary date.",
    blocks: [
      { type: "p", text: "In specific situations — fleeing domestic violence or needing long-term care — you can end a fixed-term tenancy early using Form G or Form H with the required confirmation." },
    ],
    related: [
      { label: "Notice to end a tenancy in Nova Scotia", href: "/blog/nova-scotia-notice-to-end-tenancy" },
    ],
    keywords: ["notice to quit nova scotia", "how much notice to move out nova scotia"],
  },

  // ---- Saskatchewan ----
  {
    slug: "is-there-rent-control-in-saskatchewan",
    question: "Is there rent control in Saskatchewan?",
    category: "Rent",
    shortAnswer:
      "No. Saskatchewan has no rent control, so there's no percentage cap on rent increases. However, on a periodic tenancy a landlord must give long written notice (12 months, or 6 months if the landlord is in good standing with a prescribed landlord association), and increases are limited in how soon and how often they can take effect.",
    blocks: [
      { type: "p", text: "A fixed-term lease locks your rent for the whole term, which can be valuable protection in a rising market." },
    ],
    related: [
      { label: "Saskatchewan rent increase rules", href: "/blog/saskatchewan-rent-increase-rules" },
    ],
    keywords: ["is there rent control in saskatchewan", "rent increase cap saskatchewan"],
  },
  {
    slug: "how-much-deposit-can-a-landlord-charge-in-saskatchewan",
    question: "How much deposit can a landlord charge in Saskatchewan?",
    category: "Deposits",
    shortAnswer:
      "No more than one month's rent, and it can often be paid in instalments rather than all upfront. It must be returned within 7 business days of move-out if the landlord has no claim, or with a statement of any deductions.",
    blocks: [
      { type: "p", text: "Deductions are only allowed for unpaid rent or utilities and damage beyond normal wear and tear. Disputes go to the Office of Residential Tenancies (ORT)." },
    ],
    related: [
      { label: "Saskatchewan security deposit rules", href: "/blog/saskatchewan-security-deposit-rules" },
    ],
    keywords: ["how much deposit saskatchewan", "damage deposit saskatchewan"],
  },
  {
    slug: "how-much-notice-to-move-out-saskatchewan",
    question: "How much notice do I have to give to move out in Saskatchewan?",
    category: "Moving",
    shortAnswer:
      "For a month-to-month tenancy, at least one full month's written notice, received before the last day of the preceding month. A fixed-term lease doesn't end your tenancy by itself: if you stay after the end date, it usually continues month-to-month.",
    blocks: [
      { type: "p", text: "Give notice in writing and keep a copy. For a landlord to end a tenancy for owner occupancy, at least two months' notice is required, served through the ORT process." },
    ],
    related: [
      { label: "Notice to end a tenancy in Saskatchewan", href: "/blog/saskatchewan-notice-to-end-tenancy" },
    ],
    keywords: ["notice to move out saskatchewan", "notice to end tenancy saskatchewan"],
  },
  {
    slug: "can-a-landlord-say-no-pets-in-canada",
    question: "Can a landlord say no to pets in Canada?",
    category: "Pets",
    shortAnswer:
      "In most provinces, yes — a landlord can refuse pets or enforce a 'no-pet' clause if it's written into the lease. Ontario is the key exception: there a provision in a tenancy agreement prohibiting animals is void under RTA s. 14, so you generally can't be evicted just for having a pet unless it causes damage, a serious disturbance, or allergic reactions, or is a dangerous breed.",
    blocks: [
      { type: "p", text: "Ontario stands alone. Under the Residential Tenancies Act a provision in a tenancy agreement prohibiting animals is void (RTA s. 14), though a landlord can still decline a pet-owning applicant before signing." },
      { type: "p", text: "In BC, Alberta, Quebec, and the rest of Canada, a no-pet clause in the lease is generally enforceable. One rule is nationwide: certified service animals are protected under human-rights law and can't be refused or charged a fee." },
    ],
    related: [
      { label: "Pet rules by province", href: "/pet-rules-by-province-canada" },
      { label: "Can your landlord say 'no pets' in Ontario?", href: "/blog/no-pet-clause-ontario" },
    ],
    keywords: ["can a landlord say no pets canada", "are no-pet clauses legal", "no pet clause by province"],
  },
  {
    slug: "can-a-landlord-charge-a-pet-deposit-canada",
    question: "Can a landlord charge a pet deposit in Canada?",
    category: "Pets",
    shortAnswer:
      "Only where provincial law allows it. BC permits a separate pet damage deposit of up to half a month's rent. Manitoba allows a separate pet damage deposit of up to one month's rent when pets are permitted (not for service animals), while most other provinces fold any pet-related damage into the single security deposit, and Ontario and Quebec don't allow pet (or any) damage deposits at all.",
    blocks: [
      { type: "p", text: "In BC the pet damage deposit is on top of the regular security deposit, but still capped at half a month's rent. In provinces with a single deposit cap (like Alberta), pet damage simply comes out of that one deposit." },
      { type: "p", text: "A landlord can never charge a deposit or fee for a certified service animal." },
    ],
    related: [
      { label: "Pet rules by province", href: "/pet-rules-by-province-canada" },
      { label: "Security deposit limits by province", href: "/security-deposit-limits-canada" },
    ],
    keywords: ["pet deposit canada", "can a landlord charge a pet deposit", "pet damage deposit bc"],
    rule: {
      text: "In British Columbia, the Residential Tenancy Act lets a landlord who allows pets ask for one pet damage deposit of no more than half of one month's rent, regardless of how many pets you have. It is in addition to the regular security deposit (also capped at half a month's rent), it can only be used for pet-caused damage unless you agree otherwise in writing or the RTB orders it, and landlords can't charge any other pet fee such as a monthly pet fee.",
      sources: [
        { label: "BC government: Pets and tenancy", url: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/during-a-tenancy/pets-and-tenancy" },
        { label: "BC government: Tenancy deposits and fees", url: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/starting-a-tenancy/deposits-fees" },
      ],
    },
    exceptions: [
      "Guide and service dogs are not pets in BC, so a landlord can't require a pet damage deposit for them, and certification is voluntary.",
      "A BC landlord can't keep a pet damage deposit on their own: they need your written agreement or an RTB order.",
    ],
    steps: [
      { text: "Check your province's deposit cap before paying anything extra.", href: "/security-deposit-limits-canada", linkLabel: "Deposit limits by province" },
      { text: "Get a receipt for every deposit and keep a dated move-in inspection with photos." },
      { text: "At move-out, give your forwarding address in writing so the return clock starts.", href: "/tools/deposit-calculator", linkLabel: "Deposit return calculator" },
    ],
    example: "Your BC rent is $1,500 a month. The landlord can ask for a security deposit of up to $750 and, if you have a dog, a pet damage deposit of up to $750 more, a total of $1,500. A request for $1,000 as a pet deposit, or a $50 monthly pet fee, isn't allowed.",
    checked: "December 2026",
  },
  {
    slug: "how-much-notice-does-a-landlord-need-to-enter-canada",
    question: "How much notice does a landlord have to give to enter in Canada?",
    category: "Privacy",
    shortAnswer:
      "In most Canadian provinces the standard is 24 hours' written notice, stating the reason and the time of entry (New Brunswick requires 7 days' written notice for routine maintenance), and entry is only allowed during set daytime hours. The two exceptions are a genuine emergency and your own consent at the time.",
    blocks: [
      { type: "p", text: "The permitted-hours window varies: 8 a.m.–8 p.m. in Ontario, 8 a.m.–9 p.m. in BC, 8 a.m.–8 p.m. in Nova Scotia, and 7 a.m.–7 p.m. in Quebec, for example." },
      { type: "p", text: "A routine repair or inspection that simply wasn't scheduled is not an 'emergency.' Repeatedly claiming an emergency to skip notice can amount to harassment." },
    ],
    related: [
      { label: "Landlord entry rules by province", href: "/landlord-entry-rules-canada" },
      { label: "Landlord entry notice: full guide", href: "/blog/landlord-entry-notice-canada" },
    ],
    keywords: ["how much notice to enter rental canada", "24 hours notice landlord", "landlord entry notice canada"],
  },
  {
    slug: "can-my-landlord-enter-without-notice-alberta",
    question: "Can my landlord enter without notice in Alberta?",
    category: "Privacy",
    shortAnswer:
      "No. In Alberta a landlord must give at least 24 hours' written notice before entering, and entry must be during daytime hours (generally 8 a.m. to 8 p.m.). The exceptions are a genuine emergency or your consent at the time.",
    blocks: [
      { type: "p", text: "The notice must state why the landlord is entering. After-hours entry isn't allowed without an emergency or your agreement." },
      { type: "p", text: "If a landlord enters repeatedly without proper notice, keep a dated log — it can support a complaint about interference with your right to peaceful enjoyment." },
    ],
    related: [
      { label: "Landlord entry rules by province", href: "/landlord-entry-rules-canada" },
      { label: "Alberta tenant rights", href: "/canada/alberta" },
    ],
    keywords: ["can my landlord enter without notice alberta", "landlord entry notice alberta"],
    rule: {
      text: "Under Alberta's Residential Tenancies Act (s. 23), a landlord needs your consent to enter, except in an emergency, if they reasonably believe you've abandoned the place, or after serving written notice at least 24 hours before entry. Notice is only allowed for repairs, inspections, pest control, showing the unit to buyers or mortgagees, or showing it to new tenants after notice to end the tenancy has been given (or in the last month of a fixed term). The notice must be signed and state the reason and the date and time, and entry must be between 8 a.m. and 8 p.m. and not on a holiday or your day of religious worship.",
      sources: [
        { label: "Residential Tenancies Act (Alberta King's Printer)", url: "https://kings-printer.alberta.ca/1266.cfm?display=html&isbncln=9780779844135&leg_type=Acts&page=R17P1.cfm" },
        { label: "Alberta.ca: During a tenancy", url: "https://www.alberta.ca/during-a-tenancy" },
      ],
    },
    exceptions: [
      "With your consent (spoken or written), the landlord can enter at any time without notice.",
      "Sunday counts as the day of worship unless you've told the landlord in writing that yours is a different day.",
      "You don't have to be home for a properly noticed entry, and the landlord can't insist that you leave.",
    ],
    steps: [
      { text: "Check that any notice is written, signed, states a reason and gives a time between 8 a.m. and 8 p.m." },
      { text: "Keep a dated log of each entry, especially any without proper notice." },
      { text: "Repeated improper entries can be raised with the Residential Tenancy Dispute Resolution Service (RTDRS) or the court.", href: "/landlord-entry-rules-canada", linkLabel: "Entry rules by province" },
    ],
    example: "Your landlord texts at 6 p.m. on Friday saying they'll come by at 10 a.m. Saturday to look at the furnace. That's under 24 hours and not a signed written notice, so you can say no unless it's an emergency or you agree.",
    checked: "December 2026",
  },
  {
    slug: "can-a-landlord-ask-for-my-sin-canada",
    seoTitle: "SIN Number on a Rental Application in Canada: Can a Landlord Ask? | LeasePlain",
    question: "Can a landlord ask for my SIN on a rental application?",
    category: "Privacy",
    shortAnswer:
      "A landlord can ask, but you are not required to provide your Social Insurance Number. A credit check only needs your name, date of birth, and current address — not your SIN — so you can decline and offer that instead.",
    blocks: [
      { type: "p", text: "Privacy regulators across Canada discourage collecting the SIN because it's a target for identity theft. A credit check will run fine without it." },
      { type: "p", text: "If a landlord insists on the SIN as a condition of applying, that's a red flag worth questioning." },
    ],
    related: [
      { label: "What a landlord can ask on an application", href: "/blog/rental-application-what-landlords-can-ask-canada" },
      { label: "Renting without a credit history", href: "/blog/renting-without-credit-history-canada" },
    ],
    keywords: ["can a landlord ask for sin", "sin on rental application", "do i have to give my sin to a landlord"],
  },
  {
    slug: "can-a-landlord-run-a-credit-check-without-permission-canada",
    question: "Can a landlord run a credit check without my permission?",
    category: "Privacy",
    shortAnswer:
      "No. A landlord needs your consent to pull your credit report. You can consent, decline, or offer alternatives such as references, proof of income, or a co-signer — which is useful if you have thin or no credit history.",
    blocks: [
      { type: "p", text: "Running a credit check without consent breaches credit-reporting and privacy rules. You control whether your report is pulled." },
      { type: "p", text: "A strong reference package — past-landlord references plus proof of steady income — often stands in for a credit check." },
    ],
    related: [
      { label: "What a landlord can ask on an application", href: "/blog/rental-application-what-landlords-can-ask-canada" },
      { label: "Renting without a credit history", href: "/blog/renting-without-credit-history-canada" },
    ],
    keywords: ["credit check without permission", "can a landlord run a credit check", "rental application credit check canada"],
  },
  {
    slug: "is-my-landlord-required-to-provide-heat-canada",
    question: "Is my landlord required to provide heat?",
    category: "Repairs",
    shortAnswer:
      "In almost all cases, yes. Heat is a 'vital service' across Canada — a landlord generally can't shut it off or let it fail, even if you owe rent. Most cities set a minimum indoor temperature the landlord must maintain during the heating season.",
    blocks: [
      { type: "p", text: "Minimum temperatures are set by municipal bylaw: Toronto requires 21°C (Oct 1–May 15), Ottawa 20°C during the day, and Vancouver 22°C. Ontario's provincial floor is 20°C." },
      { type: "p", text: "If it's too cold, tell your landlord in writing, log the temperatures, and contact municipal bylaw enforcement or your tenancy board if it isn't fixed." },
    ],
    related: [
      { label: "Is my landlord required to provide heat?", href: "/blog/landlord-must-provide-heat-canada" },
      { label: "Landlord repair obligations in Canada", href: "/blog/landlord-repair-obligations-canada" },
    ],
    keywords: ["is my landlord required to provide heat", "no heat in apartment", "landlord won't turn on heat"],
  },
  {
    slug: "whats-the-minimum-temperature-for-a-rental-canada",
    question: "What's the minimum temperature for a rental in Canada?",
    category: "Repairs",
    shortAnswer:
      "It depends on your municipality. Toronto requires at least 21°C from October 1 to May 15, Ottawa 20°C during the day (16.7°C overnight), and Vancouver 22°C. Ontario's provincial regulation sets a 20°C floor and treats heat as a vital service from September 1 to June 15.",
    blocks: [
      { type: "p", text: "Because heat minimums are set by municipal bylaw, check your city's property-standards bylaw for the exact figure that applies to you." },
    ],
    related: [
      { label: "Is my landlord required to provide heat?", href: "/blog/landlord-must-provide-heat-canada" },
      { label: "Heat & AC rules in Ontario", href: "/blog/landlord-heat-air-conditioning-ontario" },
    ],
    keywords: ["minimum temperature rental canada", "minimum heat bylaw toronto", "how warm must apartment be"],
  },
  {
    slug: "can-my-landlord-evict-me-to-move-in-a-family-member-canada",
    question: "Can my landlord evict me to move in a family member?",
    category: "Eviction",
    shortAnswer:
      "Yes — in every province a landlord can end a tenancy for their own use or a close family member's, but only in good faith, with the required written notice and (in most provinces) compensation. In Ontario that's an N12 with at least 60 days' notice and one month's rent, unless a landlord's own-use notice gives 120 days or more (for notices given on or after September 21, 2026); in BC it's 3 months' notice and one month's rent.",
    blocks: [
      { type: "p", text: "The person moving in must genuinely intend to live there — in Ontario and BC, for at least 12 months. If they never move in, or the unit is re-rented at a higher price soon after, that's bad faith." },
      { type: "p", text: "For a bad-faith own-use eviction you can claim substantial compensation — a T5 application in Ontario (filed within one year after you move out; since September 21, 2026, bad faith is presumed if no one named in a landlord's own-use N12 moves in within 60 days), and up to 12 months' rent in BC. Keep evidence like new listings." },
    ],
    related: [
      { label: "Own-use eviction by province", href: "/blog/n12-own-use-eviction-family-member-canada" },
      { label: "Bad-faith N12 & T5 compensation", href: "/blog/bad-faith-n12-t5-compensation-ontario" },
    ],
    keywords: ["evict to move in family member", "landlord own use eviction", "n12 family member"],
  },
  ...US_ANSWERS,
];

export function getAnswer(slug: string): AnswerDef | undefined {
  return ANSWERS.find((a) => a.slug === slug);
}
