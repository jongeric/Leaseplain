import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LogOut, CheckCircle, AlertTriangle, ChevronRight, Upload, FileText, Scale, Clock, MapPin } from "lucide-react";
import ArticleSchema from "@/components/ArticleSchema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";
import ClusterRelated from "@/components/ClusterRelated";

import ReviewedBy from "@/components/ReviewedBy";
import ReviewedByline from "@/components/ReviewedByline";
export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Breaking a Lease Early in Ontario: N9, N11 & Assignment",
  description: "Leave an Ontario lease early by assigning it, signing Form N11, or giving Form N15 for safety. Learn N9 notice rules, subletting, and what you may owe.",
  path: "/tenant-rights/breaking-a-lease",
  ogDescription: "The legal ways to get out of a fixed-term lease early in Ontario — assignment, N11, N15, LTB order — and the landlord's duty to re-rent.",
  type: "article",
  keywords: ["how to break a lease ontario", "breaking a lease early ontario", "get out of a lease ontario", "assign lease ontario", "N11 agreement to end tenancy"],
});

const legalPaths = [
  {
    title: "Subletting",
    rtaRef: "RTA s. 97",
    form: "No form — written request to landlord",
    notice: "Request landlord consent in writing",
    badge: "Temporary Departure",
    badgeColor: "blue",
    description:
      "Subletting means you temporarily hand your unit to another person (the subtenant) for a defined period, then return and resume the tenancy. You remain the tenant of record and remain responsible for rent and any damage the subtenant causes.",
    keyPoints: [
      "Landlord must consent, but cannot arbitrarily or unreasonably refuse (RTA s. 97(2)).",
      "If the landlord refuses without a valid reason, you can apply to the LTB for an order permitting the sublet.",
      "You stay on the hook — if the subtenant doesn't pay, the landlord looks to you.",
      "Best for work secondments, travel, or medical absences where you plan to return.",
    ],
  },
  {
    title: "Assignment",
    rtaRef: "RTA s. 95",
    form: "No specific form — written request; N9 if refused",
    notice: "Request consent in writing; if refused or no reply in 7 days, N9 with at least 30 days' notice",
    badge: "Permanent Transfer",
    badgeColor: "green",
    description:
      "Assignment transfers all of your rights and responsibilities under the lease to a new tenant permanently. Once accepted, you are generally released from all future obligations.",
    keyPoints: [
      "Ask the landlord in writing. If they refuse to allow any assignment, or don't reply within 7 days, you can end your tenancy early with Form N9 — given no more than 30 days after your request, with at least 30 days' notice (28 days for a daily or weekly tenancy).",
      "If the landlord agrees in principle, they can refuse the specific person you propose, but not arbitrarily or unreasonably. If you think the refusal is unjustified, you can apply to the LTB on Form A2.",
      "The landlord can only charge their reasonable out-of-pocket costs for approving the assignment (such as a credit check), not a fee on top.",
      "The new tenant takes on your existing rent and everything included in your tenancy — the landlord cannot reset rent on assignment.",
      "Best option when you are permanently leaving before the fixed term expires.",
    ],
  },
  {
    title: "Mutual Agreement (N11)",
    rtaRef: "RTA s. 77",
    form: "Form N11 — Agreement to End the Tenancy (optional)",
    notice: "As agreed — any date both parties consent to",
    badge: "Negotiated Exit",
    badgeColor: "purple",
    description:
      "You and your landlord agree to end the tenancy on a specific date. You can use the LTB's Form N11, but you don't have to — an agreement can even be oral, though a written one is far safer. No grounds are required — this is purely a negotiated exit.",
    keyPoints: [
      "Tenant does not need any legal justification — any reason will do if landlord agrees.",
      "A landlord cannot force you to agree to end your tenancy, and an N11 you were required to sign as a condition of renting the unit is not valid.",
      "Once signed, it is binding — if you don't move out by the agreed date, the landlord can apply to the LTB to evict you. Do not sign unless you are certain of your exit date.",
      "Fastest and least costly route when the landlord is co-operative.",
      "Tip: offer to help find a replacement tenant to give the landlord an incentive to agree.",
    ],
  },
  {
    title: "Violence, Landlord Breach, or Care Home",
    rtaRef: "Residential Tenancies Act, 2006",
    form: "Form N15 (violence) · LTB application (landlord breach) · Form N9 (care home)",
    notice: "28 days (N15); set by LTB order (landlord breach); 30 days (care home)",
    badge: "For Cause / Safety",
    badgeColor: "amber",
    description:
      "A few situations let you end a fixed-term tenancy early without the landlord's agreement. Note that Form N9 on its own does not do this — an N9 for a fixed-term lease cannot have a termination date before the last day of the term.",
    keyPoints: [
      "Sexual or domestic violence: if you or a child living with you may be harmed if you stay, you can end the tenancy with 28 days' notice at any time. Give the landlord Form N15 plus either the Tenant's Statement about Sexual or Domestic Violence and Abuse or a copy of a court order (such as a restraining order or peace bond). The landlord cannot share this information with anyone, including other tenants.",
      "Landlord breach: you can't simply serve notice because the landlord failed to maintain the unit, harassed you or entered illegally. Instead, apply to the LTB — it can order your tenancy ended early if you prove the landlord didn't meet their obligations and ending the tenancy is reasonable.",
      "Care homes: a care home tenant can end the tenancy at any time with at least 30 days' written notice (Form N9).",
    ],
  },
  {
    title: "Let the Fixed Term Expire",
    rtaRef: "RTA s. 38",
    form: "Form N9 (if giving notice not to renew)",
    notice: "60 days before end of fixed term (or no notice to stay on month-to-month)",
    badge: "Simplest Option",
    badgeColor: "slate",
    description:
      "The cleanest exit. At the end of a fixed-term lease, you can simply leave — no legal grounds required. Under Ontario law, the tenancy automatically converts to month-to-month if you do nothing. If you want to leave on the last day of the fixed term, give 60 days written notice before that date.",
    keyPoints: [
      "No obligation to renew. A fixed-term lease ends on the expiry date if proper notice is given.",
      "Give Form N9 at least 60 days before the last day of the fixed term, ending on the last day of a rental period.",
      "If you forget to give notice, the tenancy becomes month-to-month — you can then end it with 60 days notice from the last day of any rental period.",
      "This is the only option with zero risk of financial liability to the landlord.",
    ],
  },
];

