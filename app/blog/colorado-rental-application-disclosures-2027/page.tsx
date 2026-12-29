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
  "title": "Colorado Rental Application Rules for 2027 | LeasePlain",
  "description": "Starting January 1, 2027, Colorado rental applications must disclose screening factors and screening services. See what to check and how to dispute errors.",
  "path": "/blog/colorado-rental-application-disclosures-2027",
  "ogDescription": "Starting January 1, 2027, Colorado landlords must tell applicants what information they will check, which factors they consider, and which screening service they use. What to look for and how to dispute report errors.",
  "type": "article",
  "publishedTime": "2026-12-29T00:00:00Z",
  "modifiedTime": "2026-12-29T00:00:00Z",
  "image": "/blog/colorado-rental-application-disclosures-2027/opengraph-image.png",
  "keywords": [
    "colorado rental application law 2027",
    "colorado tenant screening disclosure",
    "hb26-1196",
    "colorado 38-12-904",
    "colorado eviction personal information redaction"
  ]
});

const faqItems = [
  {
    "q": "When do Colorado's new rental application disclosure rules start?",
    "a": "House Bill 26-1196 takes effect on January 1, 2027, as stated in section 4 of the act."
  },
  {
    "q": "Does a Colorado landlord have to tell me its minimum credit score?",
    "a": "Not under this new provision. The landlord must give a general description of the factors it considers, including credit history if applicable, but the law does not require landlords to adopt or disclose fixed disqualifying criteria."
  },
  {
    "q": "Does the application have to name the tenant screening company?",
    "a": "Yes. Starting January 1, 2027, a Colorado rental application must say whether the landlord uses a third-party tenant screening service and, if so, name the service."
  },
  {
    "q": "What personal information must a Colorado landlord redact from eviction filings?",
    "a": "The landlord must redact personal identifying information from supporting documents that may become publicly accessible. Examples listed in the law include Social Security numbers, birth dates, driver's license and state ID numbers, and bank, credit card, and debit card numbers."
  },
  {
    "q": "How do I get the background report a landlord used to deny me?",
    "a": "If a landlord denied you or charged you more because of a report, the CFPB says the landlord must provide the screening company's contact details. You can request a free copy from that company within 60 days."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Colorado Rental Application Rules 2027: Tenant Screening Disclosures"}
        description={"Starting January 1, 2027, Colorado rental applications must disclose screening factors and screening services. See what to check and how to dispute errors."}
        url="https://leaseplain.com/blog/colorado-rental-application-disclosures-2027"
        datePublished="2026-12-29"
        dateModified="2026-12-29"
        keywords={[
  "colorado rental application law 2027",
  "colorado tenant screening disclosure",
  "hb26-1196"
]}
      />
      <BreadcrumbSchema
        items={[
  {
    "name": "Home",
    "href": "https://leaseplain.com"
  },
  {
    "name": "Blog",
    "href": "https://leaseplain.com/blog"
  },
  {
    "name": "Colorado Rental Application Rules 2027",
    "href": "https://leaseplain.com/blog/colorado-rental-application-disclosures-2027"
  }
]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/colorado-rental-application-disclosures-2027",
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
                <span>Colorado Rental Application Rules 2027</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />United States</span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  December 29, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  7 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Colorado Rental Application Rules 2027: Tenant Screening Disclosures
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">Applying for an apartment often means handing over your credit history, income details, and past addresses without knowing exactly how a landlord will use them. Starting <strong>January 1, 2027</strong>, Colorado landlords must include screening disclosures in every rental application. The same law also requires landlords to protect certain personal information in eviction court filings.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
  "<strong>January 1, 2027:</strong> Colorado House Bill 26-1196 takes effect.",
  "<strong>Every rental application:</strong> must say what information the landlord will try to access, generally describe the evaluation factors, and name any third-party screening service.",
  "<strong>No fixed cutoffs required:</strong> landlords do not have to adopt or disclose specific disqualifying criteria, such as a minimum score.",
  "<strong>Court privacy:</strong> landlords must redact personal identifying information from eviction supporting documents that may become public.",
  "<strong>If you're denied because of a report:</strong> federal law lets you request a free copy from the screening company within 60 days."
]} />
                <ContextCta variant="lease-check" ctaId="blog_colorado_rental_application_disclosures_2027_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction={"Colorado House Bill 26-1196 and federal tenant screening guidance"} />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Colorado Rental Applications Must Tell You in 2027</h2>
                  <p className="text-slate-700 leading-relaxed mb-3"><a href="https://leg.colorado.gov/bills/hb26-1196" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">House Bill 26-1196</a>, signed on June 2, 2026, adds section 38-12-904(1.7) to the Colorado Revised Statutes. Section 4 of the act sets the effective date as January 1, 2027. The Colorado General Assembly's session-law listing gives the same date.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Under the new provision, a landlord must include all of the following in all rental applications:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
                    <li><strong>What the landlord will check:</strong> a notice about the information and data the landlord will attempt to access when conducting a tenant screening.</li>
                    <li><strong>What the landlord will consider:</strong> a general description of the factors used to evaluate the application, including credit history, rental history, income, and criminal background, if applicable.</li>
                    <li><strong>Who does the screening:</strong> whether the landlord uses a third-party tenant screening service and, if so, the name of that service.</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mb-3">The legislature said its goal was to help applicants understand the information landlords access and the criteria used to grant or deny applications, and to reduce uncertainty, arbitrary denials, and discrimination.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What the New Law Does Not Require</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Section 38-12-904(1.7)(b) says the new subsection does not require a landlord to adopt or disclose fixed disqualifying criteria. A landlord can therefore say that it considers income and credit history without listing an exact income multiple or minimum credit score.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Before paying for an application, you can still ask those more specific questions yourself. Write down the answers, and ask for anything important by email. Comparing several applications can help you decide where you are most likely to be approved.</p>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl mb-3">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr><th className="py-3 px-4">Disclosure</th><th className="py-3 px-4">What to look for</th><th className="py-3 px-4">A useful question to ask</th></tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr><td className="py-3 px-4 font-medium">Information and data</td><td className="py-3 px-4">The types of records the landlord will try to obtain</td><td className="py-3 px-4">Will you contact my current landlord?</td></tr>
                        <tr><td className="py-3 px-4 font-medium">Evaluation factors</td><td className="py-3 px-4">A general description, such as credit, rental history, income, or criminal background</td><td className="py-3 px-4">Is there an income or credit threshold I should know before applying?</td></tr>
                        <tr><td className="py-3 px-4 font-medium">Screening service</td><td className="py-3 px-4">A yes or no answer, and the company's name if one is used</td><td className="py-3 px-4">How can I get a copy of my report from that company?</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">If You Applied Before January 1 or Use a Housing Subsidy</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">If you submit an application in late December 2026, save a copy of the form and note the date. If you are completing a new application on or after January 1, 2027, look for the disclosures before you submit it.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Some renters provide their own portable tenant screening report. The <a href="https://dre.colorado.gov/hb25-1236-summary" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Colorado Division of Real Estate</a> describes this as a consumer report prepared at the prospective tenant's request. Under House Bill 25-1236, effective January 1, 2026, a prospective tenant seeking to rent with a housing subsidy does not have to include a credit history report, credit score, or adverse credit event in that portable report.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">If you plan to submit your own report, ask the landlord in writing how to provide it before you pay any fees.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What to Do If Your Application Is Denied</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The <a href="https://www.consumerfinance.gov/rules-policy/tenant-background-checks/review-your-rental-background-check/" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Consumer Financial Protection Bureau</a> explains that, under the federal Fair Credit Reporting Act, a landlord must tell you if you were denied a lease, or charged a higher security deposit or other fee, because of information in your background report. The landlord must also give you the name, address, and phone number of the company that created the report.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">You can get a free copy of your report from that company if you request it <strong>within 60 days</strong>. The CFPB notes that your copy may look different from the landlord's version but should include the same underlying data.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">When you review the report, check for:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
                    <li>Eviction filings that don't show the final outcome, such as a dismissal.</li>
                    <li>One eviction or criminal case appearing several times.</li>
                    <li>Sealed or expunged records.</li>
                    <li>Credit accounts or debts that belong to someone else, or debts you already paid.</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mb-3">To dispute an error, contact both the company that created the report and the person or company that supplied the incorrect information. Describe the error in writing and include copies of supporting documents, such as proof of identity or dated proof of payment. For eviction or criminal record errors, you can also contact the court. Tell the landlord about the dispute and ask whether they will reconsider.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Personal Information in Colorado Eviction Filings</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The same 2027 law adds C.R.S. 13-40-110.2, which protects tenants facing eviction. A landlord must comply with applicable court rules on protecting and redacting personal identifying information in eviction filings. The landlord must also redact that information from any supporting documents submitted to a court that may become publicly accessible.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">The law lists these examples of personal identifying information:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
                    <li>Social Security number</li>
                    <li>Birth date</li>
                    <li>Driver's license number</li>
                    <li>State identification number</li>
                    <li>Bank account number</li>
                    <li>Credit card number</li>
                    <li>Debit card number</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mb-3">If a court requires the information, the landlord may submit it confidentially under Judicial Department procedures. The landlord may also include personal identifying information that a court explicitly requires, but other supporting documents must still be redacted.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">If you are involved in an eviction case and see your personal details in a filing, ask the landlord or their lawyer in writing to correct it, and seek legal help promptly. Protect your own information as well: review any documents you file for account and identification numbers.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags Before You Apply or Sign</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
                    <li>An application submitted on or after January 1, 2027 with no explanation of what will be screened.</li>
                    <li>A screening authorization that differs from what the landlord told you verbally.</li>
                    <li>Pressure to pay an application fee before you can read the application itself.</li>
                    <li>A decision or added charge after screening that the landlord won't explain.</li>
                    <li>A lease whose rent, deposit, or fees differ from the terms you discussed during the application.</li>
                    <li>Requests to send sensitive identification documents through channels you can't verify as belonging to the landlord.</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mb-3">Once you're approved, use <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain's free lease review</Link> to check the lease, and add up the initial costs with the <Link href="/tools/move-in-cost-calculator" className="text-blue-600 hover:underline">move-in cost calculator</Link>. Our guide to <Link href="/resources/hidden-lease-fees" className="text-blue-600 hover:underline">hidden lease fees</Link> lists other charges to look for.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist</h2>
                  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
                    <li>Read the full application before entering personal information or paying.</li>
                    <li>Confirm that it describes the data and factors the landlord will use.</li>
                    <li>Save the name of any third-party screening service.</li>
                    <li>Download or screenshot the completed application and keep receipts.</li>
                    <li>If denied because of a report, request your free copy within 60 days.</li>
                    <li>Dispute inaccurate information in writing and keep copies of your evidence.</li>
                    <li>Compare the final lease with the terms offered when you applied.</li>
                    <li>Review your lease with <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain's free lease review</Link> before signing or if a dispute comes up.</li>
                  </ol>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Attorney</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Consider contacting a tenant attorney or legal aid if you believe you were denied housing for discriminatory reasons, a screening company won't correct serious errors, your personal information appears in a public court filing, or you receive eviction papers.</p>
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
                    <li><a href="https://leg.colorado.gov/bills/hb26-1196" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Colorado General Assembly: HB26-1196 Tenant Data Information</a></li>
                    <li><a href="https://leg.colorado.gov/bill_files/116533/download" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Colorado General Assembly: HB26-1196 final act</a></li>
                    <li><a href="https://dre.colorado.gov/hb25-1236-summary" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Colorado Division of Real Estate: HB25-1236 residential tenant screening</a></li>
                    <li><a href="https://www.consumerfinance.gov/rules-policy/tenant-background-checks/review-your-rental-background-check/" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Consumer Financial Protection Bureau: Review your rental background check</a></li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of December 29, 2026. It is not legal advice.</p>
                </div>

                <ContextCta variant="lease-check" ctaId="blog_colorado_rental_application_disclosures_2027_before_faq" />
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
                    {[
  {
    "label": "Hidden Lease Fees",
    "href": "/resources/hidden-lease-fees"
  },
  {
    "label": "Move-In Cost Calculator",
    "href": "/tools/move-in-cost-calculator"
  },
  {
    "label": "Washington Smart Lock Rules 2027",
    "href": "/blog/washington-smart-lock-tenant-rights-2027"
  },
  {
    "label": "When to Hire a U.S. Tenant Attorney",
    "href": "/blog/when-to-hire-a-tenant-rights-attorney-us"
  }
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
          <ReviewedBy path="/blog/colorado-rental-application-disclosures-2027" />
        </main>
        <Footer />
      </div>
    </>
  );
}
