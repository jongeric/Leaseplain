import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import FAQAccordion from "@/components/FAQAccordion";
import ReviewedByline from "@/components/ReviewedByline";
import { DoorClosed } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import ClusterRelated from "@/components/ClusterRelated";
import ContextCta from "@/components/ContextCta";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Penalty for Breaking a Lease in Canada: Quebec, Alberta, BC & Ontario | LeasePlain",
  description: "Compare how to break a lease early in all 10 Canadian provinces — assignment, mutual agreement, early-exit exceptions, and the landlord's legal duty to re-rent.",
  path: "/breaking-a-lease-canada",
  ogDescription: "The legal route to end a fixed-term lease early and what you owe, for every Canadian province in one table.",
  type: "article",
  image: "/breaking-a-lease-canada/opengraph-image.png",
  keywords: [
    "breaking a lease canada",
    "how to break a lease early",
    "lease break penalty by province",
    "penalty for breaking a lease canada",
    "can i break my lease",
  ],
});

// Verified against provincial residential-tenancy authorities (Oct 2026).
// No province charges an automatic flat penalty; liability is driven by the
// landlord's duty to mitigate (re-rent) the unit.
const ROWS: Array<{
  prov: string;
  href?: string;
  route: string;
  owe: string;
  note: string;
}> = [
  { prov: "Ontario", href: "/tenant-rights/breaking-a-lease", route: "Assign or sublet; or agree to end (N11)", owe: "Rent until re-rented; no flat penalty", note: "A landlord can't unreasonably refuse an assignment. 'Lease-break fees' beyond actual loss are not enforceable; the landlord must try to re-rent." },
  { prov: "British Columbia", href: "/blog/bc-breaking-a-lease", route: "Assign/sublet (consent not unreasonably withheld); mutual agreement", owe: "Landlord's actual re-rent loss; liquidated-damages clause only if a genuine estimate", note: "A flat 'one month penalty' is only enforceable if it's a genuine pre-estimate of costs, not a punishment." },
  { prov: "Alberta", href: "/blog/alberta-breaking-a-lease", route: "Assign/sublet; mutual agreement", owe: "Rent until re-rented + actual costs", note: "Fixed term is binding, but the landlord must make reasonable efforts to re-rent and reduce your loss." },
  { prov: "Quebec", href: "/blog/quebec-ending-your-lease", route: "Assign the lease (strongest option) or sublet", owe: "Usually nothing if you assign; landlord's reasonable expenses only", note: "Under Bill 31 (eff. Feb 21, 2024, art. 1978.2 C.C.Q.), if a landlord refuses a lease assignment for a non-serious reason, the lease automatically ends on the proposed assignment date (you only reimburse the landlord's reasonable expenses if approved). Special early-termination rights also exist (subsidized housing, senior care, safety/violence)." },
  { prov: "Manitoba", route: "Assign/sublet (consent not unreasonably withheld); mutual agreement", owe: "Rent until re-rented", note: "Landlord must take reasonable steps to re-rent; you're liable only for the actual shortfall." },
  { prov: "Saskatchewan", route: "Assign/sublet; mutual agreement", owe: "Rent until re-rented", note: "Duty to mitigate applies. Early-termination allowed for domestic violence with a certificate." },
  { prov: "Nova Scotia", route: "Assign/sublet (consent not unreasonably withheld); mutual agreement", owe: "Rent until re-rented", note: "Early termination allowed in set situations (safety, domestic violence, care facility)." },
  { prov: "New Brunswick", route: "Mutual agreement; written notice under the Residential Tenancies Act", owe: "Check with the Tenant and Landlord Relations Office", note: "Fixed-term leases end automatically at the end of the term. Contact the Tenant and Landlord Relations Office (1-888-762-8600) about ending a lease early." },
  { prov: "Prince Edward Island", route: "Assign/sublet; mutual agreement", owe: "Rent until re-rented", note: "Landlord must mitigate; early termination for domestic violence is available." },
  { prov: "Newfoundland & Labrador", route: "Mutual agreement; assign/sublet", owe: "Rent until re-rented", note: "Liability is limited by the landlord's duty to re-rent the unit." },
];