const noticePeriods = [
  { scenario: "Month-to-month — standard notice to leave", period: "60 days, ending last day of rental period", form: "N9" },
  { scenario: "Fixed-term — notice at end of term", period: "60 days before expiry date", form: "N9" },
  { scenario: "Assignment refused (or no reply within 7 days)", period: "At least 30 days (28 for daily/weekly); give it within 30 days of your request", form: "N9" },
  { scenario: "Domestic/sexual violence", period: "28 days — can terminate mid-period", form: "N15" },
  { scenario: "Care home — any reason", period: "At least 30 days", form: "N9" },
];

const landlordLimitations = [
  "Cannot lock you out or remove your belongings — must obtain an LTB eviction order enforced by the Sheriff.",
  "Must take reasonable steps to re-rent the unit — the duty to mitigate under RTA s. 16 is mandatory.",
  "Cannot charge you rent for any period after a new tenant could reasonably have been found.",
  "Large flat 'lease break fees' or fixed penalty clauses in leases are generally unenforceable under Ontario law.",
  "Cannot keep your last month's rent deposit for damages — it must be applied to your final month's rent.",
  "Cannot claim the entire remaining term's rent as damages if the unit is re-rented quickly.",
];

const provincialComparison = [
  {
    province: "British Columbia",
    flag: "BC",
    rules: [
      "Assignment and subletting governed by RTA s. 34 — the landlord must consent in writing, and in a fixed-term tenancy with 6 months or more remaining cannot unreasonably withhold consent.",
      "Tenant can dispute refusal to the Residential Tenancy Branch (RTB).",
      "Landlord has a duty to mitigate losses.",
      "Domestic violence: 1-month notice with supporting documents.",
    ],
  },
  {
    province: "Alberta",
    flag: "AB",
    rules: [
      "A fixed term is binding: leaving early generally requires the landlord's agreement, an approved assignment or sublet, or a substantial breach by the landlord.",
      "Subletting or assigning requires the landlord's written consent, but the landlord may not refuse without reasonable grounds — and if they don't answer within 14 days, you may assume they agree.",
      "If you break a lease without cause, the landlord can claim actual losses (unpaid rent while unit is vacant, re-advertising costs).",
      "Security deposit forfeiture is contested — landlord must prove actual losses, not merely forfeit the deposit.",
    ],
  },
  {
    province: "Quebec",
    flag: "QC",
    rules: [
      "Civil Code art. 1974: a tenant may end the lease early if allocated low-rental housing, if a disability means they can no longer live in the unit, or (for a senior) on permanent admission to a long-term care centre or private seniors' residence — 2 months' notice for a lease of 12 months or more, 1 month otherwise. Art. 1974.1 separately covers spousal violence, sexual violence and violence toward a child in the home.",
      "Otherwise: only by landlord consent or by finding an acceptable sublet/assignment.",
      "Tenant may always sublet — landlord cannot refuse without a serious reason and must respond within 15 days.",
      "Rent is regulated — assignment tenant inherits the rent amount.",
    ],
  },
];

