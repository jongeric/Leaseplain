import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronRight, Tag, Calendar, Clock } from "lucide-react";
import ReviewedByline from "@/components/ReviewedByline";
import ReviewedBy from "@/components/ReviewedBy";
import TableOfContents from "@/components/TableOfContents";
import ReadingProgress from "@/components/ReadingProgress";
import FAQAccordion from "@/components/FAQAccordion";
import ArticleSchema from "@/components/ArticleSchema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import KeyTakeaways from "@/components/KeyTakeaways";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "California Security Deposit Rules: One-Month Cap & 21 Days | LeasePlain",
  description:
    "California security deposits: the one-month cap, small-landlord exception, move-in photos, pre-move-out inspection, deductions, and the 21-day return rule.",
  path: "/blog/california-security-deposit-rules",
  ogDescription:
    "California security deposit rules for renters: how much a landlord can collect, photo requirements, what can be deducted, and the 21-day deadline to return your deposit.",
  type: "article",
  publishedTime: "2026-12-28T00:00:00Z",
  modifiedTime: "2026-12-28T00:00:00Z",
  image: "/blog/california-security-deposit-rules/opengraph-image.png",
  keywords: [
    "california security deposit law",
    "california security deposit limit one month",
    "california security deposit 21 days",
    "civil code 1950.5 security deposit",
    "california security deposit deductions wear and tear",
  ],
});

