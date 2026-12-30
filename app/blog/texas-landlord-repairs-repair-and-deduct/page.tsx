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
  "title": "Texas Landlord Repairs: Notice Rules & Repair-and-Deduct Limits | LeasePlain",
  "description": "Texas tenants must follow specific notice rules before using repair remedies. Learn when landlords must fix problems and the limits on repair and deduct.",
  "path": "/blog/texas-landlord-repairs-repair-and-deduct",
  "ogDescription": "When a Texas landlord must make repairs, how to send notice, what to do if repairs are delayed, and the strict conditions for repairing a problem and deducting the cost from rent.",
  "type": "article",
  "publishedTime": "2026-12-30T00:00:00Z",
  "modifiedTime": "2026-12-30T00:00:00Z",
  "image": "/blog/texas-landlord-repairs-repair-and-deduct/opengraph-image.png",
  "keywords": [
    "texas landlord repairs",
    "texas repair and deduct",
    "texas property code 92.056",
    "texas landlord won't fix",
    "texas repair notice seven days"
  ]
});

const faqItems = [
  {
    "q": "How long does a Texas landlord have to make repairs?",
    "a": "A landlord must have a reasonable time. Seven days is presumed reasonable, but the severity of the condition, the date notice was received, and the availability of materials, labor, and utilities can affect that period."
  },
  {
    "q": "Can I withhold rent in Texas if my landlord won't make repairs?",
    "a": "You shouldn't simply stop paying rent. Texas allows repair and deduct only under specific conditions, and improper withholding can make you liable for damages and possibly a civil penalty."
  },
  {
    "q": "How much can a Texas tenant deduct for repairs?",
    "a": "Total repairs and deductions in any one month can't exceed one month's rent or $500, whichever is greater, and all requirements of Section 92.0561 must be met."
  },
  {
    "q": "Does a Texas repair notice have to be in writing?",
    "a": "The initial notice must be written if the lease is written and requires written notice. A written, tracked notice is still the best way to prove delivery."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Texas Landlord Repairs: Notice Rules & Repair-and-Deduct Limits"}
        description={"Texas tenants must follow specific notice rules before using repair remedies. Learn when landlords must fix problems and the limits on repair and deduct."}
        url="https://leaseplain.com/blog/texas-landlord-repairs-repair-and-deduct"
        datePublished="2026-12-30"
        dateModified="2026-12-30"
        keywords={["texas landlord repairs", "texas repair and deduct", "texas property code 92.056"]}
      />
      <BreadcrumbSchema items={[{"name": "Home", "href": "https://leaseplain.com"}, {"name": "Blog", "href": "https://leaseplain.com/blog"}, {"name": "Texas Landlord Repairs", "href": "https://leaseplain.com/blog/texas-landlord-repairs-repair-and-deduct"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/texas-landlord-repairs-repair-and-deduct",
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
                <span>Texas Landlord Repairs</span>
</nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />United States</span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  December 30, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  7 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
Texas Landlord Repairs: Notice Rules &amp; Repair-and-Deduct Limits
</h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">A broken heater, no hot water, or a burst pipe can make a home unsafe. In Texas, your landlord's repair duties and your options if the landlord does nothing are set out in the Texas Property Code. The steps matter: sending the wrong kind of notice or deducting repair costs without meeting the legal conditions can put you at risk.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={["<strong>Health and safety:</strong> landlords generally must make a diligent effort to repair conditions that materially affect an ordinary tenant's physical health or safety.", "<strong>Stay current on rent:</strong> you must not be behind on rent when you give the required repair notices.", "<strong>Seven days:</strong> seven days is presumed to be a reasonable repair time, but the circumstances can change that.", "<strong>Repair and deduct is limited:</strong> it's available only for certain conditions, with deductions capped at the greater of one month's rent or $500 per month.", "<strong>Retaliation:</strong> landlords can't retaliate against tenants for giving repair notices in good faith."]} />
                <ContextCta variant="lease-check" ctaId="blog_texas_landlord_repairs_repair_and_deduct_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction={"Texas Property Code, chapter 92"} />
                <TableOfContents />

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When Must a Texas Landlord Make Repairs?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Under <a href="https://statutes.capitol.texas.gov/Docs/PR/htm/PR.92.htm" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Texas Property Code Section 92.052</a>, a landlord must make a diligent effort to repair or fix a condition when all of these are true:</p>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>You give notice describing the condition to the person or place where you normally pay rent.</li>
  <li>You aren't delinquent in paying rent when you give that notice.</li>
  <li>The condition materially affects the physical health or safety of an ordinary tenant, or results from the landlord's failure to provide and maintain a device supplying hot water of at least 120°F.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">The landlord generally isn't responsible under these rules for a condition caused by you, another lawful occupant, a family member, or your guest, unless it was caused by normal wear and tear.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Notice must be in writing if your lease is written and requires written notice. Even if your lease doesn't require it, writing gives you proof of what you reported and when.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Send a Repair Notice in Texas</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Section 92.056 sets additional conditions before a landlord becomes liable for the remedies in that section. Send your first notice to the person or place where you normally pay rent. A managing agent, leasing agent, or resident manager is also the landlord's agent for receiving notices and communications about repairs (Section 92.060).</p>
  <p className="text-slate-700 leading-relaxed mb-3">Then use one of these approaches:</p>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Tracked first notice:</strong> send the initial notice by certified mail with return receipt requested, registered mail, or another mail service that tracks delivery through the U.S. Postal Service or a private delivery service.</li>
  <li><strong>Initial notice plus a follow-up:</strong> if the first notice wasn't sent by a tracked method, give the landlord a reasonable time to repair and then send a subsequent written notice.</li>
  </ol>
  <p className="text-slate-700 leading-relaxed mb-3">After that, the landlord must have had a reasonable time and must have failed to make a diligent effort. You must be current on rent when you give each required notice.</p>
  <p className="text-slate-700 leading-relaxed mb-3"><strong>Seven days</strong> is presumed to be a reasonable time. That presumption can be challenged based on when the landlord received notice, how severe the problem is, and whether materials, labor, and utilities are reasonably available.</p>
  <p className="text-slate-700 leading-relaxed mb-3">If the delay continues, you can make a written demand asking the landlord to explain it. Under Section 92.053, if the landlord doesn't provide a written explanation by the fifth day after receiving that demand, the landlord bears the burden of proving a diligent effort and that a reasonable repair time hasn't passed.</p>
  <p className="text-slate-700 leading-relaxed mb-3">### Sample repair notice</p>
  <p className="text-slate-700 leading-relaxed mb-3 border-l-4 border-slate-200 pl-4 italic">January 4, 2027. To [landlord or manager]. I live at [address]. The heating system stopped working on January 3, and there is no heat in the apartment. Please repair this condition as soon as possible. You can reach me at [phone number] to arrange access. [Name].</p>
  <p className="text-slate-700 leading-relaxed mb-3">Keep a copy and your delivery record. If the original notice doesn't solve the problem, save the follow-up the same way.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Can You Do If the Landlord Doesn't Repair?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">If the requirements of Section 92.056 are met, a tenant may:</p>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>End the lease.</strong> You're entitled to a prorated refund of rent from the termination date or the date you move out, whichever is later, and to recover your security deposit as the statute allows. Terminating limits some of your other remedies.</li>
  <li><strong>Repair the problem and deduct the cost</strong>, but only under the conditions in Section 92.0561.</li>
  <li><strong>Go to court.</strong> A court can order repairs, reduce rent in proportion to the problem, and award a civil penalty of one month's rent plus $500, actual damages, court costs, and attorney's fees. Justice, county, and district courts can hear these actions.</li>
  </ul>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Texas Repair-and-Deduct Rules</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Repair and deduct is narrower than it may sound. Under Section 92.0561, your total deductions in any one month can't exceed <strong>one month's rent or $500, whichever is greater</strong>. If your rent is fully or partly subsidized by a government agency, the one-month calculation uses the dwelling's fair market rent.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Before deducting anything, the landlord must have a duty to repair, you must have given the required notices, and at least one notice must say that you intend to make the repair and reasonably describe the work. The problem must also fall into one of these categories:</p>
  <div className="overflow-x-auto border border-slate-200 rounded-xl mb-3">
  <table className="w-full text-sm text-left">
  <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
  <tr><th className="py-3 px-4">Condition</th><th className="py-3 px-4">When you may arrange the repair</th></tr>
  </thead>
  <tbody className="divide-y divide-slate-100 text-slate-700">
  <tr><td className="py-3 px-4 font-medium">Raw sewage backup or overflow, or flooding from broken pipes or natural drainage inside the dwelling</td><td className="py-3 px-4">Immediately after your notice of intent to repair</td></tr>
  <tr><td className="py-3 px-4 font-medium">Total loss of drinking water that the landlord agreed to furnish</td><td className="py-3 px-4">If not fixed within three days after delivery of the notice of intent</td></tr>
  <tr><td className="py-3 px-4 font-medium">Inadequate heating or cooling equipment that the landlord agreed to furnish</td><td className="py-3 px-4">If not fixed within three days after delivery; a local housing, building, or health official must have notified the landlord in writing that the problem materially affects health or safety</td></tr>
  <tr><td className="py-3 px-4 font-medium">Other conditions affecting health or safety</td><td className="py-3 px-4">If not fixed within seven days after delivery; the same kind of written notice from an official to the landlord is required</td></tr>
  </tbody>
  </table>
  </div>
  <p className="text-slate-700 leading-relaxed mb-3">Repairs generally must be done by an <strong>independent company, contractor, or repair person</strong>, licensed where the municipality requires it. Unless you and the landlord agree otherwise, you can't do the work yourself or use your immediate family, employer, employees, or a company you own. The work must meet building codes, including permits when required. In buildings with two or more dwellings, this remedy doesn't allow repairs to the foundation or load-bearing structural elements.</p>
  <p className="text-slate-700 leading-relaxed mb-3">When you deduct the cost, pay the rest of the rent and give the landlord a copy of the repair bill and proof of payment.</p>
  <p className="text-slate-700 leading-relaxed mb-3">### The risk of withholding rent incorrectly</p>
  <p className="text-slate-700 leading-relaxed mb-3">If you withhold rent or make deductions in violation of these rules, Section 92.058 allows the landlord to recover actual damages. If the landlord gives you written notice of the illegality and penalties and you continue in bad faith, the landlord can also recover a civil penalty of one month's rent plus $500. Get advice before withholding or deducting rent.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Fire, Storms, and Other Casualty Damage</h2>
  <p className="text-slate-700 leading-relaxed mb-3">If a condition results from an insured casualty, such as a fire, smoke, hail, or an explosion, Section 92.054 says the repair period doesn't begin until the landlord receives the insurance proceeds. If the unit is practically unusable as a home and you or your household didn't cause the loss, either you or the landlord may end the lease with written notice before repairs are finished. You'd then be entitled to a prorated rent refund from move-out and any security deposit refund required by law.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a Landlord Retaliate for a Repair Request?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">No. Under Section 92.331, a landlord can't retaliate because you gave a repair notice, exercised a legal right in good faith, or made a good-faith complaint to a housing or building code authority. Within six months after that action, prohibited retaliation includes filing an eviction (subject to statutory exceptions), decreasing services, increasing rent, or terminating the lease.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags in a Texas Lease</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>The lease makes you responsible for <strong>all</strong> repairs. Section 92.006 says health and safety repair duties generally can't be waived, apart from limited exceptions.</li>
  <li>The lease doesn't explain your repair remedies in <strong>underlined or bold print</strong>, as Section 92.056(g) requires.</li>
  <li>The notice instructions don't match the person or address where you pay rent. Ask for clarification in writing.</li>
  <li>At the viewing, the heating, hot water, or plumbing isn't working, and the landlord only promises verbally to fix it before move-in.</li>
  </ul>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist</h2>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Read the lease's repair and notice clauses.</li>
  <li>Confirm you're current on rent and keep proof of payment.</li>
  <li>Send a dated written notice describing the specific problem.</li>
  <li>Use tracked delivery or send a written follow-up.</li>
  <li>Take photos and keep a log of calls and visits.</li>
  <li>Report serious hazards to your local housing, building, or health department if needed.</li>
  <li>Get legal advice before ending the lease or deducting repair costs.</li>
  <li>Review your lease with <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain's free lease review</Link> to find repair clauses and waivers.</li>
  </ol>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Attorney</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Consider speaking with a tenant attorney or legal aid before you terminate your lease or use repair and deduct, if the landlord serves an eviction notice after you request repairs, if someone in your home is injured or becomes ill because of the condition, or if your lease appears to waive your repair rights.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Find help through LeasePlain's <Link href="/tenant-lawyer" className="text-blue-600 hover:underline">tenant lawyer directory</Link>. This guide is general information, not legal advice.</p>
</div>

<div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Help Renters Through the LeasePlain Directory</h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Canadian tenant lawyers and licensed paralegals can join our{" "}
                    <Link href="/for-lawyers" className="text-blue-600 hover:underline">Canadian lawyer directory</Link>.
                    U.S. tenant attorneys can join our{" "}
                    <Link href="/for-attorneys" className="text-blue-600 hover:underline">U.S. attorney directory</Link>{" "}
                    to connect with renters looking for legal help.
                  </p>
                  <Link
                    href="/for-attorneys"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Join the U.S. Attorney Directory
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Official Sources</h2>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
<li><a href="https://statutes.capitol.texas.gov/Docs/PR/htm/PR.92.htm" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Texas Legislature: Texas Property Code, chapter 92 (Residential Tenancies)</a></li>
<li><a href="https://guides.sll.texas.gov/landlord-tenant-law/requesting-repairs" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Texas State Law Library: Requesting Repairs</a></li>
<li><a href="https://guides.sll.texas.gov/landlord-tenant-law/failure-to-repair" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Texas State Law Library: Remedies for Failure to Repair</a></li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of December 30, 2026. It is not legal advice.</p>
</div>

                <ContextCta variant="lease-check" ctaId="blog_texas_landlord_repairs_repair_and_deduct_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your lease before you sign</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your PDF or paste a clause to flag fees, restrictions, and lease terms in seconds.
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
                    { [{"label": "Renting in Texas", "href": "/united-states/texas"}, {"label": "No Heat: Tenant Rights by U.S. State", "href": "/blog/no-heat-tenant-rights-by-us-state"}, {"label": "When to Hire a U.S. Tenant Rights Attorney", "href": "/blog/when-to-hire-a-tenant-rights-attorney-us"}, {"label": "Lease Clause Checker", "href": "/tools/clause-checker"}].map((l) => (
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
          <ReviewedBy path="/blog/texas-landlord-repairs-repair-and-deduct" />
        </main>
        <Footer />
      </div>
    </>
  );
}
