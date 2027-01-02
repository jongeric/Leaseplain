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
  "title": "Yukon Rent Increases and No-Cause Evictions in 2027 | LeasePlain",
  "description": "Yukon removed its rent cap and restored no-cause evictions. Learn the six-month notice rules, the 14-day dispute deadline, and what to check before signing.",
  "path": "/blog/yukon-rent-increases-no-cause-evictions-2027",
  "ogDescription": "Since December 1, 2026, Yukon landlords can raise rent without a cap and end some tenancies without cause. Here's how the six-month notice rules work.",
  "type": "article",
  "publishedTime": "2027-01-02T00:00:00Z",
  "modifiedTime": "2027-01-02T00:00:00Z",
  "image": "/blog/yukon-rent-increases-no-cause-evictions-2027/opengraph-image.png",
  "keywords": [
    "yukon rent increase 2027",
    "yukon no-cause eviction",
    "yukon six month notice",
    "yukon residential tenancies office"
  ]
});

const faqItems = [
  {
    "q": "Is there a rent increase limit in Yukon in 2027?",
    "a": "No. Yukon removed its rent cap on December 1, 2026. Landlords must still wait until 12 months after entering a new tenancy agreement, can raise rent only once a year, and must give at least six months' notice."
  },
  {
    "q": "What if my Yukon rent increase notice arrived before December 1, 2026?",
    "a": "Notices served before December 1, 2026 must follow the former rent cap and may be up to 2.6 per cent."
  },
  {
    "q": "Can a Yukon landlord end a fixed-term lease with the six-month no-cause notice?",
    "a": "The government's six-month notice to end tenancy says it may be used for a periodic tenancy and does not apply to fixed-term tenancies or mobile home site tenancies."
  },
  {
    "q": "How long do I have to dispute a Yukon six-month notice to end tenancy?",
    "a": "You must file an Application for Dispute Resolution at the Residential Tenancies Office within 14 days of receiving the notice."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
 headline={"Yukon Rent Increases and No-Cause Evictions in 2027"}
 description={"Yukon removed its rent cap and restored no-cause evictions. Learn the six-month notice rules, the 14-day dispute deadline, and what to check before signing."}
 url="https://leaseplain.com/blog/yukon-rent-increases-no-cause-evictions-2027"
 datePublished="2027-01-02"
 dateModified="2027-01-02"
 keywords={["yukon rent increase 2027","yukon no-cause eviction","yukon six month notice"]}
 />
      <BreadcrumbSchema items={[{"name":"Home","href":"https://leaseplain.com"},{"name":"Blog","href":"https://leaseplain.com/blog"},{"name":"Yukon Rent Increases and Evictions 2027","href":"https://leaseplain.com/blog/yukon-rent-increases-no-cause-evictions-2027"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/yukon-rent-increases-no-cause-evictions-2027",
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
                <span>Yukon Rent Increases and Evictions 2027</span>
</nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />Canada</span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  January 2, 2027
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  6 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
Yukon Rent Increases and No-Cause Evictions in 2027
</h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">Your Yukon landlord can no longer be held to a maximum percentage when raising the rent. On <strong>December 1, 2026</strong>, amendments to Yukon's Residential Tenancies Act removed the rent cap and brought back no-cause evictions. Landlords must still give <strong>six months' notice</strong> for a rent increase or a no-cause termination, and rent can still go up only once a year. If you receive a six-month notice to end your tenancy and want to dispute it, you have <strong>14 days</strong> from receiving it.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={["<strong>No rent cap:</strong> the cap ended December 1, 2026, but notices served before that date had to follow the 2.6 per cent cap.","<strong>Six months' notice:</strong> landlords must give this much notice for rent increases and no-cause terminations.","<strong>Act quickly:</strong> a tenant who wants to dispute the six-month notice to end a periodic tenancy must apply to the Residential Tenancies Office within 14 days."]} />
                <ContextCta variant="lease-check" ctaId="blog_yukon_rent_increases_no_cause_evictions_2027_after_takeaways" />
                <ReviewedByline updated="January 2027" jurisdiction={"Government of Yukon guidance on the Residential Tenancies Act and Residential Tenancies Office forms"} />
                <TableOfContents />

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Changed in Yukon Rental Law?</h2>
<p className="text-slate-700 leading-relaxed mb-3">The Yukon Legislative Assembly gave assent to Bill 8 on November 5, 2026, and the amendments came into force on December 1, 2026. The <a href="https://yukon.ca/en/news/amendments-residential-tenancies-act-receive-assent" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Government of Yukon</a> says it removed the rent cap, restored landlords' ability to end a tenancy without cause, and introduced the six-month notice requirement for both rent increases and no-cause terminations. Other existing requirements, protections, and dispute resolution procedures under the Residential Tenancies Act continue to apply.</p>
<p className="text-slate-700 leading-relaxed mb-3">These are the rules Yukon renters, including tenants in Whitehorse, are dealing with at the start of 2027. Older guides may say Yukon still limits rent increases or doesn't allow no-cause evictions, so check the date on anything you read.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">How Yukon Rent Increases Work Now</h2>
<p className="text-slate-700 leading-relaxed mb-3">According to the government's <a href="https://yukon.ca/en/housing-and-property/landlords-and-tenants-responsibilities/rent-increases" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">rent increase guidance</a>:</p>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Rent cannot be increased during the first 12 months after a landlord and tenant enter into a new tenancy agreement.</li>
  <li>After that, rent can increase only once a year.</li>
  <li>The landlord must give a Notice of rent increase at least <strong>six months</strong> before the increase takes effect.</li>
  <li>Landlords cannot use algorithmic computer technology, such as artificial intelligence, to set a rental amount.</li>
  <li>Additional rent for additional tenants who move in is not considered a rent increase.</li>
  <li>The same rent increase rules apply to sublets.</li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3"><strong>Earlier notices are different.</strong> A rent increase notice served before December 1, 2026 had to follow the old cap and could be up to 2.6 per cent, even if the increase itself takes effect later. Keep the envelope or email showing when you received the notice.</p>
<p className="text-slate-700 leading-relaxed mb-3">There is also an exception for income-based rent. Yukon Housing Corporation, Kwanlin Dün First Nation, and Grey Mountain Housing Society are exempt from the rental increase regulations when the rent is tied to the tenant's income or the income of the tenant's household.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a Yukon Landlord End Your Tenancy Without a Reason?</h2>
<p className="text-slate-700 leading-relaxed mb-3">Yes, for some tenancies. The government publishes a <a href="https://yukon.ca/sites/default/files/cs-6-month-notice-end-tenancy-landlord-eng-12-2026.pdf" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">six-month notice to end tenancy</a> that a landlord can use for a <strong>periodic tenancy</strong>, such as a month-to-month rental. The form states that this notice <strong>does not apply to fixed-term tenancies or to mobile home site tenancies</strong>.</p>
<p className="text-slate-700 leading-relaxed mb-3">The form also sets out these requirements:</p>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>The tenant must receive the notice at least the day before rent is due and at least six months before the tenancy ends. The form's example: if the tenancy is to end on September 30 and rent is due on the first of the month, the tenant must receive the notice by March 31.</li>
  <li>The landlord must deliver it personally, send it by registered mail, or leave it at the tenant's address and send it by regular mail to that address. Email is allowed only if the tenant has consented in writing.</li>
  <li>A mailed notice is deemed received five days after it is mailed.</li>
  <li>The tenant must vacate by 1 p.m. on the date the tenancy ends.</li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">An error or an incorrect move-out date doesn't necessarily cancel the notice. If the stated move-out date doesn't comply with the Act, the effective date becomes the earliest date that does comply.</p>
<p className="text-slate-700 leading-relaxed mb-3">Landlords can still end tenancies for other reasons, including non-payment or repeated late payment of rent, a safety risk or risk to property, occupancy by the landlord, purchaser, or their family, major renovations, and demolition or change in use. Each type has its own requirements and notice period, so don't assume the six-month rule applies to every eviction notice.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What to Do When You Receive a Notice</h2>
<ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Record when and how it arrived.</strong> Save the envelope, email, and any messages. Read both pages of the notice.</li>
  <li><strong>Identify the type of notice.</strong> Check whether it's a rent increase, a no-cause termination, or a termination for a specific reason.</li>
  <li><strong>Compare it with your lease.</strong> Look at whether your tenancy is fixed-term or periodic, when it started, and when your last rent increase happened.</li>
  <li><strong>Calculate the deadline.</strong> For the six-month no-cause notice, you must file an Application for Dispute Resolution at the Residential Tenancies Office within <strong>14 days</strong> of receiving it. The form warns that if you don't, you are conclusively presumed to have accepted the notice, and the tenancy will end on the stated date. Don't wait until closer to the move-out date.</li>
  <li><strong>Put any agreement in writing.</strong> If you negotiate a smaller increase, a renewal, or a different move-out date, get the landlord's written agreement.</li>
</ol>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags Before You Sign a Yukon Lease</h2>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>A clause saying the landlord can raise the rent at any time, or with only a short notice, that conflicts with the government's six-month and once-a-year rules.</li>
  <li>An unclear term. Find out whether you're signing a fixed-term or periodic agreement and what happens when a fixed term ends.</li>
  <li>A verbal promise that the rent will stay the same. Ask for that promise to be written into the lease.</li>
  <li>A request to accept email notices without explaining what that means. Your written consent allows certain notices, including the six-month no-cause notice, to be emailed.</li>
  <li>A rent that is only barely affordable today. Because there is no longer a cap, ask how often rent has changed and plan for a possible increase.</li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">You can <Link href="/upload" className="text-blue-600 hover:underline">upload your proposed lease to LeasePlain for a free review</Link> or use the <Link href="/tools/clause-checker" className="text-blue-600 hover:underline">lease clause checker</Link> to examine a single term.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist for Current Yukon Tenants</h2>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Keep a signed copy of your tenancy agreement and every renewal.</li>
  <li>Write down the dates of previous rent increases and keep rent receipts.</li>
  <li>Note whether you agreed in writing to receive notices by email.</li>
  <li>If you get two or more notices, check each one's deadline separately.</li>
  <li>Open mail from your landlord promptly, because the dispute period for a no-cause notice is much shorter than the notice period itself.</li>
</ul>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Filing a Dispute With the Residential Tenancies Office</h2>
<p className="text-slate-700 leading-relaxed mb-3">The <a href="https://yukon.ca/en/housing-and-property/landlords-and-tenants-responsibilities/dispute-resolution-residential-tenancies-office" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Residential Tenancies Office</a> handles disputes that landlords and tenants can't resolve informally. Either side can apply in person, by email, or by mail.</p>
<p className="text-slate-700 leading-relaxed mb-3">The application fee is <strong>$50</strong>, and you can apply for a fee waiver. The office asks applicants to follow up to make sure it received the application and payment. Once the application is accepted, an adjudicator sets a hearing date. The office prepares a hearing package for you to serve on the other party, and you then submit a declaration of service.</p>
<p className="text-slate-700 leading-relaxed mb-3">Keep your submissions clear and relevant. After the hearing, the adjudicator issues a final and binding written decision, which can be filed in the Yukon Supreme Court. A review of a decision is available only in limited circumstances, such as new evidence that wasn't available at the time; it isn't a chance to reargue the case.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Lawyer or Licensed Paralegal</h2>
<p className="text-slate-700 leading-relaxed mb-3">Talk to a tenant lawyer or licensed paralegal as soon as possible if you receive a no-cause notice and think it's wrong, especially if the 14-day dispute period is running. Legal help is also useful if a notice seems to conflict with your fixed-term lease, if several notices arrive together, or if you can't tell which rules apply to a mobile home site. In Yukon, check that the person you speak with is authorized to advise you or represent you there.</p>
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
                    href="/for-lawyers"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Join the Canadian Lawyer Directory
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <div>
<h2 className="text-2xl font-bold text-slate-900 mb-3">Official Sources</h2>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
<li><a href="https://yukon.ca/en/residential-tenancies-act" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Government of Yukon: The Residential Tenancies Act</a></li>
<li><a href="https://yukon.ca/en/news/amendments-residential-tenancies-act-receive-assent" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Government of Yukon: Amendments to the Residential Tenancies Act receive assent</a></li>
<li><a href="https://yukon.ca/en/housing-and-property/landlords-and-tenants-responsibilities/rent-increases" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Government of Yukon: Learn about rent increases</a></li>
<li><a href="https://yukon.ca/sites/default/files/cs-6-month-notice-end-tenancy-landlord-eng-12-2026.pdf" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Government of Yukon: 6-month notice to end tenancy from landlord to tenant for periodic tenancy</a></li>
<li><a href="https://yukon.ca/en/housing-and-property/landlords-and-tenants-responsibilities/dispute-resolution-residential-tenancies-office" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Government of Yukon: Dispute resolution at the Residential Tenancies Office</a></li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of January 2, 2027. It is not legal advice.</p>
</div>

<ContextCta variant="lease-check" ctaId="blog_yukon_rent_increases_no_cause_evictions_2027_before_faq" />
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
                    { [{"label":"Fixed-Term vs Month-to-Month Leases","href":"/blog/month-to-month-vs-fixed-term-lease"},{"label":"Landlord Selling Property: Tenant Rights","href":"/blog/landlord-selling-property-tenant-rights"},{"label":"Rent Increase Calculator","href":"/tools/rent-increase-calculator"},{"label":"Canada Rental Guides","href":"/canada"}].map((l) => (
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
          <ReviewedBy path="/blog/yukon-rent-increases-no-cause-evictions-2027" />
        </main>
        <Footer />
      </div>
    </>
  );
}