const faqItems = [
  {
    q: "Can I break my lease early in Canada?",
    a: "Yes, but a fixed-term lease doesn't simply end when you leave. In almost every province the practical routes are: assign the lease, sublet, or reach a mutual agreement to end it. If you just move out, you can be liable for rent until the unit is re-rented — but the landlord has a legal duty to try to re-rent and reduce your loss.",
  },
  {
    // Merged from /answers/whats-the-penalty-for-breaking-a-lease-canada (P8), which now 301s here.
    id: "lease-break-penalty",
    q: "What's the penalty for breaking a lease in Canada?",
    a: "No Canadian province imposes an automatic flat penalty. You're generally liable only for the landlord's actual loss — rent until the unit is re-rented plus reasonable re-renting costs (such as advertising) — and the landlord has a legal duty to try to re-rent and reduce what you owe. A fixed 'lease-break fee' is only enforceable if it's a genuine estimate of those costs, not a punishment. The strongest move is usually to assign or sublet rather than simply move out, and many provinces also allow early termination for domestic or family violence, usually with shortened notice and supporting documentation.",
  },
  {
    q: "What is the penalty for breaking a lease in Quebec?",
    a: "Quebec has no set penalty for leaving early. The strongest option is to assign the lease. Under Bill 31 (in effect since February 21, 2024), if the landlord refuses an assignment for a reason that is not serious, the lease ends on the proposed assignment date, and you only reimburse the landlord's reasonable expenses. If you sublet or simply move out, you can remain responsible for rent for the rest of the term. Quebec leases also renew automatically, so if you want to leave at the end of the term you must give notice in time.",
  },
  {
    q: "What is the penalty for breaking a lease in Alberta?",
    a: "Alberta has no set penalty. A fixed-term lease is binding until it ends, but the landlord must make reasonable efforts to re-rent the unit and reduce your loss. If you leave early, you can owe rent until the unit is re-rented, plus the landlord's actual costs. Assigning or subletting the unit, or agreeing with the landlord to end the lease, limits what you owe.",
  },
  {
    q: "Does my landlord have to try to re-rent?",
    a: "Yes. The 'duty to mitigate' applies across Canada: your landlord must make reasonable efforts to find a new tenant. Once the unit is re-rented, your liability stops. If the landlord sits on an empty unit without trying, that can reduce or eliminate what you owe.",
  },
  {
    q: "Can I break my lease because of domestic violence?",
    a: "Many provinces — including Ontario (with an N15), BC, Saskatchewan, Nova Scotia, PEI, and others — allow a tenant to end a lease early for domestic or sexual violence, usually with shortened notice and supporting documentation. Check your province's specific form and requirements.",
  },
];

export default function BreakingALeaseCanadaPage() {
  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Breaking a Lease: Rules and Liability by Province in Canada",
    description:
      "The legal route to end a fixed-term lease early and what a tenant owes, for each Canadian province.",
    url: "https://leaseplain.com/breaking-a-lease-canada",
    creator: { "@type": "Organization", name: "LeasePlain", url: "https://leaseplain.com" },
    keywords: ["breaking a lease", "early termination", "duty to mitigate", "Canada", "by province"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema).replace(/</g, "\\u003c") }} />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <main id="main-content">
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <BreadcrumbNav className="mb-4" items={[{ label: "Home", href: "/" }, { label: "Breaking a Lease by Province" }]} />
              <div className="flex items-center gap-3 mb-4">
                <DoorClosed className="w-7 h-7 text-indigo-600" aria-hidden="true" />
                <h1 className="text-4xl font-bold text-slate-900">Breaking a Lease in Canada: Rules by Province</h1>
              </div>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Need to leave before your lease ends? No province charges an automatic penalty — what
                you owe depends on the legal route you take and your landlord&apos;s duty to re-rent.
                Here&apos;s how it works in every province.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto space-y-10">
              <ReviewedByline jurisdiction="provincial and territorial residential tenancy law" updated="October 2026" />

              <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                <table className="w-full text-left border-collapse bg-white text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-4 py-3 font-bold text-slate-700">Province</th>
                      <th className="px-4 py-3 font-bold text-slate-700">Main legal route</th>
                      <th className="px-4 py-3 font-bold text-slate-700">What you typically owe</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map((r) => (
                      <tr key={r.prov} className="border-b border-slate-100 last:border-0 align-top">
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {r.href ? <Link href={r.href} className="text-blue-600 hover:underline">{r.prov}</Link> : r.prov}
                        </td>
                        <td className="px-4 py-3 text-slate-700">{r.route}</td>
                        <td className="px-4 py-3 text-slate-700">{r.owe}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-slate-900">Notes by province</h2>
                <ul className="space-y-2">
                  {ROWS.map((r) => (
                    <li key={r.prov} className="text-sm text-slate-700 leading-relaxed">
                      <strong className="text-slate-900">{r.prov}:</strong> {r.note}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="prose-none space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">The big picture</h2>
                <p className="text-slate-700 leading-relaxed">
                  The single most important rule across Canada is the <strong>duty to mitigate</strong>:
                  your landlord must make reasonable efforts to re-rent the unit, and once they do, your
                  liability ends. That&apos;s why the strongest move is almost always to{" "}
                  <strong>assign or sublet</strong> (in Quebec, assignment can end your liability
                  entirely) rather than simply walking away. A flat &quot;lease-break fee&quot; is only
                  enforceable if it&apos;s a genuine estimate of the landlord&apos;s costs.
                </p>
                <p className="text-sm text-slate-400">
                  Last reviewed: October 2026. Rules change and leases vary — confirm with your
                  provincial tenancy authority before relying on it.
                </p>
              </div>

              <ContextCta variant="lawyer" ctaId="breaking_a_lease_canada_lawyer_before_faq" />
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>

              <ClusterRelated cluster="breaking-a-lease" current="/breaking-a-lease-canada" />

              <p className="text-sm text-slate-600">
                Also useful:{" "}
                <Link href="/blog/subletting-assignment-ontario" className="text-blue-600 hover:underline">subletting vs. assigning a lease in Ontario</Link>
                {" · "}
                <Link href="/eviction-notice-periods-canada" className="text-blue-600 hover:underline">eviction notice periods by province</Link>
              </p>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
                <strong>General information, not legal advice.</strong> Early-termination rules vary by
                province and lease. Confirm with your provincial tenancy authority for your situation.
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
