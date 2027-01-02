// Shared blog post index (title, url, excerpt, date, category).
// Single source of truth used by the blog listing page and site search.

export interface BlogPost {
  href: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    "href": "/blog/yukon-rent-increases-no-cause-evictions-2027",
    "title": "Yukon Rent Increases and No-Cause Evictions in 2027",
    "excerpt": "Since December 1, 2026, Yukon landlords can raise rent without a cap and end some tenancies without cause. Here's how the six-month notice rules work.",
    "date": "January 2, 2027",
    "category": "Canada"
  },
  {
    "href": "/blog/quebec-lease-section-g-previous-rent",
    "title": "Quebec Lease Section G: Previous Rent and the 10-Day Rule",
    "excerpt": "How new Quebec tenants can use section G to compare their rent with the previous rent, and the deadlines for asking the TAL to fix the rent.",
    "date": "January 2, 2027",
    "category": "Canada"
  },
  {
    "href": "/blog/california-rental-pet-policy-disclosure-2027",
    "title": "California Rental Pet Policies: New Disclosure Rules for 2027",
    "excerpt": "California's SB 1296 requires landlords to provide written pet policies with rental listings and applications from April 1, 2027. Here's what renters with pets should do.",
    "date": "January 2, 2027",
    "category": "United States"
  },
  {
    "href": "/blog/lead-paint-disclosure-rental-rights-us",
    "title": "Lead Paint Disclosure for Renters: What Landlords Must Provide",
    "excerpt": "What U.S. landlords must disclose about lead-based paint before you sign, which rentals are exempt, and how to respond to missing disclosures or peeling paint.",
    "date": "January 2, 2027",
    "category": "United States"
  },
  {
    "href": "/blog/bc-landlord-foreclosure-tenant-rights",
    "title": "BC Landlord Foreclosure: What Happens to Tenants?",
    "excerpt": "What BC renters should do if the landlord can't pay the mortgage: court petitions, response deadlines, rent payments, deposits, and moving out.",
    "date": "January 1, 2027",
    "category": "Canada"
  },
  {
    "href": "/blog/saskatchewan-landlord-entry-notice-rules",
    "title": "Saskatchewan Landlord Entry Rules: Notice, Hours & Privacy",
    "excerpt": "When a Saskatchewan landlord can enter your rental, what an entry notice must include, the different rules for showings, and what to do about unauthorized entry.",
    "date": "January 1, 2027",
    "category": "Canada"
  },
  {
    "href": "/blog/maryland-positive-rent-reporting-2027",
    "title": "Maryland Rent Reporting 2027: Opt-In Rules, Fees & Deadlines",
    "excerpt": "Maryland renters can choose to have on-time rent payments reported to credit bureaus. Here's who must offer it, what it can cost, and how to enroll or stop.",
    "date": "January 1, 2027",
    "category": "United States"
  },
  {
    "href": "/blog/nyc-broker-fees-fare-act-tenant-rights",
    "title": "NYC Broker Fees: What the FARE Act Means for Renters",
    "excerpt": "Who pays broker fees in New York City under the FARE Act, what landlords must disclose before you sign, and how to recover a fee you shouldn't have paid.",
    "date": "January 1, 2027",
    "category": "United States"
  },
  {
    "href": "/blog/bc-belongings-left-behind-abandoned-property",
    "title": "BC Rental Belongings Left Behind: Abandoned Property Rules",
    "excerpt": "When a BC landlord can treat belongings as abandoned, how long they must store them, which personal items get extra protection, and how tenants can recover their things.",
    "date": "December 31, 2026",
    "category": "Canada"
  },
  {
    "href": "/blog/manitoba-subletting-assignment-rules",
    "title": "Manitoba Subletting and Assignment Rules: Consent, Fees & Forms",
    "excerpt": "How to sublet or assign a Manitoba tenancy, when a landlord can refuse, the maximum consent fee, what happens to your security deposit, and how to respond to a refusal.",
    "date": "December 31, 2026",
    "category": "Canada"
  },
  {
    "href": "/blog/california-digitally-altered-rental-listing-photos-2027",
    "title": "California Rental Listing Photos 2027: AI and Edited Image Rules",
    "excerpt": "Starting January 1, 2027, California rental advertisements must disclose digitally altered and AI-generated images and, in most cases, provide access to the original photo.",
    "date": "December 31, 2026",
    "category": "United States"
  },
  {
    "href": "/blog/minnesota-renters-credit-certificate-of-rent-paid",
    "title": "Minnesota Renter's Credit 2026: Certificate of Rent Paid & Deadlines",
    "excerpt": "Who qualifies for Minnesota's refundable Renter's Credit, how to check your Certificate of Rent Paid, and what to do if your landlord doesn't provide one by January 31.",
    "date": "December 31, 2026",
    "category": "United States"
  },
  {
    href: "/blog/alberta-winter-utility-disconnection-renters",
    title: "Alberta Winter Utility Disconnection Rules for Renters",
    excerpt:
      "How Alberta's winter rules protect renters from full electricity and natural gas disconnections, what a load limiter does, who pays shared utility bills, and where to get help.",
    date: "December 30, 2026",
    category: "Canada",
  },
  {
    href: "/blog/new-brunswick-emergency-repairs-tenant-rights",
    title: "New Brunswick Emergency Repairs: What Tenants Can Do",
    excerpt:
      "What counts as an emergency repair in a New Brunswick rental, how quickly landlords must act, when they can enter to make repairs, and how to contact the Tenant and Landlord Relations Office.",
    date: "December 30, 2026",
    category: "Canada",
  },
  {
    href: "/blog/illinois-rental-fee-law-2027",
    title: "Illinois Rental Fee Law 2027: Application Fee Cap & Banned Fees",
    excerpt:
      "Starting January 1, 2027, covered Illinois landlords must disclose mandatory fees on the first page of the lease, generally limit application fees to $50, and stop charging certain junk fees.",
    date: "December 30, 2026",
    category: "United States",
  },
  {
    href: "/blog/texas-landlord-repairs-repair-and-deduct",
    title: "Texas Landlord Repairs: Notice Rules & Repair-and-Deduct Limits",
    excerpt:
      "When a Texas landlord must make repairs, how to send notice, what to do if repairs are delayed, and the strict conditions for repairing a problem and deducting the cost from rent.",
    date: "December 30, 2026",
    category: "United States",
  },
  {
    href: "/blog/quebec-tenant-death-lease-rules",
    title: "What Happens to a Quebec Lease When a Tenant Dies?",
    excerpt:
      "When a Quebec tenant dies, the lease doesn't end automatically. Who can stay in the home, who pays the rent, and the deadlines for ending the lease or objecting to a landlord's non-renewal.",
    date: "December 29, 2026",
    category: "Canada",
  },
  {
    href: "/blog/alberta-safer-spaces-certificate-end-tenancy",
    title: "Alberta Safer Spaces Certificate: Ending a Lease Due to Domestic Violence",
    excerpt:
      "How Alberta tenants facing domestic violence can get a Safer Spaces certificate, serve a 28-day notice, use their security deposit for rent, and keep their information confidential.",
    date: "December 29, 2026",
    category: "Canada",
  },
  {
    href: "/blog/colorado-rental-application-disclosures-2027",
    title: "Colorado Rental Application Rules 2027: Tenant Screening Disclosures",
    excerpt:
      "Starting January 1, 2027, Colorado landlords must tell applicants what information they will check, which factors they consider, and which screening service they use. What to look for and how to dispute report errors.",
    date: "December 29, 2026",
    category: "United States",
  },
  {
    href: "/blog/washington-smart-lock-tenant-rights-2027",
    title: "Washington Smart Lock Law 2027: Alternative Keys & Tenant Privacy",
    excerpt:
      "Starting January 1, 2027, Washington renters can ask for a key that doesn't rely on a phone app or biometrics. Learn what landlords must disclose and what access data smart locks can collect.",
    date: "December 29, 2026",
    category: "United States",
  },
  {
    href: "/blog/smoke-carbon-monoxide-alarms-ontario-rentals",
    title: "Smoke and Carbon Monoxide Alarms in Ontario Rentals: Who's Responsible?",
    excerpt:
      "Winter CO and fire safety in an Ontario rental: where smoke and carbon monoxide alarms are required, what landlords must install, test, and replace, tenant duties, and what to do if an alarm is missing.",
    date: "December 28, 2026",
    category: "Canada",
  },
  {
    href: "/blog/bc-rental-locks-keys-rules",
    title: "Locks and Keys in a BC Rental: Rekeying, Key Fees, Changing Locks & Lockouts",
    excerpt:
      "Moving into a BC rental? Free rekeying for new tenants, when key and fob fees are allowed, broken locks as emergency repairs, the rules on changing locks, and illegal lockouts.",
    date: "December 28, 2026",
    category: "Canada",
  },
  {
    href: "/blog/washington-rent-increase-cap-2027",
    title: "Washington Rent Increase Cap 2027: The 10% Limit, Notice & Exemptions",
    excerpt:
      "Washington's maximum rent increase for 2027 is 10%, up from 9.683% in 2026. The first-year ban, 90-day notice and required form, exemptions, and remedies under RCW 59.18.700.",
    date: "December 28, 2026",
    category: "United States",
  },
  {
    href: "/blog/california-security-deposit-rules",
    title: "California Security Deposit Rules: The One-Month Cap, Photos & 21-Day Return",
    excerpt:
      "How much a California landlord can collect as a security deposit, the small-landlord exception, move-in and move-out photos, the pre-move-out inspection, allowed deductions, and the 21-day return deadline.",
    date: "December 28, 2026",
    category: "United States",
  },
  {
    href: "/blog/frozen-pipes-rental-who-pays-canada",
    title: "Frozen or Burst Pipes in a Rental: Who Pays in Canada?",
    excerpt:
      "No water or a burst pipe this winter? Who pays for repairs and damage in Ontario, BC, Alberta, and Quebec, what to do right away, and when a tenant can be charged.",
    date: "December 27, 2026",
    category: "Canada",
  },
  {
    href: "/blog/move-in-inspection-report-canada",
    title: "Move-In Inspection Reports in Canada: How to Protect Your Deposit",
    excerpt:
      "Moving into a rental? How move-in condition inspection reports work in BC, Alberta, Manitoba, and New Brunswick, and what a missing report means for your deposit.",
    date: "December 27, 2026",
    category: "Canada",
  },
  {
    href: "/blog/massachusetts-security-deposit-move-in-costs",
    title: "Massachusetts Security Deposit & Move-In Costs: What a Landlord Can Charge",
    excerpt:
      "What a Massachusetts landlord can collect before move-in, the one-month security deposit cap, receipts, interest, the statement of condition, broker fees, and the 30-day return rule.",
    date: "December 27, 2026",
    category: "United States",
  },
  {
    href: "/blog/oregon-rent-increase-cap-2027",
    title: "Oregon Rent Increase Cap 2027: The 10% Limit, Notice & Exemptions",
    excerpt:
      "Oregon's maximum rent increase for 2027 is 10%, up from 9.5% in 2026. The 90-day notice rule, first-year ban, 15-year exemption, and remedies under ORS 90.323.",
    date: "December 27, 2026",
    category: "United States",
  },
  {
    href: "/blog/illegal-lease-clauses-canada",
    title: "Illegal Lease Clauses in Canada: What Landlords Can't Enforce (By Province)",
    excerpt:
      "Signing a lease doesn't make an illegal clause binding. See which clauses are void by statute in Ontario, BC, Alberta, and Quebec — deposits, no-pet bans, repair waivers, and guest fees.",
    date: "December 26, 2026",
    category: "Canada",
  },
  {
    href: "/blog/breaking-a-lease-early-us-tenant-rights",
    title: "Breaking a Lease Early in the U.S.: Legal Reasons, Mitigation Rules & Costs",
    excerpt:
      "When you can legally break an apartment lease in the U.S. without penalty — federal SCRA military rules, domestic violence protections, habitability, and state duty-to-mitigate laws.",
    date: "December 26, 2026",
    category: "United States",
  },
  {
    href: "/blog/when-to-hire-a-tenant-lawyer-canada",
    title: "When Do You Actually Need a Tenant Lawyer or Paralegal in Canada?",
    excerpt:
      "Self-represent at the LTB, RTB, RTDRS, or TAL — or hire a tenant lawyer or Ontario licensed paralegal? Tribunal monetary limits, representation rules, and when legal help pays off.",
    date: "December 26, 2026",
    category: "Canada",
  },
  {
    href: "/blog/when-to-hire-a-tenant-rights-attorney-us",
    title: "When to Hire a Tenant Rights Attorney in the U.S. (And When Landlords Pay Fees)",
    excerpt:
      "Know when a U.S. rental dispute needs a tenant rights attorney vs. small claims court — and how state and federal fee-shifting statutes can make a landlord pay your attorney's fees.",
    date: "December 26, 2026",
    category: "United States",
  },
  {
    href: "/blog/can-you-be-evicted-in-winter-canada",
    title: "Can You Be Evicted in Winter in Canada?",
    excerpt:
      "It's a common myth that landlords can't evict you once it's cold. Most provinces have no winter eviction ban — but proper process still applies, and there are real ways to buy time.",
    date: "November 26, 2026",
    category: "Canada",
  },
  {
    href: "/blog/snow-removal-responsibility-canada",
    title: "Snow Removal: Is It the Landlord's or Tenant's Job?",
    excerpt:
      "In an apartment, the landlord clears common areas. In a rented house, the lease can put shovelling on you. What's enforceable — and why your city's bylaw overrides the lease.",
    date: "November 20, 2026",
    category: "Canada",
  },
  {
    href: "/blog/no-heat-tenant-rights-by-us-state",
    title: "No Heat in Your Apartment? Tenant Rights by U.S. State",
    excerpt:
      "Heat is a legal requirement in every state under the implied warranty of habitability. 'Heat season' dates, minimum indoor temperatures, and your remedies when the landlord won't fix it.",
    date: "November 20, 2026",
    category: "United States",
  },
  {
    href: "/blog/cant-pay-rent-this-winter-canada",
    title: "Can't Pay Rent This Winter? Your Options Before Eviction",
    excerpt:
      "Falling behind over winter? Rent banks, emergency assistance, repayment agreements, and the deadline that lets you stop an eviction by paying what you owe. Act early — here's how.",
    date: "November 13, 2026",
    category: "Canada",
  },
  {
    href: "/blog/security-deposit-return-timeline-by-us-state",
    title: "How Long Does a Landlord Have to Return Your Deposit? (By U.S. State)",
    excerpt:
      "Deposit return deadlines run 14 to 60 days by state — NY 14, California 21, Texas 30, Florida up to 30, Illinois 30–45. Deadlines, itemization rules, and penalties for a late return.",
    date: "November 13, 2026",
    category: "United States",
  },
  {
    href: "/blog/holiday-guests-how-long-can-visitors-stay-canada",
    title: "Holiday Guests: How Long Can Visitors Stay?",
    excerpt:
      "You have the right to reasonable guests — and a landlord can't ban them or charge a fee. The line to watch is when a holiday visitor quietly becomes a long-term occupant.",
    date: "November 6, 2026",
    category: "Canada",
  },
  {
    href: "/blog/tenant-lawyer-cost-canada",
    title: "How Much Does a Tenant Lawyer Cost in Canada?",
    excerpt:
      "Tenant representation runs from free (legal clinics, duty counsel) to paid paralegals and lawyers, whose fees vary. What affects the cost of each option — and the free help most renters miss.",
    date: "October 16, 2026",
    category: "Canada",
  },
  {
    href: "/blog/ontario-rent-increase-2027-guideline",
    title: "Ontario Rent Increase Guideline 2027: 1.9% Explained",
    excerpt:
      "Ontario's 2027 rent increase guideline is 1.9% — the lowest since 2022 (1.2%). What it means, who's exempt, the 90-day notice rule, and how to check your increase is legal.",
    date: "October 3, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/n12-own-use-eviction-family-member-canada",
    title: "Can My Landlord Evict Me to Move In a Family Member? (By Province)",
    excerpt:
      "Landlords can end a tenancy for their own or a family member's use — but notice, compensation, and good-faith rules differ by province. Ontario N12, BC's 3-month notice, Quebec repossession, and your rights if it's bad faith.",
    date: "October 3, 2026",
    category: "Canada",
  },
  {
    href: "/blog/landlord-must-provide-heat-canada",
    title: "Is My Landlord Required to Provide Heat? Minimum Temperatures in Canada",
    excerpt:
      "Heat is a vital service your landlord must maintain. Minimum indoor temperatures by city — Toronto 21°C, Ottawa 20°C, Vancouver 22°C — heating-season dates, and what to do if it's too cold.",
    date: "October 3, 2026",
    category: "Canada",
  },
  {
    href: "/blog/quiet-enjoyment-noise-complaints-canada",
    title: "Quiet Enjoyment & Noise Complaints: Tenant Rights in Canada",
    excerpt:
      "Your right to 'quiet enjoyment' means more than silence. What it covers, how to handle noisy neighbours or a disruptive landlord, how to document it, and when a breach can reduce your rent.",
    date: "October 3, 2026",
    category: "Canada",
  },
  {
    href: "/blog/cosigner-guarantor-lease-rights-canada",
    title: "Co-signers & Guarantors on a Lease: Your Rights in Canada",
    excerpt:
      "What a guarantor is responsible for, how long a guarantee lasts, how a guarantor differs from a co-tenant, and Manitoba's specific guarantee rules.",
    date: "October 3, 2026",
    category: "Canada",
  },
  {
    href: "/blog/how-to-avoid-rental-scams-canada",
    title: "How to Spot and Avoid Rental Scams in Canada",
    excerpt:
      "Fake listings, 'send a deposit to hold it,' and landlords who won't show the unit. The red flags, how to verify a listing is real, and what to do if you've been scammed.",
    date: "October 3, 2026",
    category: "Canada",
  },
  {
    href: "/blog/rental-application-what-landlords-can-ask-canada",
    title: "What Can a Landlord Legally Ask For on a Rental Application in Canada?",
    excerpt:
      "Can a landlord ask for your SIN, a credit check, proof of income, or a fee before you sign? What you can refuse, what's illegal in Ontario, and your privacy rights.",
    date: "October 3, 2026",
    category: "Canada",
  },
  {
    href: "/blog/new-brunswick-security-deposit-rules",
    title: "New Brunswick Security Deposit Rules: What a Landlord Can Charge",
    excerpt:
      "In New Brunswick a deposit is capped (one month's rent for most leases) and must be sent to the Tenant and Landlord Relations Office to hold. Limits, holding, and refunds.",
    date: "September 14, 2026",
    category: "New Brunswick",
  },
  {
    href: "/blog/new-brunswick-rent-increase-rules",
    title: "New Brunswick Rent Increase Rules: Notice & How to Dispute",
    excerpt:
      "A 3% cap on increases every 12 months, six months' written notice, and the cap maintained for 2027. How the rules work and how to challenge an increase.",
    date: "September 14, 2026",
    category: "New Brunswick",
  },
  {
    href: "/blog/new-brunswick-notice-to-end-tenancy",
    title: "How Much Notice to End a Tenancy in New Brunswick?",
    excerpt:
      "One full month for month-to-month, one week for week-to-week, three months for year-to-year; fixed terms end automatically. What a notice must include and the reasons a landlord can use.",
    date: "September 14, 2026",
    category: "New Brunswick",
  },
  {
    href: "/blog/new-brunswick-eviction-process",
    title: "The New Brunswick Eviction Process: Notices & Your Rights",
    excerpt:
      "Only a Residential Tenancies Officer or a judge can evict. How the Tenant and Landlord Relations Office handles eviction applications, the 7-day Notice to Vacate and the 15-day Final Notice.",
    date: "September 14, 2026",
    category: "New Brunswick",
  },
  {
    href: "/blog/pei-security-deposit-rules",
    title: "PEI Security Deposit Rules: Limits, Interest & Refunds",
    excerpt:
      "In PEI a deposit can't exceed one month's rent, earns interest, and must be returned within 15 days. What a landlord can deduct and how to recover it through IRAC.",
    date: "September 14, 2026",
    category: "Prince Edward Island",
  },
  {
    href: "/blog/pei-rent-increase-rules",
    title: "PEI Rent Increase Rules: The IRAC Allowable Increase",
    excerpt:
      "PEI sets an annual allowable increase through IRAC — 2.1% for 2027 (2% in 2026), capped at 3% by law — once a year with three months' notice. How the cap works and how to respond.",
    date: "September 14, 2026",
    category: "Prince Edward Island",
  },
  {
    href: "/blog/pei-notice-to-end-tenancy",
    title: "How Much Notice to End a Tenancy in PEI?",
    excerpt:
      "One month if you're leaving month-to-month; a Form 4(A) notice of at least 20 days for unpaid rent, cancelled if you pay within 10 days. Tenant and landlord notice periods and what makes a notice valid in PEI.",
    date: "September 14, 2026",
    category: "Prince Edward Island",
  },
  {
    href: "/blog/pei-eviction-process",
    title: "The PEI Eviction Process: Notices & Your Rights",
    excerpt:
      "An eviction notice isn't an eviction. The notice types, the 20-day Form 4(A) unpaid-rent notice and its 10-day window to pay or dispute, and how to dispute through IRAC's Residential Tenancy Office.",
    date: "September 14, 2026",
    category: "Prince Edward Island",
  },
  {
    href: "/blog/newfoundland-security-deposit-rules",
    title: "Newfoundland Security Deposit Rules: Limits & Refunds",
    excerpt:
      "In Newfoundland & Labrador a deposit is capped at three-quarters of a month's rent for monthly tenancies and must be returned within 10 days. Limits and refunds.",
    date: "September 14, 2026",
    category: "Newfoundland & Labrador",
  },
  {
    href: "/blog/newfoundland-rent-increase-rules",
    title: "Newfoundland Rent Increase Rules: No Cap, But Real Limits",
    excerpt:
      "No rent control — no percentage cap — but rent rises only once a year, with long notice (8 weeks month-to-month, 6 months yearly). How the rules protect you.",
    date: "September 14, 2026",
    category: "Newfoundland & Labrador",
  },
  {
    href: "/blog/newfoundland-notice-to-end-tenancy",
    title: "How Much Notice to End a Tenancy in Newfoundland?",
    excerpt:
      "One month if you're leaving month-to-month, two months before a fixed term ends; the landlord's no-fault notice is 3 months. Tenant and landlord notice periods and what makes a notice valid.",
    date: "September 14, 2026",
    category: "Newfoundland & Labrador",
  },
  {
    href: "/blog/newfoundland-eviction-process",
    title: "The Newfoundland Eviction Process: Notices & Your Rights",
    excerpt:
      "An eviction notice isn't an eviction. The notice types, the 10-day pay-and-stay window for unpaid rent, and how Residential Tenancies (Government Services) decides disputes.",
    date: "September 14, 2026",
    category: "Newfoundland & Labrador",
  },
  {
    href: "/blog/nova-scotia-security-deposit-rules",
    title: "Nova Scotia Security Deposit Rules: Half a Month & Refunds",
    excerpt:
      "In Nova Scotia a deposit can't exceed half a month's rent, must earn interest, and has to be returned within 10 days. What a landlord can deduct and how to get it back.",
    date: "September 14, 2026",
    category: "Nova Scotia",
  },
  {
    href: "/blog/nova-scotia-rent-increase-rules",
    title: "Nova Scotia Rent Increase Rules: The 5% Cap Explained",
    excerpt:
      "Nova Scotia caps annual rent increases at 5% through the end of 2027, once a year, with four months' notice. How the cap works and what to do if a landlord exceeds it.",
    date: "September 14, 2026",
    category: "Nova Scotia",
  },
  {
    href: "/blog/nova-scotia-notice-to-end-tenancy",
    title: "How Much Notice to End a Tenancy in Nova Scotia?",
    excerpt:
      "One month on Form C if you're leaving month-to-month; 10 days (Form D, served once rent is 3 days late) for unpaid rent. Tenant and landlord notice periods in Nova Scotia.",
    date: "September 14, 2026",
    category: "Nova Scotia",
  },
  {
    href: "/blog/nova-scotia-eviction-process",
    title: "The Nova Scotia Eviction Process: Notices & Your Rights",
    excerpt:
      "An eviction notice isn't an eviction. The notice types, the 15-day pay-and-stay window for unpaid rent, and how to dispute through the Residential Tenancies Program.",
    date: "September 14, 2026",
    category: "Nova Scotia",
  },
  {
    href: "/blog/saskatchewan-security-deposit-rules",
    title: "Saskatchewan Security Deposit Rules: Damage Deposits & Refunds",
    excerpt:
      "A Saskatchewan security deposit is capped at one month's rent, with no more than half due at signing, and the landlord has 7 business days to repay it or serve a claim. How to get it back.",
    date: "September 14, 2026",
    category: "Saskatchewan",
  },
  {
    href: "/blog/saskatchewan-rent-increase-rules",
    title: "Saskatchewan Rent Increase Rules: No Cap, But Real Limits",
    excerpt:
      "Saskatchewan has no rent control — no percentage cap — but rent can still rise only once a year, never during a fixed term, and only with proper notice. How the rules protect you.",
    date: "September 14, 2026",
    category: "Saskatchewan",
  },
  {
    href: "/blog/saskatchewan-notice-to-end-tenancy",
    title: "How Much Notice to End a Tenancy in Saskatchewan?",
    excerpt:
      "One month if you're leaving month-to-month; two months for owner occupancy. Tenant and landlord notice periods and what makes a notice valid in Saskatchewan.",
    date: "September 14, 2026",
    category: "Saskatchewan",
  },
  {
    href: "/blog/saskatchewan-eviction-process",
    title: "The Saskatchewan Eviction Process: Notices & Your Rights",
    excerpt:
      "An eviction notice isn't an eviction. The notice types, how to remedy unpaid rent (15 days late), and how the Office of Residential Tenancies process works.",
    date: "September 14, 2026",
    category: "Saskatchewan",
  },
  {
    href: "/blog/manitoba-security-deposit-rules",
    title: "Manitoba Security Deposit Rules: Half a Month & Getting It Back",
    excerpt:
      "In Manitoba a deposit can't exceed half a month's rent, must earn interest, and has to be returned within 14 days. What a landlord can deduct and how to recover your deposit.",
    date: "September 13, 2026",
    category: "Manitoba",
  },
  {
    href: "/blog/manitoba-rent-increase-rules",
    title: "Manitoba Rent Increase Rules: The Guideline & Your Rights",
    excerpt:
      "Manitoba's rent guideline is 3.0% for 2027 (1.8% in 2026), with increases limited to once a year and three months' notice. How the guideline works, what's exempt, and how to object.",
    date: "September 13, 2026",
    category: "Manitoba",
  },
  {
    href: "/blog/manitoba-notice-to-end-tenancy",
    title: "How Much Notice to End a Tenancy in Manitoba?",
    excerpt:
      "One month if you're leaving; 3 to 5 months for owner-occupation, depending on the vacancy rate; an unpaid-rent notice once rent is three days overdue. Tenant and landlord notice periods and what makes a notice valid in Manitoba.",
    date: "September 13, 2026",
    category: "Manitoba",
  },
  {
    href: "/blog/manitoba-eviction-process",
    title: "The Manitoba Eviction Process: Notices & Your Rights",
    excerpt:
      "An eviction notice isn't an eviction. The notice types, how to dispute one through the Residential Tenancies Branch, and why only the proper process can force you out.",
    date: "September 13, 2026",
    category: "Manitoba",
  },
  {
    href: "/blog/quebec-security-deposit-rules",
    title: "Can a Landlord Ask for a Deposit in Quebec? (No)",
    excerpt:
      "In Quebec, security deposits are illegal — no damage deposit, last month's rent, pet deposit, or required post-dated cheques. Only the first month's rent. Your rights under article 1904 of the Civil Code.",
    date: "September 11, 2026",
    category: "Quebec",
  },
  {
    href: "/blog/quebec-rent-increase-rules",
    title: "Quebec Rent Increase Rules: How to Refuse and Stay",
    excerpt:
      "Quebec has no fixed rent cap, but you can refuse an increase and stay in your home. How notice works, the one-month window to refuse, and how the TAL fixes a fair rent.",
    date: "September 11, 2026",
    category: "Quebec",
  },
  {
    href: "/blog/quebec-ending-your-lease",
    title: "Ending a Lease in Quebec: Renewal, Notice & Early Exit",
    excerpt:
      "Quebec leases renew automatically, so to leave you must give notice in a set window. The 3-to-6-month non-renewal rule, why you usually can't break a fixed lease, and the limited early-exit grounds.",
    date: "September 11, 2026",
    category: "Quebec",
  },
  {
    href: "/blog/quebec-repossession-eviction",
    title: "Repossession & Eviction in Quebec: Your Rights",
    excerpt:
      "A Quebec landlord can repossess for family use or evict to subdivide, enlarge or change the use — but only with long notice, compensation, and your right to contest at the TAL. How reprise de logement really works.",
    date: "September 11, 2026",
    category: "Quebec",
  },
  {
    href: "/blog/quebec-lease-assignment-sublet",
    title: "Assigning or Subletting Your Lease in Quebec",
    excerpt:
      "How lease assignment (cession de bail) and subletting work in Quebec under Bill 31: the 15-day response rule, automatic lease resiliation on a non-serious refusal, and which option releases you.",
    date: "September 11, 2026",
    category: "Quebec",
  },
  {
    href: "/blog/quebec-landlord-repairs",
    title: "Landlord Repairs & Maintenance in Quebec: Your Rights",
    excerpt:
      "Your Quebec landlord must deliver and maintain a habitable dwelling. What they must repair, your right to make urgent repairs and be reimbursed, and how to force action through the TAL.",
    date: "September 11, 2026",
    category: "Quebec",
  },
  {
    href: "/blog/mould-in-a-rental-ontario",
    title: "Mould in a Rental in Ontario: Whose Problem Is It?",
    excerpt:
      "Mould from a leak or poor ventilation is almost always the landlord's job to fix in Ontario. How to report it, escalate to the city, claim a rent abatement — and why you shouldn't just stop paying rent.",
    date: "September 11, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/no-written-lease-tenant-rights-ontario",
    title: "No Written Lease in Ontario? You Still Have Full Rights",
    excerpt:
      "A verbal or handshake tenancy is fully covered by the RTA. Your rights without a written lease, the Ontario Standard Lease rule, and the one-month-rent remedy when a landlord won't provide one.",
    date: "September 11, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/rooming-house-tenant-rights-ontario",
    title: "Rooming House & Shared Housing Tenant Rights in Ontario",
    excerpt:
      "Renting a room usually gives you full RTA rights — with one key exception when you share a kitchen or bathroom with the owner. What you're entitled to, and the illegal-rooming-house trap.",
    date: "September 11, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/rent-bank-arrears-help-ontario",
    title: "Behind on Rent in Ontario? Rent Banks & Arrears Help",
    excerpt:
      "Falling behind doesn't have to mean eviction. Rent banks, the Canada-Ontario Housing Benefit, emergency assistance, and LTB payment plans — how to act before an N4 becomes an eviction order.",
    date: "September 11, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/how-to-dispute-a-rent-increase-ontario",
    title: "How to Dispute a Rent Increase in Ontario",
    excerpt:
      "Many increases are invalid — wrong notice, wrong timing, or above the guideline. How to check validity, respond to an N1 or AGI, keep your tenancy safe, and recover money you were wrongly charged.",
    date: "September 11, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/bc-security-deposit-rules",
    title: "BC Security Deposit Rules: Damage Deposits & Getting It Back",
    excerpt:
      "BC lets landlords collect a real deposit — capped at half a month's rent (plus a pet damage deposit). The deduction rules, the 15-day return deadline, and when the landlord owes you double.",
    date: "September 11, 2026",
    category: "British Columbia",
  },
  {
    href: "/blog/bc-notice-to-end-tenancy",
    title: "How Much Notice to End a Tenancy in BC?",
    excerpt:
      "One month if you're leaving; four months (plus compensation) if the landlord wants the unit. Tenant notice, landlord's use, the four-month notice, and what makes a notice invalid in British Columbia.",
    date: "September 11, 2026",
    category: "British Columbia",
  },
  {
    href: "/blog/bc-eviction-notices-rtb",
    title: "Can My Landlord Evict Me in BC? Notices & the RTB Process",
    excerpt:
      "An eviction notice isn't an eviction. The notice types, the short deadlines to dispute at the Residential Tenancy Branch, and why only an order of possession can remove you.",
    date: "September 11, 2026",
    category: "British Columbia",
  },
  {
    href: "/blog/bc-rent-increase-rules",
        title: "BC Rent Increase Rules 2027: The 2.2% Limit, Notice & Disputes",
    excerpt:
      "BC's 2027 rent increase limit is 2.2% (2.3% in 2026). Rent can rise only once a year with three full months' notice on Form RTB-7. Worked examples, why there's no vacancy control, and how to fight an illegal increase.",
    date: "September 11, 2026",
    category: "British Columbia",
  },
  {
    href: "/blog/bc-breaking-a-lease",
    title: "Breaking a Lease in BC: How to End a Fixed Term Early",
    excerpt:
      "You can't just give notice on a fixed term — but you can assign, sublet, agree to end, or rely on the landlord's duty to re-rent. Plus the special exits BC law allows.",
    date: "September 11, 2026",
    category: "British Columbia",
  },
  {
    href: "/blog/bc-landlord-repairs-maintenance",
    title: "Landlord Repairs & Maintenance in BC: Your Rights",
    excerpt:
      "Your BC landlord must keep the unit repaired, heated, and pest-free — it can't be waived by a lease. Emergency repairs, how to demand fixes, and how to get a rent reduction if they don't act.",
    date: "September 11, 2026",
    category: "British Columbia",
  },
  {
    href: "/blog/alberta-security-deposit-rules",
    title: "Alberta Security Deposit Rules: Damage Deposits & Refunds",
    excerpt:
      "Alberta damage deposits max out at one month's rent. Within 10 days the landlord returns the deposit or balance with a statement; final statement within 30 days.",
    date: "September 11, 2026",
    category: "Alberta",
  },
  {
    href: "/blog/alberta-rent-increase-rules",
    title: "Alberta Rent Increase Rules: No Cap, But Real Limits",
    excerpt:
      "Alberta has no rent control — no percentage cap — but rent can still rise only once a year, never in the first year, and only with proper notice. How the timing rules protect you.",
    date: "September 11, 2026",
    category: "Alberta",
  },
  {
    href: "/blog/alberta-notice-to-end-tenancy",
    title: "How Much Notice to End a Tenancy in Alberta?",
    excerpt:
      "How much notice you must give to move out, and how much your landlord must give you. Periodic notice, the three-month and one-year landlord notices, fixed-term rules, and what makes a notice valid in Alberta.",
    date: "September 11, 2026",
    category: "Alberta",
  },
  {
    href: "/blog/alberta-eviction-process",
    title: "The Alberta Eviction Process: Notices, RTDRS & Your Rights",
    excerpt:
      "The notice types (14-day, 24-hour, three-month), how to respond, the RTDRS vs court, and why only a civil enforcement bailiff — never the landlord — can actually remove you.",
    date: "September 11, 2026",
    category: "Alberta",
  },
  {
    href: "/blog/alberta-breaking-a-lease",
    title: "Breaking a Lease in Alberta: How to End a Fixed Term Early",
    excerpt:
      "You can't just walk away from a fixed term — but you can assign, sublet, agree to end, or rely on the landlord's duty to re-rent. Plus the situations that end a tenancy early.",
    date: "September 11, 2026",
    category: "Alberta",
  },
  {
    href: "/blog/alberta-landlord-repairs-maintenance",
    title: "Landlord Repairs & Maintenance in Alberta: Your Rights",
    excerpt:
      "Alberta landlords must meet Minimum Housing and Health Standards — heat and essential services included. What they must maintain, how to escalate to public health, and how to get repairs done.",
    date: "September 11, 2026",
    category: "Alberta",
  },
  {
    href: "/blog/cash-for-keys-ontario",
    title: "Cash for Keys in Ontario: Should You Take the Deal?",
    excerpt:
      "Your landlord is offering money to move out. It's legal in Ontario and can be worth it — but only on your terms. How much to ask for, what to get in writing, and when to just say no.",
    date: "September 7, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/bed-bugs-pests-landlord-ontario",
    title: "Bed Bugs and Pests in a Rental: Who's Responsible in Ontario?",
    excerpt:
      "Bed bugs, cockroaches, mice — dealing with pests is almost always the landlord's job in Ontario, even if nobody knows how they got in. Your rights, how to report it, and how to force action with a T6.",
    date: "September 7, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/roommates-co-tenants-ontario",
    title: "Roommates and Co-Tenants in Ontario: Who's Liable for What?",
    excerpt:
      "If your roommate stops paying or moves out, are you on the hook? It hinges on whether you're co-tenants on one lease or a tenant with a roommate. Joint liability, deposits, and how to leave cleanly.",
    date: "September 7, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/illegal-basement-apartment-ontario",
    title: "Renting an Illegal Basement Apartment in Ontario: What Are Your Rights?",
    excerpt:
      "An unregistered basement unit doesn't strip you of tenant rights. The Residential Tenancies Act protects you regardless — you can't be evicted just because the unit is 'illegal.' The real risks to weigh.",
    date: "September 7, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/landlord-harassment-ontario",
    title: "Landlord Harassment in Ontario: What Counts and How to Stop It",
    excerpt:
      "Surprise visits, shut-off utilities, threats, pressure to leave — that's illegal in Ontario, and you can be compensated. What counts as harassment, how to document it, and how to file a T2.",
    date: "September 7, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/tenant-insurance-ontario",
    title: "Is Tenant Insurance Mandatory in Ontario?",
    excerpt:
      "No law requires it — but your landlord can, and often does, in the lease. What tenant insurance covers, why the landlord's policy won't save your belongings, and whether the clause is enforceable.",
    date: "September 7, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/n4-non-payment-rent-ontario",
    title: "Got an N4 in Ontario? Eviction for Non-Payment of Rent, Explained",
    excerpt:
      "An N4 is not an eviction — and it doesn't mean you have to leave. How the 7-day window works, how to void the notice, your 'pay and stay' right, and how to ask for a payment plan at the LTB.",
    date: "August 3, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/landlord-heat-air-conditioning-ontario",
    title: "Is Your Landlord Required to Provide Heat and Air Conditioning in Ontario?",
    excerpt:
      "Heat is a vital service your landlord must provide and can never shut off. Air conditioning is treated very differently. The minimum-temperature rules, your right to install a unit, and what to do if the heat fails.",
    date: "August 3, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/post-2018-rent-control-exemption-ontario",
    title: "Why Isn't My Rent Capped? The Post-November 2018 Rent Control Exemption",
    excerpt:
      "If your unit was first occupied after November 15, 2018, it's exempt from Ontario's rent increase guideline — the landlord can raise rent by any amount. How the exemption and vacancy decontrol work, and what still protects you.",
    date: "August 3, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/withholding-rent-repairs-ontario",
    title: "Can I Withhold Rent if My Landlord Won't Make Repairs in Ontario?",
    excerpt:
      "Withholding rent over repairs can get you evicted in Ontario. Here's the route that actually works — the T6 application and rent abatement — which can even get you money back, without risking your tenancy.",
    date: "August 3, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/bad-faith-n12-t5-compensation-ontario",
    title: "Bad-Faith N12: What If Your Landlord Didn't Actually Move In?",
    excerpt:
      "Evicted for a landlord's 'own use' but they re-rented instead? The T5 application can win you rent-difference, moving costs, and more. How the one-year rule and the bad-faith presumption work in your favour.",
    date: "August 3, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/ltb-wait-times-2026",
    title: "How Long Does the LTB Take in 2026? The Backlog, Explained for Tenants",
    excerpt:
      "Ontario's Landlord and Tenant Board backlog shapes how long every dispute takes — including tenant T2 and T6 applications. Here's what wait times look like in 2026 and how to keep your case moving.",
    date: "August 3, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/notice-to-move-out-ontario",
    title: "How Much Notice Do You Have to Give to Move Out in Ontario?",
    excerpt:
      "The answer is 60 days — but when those days end matters just as much, and fixed-term leases carry a trap that catches renters every year. How to give notice on Form N9 that actually holds up.",
    date: "August 3, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/subletting-assignment-ontario",
    title: "Subletting and Assigning Your Lease in Ontario: A Tenant's Guide",
    excerpt:
      "Need to leave early or fill your unit while away? Ontario gives tenants a real right to sublet or assign — and limits what a landlord can do to block it. The key differences and how to do each properly.",
    date: "August 3, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/no-pet-clause-ontario",
    title: "Can Your Landlord Say \"No Pets\" in Ontario? What the Law Actually Says",
    excerpt:
      "In Ontario, a \"no pets\" clause in your lease is void — legally meaningless — even if you signed it. But that's not a blank cheque. Here's exactly where the line sits, including the condo exception.",
    date: "August 3, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/last-months-rent-deposit-ontario",
    title: "Last Month's Rent Deposit in Ontario: Rules, Interest, and Getting It Back",
    excerpt:
      "Your Ontario landlord can only collect a last month's rent deposit. What it covers, the interest owed every year (2.1% for 2026, 1.9% for 2027), and how to recover what you're owed.",
    date: "August 3, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/right-to-rent-canada",
    title: "Your Right to Rent in Canada: When Can a Landlord Refuse You?",
    excerpt:
      "Landlords cannot refuse you housing based on race, citizenship, family status, disability, or receiving public assistance. Here is what is illegal in tenant screening — and what to do if you are turned away.",
    date: "July 14, 2026",
    category: "Canada",
  },
  {
    href: "/blog/renting-without-credit-history-canada",
    title: "Renting in Canada With No Credit History: A Guide for Newcomers and Students",
    excerpt:
      "No Canadian credit file? Landlords cannot treat that as bad credit. How newcomers and students can prove reliability — and which landlord demands (12 months upfront, your SIN, immigration papers) are illegal.",
    date: "July 14, 2026",
    category: "Canada",
  },
  {
    href: "/blog/right-to-rent-uk-vs-canada",
    title: "What Is \"Right to Rent\"? UK Immigration Checks vs Canadian Tenant Rights",
    excerpt:
      "\"Right to rent\" means opposite things in the UK and Canada. In England, landlords must verify immigration status by law. In Canada, demanding immigration documents is illegal discrimination.",
    date: "July 14, 2026",
    category: "Canada",
  },
  {
    href: "/blog/tenant-repair-responsibilities-canada",
    title: "What Repairs Are Tenants Responsible For in Canada?",
    excerpt:
      "Canadian landlords must maintain the rental unit — but tenants are legally responsible for damage they cause. Here is a province-by-province breakdown of what falls on you versus your landlord.",
    date: "July 7, 2026",
    category: "Canada",
  },
  {
    href: "/blog/normal-wear-and-tear-vs-damage-canada",
    title: "Normal Wear and Tear vs. Damage in Canadian Rentals: What Tenants Need to Know",
    excerpt:
      "Landlords cannot charge tenants for normal wear and tear — ever. Learn exactly which marks, scuffs, and deterioration count as wear and tear vs. chargeable damage, with a room-by-room guide.",
    date: "July 7, 2026",
    category: "Canada",
  },
  {
    href: "/blog/tenant-maintenance-duties-ontario",
    title: "Tenant Maintenance Duties in Ontario: What You Are Legally Required to Upkeep",
    excerpt:
      "Ontario's RTA s.33 and s.34 require tenants to keep the unit ordinarily clean and pay for damage they — or their guests — cause. Failing either obligation can result in an N5 notice and eviction proceedings.",
    date: "July 7, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/landlord-repair-obligations-canada",
    title: "How to Get Your Landlord to Fix Something: Repair Rights Across Canada",
    excerpt:
      "Your landlord is legally required to maintain your rental unit. Here's exactly how to escalate a repair request in Ontario, BC, Alberta, and Quebec — and what to do if they won't act.",
    date: "June 5, 2026",
    category: "Canada",
  },
  {
    href: "/blog/month-to-month-vs-fixed-term-lease",
    title: "Month-to-Month vs Fixed-Term Lease in Canada: Key Differences and Tenant Rights",
    excerpt:
      "Your fixed-term lease expiring does NOT mean you have to move out. Here's how Ontario's RTA s.38 auto-conversion works, what notice tenants need to give, and which lease type is better for you.",
    date: "June 5, 2026",
    category: "Canada",
  },
  {
    href: "/blog/ontario-standard-lease-explained",
    title: "Ontario Standard Lease Explained: What Every Section of Form 2229E Actually Means",
    excerpt:
      "Ontario's mandatory standard lease has 17 sections. Here's a plain-English breakdown of each one — including what landlords can add in Section 15 and what happens if they don't use the form.",
    date: "June 5, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/landlord-entry-notice-canada",
    title: "Can a Landlord Enter Without Notice in Canada? Your Right to Privacy",
    excerpt:
      "In Ontario, BC, Alberta, and Quebec, landlords must give 24 hours written notice before entering your unit — except in genuine emergencies. Here's what counts and what to do if they don't comply.",
    date: "June 5, 2026",
    category: "Canada",
  },
  {
    href: "/blog/first-apartment-checklist-canada",
    title: "First Apartment Checklist: 25 Things to Do Before and After Signing Your Lease",
    excerpt:
      "Moving into your first apartment in Canada? This complete checklist covers what to verify before signing, what to document at move-in, and your key rights as a new tenant.",
    date: "May 20, 2026",
    category: "Canada",
  },
  {
    href: "/blog/above-guideline-rent-increase-ontario",
    title: "Above-Guideline Rent Increases in Ontario: What They Are and How to Fight One",
    excerpt:
      "Ontario landlords can apply to the LTB to raise rent above the annual guideline — but only for specific reasons. Here's how AGIs work and how tenants can dispute them.",
    date: "May 10, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/landlord-selling-property-tenant-rights",
    title: "Landlord Selling the Property? Here's What Canadian Tenants Need to Know",
    excerpt:
      "A sale doesn't end your tenancy by itself. When a buyer can end it, and the notice, compensation and rights that apply in Ontario, BC and Alberta.",
    date: "June 3, 2026",
    category: "Canada",
  },
  {
    href: "/blog/n12-eviction-ontario",
    title: "N12 Eviction in Ontario: Your Rights When a Landlord Wants Their Unit Back",
    excerpt:
      "Received an N12 notice? You're entitled to at least 60 days' notice, usually one month's compensation (not if your landlord gives 120+ days' notice for their own use, for notices given on or after September 21, 2026), and the right to dispute at the LTB. Here's everything you need to know.",
    date: "June 3, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/renoviction-canada-tenant-rights",
    title: "Renoviction in Canada: How to Fight Back When Your Landlord Claims Renovations",
    excerpt:
      "N13 notices (Ontario) and BC renovation applications can be challenged. Learn your right of first refusal, what makes a renoviction valid, and how to spot bad-faith evictions.",
    date: "June 3, 2026",
    category: "Canada",
  },
  {
    href: "/blog/ontario-rent-increase-guideline-2026",
    title: "Ontario Rent Increase Guideline 2026: What Tenants Need to Know",
    excerpt:
      "Ontario's rent increase guideline for 2026 is 2.1%. Here's what that means for your rent, who is exempt from rent control, and what to do if your landlord exceeds the limit.",
    date: "May 19, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/bc-rent-increase-2026",
    title: "BC Rent Increase Limit 2026: Rules for BC Tenants",
    excerpt:
      "BC's 2026 allowable rent increase is 2.3%. Learn the rules, the required 3-month notice period using RTB-7, and how the Residential Tenancy Branch enforces limits.",
    date: "May 19, 2026",
    category: "British Columbia",
  },
  {
    href: "/blog/how-to-fight-an-illegal-eviction-ontario",
    title: "How to Fight an Illegal Eviction in Ontario",
    excerpt:
      "Not every eviction notice in Ontario is valid. Learn what makes a notice invalid, what your rights are at the LTB, and how to file a T2 application for bad-faith eviction.",
    date: "May 19, 2026",
    category: "Ontario",
  },
  {
    href: "/blog/security-deposit-rules-canada",
    title: "Security Deposit Rules by Province: What Can Your Landlord Actually Charge?",
    excerpt:
      "Deposit rules vary dramatically across Canada — from no deposits at all in Quebec to one month's rent in Alberta. Here's a province-by-province breakdown of what landlords can and cannot charge.",
    date: "May 19, 2026",
    category: "Canada",
  },
  {
    href: "/blog/lease-red-flags-to-watch-for",
    title: "7 Lease Red Flags Every Canadian Renter Should Know Before Signing",
    excerpt:
      "Some lease clauses look official but are actually unenforceable — or even illegal. Here are seven red flags to spot before you put pen to paper.",
    date: "May 19, 2026",
    category: "Lease Tips",
  },
  {
    href: "/blog/moving-out-ontario-checklist",
    title: "Moving Out in Ontario: Tenant Checklist for Getting Your Deposit Back",
    excerpt:
      "Moving out in Ontario involves more steps than most tenants realize. Follow this checklist to serve proper notice, document the unit, and protect your last month's rent deposit.",
    date: "May 19, 2026",
    category: "Ontario",
  },
];
