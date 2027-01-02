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
  "title": "Lead Paint Disclosure for Renters: What Landlords Must Provide | LeasePlain",
  "description": "U.S. landlords must disclose known lead hazards before renting most pre-1978 homes. Learn the required documents, exemptions, and what to do if they're missing.",
  "path": "/blog/lead-paint-disclosure-rental-rights-us",
  "ogDescription": "What U.S. landlords must disclose about lead-based paint before you sign, which rentals are exempt, and how to respond to missing disclosures or peeling paint.",
  "type": "article",
  "publishedTime": "2027-01-02T00:00:00Z",
  "modifiedTime": "2027-01-02T00:00:00Z",
  "image": "/blog/lead-paint-disclosure-rental-rights-us/opengraph-image.png",
  "keywords": [
    "lead paint disclosure rental",
    "lead based paint disclosure landlord",
    "pre-1978 rental lead disclosure",
    "tenant rights lead paint"
  ]
});

const faqItems = [
  {
    "q": "Do landlords have to test for lead before renting a home?",
    "a": "The federal disclosure rule requires landlords to disclose known lead-based paint and hazards and provide available records. It does not itself require the landlord to test for lead or remove it."
  },
  {
    "q": "Does lead paint disclosure apply to sublets?",
    "a": "Yes. The federal rule applies to transactions to sell or lease covered housing, including subleases, unless an exemption applies."
  },
  {
    "q": "Do I need a new lead disclosure when I renew my lease?",
    "a": "Not if the landlord previously disclosed all required information and hasn't received new information that must be disclosed. If the landlord has new information, that renewal exemption doesn't apply."
  },
  {
    "q": "Does signing the lead disclosure mean the apartment is lead-free?",
    "a": "No. Your signature confirms that you received the required information and pamphlet. Only a finding by a certified inspector supports the exemption for housing free of lead-based paint."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
 headline={"Lead Paint Disclosure for Renters: What Landlords Must Provide"}
 description={"U.S. landlords must disclose known lead hazards before renting most pre-1978 homes. Learn the required documents, exemptions, and what to do if they're missing."}
 url="https://leaseplain.com/blog/lead-paint-disclosure-rental-rights-us"
 datePublished="2027-01-02"
 dateModified="2027-01-02"
 keywords={["lead paint disclosure rental","lead based paint disclosure landlord","pre-1978 rental lead disclosure"]}
 />
      <BreadcrumbSchema items={[{"name":"Home","href":"https://leaseplain.com"},{"name":"Blog","href":"https://leaseplain.com/blog"},{"name":"Lead Paint Disclosure for Renters","href":"https://leaseplain.com/blog/lead-paint-disclosure-rental-rights-us"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/lead-paint-disclosure-rental-rights-us",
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
                <span>Lead Paint Disclosure for Renters</span>
</nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />United States</span>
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
Lead Paint Disclosure for Renters: What Landlords Must Provide
</h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">Before you commit to renting most U.S. homes built before <strong>1978</strong>, the landlord must disclose known lead-based paint and lead-based paint hazards, give you available lead records and reports, and provide an approved lead hazard pamphlet. The lease must also include a federal lead warning. These rules are in <a href="https://www.ecfr.gov/current/title-40/chapter-I/subchapter-R/part-745/subpart-F" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">40 CFR Part 745, Subpart F</a>, and they apply across the country.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={["<strong>Before you're obligated:</strong> required lead disclosures must be made before you're bound by a covered lease.","<strong>Disclosure isn't a test result:</strong> the federal rule doesn't require the landlord to test for lead, and a statement of no known lead doesn't prove the home is lead-free.","<strong>Most pre-1978 rentals are covered:</strong> some short-term rentals, studios, and other homes are exempt in specific circumstances."]} />
                <ContextCta variant="lease-check" ctaId="blog_lead_paint_disclosure_rental_rights_us_after_takeaways" />
                <ReviewedByline updated="January 2027" jurisdiction={"federal lead disclosure regulations and U.S. Environmental Protection Agency guidance"} />
                <TableOfContents />

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Which Rentals Require Lead Paint Disclosure?</h2>
<p className="text-slate-700 leading-relaxed mb-3">The EPA explains that the <a href="https://www.epa.gov/lead/lead-based-paint-disclosure-rule-section-1018-title-x" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Lead-Based Paint Disclosure Rule</a> covers most pre-1978 private housing, public housing, federally owned housing, and housing receiving federal assistance. It applies to leases and <strong>subleases</strong>. Sellers, landlords, property managers, and real estate agents all have compliance responsibilities.</p>
<p className="text-slate-700 leading-relaxed mb-3">The rule doesn't apply to:</p>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>housing built after 1977;</li>
  <li>leases of a home found to be free of lead-based paint by a certified inspector;</li>
  <li>short-term leases of <strong>100 days or less</strong>, where no renewal or extension can occur;</li>
  <li>renewals of existing leases if the landlord previously disclosed everything required and hasn't received any new information that must be disclosed.</li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">Housing for older adults or people with disabilities, and zero-bedroom dwellings such as studio apartments, are also generally outside the definition of covered housing. <strong>They are covered, however, if a child under six lives there or is expected to live there.</strong></p>
<p className="text-slate-700 leading-relaxed mb-3">A 90-day rental that can be renewed therefore doesn't automatically qualify for the short-term exemption. For renewals, the regulation includes both renegotiating existing lease terms and making a new lease.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What the Landlord Must Give You</h2>
<p className="text-slate-700 leading-relaxed mb-3">Before you're obligated under a contract to lease covered housing, the landlord must:</p>
<ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Give you an EPA-approved lead hazard information pamphlet, such as <strong>Protect Your Family From Lead in Your Home</strong>.</li>
  <li>Disclose any known lead-based paint or lead-based paint hazards in the home, including available details such as where the lead is and the condition of painted surfaces.</li>
  <li>Give you available records or reports about lead-based paint or lead hazards. This includes reports about common areas, such as hallways and stairways.</li>
  <li>Include the required disclosure and warning language in the lease or as an attachment, in the same language as the lease.</li>
</ol>
<p className="text-slate-700 leading-relaxed mb-3">If you made an offer to rent before receiving these disclosures, the landlord must complete them before accepting your offer and give you a chance to review the information and possibly change your offer.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Read the Disclosure Form</h2>
<p className="text-slate-700 leading-relaxed mb-3">The federal warning statement says that housing built before 1978 may contain lead-based paint, and that lead from paint, paint chips, and dust can pose health hazards if not managed properly. It also says lead exposure is especially harmful to young children and pregnant women.</p>
<p className="text-slate-700 leading-relaxed mb-3">Look at which statement the landlord selected. The landlord must either disclose known lead-based paint or hazards, or state that they have <strong>no knowledge</strong> of lead-based paint or hazards. "No knowledge" is not the same as a certified finding that the property is lead-free. The regulation doesn't impose a general obligation on landlords to conduct lead testing or remove lead before renting.</p>
<p className="text-slate-700 leading-relaxed mb-3">The form also lists any records or reports provided to you. If none are available, it must say so. You sign a statement confirming that you received the disclosures and the pamphlet, so don't sign it until you actually have them. Landlords and their agents must keep a copy for at least <strong>three years</strong> from the start of the leasing period.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Do Renters Get 10 Days to Inspect for Lead?</h2>
<p className="text-slate-700 leading-relaxed mb-3">The federal <strong>10-day opportunity</strong> to conduct a lead inspection or risk assessment applies to <strong>buyers</strong>, not renters. As a renter, you can still ask the landlord about testing or request a chance to investigate before signing, but the federal disclosure rule doesn't automatically give you that inspection period. State or local laws may impose additional requirements; the federal rule doesn't remove those obligations.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What to Do If You Moved In and Find Possible Lead Hazards</h2>
<ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Review your lease documents.</strong> Look for the lead disclosure, the pamphlet, and any inspection reports.</li>
  <li><strong>Document the condition.</strong> Take dated photos of peeling, chipping, or cracking paint, including around windows, doors, and stairs, and note any common areas affected.</li>
  <li><strong>Write to the landlord or property manager.</strong> Describe the problem, ask for the missing disclosure documents if you didn't get them, and ask how and when repairs will be done.</li>
  <li><strong>Report a missing disclosure.</strong> The EPA says that if you didn't receive the lead disclosure form when you leased pre-1978 housing, you can report it through <strong>epa.gov/lead/violation</strong> or to <strong>leadregulations@hud.gov</strong>.</li>
  <li><strong>Ask about health concerns.</strong> If you're worried that you or a child has been exposed to lead, contact a health care provider or your local health department.</li>
</ol>
<p className="text-slate-700 leading-relaxed mb-3">While waiting for repairs, the EPA's <a href="https://www.epa.gov/lead/protect-your-family-sources-lead" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">guidance on reducing lead exposure at home</a> recommends wet mopping floors and hard surfaces to reduce lead dust and avoiding dry sweeping where there's visible dust or debris from chipping or flaking paint. Keep children away from damaged paint, and avoid doing your own paint repairs before discussing the problem with your landlord.</p>
<p className="text-slate-700 leading-relaxed mb-3">If renovation or repair work is planned, ask whether the contractor is lead-safe certified. The EPA says people paid to perform work that disturbs paint in pre-1978 housing generally must follow lead-safe requirements.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Can Happen If a Landlord Doesn't Disclose?</h2>
<p className="text-slate-700 leading-relaxed mb-3">Under 40 CFR 745.118, anyone who knowingly violates the disclosure requirements is liable to the buyer or tenant for <strong>three times the amount of damages</strong> that person incurred. In a civil damages action, the court may award the prevailing party court costs, reasonable attorney fees, and expert witness fees. Violators may also face civil and criminal penalties.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags Before You Sign</h2>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>The landlord asks you to sign the lease now and says the lead paperwork will come later.</li>
  <li>The disclosure says reports are available, but you haven't received copies.</li>
  <li>You're asked to confirm receipt of a pamphlet you haven't seen.</li>
  <li>You see peeling or chipping paint during a showing, and the landlord won't discuss it or agree in writing to fix it.</li>
  <li>The landlord says a studio is exempt even though you told them a child under six will live there.</li>
  <li>You're asked to accept responsibility for repairing unknown lead hazards or to sign a clause giving up rights related to lead. Get legal advice before agreeing to unusual language like this.</li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">You can <Link href="/upload" className="text-blue-600 hover:underline">upload your lease and addenda to LeasePlain for a free review</Link> to find repair, disclosure, and waiver clauses, or review one clause with the <Link href="/tools/clause-checker" className="text-blue-600 hover:underline">lease clause checker</Link>.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist for Renting an Older Home</h2>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Ask when the building was constructed.</li>
  <li>If it was built before 1978, ask for the lead disclosure package before signing.</li>
  <li>Read every report provided, including those for common areas.</li>
  <li>Look closely at windows, window sills, doors, porches, and stairways during the viewing.</li>
  <li>Get any promised repairs or lead work written into the lease.</li>
  <li>Keep your own copies of the signed disclosure and all reports with your lease.</li>
</ul>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Attorney</h2>
<p className="text-slate-700 leading-relaxed mb-3">Consider contacting a tenant attorney if your landlord knowingly withheld lead information, ignored written reports of deteriorating paint, or threatened you after you raised a lead concern. If a household member may have been harmed by lead exposure, an attorney can also advise whether a personal injury or housing case is appropriate. State, local, and federal deadlines can differ, so seek advice promptly.</p>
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
<li><a href="https://www.ecfr.gov/current/title-40/chapter-I/subchapter-R/part-745/subpart-F" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Electronic Code of Federal Regulations: 40 CFR Part 745, Subpart F</a></li>
<li><a href="https://www.epa.gov/lead/lead-based-paint-disclosure-rule-section-1018-title-x" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">U.S. Environmental Protection Agency: Lead-Based Paint Disclosure Rule</a></li>
<li><a href="https://www.epa.gov/lead/frequent-questions-about-epahud-real-estate-notification-disclosure-rule" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">U.S. Environmental Protection Agency: Frequent Questions About the EPA/HUD Real Estate Notification &amp; Disclosure Rule</a></li>
<li><a href="https://www.epa.gov/lead/protect-your-family-sources-lead" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">U.S. Environmental Protection Agency: Protect Your Family from Sources of Lead</a></li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of January 2, 2027. It is not legal advice.</p>
</div>

<ContextCta variant="lease-check" ctaId="blog_lead_paint_disclosure_rental_rights_us_before_faq" />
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
                    { [{"label":"Renting in the United States","href":"/united-states"},{"label":"Questions to Ask Before Signing a Lease","href":"/resources/questions-before-signing"},{"label":"When to Hire a Tenant Rights Attorney","href":"/blog/when-to-hire-a-tenant-rights-attorney-us"},{"label":"Lease Clause Checker","href":"/tools/clause-checker"}].map((l) => (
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
          <ReviewedBy path="/blog/lead-paint-disclosure-rental-rights-us" />
        </main>
        <Footer />
      </div>
    </>
  );
}
