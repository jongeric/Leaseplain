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
  "title": "Minnesota Renter's Credit 2026: Certificate of Rent Paid & Deadlines | LeasePlain",
  "description": "Minnesota renters may claim a refundable credit of up to $2,780. Learn who qualifies, when your rent certificate is due, and what to do if it's missing.",
  "path": "/blog/minnesota-renters-credit-certificate-of-rent-paid",
  "ogDescription": "Who qualifies for Minnesota's refundable Renter's Credit, how to check your Certificate of Rent Paid, and what to do if your landlord doesn't provide one by January 31.",
  "type": "article",
  "publishedTime": "2026-12-31T00:00:00Z",
  "modifiedTime": "2026-12-31T00:00:00Z",
  "image": "/blog/minnesota-renters-credit-certificate-of-rent-paid/opengraph-image.png",
  "keywords": [
    "minnesota renters credit",
    "minnesota certificate of rent paid",
    "minnesota renter credit 2026",
    "minnesota rent paid affidavit"
  ]
});

const faqItems = [
  {
    "q": "When do Minnesota landlords have to provide a Certificate of Rent Paid?",
    "a": "By January 31 following the year in which the rent was paid. The certificate can be electronic or a hard copy."
  },
  {
    "q": "What is the income limit for Minnesota's Renter's Credit?",
    "a": "The Minnesota Department of Revenue currently says household income must be below $79,330. The other eligibility requirements must also be met."
  },
  {
    "q": "What if my Minnesota landlord doesn't send a Certificate of Rent Paid?",
    "a": "Ask the owner or managing agent for it. If you still don't receive it by February 1, you may request a Rent Paid Affidavit from the Minnesota Department of Revenue."
  },
  {
    "q": "Can I get the Minnesota Renter's Credit if I moved during the year?",
    "a": "Possibly. Moving between rentals doesn't by itself disqualify you, and part-year Minnesota residents may qualify. Use the certificates from each eligible rental and keep proof of the rent you paid."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Minnesota Renter's Credit 2026: Certificate of Rent Paid & Deadlines"}
        description={"Minnesota renters may claim a refundable credit of up to $2,780. Learn who qualifies, when your rent certificate is due, and what to do if it's missing."}
        url="https://leaseplain.com/blog/minnesota-renters-credit-certificate-of-rent-paid"
        datePublished="2026-12-31"
        dateModified="2026-12-31"
        keywords={["minnesota renters credit","minnesota certificate of rent paid","minnesota renter credit 2026"]}
      />
      <BreadcrumbSchema items={[{"name":"Home","href":"https://leaseplain.com"},{"name":"Blog","href":"https://leaseplain.com/blog"},{"name":"Minnesota Renter's Credit","href":"https://leaseplain.com/blog/minnesota-renters-credit-certificate-of-rent-paid"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/minnesota-renters-credit-certificate-of-rent-paid",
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
                <span>Minnesota Renter's Credit</span>
</nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />United States</span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  December 31, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  5 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
Minnesota Renter's Credit 2026: Certificate of Rent Paid &amp; Deadlines
</h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">As 2026 ends, Minnesota renters should make sure their landlord has the information needed to send a Certificate of Rent Paid. That certificate lets eligible renters claim Minnesota's <strong>Renter's Credit</strong>, a refundable credit that reduces the tax you owe or increases your refund. This guide reflects the <a href="https://www.revenue.state.mn.us/renters-credit" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Minnesota Department of Revenue's guidance</a> as updated on December 28, 2026.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={["<strong>Refundable credit:</strong> the Minnesota Department of Revenue lists a maximum Renter's Credit of $2,780 for eligible renters with household income below $79,330.","<strong>Certificate deadline:</strong> property owners or managing agents must provide a Certificate of Rent Paid by January 31.","<strong>Missing certificate:</strong> starting February 1, you may request a Rent Paid Affidavit from the Department of Revenue."]} />
                <ContextCta variant="lease-check" ctaId="blog_minnesota_renters_credit_certificate_of_rent_paid_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction={"Minnesota Statutes section 290.0693"} />
                <TableOfContents />

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Who Qualifies for the Minnesota Renter's Credit?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">The Department of Revenue says all of the following must be true:</p>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>You have a valid Social Security Number or Individual Taxpayer Identification Number.</li>
  <li>You were a full-year or part-year Minnesota resident.</li>
  <li>You lived in and paid rent on a Minnesota building where the owner was assessed property tax or made payments in lieu of property tax.</li>
  <li>Your household income is below <strong>$79,330</strong>.</li>
  <li>You can't be claimed as a dependent on someone else's tax return.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">Household income is adjusted gross income minus certain subtractions, including those for people over 65 or with disabilities and for dependents. For part-year residents, it includes only adjusted gross income received while a Minnesota resident.</p>
  <p className="text-slate-700 leading-relaxed mb-3">The amount depends on your circumstances. The department lists a <strong>maximum credit of $2,780</strong>. The figures on its current page relate to 2026 taxes; the statute directs the commissioner to adjust the dollar amounts annually.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When Should You Receive a Certificate of Rent Paid?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Your property owner or managing agent must give you a completed Certificate of Rent Paid (CRP) <strong>by January 31</strong>. It can be electronic or a paper copy. For rent paid in 2026, watch for your certificate by the end of January 2027.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Under <a href="https://www.revisor.mn.gov/statutes/cite/290.0693" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Minnesota Statutes section 290.0693</a>, if you move before December 31, the owner or managing agent may give you the certificate when you move or mail it to your forwarding address. Give your former landlord a forwarding address in writing.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">How Roommates and Subsidies Affect the Certificate</h2>
  <p className="text-slate-700 leading-relaxed mb-3">The department's <a href="https://www.revenue.state.mn.us/crp-instructions" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">CRP instructions</a> say property owners generally must issue a separate certificate to each adult renter, even if that person wasn't named on the lease. For the general shared-unit rule:</p>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Adult renters who lived in the same unit all year are shown as paying equal amounts.</li>
  <li>If someone moved in or out during the year, rent is split equally among the adults for the months they lived there together.</li>
  <li>If each renter has a separate agreement and pays the landlord directly, each certificate shows the actual amount that renter paid.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">The rent reported on a CRP doesn't include every payment you made. The instructions exclude damage deposits unless used to pay rent, late charges or fees, separately paid utilities that aren't included with the right to occupy the unit, and rent paid by federal programs such as Section 8. A landlord still must issue a CRP for rent actually paid even if you owe back rent.</p>
  <p className="text-slate-700 leading-relaxed mb-3">If you rent a mobile home, you may use the Renter's Credit. If you own a mobile home and pay only lot rent, you generally use the Homestead Credit Refund instead.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What to Do If Your Certificate Is Missing or Wrong</h2>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Compare the certificate with your records.</strong> Check your name, address, dates, months rented, and rent paid.</li>
  <li><strong>Ask the property owner or managing agent in writing</strong> to provide or correct it.</li>
  <li><strong>If it still isn't provided or corrected by February 1,</strong> request a Rent Paid Affidavit from the Minnesota Department of Revenue. The department issues these starting February 1 each year.</li>
  <li><strong>Include the affidavit and proof of rent paid</strong> with your return. You must include them even if your landlord later gives you a CRP.</li>
  </ol>
  <p className="text-slate-700 leading-relaxed mb-3">To request an affidavit, call 651-296-3781 or 1-800-652-9094, or email individual.incometax@state.mn.us. You'll need your personal information, your landlord's contact details, the unit address and county, the number of renters, rental dates, total rent, and any rent subsidies. If you email, include only the last four digits of any Social Security Number.</p>
  <p className="text-slate-700 leading-relaxed mb-3">If your certificate is missing an Electronic Certificate Number, ask for a corrected one. The department says that if you don't get one, you can file and claim the credit with the certificate you received, and it may contact you for more information.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Claim the Credit</h2>
  <p className="text-slate-700 leading-relaxed mb-3">File a Minnesota income tax return, <strong>Form M1</strong>, with the CRP information. Paper filers complete Form M1, Schedule M1REF, and Schedule M1RENT and include copies of all CRPs. Electronic filers enter the certificate information in their tax software.</p>
  <p className="text-slate-700 leading-relaxed mb-3">If you forgot to claim the credit, you can amend your return after the original return has processed, using Form M1X, Schedule M1REF, and Schedule M1RENT. Even if you otherwise don't have to file an income tax return, the <a href="https://www.revenue.state.mn.us/renters-credit-faqs" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">department's FAQs</a> say you must file to claim this credit.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags and Lease Terms to Check</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Your lease doesn't identify the owner or manager.</strong> Record their name, address, and contact information so you can request a certificate later.</li>
  <li><strong>Cash payments without receipts.</strong> Minnesota's revenue department says landlords must issue a receipt for cash rent. Keep those receipts.</li>
  <li><strong>Unclear combined charges.</strong> If one payment covers rent, utilities, parking, storage, or other fees, keep a breakdown showing what each amount is for.</li>
  <li><strong>Several adults are moving in.</strong> Make sure the landlord knows the names of all adult renters, since each generally receives a separate CRP.</li>
  <li><strong>The landlord changes during the year.</strong> Keep contact details for both the previous and current managers so you can track down your records.</li>
  </ul>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Year-End Checklist for Minnesota Renters</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Gather bank records, receipts, and payment confirmations for all rent paid in 2026.</li>
  <li>Send a forwarding address to every former landlord from 2026.</li>
  <li>Record any months you lived elsewhere in Minnesota.</li>
  <li>Save rent subsidy statements separately.</li>
  <li>Watch for your CRP by the end of January.</li>
  <li>Review the certificate before filing and keep a copy with your tax records.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">Before signing your next lease, use <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain's free lease review</Link> to check rent, utilities, parking, and other fees.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Attorney</h2>
  <p className="text-slate-700 leading-relaxed mb-3">For a missing or incorrect CRP, start with your landlord and then the Minnesota Department of Revenue. Questions about your personal tax calculation are best directed to the department or a qualified tax preparer. Consider speaking with a tenant attorney or legal aid if your landlord disputes whether you paid rent, refuses to provide rent records during an eviction or deposit dispute, or takes action against you after you ask for your records.</p>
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
<li><a href="https://www.revenue.state.mn.us/renters-credit" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Minnesota Department of Revenue: Renter's Credit</a></li>
<li><a href="https://www.revenue.state.mn.us/renters-credit-faqs" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Minnesota Department of Revenue: Renter's Credit FAQs</a></li>
<li><a href="https://www.revenue.state.mn.us/crp-instructions" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Minnesota Department of Revenue: Certificate of Rent Paid (CRP) Instructions</a></li>
<li><a href="https://www.revisor.mn.gov/statutes/cite/290.0693" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Minnesota Revisor of Statutes: section 290.0693</a></li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of December 31, 2026. It is not legal advice.</p>
</div>

                <ContextCta variant="lease-check" ctaId="blog_minnesota_renters_credit_certificate_of_rent_paid_before_faq" />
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
                    { [{"label":"Renting in Minnesota","href":"/united-states/minnesota"},{"label":"Security Deposit Return Timelines by U.S. State","href":"/blog/security-deposit-return-timeline-by-us-state"},{"label":"How to Spot Hidden Lease Fees","href":"/resources/hidden-lease-fees"},{"label":"Move-In Cost Calculator","href":"/tools/move-in-cost-calculator"}] .map((l) => (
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
          <ReviewedBy path="/blog/minnesota-renters-credit-certificate-of-rent-paid" />
        </main>
        <Footer />
      </div>
    </>
  );
}