const faqs = [
  {
    question: "Can I break a fixed-term lease early in Ontario just by giving notice?",
    answer:
      "No. A fixed-term lease binds both you and the landlord for the full term, and a Tenant's Notice to Terminate (Form N9) for a fixed-term tenancy cannot have a termination date before the last day of the term. To leave early you need one of the legal exits: an agreement with the landlord (Form N11 is optional), an assignment, an LTB order ending the tenancy, or an N15 notice if you face sexual or domestic violence. If you move out without proper notice, you can owe rent until the earlier of the date the unit is re-rented or the earliest date a proper notice could have ended the tenancy.",
  },
  {
    question: "Can a landlord sue me for breaking a lease early?",
    answer:
      "Yes, but only for actual, proven losses — not for the full remaining term of rent. In Ontario, the landlord must actively try to re-rent the unit (RTA s. 16, the duty to mitigate). If the unit is re-rented the month after you leave, the landlord's recoverable loss is typically one month's rent plus reasonable re-advertising costs. A landlord who fails to mitigate cannot recover rent for months the unit sat empty unnecessarily.",
  },
  {
    question: "What is the landlord's duty to mitigate in Ontario?",
    answer:
      "Under RTA s. 16, a landlord cannot sit idle and charge you rent for the entire remaining term. They must take active steps to advertise, show the unit, and re-rent it at a comparable market rate. If they do not, any LTB or court award against you will be reduced to reflect what they could have recovered had they tried. Keep a record of your communications and any advertisements you see for comparable units.",
  },
  {
    question: "How does domestic violence affect lease termination rights?",
    answer:
      "If you or a child living with you is a victim of sexual or domestic violence and may be harmed if you stay, you can end your tenancy with 28 days' notice at any time — even mid-term. Give your landlord two documents: Form N15 and either the Tenant's Statement about Sexual or Domestic Violence and Abuse or a copy of a court order (such as a restraining order or peace bond). The landlord cannot share these documents or their contents with others, including other tenants. In a joint tenancy, the tenancy continues for co-tenants who don't sign the notice.",
  },
  {
    // Merged from /blog/how-to-break-a-lease-ontario (SEO plan P8), which now 301s here.
    question: "Can my landlord charge a penalty for breaking my lease?",
    answer:
      "Not a penalty on top of what you actually owe. If you leave early without one of the legal exits, the landlord can claim the rent you owe until the unit is re-rented (or until the earliest date a proper notice could have ended the tenancy), reduced by their duty to try to re-rent. A lease clause that charges a flat fee such as two or three months' rent as a 'lease-break penalty' is not enforceable under the Residential Tenancies Act.",
  },
  {
    question: "Does breaking a lease hurt my rental history?",
    answer:
      "There is no centralized 'rental history database' in Ontario — landlords rely on credit reports, references, and their own judgment. Breaking a lease without notice or leaving rent unpaid can result in a collection account on your credit report if the landlord obtains a judgment against you. The safest path is always to give formal written notice, document everything, and try to find a replacement tenant so the landlord's losses are minimal.",
  },
  {
    question: "Can a landlord back out of a signed lease in Ontario?",
    answer:
      "Generally no. A fixed-term lease binds both the tenant and the landlord for the full term. A landlord cannot simply cancel a signed lease because they changed their mind. Ending the tenancy early requires a legal route, such as a written agreement to end it (Form N11) or an order from the Landlord and Tenant Board. This is general information, not legal advice.",
  },
  {
    question: "Can I back out of a signed lease in Ontario before moving in?",
    answer:
      "No — Ontario's Residential Tenancies Act has no automatic cooling-off period once both parties sign a lease. You cannot unilaterally cancel just because you haven't moved in yet. Your legal options are the same as breaking a fixed-term lease: ask the landlord to mutually cancel in writing (Form N11), request permission to assign the lease (if they refuse or ignore you for 7 days, you can give 30 days' notice on Form N9), or rely on the landlord's statutory duty to mitigate losses under RTA s. 16 by re-renting the unit.",
  },
  {
    question: "What happens to my security deposit if I break the lease?",
    answer:
      "Ontario does not permit damage deposits — only a last month's rent (LMR) deposit. The LMR must be applied to your final month's rent; the landlord cannot keep it as a lease-break penalty. If the landlord claims you owe additional amounts, those must be pursued through the LTB with evidence of actual loss. Any lease clause purporting to forfeit the LMR as a penalty is unenforceable.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/tenant-rights/breaking-a-lease",
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", ".speakable-summary"],
  },
};

