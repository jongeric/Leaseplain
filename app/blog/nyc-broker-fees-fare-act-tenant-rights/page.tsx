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
  "title": "NYC Broker Fees: What the FARE Act Means for Renters | LeasePlain",
  "description": "New York City renters generally don't have to pay the landlord's broker. Learn when a broker fee is illegal, which fees are allowed, and how to complain.",
  "path": "/blog/nyc-broker-fees-fare-act-tenant-rights",
  "ogDescription": "Who pays broker fees in New York City under the FARE Act, what landlords must disclose before you sign, and how to recover a fee you shouldn't have paid.",
  "type": "article",
  "publishedTime": "2027-01-01T00:00:00Z",
  "modifiedTime": "2027-01-01T00:00:00Z",
  "image": "/blog/nyc-broker-fees-fare-act-tenant-rights/opengraph-image.png",
  "keywords": [
    "nyc broker fee",
    "fare act nyc",
    "new york city broker fee law",
    "who pays broker fee nyc"
  ]
});

const faqItems = [
  {
    "q": "Do tenants have to pay broker fees in NYC?",
    "a": "Not for a broker hired by the landlord. Under the FARE Act, landlords and their agents can't charge prospective tenants those fees. A tenant can choose to hire and pay their own broker."
  },
  {
    "q": "When did the NYC FARE Act take effect?",
    "a": "The FARE Act, Local Law 119 of 2024, took effect on June 11, 2025."
  },
  {
    "q": "How much can an NYC landlord charge for a credit check?",
    "a": "Under New York Real Property Law section 238-a, background and credit check fees together can't exceed the actual cost or $20, whichever is less, and the fee must be waived if you provide a check conducted within the past 30 days."
  },
  {
    "q": "Where do I report an illegal NYC broker fee?",
    "a": "You can file a complaint with the Department of Consumer and Worker Protection by calling 311. The FARE Act also allows individuals to sue in civil court."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
 headline={"NYC Broker Fees: What the FARE Act Means for Renters"}
 description={"New York City renters generally don't have to pay the landlord's broker. Learn when a broker fee is illegal, which fees are allowed, and how to complain."}
 url="https://leaseplain.com/blog/nyc-broker-fees-fare-act-tenant-rights"
 datePublished="2027-01-01"
 dateModified="2027-01-01"
 keywords={["nyc broker fee", "fare act nyc", "new york city broker fee law"]}
 />
      <BreadcrumbSchema items={[{"name":"Home","href":"https://leaseplain.com"},{"name":"Blog","href":"https://leaseplain.com/blog"},{"name":"NYC Broker Fees and the FARE Act","href":"https://leaseplain.com/blog/nyc-broker-fees-fare-act-tenant-rights"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/nyc-broker-fees-fare-act-tenant-rights",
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
                <span>NYC Broker Fees and the FARE Act</span>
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
                  8 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
NYC Broker Fees: What the FARE Act Means for Renters
</h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">In New York City, a landlord can't pass the fee of the landlord's own broker on to a prospective tenant. The Fairness in Apartment Rental Expenses Act, known as the <strong>FARE Act</strong>, has applied since June 11, 2025. You can still choose to hire your own broker, but no one can make renting an apartment depend on hiring a broker. The <a href="https://www.nyc.gov/site/dca/about/FAQ-Broker-Fees.page" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">New York City Department of Consumer and Worker Protection (DCWP)</a> enforces the law.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={["<strong>The landlord's broker:</strong> a landlord's agent, including a listing agent, can't charge fees to prospective tenants.", "<strong>Your own broker:</strong> you may voluntarily hire and pay a broker to represent you.", "<strong>Disclosure before signing:</strong> you must receive and sign an itemized list of all fees before signing the lease."]} />
                <ContextCta variant="lease-check" ctaId="blog_nyc_broker_fees_fare_act_tenant_rights_after_takeaways" />
                <ReviewedByline updated="January 2027" jurisdiction={"New York City Administrative Code and New York Real Property Law section 238-a"} />
                <TableOfContents />

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Who Pays the Broker Fee in New York City?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">The FARE Act, <a href="https://www.nyc.gov/site/dca/about/FAQ-Broker-Fees.page" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Local Law 119 of 2024</a>, prohibits landlords from passing on to prospective tenants the fees of agents hired by landlords. A landlord's agent represents the landlord in renting an apartment. A listing agent publishes apartment listings with the landlord's permission.</p>
  <p className="text-slate-700 leading-relaxed mb-3">The city presumes that an agent who publishes a listing for an apartment does so with the landlord's permission or authorization, although that presumption can be challenged. Landlords are liable if their agent or listing agent charges a tenant a prohibited fee.</p>
  <p className="text-slate-700 leading-relaxed mb-3">The FARE Act is a New York City law. Don't assume the same broker-fee rule applies to apartments elsewhere in New York State.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a Landlord Require You to Hire a Broker?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">No. No one can make renting an apartment conditional on hiring a broker. DCWP says this includes a broker who tells you that you must hire them just to see or rent an apartment.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Landlords and their agents also can't require you to hire a specific agent or a <strong>dual agent</strong>. A dual agent acts for both the tenant and the landlord.</p>
  <p className="text-slate-700 leading-relaxed mb-3">You can still choose your own broker and pay that broker. Tenant brokers can advertise their services, as long as they don't make specific apartments or identifiable listings available only if you hire them. Before hiring your own broker, ask for a written agreement explaining who the broker represents, what services they'll provide, and how much you'll pay.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Must Be Disclosed Before You Sign?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Every advertisement or listing for a rental apartment must clearly disclose all fees a prospective tenant must pay to rent the apartment. Listings can't include an unlawful broker fee.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Before you sign a lease, the landlord or its agent must give you an <strong>itemized written disclosure</strong> of all fees you must pay to the landlord, or to anyone at the landlord's direction, in order to rent the apartment. Each fee needs a written description. You must sign that disclosure before signing the lease. The landlord or agent must give you a copy and keep the signed disclosure for <strong>three years</strong>.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Which Application Fees Are Still Allowed?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">The FARE Act doesn't prohibit landlords from charging for background checks and credit checks, but New York State limits those fees. Under <a href="https://www.nysenate.gov/legislation/laws/RPP/238-A" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Real Property Law section 238-a</a>:</p>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
    <li>The combined fee for background and credit checks can't exceed the <strong>actual cost or $20, whichever is less</strong>.</li>
    <li>The landlord must waive the fee if you provide a copy of a background check or credit check conducted within the past <strong>30 days</strong>.</li>
    <li>The landlord can't collect the fee unless it gives you a copy of the background or credit check and the receipt or invoice from the company that conducted it.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">Section 238-a also generally prohibits landlords from demanding fees to process, review, or accept an application, and from demanding other charges before or at the beginning of a tenancy, unless a statute or regulation provides for the charge. There are exceptions for certain senior and care facilities and for some cooperative purchases. A lease provision waiving or limiting section 238-a is void.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What If You Signed a Lease Before June 11, 2025?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">DCWP says that, since June 11, 2025, neither a landlord nor a landlord's agent can impose or collect a fee from a tenant for a broker's services. However, an obligation to pay a broker fee that arose before that date may be treated differently depending on the circumstances.</p>
  <p className="text-slate-700 leading-relaxed mb-3">DCWP's <a href="https://www.nyc.gov/site/dca/news/018-25/dcwp-the-fare-act-now-effect" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">announcement on the effective date</a> said the ban applied even if a lease was signed earlier but the broker fee hadn't yet been paid. If you're dealing with an older unpaid fee, gather the documents and get advice about your specific agreement.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Challenge an Illegal Broker Fee</h2>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
    <li><strong>Save the listing.</strong> Take screenshots showing the advertised rent, broker name, and any fees.</li>
    <li><strong>Keep messages and payment records.</strong> Save texts, emails, invoices, and proof of payment.</li>
    <li><strong>Ask who the broker works for.</strong> Request the answer in writing.</li>
    <li><strong>Request a refund in writing.</strong> Identify the amount, the date paid, and the FARE Act. Keep a copy.</li>
    <li><strong>File a complaint with DCWP.</strong> DCWP says tenants can file by calling <strong>311</strong> or through its consumer website.</li>
    <li><strong>Consider a civil lawsuit.</strong> The FARE Act gives individuals a private right to sue in civil court.</li>
  </ol>
  <p className="text-slate-700 leading-relaxed mb-3">If DCWP finds a violation, it issues a summons. The respondent can appear before the NYC Office of Administrative Trials and Hearings (OATH). If the charges are sustained, the violator receives a civil penalty and may have to repay illegal fees to tenants. Before pursuing both a complaint and a lawsuit, ask an attorney how the two options interact.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags Before You Sign</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
    <li>A listing agent says you can't view the apartment unless you sign a broker agreement.</li>
    <li>You're told you must use a particular broker to get the apartment.</li>
    <li>A new charge appears under a different name after the listing advertised no broker fee. Ask what the charge is for and whether it's lawful.</li>
    <li>You're pressured to sign or pay before receiving the itemized fee disclosure.</li>
    <li>A background or credit check fee exceeds $20, or the landlord won't provide the report and receipt.</li>
    <li>Someone asks for payment before you have written details about the apartment or the person receiving the money.</li>
  </ul>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist Before Signing an NYC Lease</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
    <li>Confirm whether you're working with the landlord, the landlord's agent, or a broker you chose.</li>
    <li>Compare the fees in the listing with the written disclosure and the lease.</li>
    <li>Get your copy of the signed itemized disclosure.</li>
    <li>If you provide a recent background or credit check, keep proof that you sent it.</li>
    <li>Get a receipt for every payment.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">Before you commit, <Link href="/upload" className="text-blue-600 hover:underline">upload your lease for a free LeasePlain review</Link>, or read our guide to <Link href="/resources/hidden-lease-fees" className="text-blue-600 hover:underline">hidden lease fees</Link>.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Attorney</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Consider consulting a tenant attorney if you paid a substantial fee and the landlord or broker refuses to refund it, if the lease itself requires you to pay the landlord's broker, if your dispute involves a fee agreed to before June 2025, or if you're considering a lawsuit.</p>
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
<li><a href="https://www.nyc.gov/site/dca/about/FAQ-Broker-Fees.page" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">NYC Department of Consumer and Worker Protection: FARE Act frequently asked questions</a></li>
<li><a href="https://www.nyc.gov/site/dca/news/018-25/dcwp-the-fare-act-now-effect" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">NYC Department of Consumer and Worker Protection: FARE Act now in effect (June 11, 2025)</a></li>
<li><a href="https://www.nysenate.gov/legislation/laws/RPP/238-A" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">New York State Senate: Real Property Law section 238-a, limitation on fees</a></li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of January 1, 2027. It is not legal advice.</p>
</div>

<ContextCta variant="lease-check" ctaId="blog_nyc_broker_fees_fare_act_tenant_rights_before_faq" />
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
                    { [{"label": "Renting in New York City", "href": "/united-states/new-york/new-york-city"}, {"label": "Hidden Lease Fees", "href": "/resources/hidden-lease-fees"}, {"label": "Before You Sign", "href": "/resources/before-you-sign"}, {"label": "Lease Clause Checker", "href": "/tools/clause-checker"}].map((l) => (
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
          <ReviewedBy path="/blog/nyc-broker-fees-fare-act-tenant-rights" />
        </main>
        <Footer />
      </div>
    </>
  );
}
