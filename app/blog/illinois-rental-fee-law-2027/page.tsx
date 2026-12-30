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
  "title": "Illinois Rental Fee Law 2027: Application Fee Cap & Banned Fees | LeasePlain",
  "description": "From January 1, 2027, Illinois limits rental application fees and bans charges such as lease renewal fees. See which leases are covered and what to check.",
  "path": "/blog/illinois-rental-fee-law-2027",
  "ogDescription": "Starting January 1, 2027, covered Illinois landlords must disclose mandatory fees on the first page of the lease, generally limit application fees to $50, and stop charging certain junk fees.",
  "type": "article",
  "publishedTime": "2026-12-30T00:00:00Z",
  "modifiedTime": "2026-12-30T00:00:00Z",
  "image": "/blog/illinois-rental-fee-law-2027/opengraph-image.png",
  "keywords": [
    "illinois rental fee law 2027",
    "illinois application fee limit",
    "illinois lease renewal fee ban",
    "765 ilcs 705/35",
    "illinois landlord junk fees"
  ]
});

const faqItems = [
  {
    "q": "What is the Illinois rental application fee limit in 2027?",
    "a": "For covered leases, the application fee, including background checks, generally can't exceed $50. A more expensive third-party background check is allowed only if the landlord pays upfront and bills the applicant with receipts within 14 days."
  },
  {
    "q": "Can an Illinois landlord charge a lease renewal fee in 2027?",
    "a": "Not for leases covered by the new law. It prohibits fees or fines for modifying or renewing a lease."
  },
  {
    "q": "Does the Illinois rental fee law apply to every rental?",
    "a": "No. It applies to residential leases entered into after January 1, 2027, and excludes dwelling units in owner-occupied premises containing six or fewer units."
  },
  {
    "q": "What if a mandatory fee is missing from the first page of my lease?",
    "a": "For a covered lease, the tenant isn't liable for a non-optional fee that isn't explicitly stated on the first page of the lease agreement."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Illinois Rental Fee Law 2027: Application Fee Cap & Banned Fees"}
        description={"From January 1, 2027, Illinois limits rental application fees and bans charges such as lease renewal fees. See which leases are covered and what to check."}
        url="https://leaseplain.com/blog/illinois-rental-fee-law-2027"
        datePublished="2026-12-30"
        dateModified="2026-12-30"
        keywords={["illinois rental fee law 2027", "illinois application fee limit", "illinois lease renewal fee ban"]}
      />
      <BreadcrumbSchema items={[{"name": "Home", "href": "https://leaseplain.com"}, {"name": "Blog", "href": "https://leaseplain.com/blog"}, {"name": "Illinois Rental Fee Law 2027", "href": "https://leaseplain.com/blog/illinois-rental-fee-law-2027"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/illinois-rental-fee-law-2027",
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
                <span>Illinois Rental Fee Law 2027</span>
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
                  6 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
Illinois Rental Fee Law 2027: Application Fee Cap &amp; Banned Fees
</h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">Illinois is changing the fees landlords can charge renters. Under a new section of the Landlord and Tenant Act, many mandatory fees must be disclosed up front, application fees are capped, and a list of other charges is prohibited. The changes apply to covered residential leases entered into after January 1, 2027, which matters if you're applying for an apartment or preparing to sign a new lease now.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={["<strong>Effective date:</strong> January 1, 2027, for residential leases entered into after that date.", "<strong>First-page disclosure:</strong> all non-optional fees must appear on the first page of the lease, or the tenant isn't liable for them.", "<strong>Application fees:</strong> generally capped at $50, with a narrow exception for more expensive third-party background checks.", "<strong>Banned fees:</strong> include renewal fees, after-hours maintenance fees, and charges for routine maintenance.", "<strong>Exemption:</strong> owner-occupied premises with six or fewer units are excluded."]} />
                <ContextCta variant="lease-check" ctaId="blog_illinois_rental_fee_law_2027_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction={"Illinois Landlord and Tenant Act, 765 ILCS 705/35"} />
                <TableOfContents />

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When Does the New Illinois Rental Fee Law Start?</h2>
  <p className="text-slate-700 leading-relaxed mb-3"><a href="https://www.ilga.gov/ftp/Public%20Acts/104/104-0479.htm" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Public Act 104-0479</a> added Section 35, "Rental fee transparency and limitations," to the Landlord and Tenant Act (765 ILCS 705/35). The original act printed an effective date of July 1, 2026. <a href="https://www.ilga.gov/ftp/Public%20Acts/104/104-0514.htm" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Public Act 104-0514</a> changed that date to <strong>January 1, 2027</strong>.</p>
  <p className="text-slate-700 leading-relaxed mb-3">The text says the section applies to residential lease agreements <strong>entered into after the effective date</strong>. It doesn't say that the new rules automatically rewrite leases entered into before then. If you sign a lease on December 30 or 31, 2026, or right around the start date, and you're unsure which rules apply, ask a tenant attorney before assuming a fee is prohibited.</p>
  <p className="text-slate-700 leading-relaxed mb-3">The section doesn't apply to dwelling units in <strong>owner-occupied premises containing six units or fewer</strong>. Ask whether the owner lives in the building and how many units it has if a landlord says the property is exempt.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Local governments can still regulate fees charged to tenants, but their rules must restrict those fees at least as much as the state law does.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Which Fees Must an Illinois Landlord Disclose?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">All <strong>non-optional fees</strong>, whether one-time or recurring, must be explicitly stated on the <strong>first page of the lease agreement</strong>. If a mandatory fee isn't there, the tenant isn't liable to pay it.</p>
  <p className="text-slate-700 leading-relaxed mb-3">The landlord must also:</p>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Disclose non-optional fees clearly and conspicuously in the listing, or in a web link accompanying the listing, at the time the property is listed.</li>
  <li>Say whether utilities are included in the rent, both in the lease disclosure and in the unit listing.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">The law defines a listing as an advertisement or written notice that says a property is for lease and includes the rental price. Save a screenshot of the listing when you apply, along with any linked fee page.</p>
  <p className="text-slate-700 leading-relaxed mb-3">For example, suppose a covered lease charges $1,800 a month, a mandatory $40 monthly amenity fee, and a one-time $75 administrative fee. Both additional fees need to be on the first page. In this example, they add $555 to the cost of a 12-month lease ($40 × 12 + $75).</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">How Much Can an Illinois Landlord Charge for a Rental Application?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">A landlord or lease can't require a rental application fee, including background checks, of more than <strong>$50</strong>.</p>
  <p className="text-slate-700 leading-relaxed mb-3">A landlord may charge more than $50 for a third-party background check only if all three conditions are met:</p>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>The actual cost of the third-party background check is greater than $50.</li>
  <li>The landlord pays the upfront cost.</li>
  <li>The landlord bills the applicant <strong>within 14 days</strong> of the background check and provides receipts from the background check provider.</li>
  </ol>
  <p className="text-slate-700 leading-relaxed mb-3">If the landlord doesn't send the bill and receipts within 14 days, the third-party background check fee is waived. This fee also can't be used as a basis for an eviction action within the first year of a lease.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Landlords can't add other application-stage fees or fines intended to duplicate screening costs or to cover costs unrelated to screening.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Which Rental Fees Are Banned in Illinois?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">For covered leases, a landlord or lease agreement can't require the tenant to pay a fee or fine for any of the following:</p>
  <div className="overflow-x-auto border border-slate-200 rounded-xl mb-3">
  <table className="w-full text-sm text-left">
  <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
  <tr><th className="py-3 px-4">Prohibited charge</th><th className="py-3 px-4">What the law covers</th></tr>
  </thead>
  <tbody className="divide-y divide-slate-100 text-slate-700">
  <tr><td className="py-3 px-4 font-medium">Duplicate or unrelated application charges</td><td className="py-3 px-4">Fees added to the application fee that duplicate screening costs or are unrelated to screening</td></tr>
  <tr><td className="py-3 px-4 font-medium">Lease changes or renewal</td><td className="py-3 px-4">Modifying or renewing a lease</td></tr>
  <tr><td className="py-3 px-4 font-medium">Eviction notices and filings</td><td className="py-3 px-4">An eviction notice or filing before a court grants an eviction order; the landlord can still recover court costs and filing fees</td></tr>
  <tr><td className="py-3 px-4 font-medium">After-hours maintenance</td><td className="py-3 px-4">Maintenance requests made after hours</td></tr>
  <tr><td className="py-3 px-4 font-medium">Contacting the landlord</td><td className="py-3 px-4">Contacting the owner or property manager about maintenance, service, lease questions, or other tenancy matters</td></tr>
  <tr><td className="py-3 px-4 font-medium">Maintenance travel</td><td className="py-3 px-4">Travel required to complete needed maintenance or safety repairs</td></tr>
  <tr><td className="py-3 px-4 font-medium">Maintenance hotlines</td><td className="py-3 px-4">A maintenance hotline service or calls to it about tenancy matters</td></tr>
  <tr><td className="py-3 px-4 font-medium">Routine maintenance</td><td className="py-3 px-4">Routine maintenance and upkeep of the unit</td></tr>
  <tr><td className="py-3 px-4 font-medium">Certain pest problems</td><td className="py-3 px-4">Pest removal where the tenant hasn't contributed to the infestation in any way</td></tr>
  <tr><td className="py-3 px-4 font-medium">Walk-throughs</td><td className="py-3 px-4">An in-person walk-through at move-in and move-out</td></tr>
  </tbody>
  </table>
  </div>
  <p className="text-slate-700 leading-relaxed mb-3">A landlord can't rename a fee to avoid these rules. If a lease adds a "document processing fee" every time you renew, ask in writing exactly what the charge is for.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What to Do If You're Charged a Prohibited Fee</h2>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Check whether the lease is covered.</strong> Look at the date you entered into the lease and whether the building is an owner-occupied property with six or fewer units.</li>
  <li><strong>Compare the documents.</strong> Put the listing, first page of the lease, any addenda, your invoices, and your receipts side by side.</li>
  <li><strong>Ask for an explanation in writing.</strong> Identify the charge and the amount, and ask the landlord to remove or refund it. For a background check above $50, ask for the provider's receipt.</li>
  <li><strong>Keep records of other payments.</strong> Continue to document your rent payments separately so there's a clear record if a dispute starts.</li>
  <li><strong>Get legal help if the landlord refuses.</strong> A person alleging a violation can bring a civil action in a court of competent jurisdiction. The court may order injunctive relief, monetary relief, attorney's fees, and costs.</li>
  </ol>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags Before You Sign</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>The advertised rent doesn't mention required monthly fees that appear later in the lease.</li>
  <li>Mandatory fees are buried in an addendum instead of listed on the first page.</li>
  <li>The landlord asks you to pay more than $50 in advance for a third-party background check.</li>
  <li>The lease includes a renewal fee, a maintenance service fee, or a charge for move-in or move-out walk-throughs.</li>
  <li>The utilities section is blank or unclear.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">Use the <Link href="/tools/move-in-cost-calculator" className="text-blue-600 hover:underline">move-in cost calculator</Link> to add up everything you expect to pay before moving, and the <Link href="/tools/clause-checker" className="text-blue-600 hover:underline">lease clause checker</Link> to review individual clauses.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist</h2>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Save the rental listing and its fee disclosures.</li>
  <li>Ask for a complete list of one-time and recurring fees before applying.</li>
  <li>Read the first page of the lease and compare it with every addendum.</li>
  <li>Confirm which utilities are included in rent.</li>
  <li>Keep receipts for application and background check charges.</li>
  <li>Review the full lease with <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain's free lease review</Link> before you sign.</li>
  </ol>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Attorney</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Consider speaking with a tenant attorney or legal aid if a landlord refuses to refund a prohibited fee, threatens eviction over a disputed charge, claims an exemption you can't verify, or if you're unsure whether the law covers a lease signed around January 1, 2027.</p>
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
<li><a href="https://www.ilga.gov/ftp/Public%20Acts/104/104-0479.htm" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Illinois General Assembly: Public Act 104-0479, rental fee transparency and limitations</a></li>
<li><a href="https://www.ilga.gov/ftp/Public%20Acts/104/104-0514.htm" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Illinois General Assembly: Public Act 104-0514, changing the effective date</a></li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of December 30, 2026. It is not legal advice.</p>
</div>

                <ContextCta variant="lease-check" ctaId="blog_illinois_rental_fee_law_2027_before_faq" />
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
                    { [{"label": "Renting in Illinois", "href": "/united-states/illinois"}, {"label": "How to Spot Hidden Lease Fees", "href": "/resources/hidden-lease-fees"}, {"label": "Move-In Cost Calculator", "href": "/tools/move-in-cost-calculator"}, {"label": "U.S. Security Deposit Return Timelines", "href": "/blog/security-deposit-return-timeline-by-us-state"}].map((l) => (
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
          <ReviewedBy path="/blog/illinois-rental-fee-law-2027" />
        </main>
        <Footer />
      </div>
    </>
  );
}