const badgeClasses: Record<string, string> = {
  blue: "bg-blue-50 text-blue-700 border-blue-100",
  green: "bg-green-50 text-green-700 border-green-100",
  purple: "bg-purple-50 text-purple-700 border-purple-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
};

export default function BreakingALeasePage() {
  return (
    <>
      <ArticleSchema
        headline="How to Break a Lease in Ontario: Your Legal Options"
        description="You can't end an Ontario fixed-term lease early just by giving notice. The legal exits — assignment, an N11 agreement, an N15 for violence, an LTB order — and what a landlord can recover if you leave."
        url="https://leaseplain.com/tenant-rights/breaking-a-lease"
        datePublished="2026-05-06"
        dateModified="2026-12-26"
        keywords={["how to break a lease ontario", "breaking a lease early ontario", "assign lease ontario", "N11 agreement to end tenancy", "N15 ontario"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Tenant Rights", href: "https://leaseplain.com/tenant-rights" },
        { name: "Breaking a Lease in Ontario", href: "https://leaseplain.com/tenant-rights/breaking-a-lease" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How to Break a Lease in Ontario",
          "description": "The legal paths available to Ontario tenants who need to leave a fixed-term lease early under the Residential Tenancies Act.",
          "step": [
            { "@type": "HowToStep", "position": 1, "name": "Consider subletting", "text": "If you plan to return, request the landlord's written consent to sublet the unit to a temporary subtenant. The landlord cannot arbitrarily refuse under RTA s. 97. You remain responsible for rent and any damage the subtenant causes." },
            { "@type": "HowToStep", "position": 2, "name": "Pursue assignment", "text": "If you are permanently leaving, ask the landlord in writing to let you assign the tenancy. If they refuse, or don't reply within 7 days, you can end the tenancy with Form N9, given within 30 days of your request and with at least 30 days' notice." },
            { "@type": "HowToStep", "position": 3, "name": "Negotiate a mutual agreement (N11)", "text": "Approach the landlord and negotiate an agreed exit date, ideally in writing on LTB Form N11 (Agreement to End the Tenancy). This is the fastest route when the landlord is cooperative — consider offering to find a replacement tenant as an incentive." },
            { "@type": "HowToStep", "position": 4, "name": "End for safety or landlord breach (N15 / LTB application)", "text": "If you or a child living with you is a victim of sexual or domestic violence, give Form N15 plus the Tenant's Statement or a court order for a 28-day termination. If the landlord has not met their obligations, apply to the LTB, which can order the tenancy ended early." },
            { "@type": "HowToStep", "position": 5, "name": "Let the fixed term expire", "text": "Serve Form N9 at least 60 days before the last day of the fixed term, ending on the last day of a rental period. This is the only route with zero risk of financial liability — no grounds are required at the end of a fixed term." },
          ],
        }).replace(/</g, "\\u003c") }}
      />
      <div className="flex flex-col min-h-full">
        <Navbar />

        <main id="main-content">
          {/* Hero */}
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
                <Link href="/tenant-rights" className="hover:underline">Tenant Rights</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Breaking a Lease in Ontario</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                Tenant Rights Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                How to Break a Lease in Ontario: Your Legal Options
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                In Ontario you can&apos;t end a fixed-term lease early just by giving notice — but you
                do have legal exits: assign the tenancy, agree to end it with your landlord (N11),
                give an N15 if you face violence, or ask the LTB to end it if your landlord
                breached their obligations. And if you simply have to leave, the landlord&apos;s
                duty to re-rent limits what you owe.
              </p>
              <p className="text-sm text-slate-500 max-w-2xl mt-3">
                Not in Ontario? See{" "}
                <Link href="/breaking-a-lease-canada" className="text-blue-600 hover:underline">breaking a lease in Canada: rules in every province</Link>.
              </p>
            </div>
          </section>

          {/* Main Content + Sidebar */}
          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 min-w-0 space-y-14">
                <ContextCta variant="lease-check" ctaId="tenant_rights_breaking_a_lease_after_intro" />

                {/* Merged from /blog/how-to-break-a-lease-ontario (P8), which now 301s here */}
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">First: You Can&apos;t Just Give Notice</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    A fixed-term lease (say, a one-year lease) binds you and your landlord for the full
                    term. Giving notice on a <strong>Form N9</strong> does <strong>not</strong> let you
                    leave early: for a fixed-term tenancy, the termination date can&apos;t be before the
                    last day of the term. So the real question isn&apos;t whether you can serve notice;
                    it&apos;s which of the legal exits below fits your situation.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    If you move out without proper notice, you may have to pay rent until the{" "}
                    <strong>earlier</strong> of two dates: the day the unit is rented to someone else,
                    or the earliest termination date a proper notice could have given. A flat
                    lease-break &quot;penalty&quot; on top of that is generally not enforceable.
                  </p>
                </div>

                {/* Legal paths */}
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    Legal Ways to Leave an Ontario Lease Early
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    Ontario&apos;s Residential Tenancies Act (RTA) provides tenants with several
                    legitimate routes out of a fixed-term lease. The right option depends on your
                    situation and timeline.
                  </p>
                  <div className="flex flex-col gap-5">
                    {legalPaths.map((path) => (
                      <div key={path.title} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
                        <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
                          <div>
                            <h3 className="font-semibold text-slate-900 text-base">{path.title}</h3>
                            <span className="text-xs text-slate-400 font-medium">{path.rtaRef}</span>
                          </div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${badgeClasses[path.badgeColor]}`}>
                              {path.badge}
                            </span>
                            {path.form && (
                              <div className="inline-flex items-center gap-1 text-xs bg-slate-50 text-slate-600 px-2 py-1 rounded-full border border-slate-200 max-w-full whitespace-normal break-words">
                                <FileText className="w-3 h-3 shrink-0" aria-hidden="true" />
                                {path.form}
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed mb-4">{path.description}</p>
                        <ul className="flex flex-col gap-2">
                          {path.keyPoints.map((pt, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                              <CheckCircle className="w-3.5 h-3.5 text-blue-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 pt-3 border-t border-slate-50">
                          <span className="text-xs text-slate-500">
                            <Clock className="w-3 h-3 inline mr-1" aria-hidden="true" />
                            Notice: {path.notice}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notice Periods Table */}
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">
                    N9 Notice Periods at a Glance
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                          <th className="text-left py-3 px-4 font-semibold text-slate-700 rounded-tl-lg">Scenario</th>
                          <th className="text-left py-3 px-4 font-semibold text-slate-700">Notice Period</th>
                          <th className="text-left py-3 px-4 font-semibold text-slate-700 rounded-tr-lg">Form</th>
                        </tr>
                      </thead>
                      <tbody>
                        {noticePeriods.map((row, i) => (
                          <tr key={i} className={`border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}>
                            <td className="py-3 px-4 text-slate-700">{row.scenario}</td>
                            <td className="py-3 px-4 text-slate-600">{row.period}</td>
                            <td className="py-3 px-4">
                              <span className="inline-flex items-center gap-1 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded-full">
                                <FileText className="w-3 h-3" aria-hidden="true" />
                                {row.form}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Duty to Mitigate */}
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">
                    The Landlord&apos;s Duty to Mitigate (RTA s. 16)
                  </h2>
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 mb-4">
                    <h3 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                      Key Principle
                    </h3>
                    <p className="text-sm text-amber-800 leading-relaxed">
                      Under RTA s. 16, your landlord is legally required to take reasonable steps to
                      re-rent the unit after you leave. They cannot simply lock the door, leave the
                      unit empty for six months, and then bill you for all that lost rent. Their duty
                      to mitigate is a hard limit on what they can recover.
                    </p>
                  </div>
                  <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
                    <h3 className="font-semibold text-slate-900 mb-3">What &quot;mitigation&quot; requires</h3>
                    <ul className="flex flex-col gap-2.5">
                      {[
                        "Advertising the unit promptly after you vacate (or give notice).",
                        "Showing the unit to prospective tenants at reasonable times.",
                        "Renting at a comparable market rate — not inflating rent to deter applicants.",
                        "Accepting a qualified replacement tenant you identify (reasonable grounds to refuse still apply).",
                      ].map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                          <CheckCircle className="w-3.5 h-3.5 text-blue-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                      Practical tip: document everything. Screenshot or print any online listings for
                      comparable units in your building or neighbourhood. If the landlord later claims
                      the unit was vacant for months, this evidence shows comparable units were
                      available and that a reasonable landlord would have re-rented quickly.
                    </p>
                  </div>
                </div>

                {/* What landlords can/cannot claim */}
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">
                    What the Landlord Can and Cannot Recover
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div className="bg-red-50 border border-red-100 rounded-xl p-5">
                      <h3 className="font-semibold text-red-800 mb-3 text-sm">Cannot claim</h3>
                      <ul className="flex flex-col gap-2">
                        {[
                          "Rent for the entire remaining lease term",
                          "A fixed 'lease break fee' written into the lease",
                          "Your last month's rent deposit as a penalty",
                          "Damages that are speculative or unproven",
                          "Rent for months after a new tenant moves in",
                        ].map((item, i) => (
                          <li key={i} className="text-xs text-red-700 leading-relaxed flex items-start gap-1.5">
                            <span className="mt-0.5 text-red-400">✗</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-green-50 border border-green-100 rounded-xl p-5">
                      <h3 className="font-semibold text-green-800 mb-3 text-sm">Can legitimately claim</h3>
                      <ul className="flex flex-col gap-2">
                        {[
                          "Rent for months the unit sits vacant (up to re-rental)",
                          "Reasonable re-advertising and listing costs",
                          "Actual repair costs if you caused damage",
                          "Difference if re-rented at a lower rate (unusual)",
                        ].map((item, i) => (
                          <li key={i} className="text-xs text-green-700 leading-relaxed flex items-start gap-1.5">
                            <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-5">
                    <h3 className="font-semibold text-slate-900 mb-2 text-sm">What your landlord cannot do</h3>
                    <ul className="flex flex-col gap-2.5">
                      {landlordLimitations.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                          <Scale className="w-3.5 h-3.5 text-blue-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Other Provinces */}
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    Breaking a Lease in Other Provinces
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">
                    Tenant rights vary significantly across Canada. Here is a quick overview of the
                    rules in BC, Alberta, and Quebec.
                  </p>
                  <div className="flex flex-col gap-4">
                    {provincialComparison.map((prov) => (
                      <div key={prov.province} className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center flex-shrink-0">
                            {prov.flag}
                          </span>
                          <h3 className="font-semibold text-slate-900 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                            {prov.province}
                          </h3>
                        </div>
                        <ul className="flex flex-col gap-2">
                          {prov.rules.map((rule, i) => (
                            <li key={i} className="text-sm text-slate-600 leading-relaxed flex items-start gap-2">
                              <span className="text-slate-300 mt-0.5">•</span>
                              {rule}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  Mailing a notice instead of handing it over? Add 5 days (for example, 65 days
                  instead of 60, or 33 instead of 28).
                </p>

                {/* Practical Tip */}
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-6">
                  <h3 className="font-semibold text-slate-900 mb-3">Practical Tip: Negotiate First</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Before pursuing formal routes, talk to your landlord. Many landlords are willing
                    to sign an N11 (mutual agreement to terminate) when a tenant has a legitimate
                    reason to leave — especially if you offer to help find a replacement tenant.
                    A co-operative exit is almost always faster and less costly than a formal process.
                    Document all communications in writing (email is ideal) so you have a record.
                  </p>
                </div>

                <ContextCta variant="lawyer" ctaId="tenant_rights_breaking_a_lease_lawyer_before_faq" />
                {/* FAQ */}
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">
                    Frequently Asked Questions
                  </h2>
                  <div className="flex flex-col gap-4">
                    {faqs.map((faq, i) => (
                      <div key={i} className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
                        <h3 className="font-semibold text-slate-900 mb-2 text-sm">{faq.question}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ClusterRelated cluster="breaking-a-lease" current="/tenant-rights/breaking-a-lease" />
              </div>

              {/* Sidebar */}
              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your early termination clause</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your lease and our AI will explain your early termination options and flag
                    any unenforceable penalty clauses.
                  </p>
                  <Link
                    href="/upload"
                    className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center"
                  >
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    Analyze My Lease
                  </Link>
                  <p className="text-xs text-blue-200 mt-3 text-center">Not legal advice</p>
                </div>

                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-1 text-sm">Key RTA Sections</h3>
                  <p className="text-xs text-slate-500 mb-3">Ontario Residential Tenancies Act, 2006</p>
                  <ul className="flex flex-col gap-2 text-xs text-slate-600">
                    {[
                      { ref: "s. 95", desc: "Assignment — landlord consent, right to terminate if refused" },
                      { ref: "s. 97", desc: "Subletting — tenant rights, landlord cannot unreasonably refuse" },
                      { ref: "s. 16", desc: "Duty to mitigate — landlord must seek replacement tenant" },
                      { ref: "s. 77", desc: "N11 — agreement to end tenancy" },
                      { ref: "s. 38", desc: "Fixed-term expiry — automatic month-to-month" },
                    ].map((item) => (
                      <li key={item.ref} className="flex gap-2">
                        <span className="font-semibold text-blue-700 flex-shrink-0">{item.ref}</span>
                        <span>{item.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Pages</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "Subletting vs. assigning in Ontario", href: "/blog/subletting-assignment-ontario" },
                      { label: "N11 agreement to end a tenancy", href: "/ltb-forms/n11" },
                      { label: "Subletting Clause", href: "/lease-clause/subletting" },
                      { label: "Tenant Rights in Ontario", href: "/tenant-rights/ontario" },
                      { label: "Eviction Notices", href: "/tenant-rights/eviction-notices" },
                    ].map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                          <ChevronRight className="w-3 h-3" aria-hidden="true" />
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                  <h3 className="font-semibold text-slate-800 mb-2 text-sm">Need Legal Help?</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    For free legal advice contact <strong>Legal Aid Ontario</strong> at 1-800-668-8258,
                    or find your local Community Legal Clinic at{" "}
                    <strong>legalaid.on.ca</strong>.
                    <br /><br />
                    LTB information line: <strong>1-888-332-3234</strong>.
                  </p>
                </div>
              </aside>
            </div>
          </section>
          <ReviewedBy path="/tenant-rights/breaking-a-lease" />
                <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="residential tenancy statutes and tribunal rules" />
        </div>
      </main>

        <Footer />
      </div>
    </>
  );
}
