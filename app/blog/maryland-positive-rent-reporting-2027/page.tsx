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
  "title": "Maryland Rent Reporting 2027: Opt-In Rules, Fees & Deadlines | LeasePlain",
  "description": "Maryland landlords with six or more rental units must offer optional reporting of on-time rent. Learn the January 1, 2027 deadline, fees, and how to opt in.",
  "path": "/blog/maryland-positive-rent-reporting-2027",
  "ogDescription": "Maryland renters can choose to have on-time rent payments reported to credit bureaus. Here's who must offer it, what it can cost, and how to enroll or stop.",
  "type": "article",
  "publishedTime": "2027-01-01T00:00:00Z",
  "modifiedTime": "2027-01-01T00:00:00Z",
  "image": "/blog/maryland-positive-rent-reporting-2027/opengraph-image.png",
  "keywords": [
    "maryland rent reporting",
    "maryland positive rental payment history",
    "sb 335 maryland rent reporting",
    "maryland credit report rent payments"
  ]
});

const faqItems = [
  {
    "q": "Is rent reporting mandatory for Maryland tenants?",
    "a": "No. Covered landlords must offer it, but each tenant decides whether to opt in."
  },
  {
    "q": "What happened on January 1, 2027 for Maryland renters?",
    "a": "January 1, 2027 was the deadline for covered landlords to offer positive rent reporting to tenants whose leases were entered into before October 1, 2026."
  },
  {
    "q": "Can my Maryland landlord charge for positive rent reporting?",
    "a": "Yes, if you opt in. The fee can't exceed the landlord's actual cost or $10 per month, whichever is less."
  },
  {
    "q": "Will late rent payments be reported under this Maryland program?",
    "a": "The program covers only complete and timely rent payments. It doesn't include incomplete or late payments."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
 headline={"Maryland Rent Reporting 2027: Opt-In Rules, Fees & Deadlines"}
 description={"Maryland landlords with six or more rental units must offer optional reporting of on-time rent. Learn the January 1, 2027 deadline, fees, and how to opt in."}
 url="https://leaseplain.com/blog/maryland-positive-rent-reporting-2027"
 datePublished="2027-01-01"
 dateModified="2027-01-01"
 keywords={["maryland rent reporting", "maryland positive rental payment history", "sb 335 maryland rent reporting"]}
 />
      <BreadcrumbSchema items={[{"name":"Home","href":"https://leaseplain.com"},{"name":"Blog","href":"https://leaseplain.com/blog"},{"name":"Maryland Rent Reporting 2027","href":"https://leaseplain.com/blog/maryland-positive-rent-reporting-2027"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/maryland-positive-rent-reporting-2027",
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
                <span>Maryland Rent Reporting 2027</span>
</nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />United States</span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  January 1, 2027
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  7 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
Maryland Rent Reporting 2027: Opt-In Rules, Fees &amp; Deadlines
</h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">Maryland landlords that own <strong>six or more residential rental units</strong> in the state must offer tenants the option to have their on-time rent payments reported to a consumer reporting agency. For leases entered into before October 1, 2026, that first offer was due by <strong>January 1, 2027</strong>. Participation is optional, and any fee is capped. The rules are in <a href="https://mgaleg.maryland.gov/2026RS/Chapters_noln/CH_773_sb0335e.pdf" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Maryland Real Property Article section 8-208.4</a>, enacted by Senate Bill 335.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={["<strong>Optional enrollment:</strong> you decide whether to sign up, and only complete, timely rent payments are reported under this program.", "<strong>Limited fee:</strong> the fee can't exceed the landlord's actual cost or $10 per month, whichever is less.", "<strong>Stopping has a waiting period:</strong> after opting out, you must wait at least six months before reporting can resume."]} />
                <ContextCta variant="lease-check" ctaId="blog_maryland_positive_rent_reporting_2027_after_takeaways" />
                <ReviewedByline updated="January 2027" jurisdiction={"Maryland Real Property Article section 8-208.4 (Chapter 773 of 2026)"} />
                <TableOfContents />

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Which Maryland Landlords Must Offer Rent Reporting?</h2>
  <p className="text-slate-700 leading-relaxed mb-3"><a href="https://mgaleg.maryland.gov/2026RS/Chapters_noln/CH_773_sb0335e.pdf" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Chapter 773 of the 2026 Laws of Maryland</a>, formerly Senate Bill 335, took effect on October 1, 2026. Its rent reporting requirements apply only to a landlord that <strong>owns six or more residential rental units in Maryland</strong>. A covered landlord offering a residential unit for rent must include in a written lease the option to report positive rental payment history to at least one consumer reporting agency.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Positive rental payment history means complete and timely rent payments. Under this program, an incomplete or late payment isn't included in the information reported.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When Must the Landlord Make the Offer?</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
    <li><strong>Leases entered into on or after October 1, 2026:</strong> at the time of the lease agreement, and at least once a year afterward.</li>
    <li><strong>Leases entered into before October 1, 2026:</strong> no later than <strong>January 1, 2027</strong>, and at least once a year afterward.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">The offer must be delivered by first-class mail with a certificate of mailing, by a delivery service that provides tracking and confirmation, or electronically if you chose to receive notices from your landlord electronically. If the landlord mails the offer by first-class mail, it must include a <strong>self-addressed, stamped envelope</strong> for returning your election.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What the Offer Must Tell You</h2>
  <p className="text-slate-700 leading-relaxed mb-3">The offer must use the form specified by the Maryland Department of Housing and Community Development (DHCD). Among other details, the statute requires it to include:</p>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
    <li>a statement that reporting is optional;</li>
    <li>the name of each consumer reporting agency that will receive the information;</li>
    <li>the amount of any fee;</li>
    <li>instructions for submitting your written election and for opting out;</li>
    <li>a statement that you can opt in at any time after the initial offer;</li>
    <li>a statement that you can stop at any time, subject to the six-month waiting period before resuming; and</li>
    <li>a signature block for you to date and sign if you accept.</li>
  </ul>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">How Much Does Rent Reporting Cost?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">If you opt in, the landlord may charge a fee of no more than the <strong>lesser of the landlord's actual cost or $10 per month</strong>. For example, if the service costs the landlord $6 a month, the fee can't be more than $6.</p>
  <p className="text-slate-700 leading-relaxed mb-3">The statute treats this fee separately from rent. Paying or not paying the fee can't be reported to a consumer reporting agency, and the fee doesn't count toward rent or any other lease obligation.</p>
  <p className="text-slate-700 leading-relaxed mb-3">If you fail to pay a required reporting fee for <strong>30 days or more</strong>, the landlord may stop reporting your rent payments. You then can't elect reporting again for at least six months after the date the fee first became due. Consider the yearly cost when deciding: at the maximum fee, a full year would cost $120.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Opt In or Stop Reporting</h2>
  <p className="text-slate-700 leading-relaxed mb-3">The <a href="https://dhcd.maryland.gov/media/4489" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">DHCD offer and election form</a> says all adults on a lease can enroll, but <strong>each person must submit their own written election</strong>. Roommates can make different choices. If you're already enrolled in positive rent payment reporting with your landlord, you don't need to re-enroll.</p>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
    <li>Review the agencies and fee listed on the offer.</li>
    <li>Sign and date the election form if you want to participate.</li>
    <li>Return it by the method used to deliver the offer, by first-class mail, or by another return method the landlord offers.</li>
    <li>Keep a copy and, if you mail it, proof of mailing.</li>
  </ol>
  <p className="text-slate-700 leading-relaxed mb-3">You can return the election at any time after receiving the offer. If you lost the form, you can ask your landlord for another copy at any time, and the landlord must provide one.</p>
  <p className="text-slate-700 leading-relaxed mb-3">To stop, make a written request to your landlord. The landlord must stop reporting on written request. Each enrolled person has to opt out themselves. Once you opt out, you can't restart for at least <strong>six months</strong> after your written request.</p>
  <p className="text-slate-700 leading-relaxed mb-3">DHCD's form says that, in most cases, reported rent payments take about <strong>45 to 60 days</strong> to appear on a credit report. Check the credit report from the agency named in your offer after that period.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What to Do If You Didn't Receive an Offer</h2>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
    <li>Check your lease, email, and recent mail for the reporting offer.</li>
    <li>Ask your landlord in writing for the offer and a copy of the election form. Save your request.</li>
    <li>If the landlord has fewer than six residential rental units in Maryland, the statutory requirement doesn't apply, although the landlord may still choose to offer reporting.</li>
    <li>If the issue remains unresolved, contact DHCD's <a href="https://dhcd.maryland.gov/housing/renter-landlord-resources/tenant-and-landlord-affairs" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Office of Tenant and Landlord Affairs</a>. The office helps tenants understand their rights and can refer them to legal services, but it doesn't provide legal advice itself.</li>
  </ol>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags Before You Sign</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
    <li>The lease automatically enrolls you in a paid reporting service without saying it's optional.</li>
    <li>The reporting fee is higher than $10 per month, or the amount isn't filled in.</li>
    <li>The form doesn't name the consumer reporting agencies.</li>
    <li>The landlord describes the reporting fee as rent or combines it with your rent without explaining the difference.</li>
    <li>Your lease has no reporting option at all, even though the landlord owns six or more Maryland residential rental units.</li>
  </ul>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist for Deciding Whether to Enroll</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
    <li>Decide whether adding rent payments to your credit report is useful to you.</li>
    <li>Check which credit bureau will receive the information.</li>
    <li>Compare the monthly and annual cost.</li>
    <li>Confirm how and when you'll pay any fee separately from rent.</li>
    <li>If you share the home, discuss enrollment with each adult on the lease.</li>
    <li>Keep your own rent receipts whether or not you enroll.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">You can <Link href="/upload" className="text-blue-600 hover:underline">upload your lease to LeasePlain for a free review</Link> to spot fees and automatic enrollment language, or use the <Link href="/tools/clause-checker" className="text-blue-600 hover:underline">lease clause checker</Link>.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Attorney</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Consider consulting a tenant attorney if your landlord charges more than the allowed fee, treats an unpaid reporting fee as unpaid rent, enrolls you without your agreement, or doesn't correct inaccurate reporting. A tenant attorney can also help if there's a broader dispute about your lease or eviction.</p>
  <p className="text-slate-700 leading-relaxed mb-3">You can look for legal help through LeasePlain's <Link href="/tenant-lawyer" className="text-blue-600 hover:underline">tenant lawyer directory</Link>. This guide is general information, not legal advice.</p>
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
<li><a href="https://mgaleg.maryland.gov/2026RS/Chapters_noln/CH_773_sb0335e.pdf" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Maryland General Assembly: Chapter 773 (SB 335), 2026</a></li>
<li><a href="https://mgaleg.maryland.gov/mgawebsite/Legislation/Details/sb0335?ys=2026RS" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Maryland General Assembly: SB 335 (2026) bill history</a></li>
<li><a href="https://dhcd.maryland.gov/media/4489" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Maryland Department of Housing and Community Development: Offer of Positive Rental Payment History Reporting form</a></li>
<li><a href="https://dhcd.maryland.gov/housing/renter-landlord-resources/tenant-and-landlord-affairs" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Maryland Department of Housing and Community Development: Office of Tenant and Landlord Affairs</a></li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of January 1, 2027. It is not legal advice.</p>
</div>

<ContextCta variant="lease-check" ctaId="blog_maryland_positive_rent_reporting_2027_before_faq" />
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
                    { [{"label": "Renting in Maryland", "href": "/united-states/maryland"}, {"label": "Hidden Lease Fees", "href": "/resources/hidden-lease-fees"}, {"label": "Before You Sign", "href": "/resources/before-you-sign"}, {"label": "Lease Clause Checker", "href": "/tools/clause-checker"}].map((l) => (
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
          <ReviewedBy path="/blog/maryland-positive-rent-reporting-2027" />
        </main>
        <Footer />
      </div>
    </>
  );
}