const faqItems = [
  {
    q: "How much can a landlord charge for a security deposit in California?",
    a: "Generally no more than one month's rent, in addition to first month's rent, for deposits demanded or collected on or after July 1, 2024 (Civil Code section 1950.5(c)). A landlord may charge up to two months' rent if the landlord is a natural person (or an LLC whose members are all natural persons) and owns no more than two residential rental properties that collectively include no more than four dwelling units offered for rent. That exception does not apply if the prospective tenant is a service member.",
  },
  {
    q: "Can a California lease say my deposit is nonrefundable?",
    a: "No. Civil Code section 1950.5(n) says a lease or rental agreement shall not contain a provision characterizing any security as nonrefundable.",
  },
  {
    q: "How long does a landlord have to return a security deposit in California?",
    a: "No later than 21 calendar days after the tenant has vacated, the landlord must give the tenant an itemized statement of any deductions and return any remaining portion of the deposit (Civil Code section 1950.5(h)).",
  },
  {
    q: "Can my landlord deduct for normal wear and tear?",
    a: "No. Civil Code section 1950.5(e) says the landlord shall not claim against the tenant or the security for damages that preexisted the tenancy, for ordinary wear and tear, or for the cumulative effects of ordinary wear and tear.",
  },
  {
    q: "What can I do if my deposit isn't returned?",
    a: "The California Courts self-help guide suggests writing the landlord a letter and trying to reach an agreement, then suing in small claims or civil court if needed. Under Civil Code section 1950.5(m), bad faith retention of the deposit may subject the landlord to statutory damages of up to twice the amount of the security, in addition to actual damages.",
  },
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"California Security Deposit Rules: The One-Month Cap, Photos & 21-Day Return"}
        description={
          "California security deposits: the one-month cap, small-landlord exception, move-in photos, pre-move-out inspection, deductions, and the 21-day return rule."
        }
        url="https://leaseplain.com/blog/california-security-deposit-rules"
        datePublished="2026-12-28"
        dateModified="2026-12-28"
        keywords={[
          "california security deposit law",
          "california security deposit limit one month",
          "california security deposit 21 days",
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "Blog", href: "https://leaseplain.com/blog" },
          { name: "California Security Deposit Rules", href: "https://leaseplain.com/blog/california-security-deposit-rules" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/california-security-deposit-rules",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
          }).replace(/</g, "\u003c"),
        }}
      />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <ReadingProgress />
        <main id="main-content">
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
                <Link href="/" className="hover:underline">Home</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <Link href="/blog" className="hover:underline">Blog</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>California Security Deposit Rules</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  United States
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  December 28, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  7 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                California Security Deposit Rules: The One-Month Cap, Photos &amp; 21-Day Return
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                A security deposit is often the biggest upfront cost of renting in California. State law limits how
                much most landlords can collect, requires photos in many cases, and sets a 21-day deadline to
                return what&apos;s left after move-out. Whether you&apos;re about to sign a lease in Los Angeles,
                San Diego, the Bay Area, or anywhere else in the state — or getting ready to move out — here&apos;s
                what the law says.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways
                  items={[
                    "<strong>One month&apos;s rent</strong> is the general maximum security deposit, on top of first month&apos;s rent, for deposits demanded or collected on or after July 1, 2024 (Civil Code &sect; 1950.5(c)).",
                    "<strong>Small-landlord exception:</strong> up to two months&apos; rent if the landlord is a natural person (or qualifying LLC) owning no more than two rental properties with no more than four units in total — but not for service members.",
                    "<strong>No &quot;nonrefundable&quot; deposits:</strong> a lease can&apos;t call any security nonrefundable.",
                    "<strong>21 days:</strong> after you vacate, the landlord must send an itemized statement and return the remaining deposit.",
                    "<strong>No deductions for ordinary wear and tear</strong> or for damage that existed before your tenancy.",
                  ]}
                />
                <ContextCta variant="deposit" ctaId="blog_california_deposit_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="California Civil Code section 1950.5 and California Courts self-help guidance" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How Much Can a California Landlord Collect?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    Civil Code section 1950.5(c) says that, except as provided in certain paragraphs, a landlord
                    shall not demand or receive security, however denominated, in an amount or value in excess of
                    one month&apos;s rent, in addition to any rent for the first month paid on or before initial
                    occupancy. The law defines &quot;security&quot; broadly to include any payment, fee, deposit, or
                    charge imposed at the beginning of the tenancy to reimburse the landlord for costs of processing
                    a new tenant, or imposed as an advance payment of rent, subject to the separate rules for
                    screening fees in section 1950.6.
                  </p>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4">Situation</th>
                          <th className="py-3 px-4">Maximum security deposit</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-3 px-4 font-medium">Most landlords</td>
                          <td className="py-3 px-4">One month&apos;s rent, plus first month&apos;s rent</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">Small landlord: natural person or LLC of natural persons, owning no more than two residential rental properties with no more than four units offered for rent in total</td>
                          <td className="py-3 px-4">Up to two months&apos; rent, plus first month&apos;s rent</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">Small landlord renting to a service member</td>
                          <td className="py-3 px-4">The two-month exception does not apply</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    The one-month limit does not apply to security collected or demanded before July 1, 2024. The
                    statute also does not prohibit an advance payment of at least six months&apos; rent if the lease
                    term is six months or longer.
                  </p>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    For service members, if on or after April 1, 2025 a landlord charges a higher-than-standard
                    deposit because of credit history, credit score, housing history, or a similar factor, the
                    landlord must provide a written statement of the higher amount and the reason on or before the
                    date the lease is signed, and the additional amount must be returned after no more than six
                    months of residency if the tenant is not behind on rent.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Photos at Move-In and Move-Out</h2>
                  <p className="text-slate-700 leading-relaxed">
                    Under section 1950.5(g), for tenancies that begin on or after July 1, 2025, the landlord must
                    take photographs of the unit immediately before, or at the inception of, the tenancy. Beginning
                    April 1, 2025, the landlord must also photograph the unit within a reasonable time after
                    possession is returned but before any repairs or cleaning for which a deduction will be made,
                    and again within a reasonable time after those repairs or cleanings are completed. Even so,
                    take your own dated photos and video at move-in and move-out, and keep copies of any move-in
                    checklist.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">The Inspection Before You Move Out</h2>
                  <p className="text-slate-700 leading-relaxed">
                    Within a reasonable time after either party gives notice of termination, or before the end of
                    the lease term, the landlord must notify the tenant in writing of the option to request an
                    initial inspection and the right to be present (section 1950.5(f)). If the tenant requests it,
                    the inspection happens at a reasonable time, no earlier than two weeks before termination or
                    the end of the lease, so the tenant has a chance to fix identified problems and avoid
                    deductions. The California Courts self-help guide notes that after the tenant gives notice, the
                    landlord must tell the tenant in writing about the right to ask for a pre-inspection.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Can Be Deducted?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    The landlord may claim only amounts reasonably necessary for the purposes listed in the
                    statute, which include unpaid rent, repairing damage beyond ordinary wear and tear caused by
                    the tenant or their guests, and cleaning needed to return the unit to the same level of
                    cleanliness it was in at the start of the tenancy. The landlord may not:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>Deduct for damage or defective conditions that existed before the tenancy</li>
                    <li>Deduct for ordinary wear and tear, including its cumulative effects</li>
                    <li>Require payment for professional carpet cleaning or other professional cleaning unless reasonably necessary to restore the unit to its condition at the start of the tenancy, excluding ordinary wear and tear</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">The 21-Day Return Rule</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    No later than 21 calendar days after the tenant has vacated, the landlord must furnish a copy
                    of an itemized statement showing the basis for and amount of any security received and the
                    disposition of the security, and return any remaining portion (section 1950.5(h)). The
                    California Courts guide explains that if deductions are more than $125, the landlord must
                    attach copies of invoices or receipts, and if the landlord or their employee did the work, the
                    statement must describe the work, the time spent, and the reasonable hourly rate.
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>If a deduction is made for allowed repairs or cleaning, the landlord must provide the required photographs along with a written explanation of the cost.</li>
                    <li>If repairs can&apos;t reasonably be completed within 21 days, or documentation hasn&apos;t arrived, the landlord may deduct a good faith estimate, then must complete the accounting within 14 calendar days of completing the repair or receiving the documentation.</li>
                    <li>If the landlord received the deposit or rent electronically, the remaining deposit is generally returned electronically to an account the tenant designates in writing, unless the parties agree otherwise in writing.</li>
                    <li>If multiple adult tenants live in the unit, the refund is generally by check payable to all adult tenants on the lease, unless they agree otherwise in writing.</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    Give your landlord a forwarding address in writing when you move out. See also{" "}
                    <Link href="/blog/security-deposit-return-timeline-by-us-state" className="text-blue-600 hover:underline">
                      deposit return timelines by U.S. state
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">If Your Deposit Isn&apos;t Returned</h2>
                  <p className="text-slate-700 leading-relaxed">
                    The California Courts self-help guide suggests first writing the landlord a letter and trying to
                    reach an agreement, keeping a copy. If that doesn&apos;t work, a tenant can sue in small claims
                    or civil court for the deposit and, if the landlord acted in bad faith, additional damages. The
                    guide notes a tenant can sue for up to $12,500 in small claims court. Under section 1950.5(m),
                    bad faith retention of the security may subject the landlord to statutory damages of up to twice
                    the amount of the security, in addition to actual damages, and the landlord has the burden of
                    proving the amounts claimed were reasonable.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist for California Renters</h2>
                  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>Before signing, add up every deposit and move-in fee and compare it with the one-month cap (or the small-landlord exception, if it applies).</li>
                    <li>Question any clause calling a deposit or fee &quot;nonrefundable.&quot;</li>
                    <li>Take dated photos and video of the whole unit at move-in, and keep a copy of any checklist.</li>
                    <li>Keep proof of how you paid the deposit and rent.</li>
                    <li>Before moving out, consider requesting the initial inspection, clean the unit, and photograph it after you remove your belongings.</li>
                    <li>Give a written forwarding address, and calendar 21 days after you vacate.</li>
                    <li>
                      Upload your lease to{" "}
                      <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain&apos;s free lease review</Link>{" "}
                      to spot deposit terms, fees, and clauses that conflict with California law.
                    </li>
                  </ol>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Attorney</h2>
                  <p className="text-slate-700 leading-relaxed">
                    Consider speaking with a tenant-rights attorney or legal aid if a landlord demands a deposit
                    above the legal limit, misses the 21-day deadline, or makes deductions you believe are for
                    ordinary wear and tear or pre-existing damage. Find help through our{" "}
                    <Link href="/tenant-lawyer" className="text-blue-600 hover:underline">tenant lawyer directory</Link>.
                    This guide is general information, not legal advice.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    U.S. Tenant-Rights Attorneys: Reach Renters Reviewing Deposits
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Renters use LeasePlain to check deposits, fees, and lease clauses before signing and when a
                    deposit isn&apos;t returned. Claim a free verified listing to connect with renters in your
                    state who need legal counsel.
                  </p>
                  <Link
                    href="/for-attorneys"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Join the U.S. Attorney Directory (Free)
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <ContextCta variant="deposit" ctaId="blog_california_deposit_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your lease before you sign</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your PDF or paste a clause to flag deposit terms and hidden fees in seconds.
                  </p>
                  <Link
                    href="/upload"
                    className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center"
                  >
                    Free Lease Review
                  </Link>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Guides</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "Deposit Return Timelines by U.S. State", href: "/blog/security-deposit-return-timeline-by-us-state" },
                      { label: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state" },
                      { label: "Massachusetts Security Deposit & Move-In Costs", href: "/blog/massachusetts-security-deposit-move-in-costs" },
                      { label: "Renting in California", href: "/united-states/california" },
                      { label: "For U.S. Tenant Attorneys", href: "/for-attorneys" },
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
              </aside>
            </div>
          </section>
          <ReviewedBy path="/blog/california-security-deposit-rules" />
        </main>
        <Footer />
      </div>
    </>
  );
}
