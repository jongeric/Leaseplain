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
  "title": "Quebec Lease Section G: Previous Rent and the 10-Day Rule | LeasePlain",
  "description": "Quebec landlords usually must disclose the previous rent in section G of a new lease. Learn the deadlines to challenge your rent at the TAL and what to check.",
  "path": "/blog/quebec-lease-section-g-previous-rent",
  "ogDescription": "How new Quebec tenants can use section G to compare their rent with the previous rent, and the deadlines for asking the TAL to fix the rent.",
  "type": "article",
  "publishedTime": "2027-01-02T00:00:00Z",
  "modifiedTime": "2027-01-02T00:00:00Z",
  "image": "/blog/quebec-lease-section-g-previous-rent/opengraph-image.png",
  "keywords": [
    "quebec lease section g",
    "quebec notice to a new lessee",
    "previous rent quebec lease",
    "TAL fix rent new tenant"
  ]
});

const faqItems = [
  {
    "q": "What is section G of a Quebec lease?",
    "a": "Section G is where the landlord gives the new tenant notice of the lowest rent paid in the 12 months before the lease starts, or the rent fixed by the tribunal in that period. If no rent was paid then, it states the last rent paid and the date."
  },
  {
    "q": "How long does a new Quebec tenant have to challenge the rent?",
    "a": "If you received the notice, you must apply to the Tribunal administratif du logement within 10 days after entering into the lease. If you received no notice, the deadline is two months after the lease begins."
  },
  {
    "q": "Does a subtenant get the same previous-rent notice?",
    "a": "Yes. A tenant who sublets must give the subtenant the notice in the same way, and the subtenant can ask the TAL to fix the rent."
  },
  {
    "q": "Can a landlord use an old printed Quebec lease form in 2027?",
    "a": "The TAL says printed forms that were on sale before January 1, 2026 remained valid until December 31, 2026. Ask for the current mandatory form when signing a new lease in 2027."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
 headline={"Quebec Lease Section G: Previous Rent and the 10-Day Rule"}
 description={"Quebec landlords usually must disclose the previous rent in section G of a new lease. Learn the deadlines to challenge your rent at the TAL and what to check."}
 url="https://leaseplain.com/blog/quebec-lease-section-g-previous-rent"
 datePublished="2027-01-02"
 dateModified="2027-01-02"
 keywords={["quebec lease section g","quebec notice to a new lessee","previous rent quebec lease"]}
 />
      <BreadcrumbSchema items={[{"name":"Home","href":"https://leaseplain.com"},{"name":"Blog","href":"https://leaseplain.com/blog"},{"name":"Quebec Lease Section G","href":"https://leaseplain.com/blog/quebec-lease-section-g-previous-rent"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/quebec-lease-section-g-previous-rent",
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
                <span>Quebec Lease Section G</span>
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
Quebec Lease Section G: Previous Rent and the 10-Day Rule
</h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">When you sign a new residential lease in Quebec, the landlord usually must tell you, in writing, the <strong>lowest rent paid for that dwelling during the 12 months before your lease starts</strong>, or the rent fixed by the tribunal during that period. This notice normally appears in <strong>section G</strong> of the mandatory lease. If your rent is higher, you generally have only <strong>10 days from entering into the lease</strong> to ask the Tribunal administratif du logement (TAL) to fix it.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={["<strong>Section G shows the previous rent:</strong> read it before signing, not after you move in.","<strong>The usual deadline is 10 days:</strong> different deadlines apply if the notice is missing or false.","<strong>Check the lease form in 2027:</strong> the transition period allowing older printed lease forms ended on December 31, 2026."]} />
                <ContextCta variant="lease-check" ctaId="blog_quebec_lease_section_g_previous_rent_after_takeaways" />
                <ReviewedByline updated="January 2027" jurisdiction={"the Civil Code of Québec, Quebec lease regulations, and Tribunal administratif du logement guidance"} />
                <TableOfContents />

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Must the Landlord Disclose to a New Tenant?</h2>
<p className="text-slate-700 leading-relaxed mb-3">Article 1896 of the <a href="https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:1896" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Civil Code of Québec</a> requires the landlord, called the lessor, to give the notice when the lease is entered into. The notice must state the lowest rent paid in the 12 months before the lease begins, or the rent fixed by the court during that period.</p>
<p className="text-slate-700 leading-relaxed mb-3">If no rent was paid during those 12 months, for example because the apartment sat empty, the landlord must give the <strong>last rent paid and the date of that payment</strong>.</p>
<p className="text-slate-700 leading-relaxed mb-3">The disclosure covers more than a dollar amount. Under Quebec's <a href="https://www.legisquebec.gouv.qc.ca/en/document/rc/T-15.01,%20r.%203" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">regulation on mandatory lease forms</a>, the notice must also mention changes to the leased property, including accessories, dependencies, and services, and changes to other conditions of the earlier lease. If parking or a storage locker was included before but isn't now, look for that change.</p>
<p className="text-slate-700 leading-relaxed mb-3">The same rule applies when a tenant sublets: the tenant must give the subtenant the notice in the same way.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Check Which Lease Form You're Signing in 2027</h2>
<p className="text-slate-700 leading-relaxed mb-3">Quebec requires the TAL's mandatory form for new residential leases, whether the rental is a room, an apartment, a condominium, or a house. Changes to the lease forms came into effect on January 1, 2026. The <a href="https://www.tal.gouv.qc.ca/en/application-forms-to-court/appendix-for-adjustment-to-legal-requirements-Lease-forms" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">TAL says</a> that printed forms sold before that date remained valid only until <strong>December 31, 2026</strong>.</p>
<p className="text-slate-700 leading-relaxed mb-3">If you're presented with a new lease in 2027 on an older form, ask the landlord for the current version. Official lease forms are also available electronically.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Deadlines for Asking the TAL to Fix Your Rent</h2>
<p className="text-slate-700 leading-relaxed mb-3">The <a href="https://www.tal.gouv.qc.ca/en/signing-a-lease/notice-to-a-new-lessee" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Tribunal administratif du logement</a> explains three different deadlines:</p>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>You received the notice:</strong> file within 10 days after the date the lease or sublease was entered into.</li>
  <li><strong>You didn't receive the notice when the lease was entered into:</strong> file within two months after the beginning of the lease.</li>
  <li><strong>The notice contained a false statement:</strong> file within two months after the day you become aware of the false statement.</li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">The first deadline runs from when you enter into the lease, not from move-in day. If you sign a lease well before your move, don't put off comparing the numbers.</p>
<p className="text-slate-700 leading-relaxed mb-3">For example, suppose your new lease says the monthly rent is $1,450 and section G lists the lowest previous rent as $1,200. That's a difference of $250 a month. You could ask the landlord to lower the rent, or ask the TAL to fix it. A higher rent doesn't automatically become the previous rent if you file: the TAL decides what rent to fix.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Which Rentals Are Exempt?</h2>
<p className="text-slate-700 leading-relaxed mb-3">The TAL lists these cases in which the landlord doesn't have to give the notice:</p>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>The dwelling is rented by a housing cooperative.</li>
  <li>The dwelling is in a building that was built five years ago or less, or whose residential use results from a change of use made five years ago or less.</li>
  <li>The dwelling is in low-rental housing.</li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">For cooperatives and newer or converted buildings, the lease must state the restriction in <strong>section F</strong>. For a newer or converted building, the lease must also state the maximum rent the landlord may charge during the five years after the building is ready for its intended use, if the landlord wants to rely on the restriction against the tenant. That maximum-rent requirement applies to leases entered into on or after February 21, 2024, for buildings ready for their intended use on or after that date.</p>
<p className="text-slate-700 leading-relaxed mb-3">A separate rule applies to some former private seniors' residences. If such a residence, or another lodging facility providing personal services, changes use while remaining a place to live, the first new tenant must be told the previous rent and which services or benefits are no longer provided, along with the cost of each.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to File an Application</h2>
<ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Save your documents.</strong> Keep the complete signed lease, any separate notice, the listing, and messages about the rent.</li>
  <li><strong>Write down the date you entered into the lease.</strong> Count the deadline from that date and file early.</li>
  <li><strong>Submit the application.</strong> The TAL accepts applications <a href="https://www.tal.gouv.qc.ca/en/filing-an-application/procedures-for-filing-an-application" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">online, by mail, or at its offices</a>. An application received on a holiday or after 4:30 p.m. on a business day is presumed received the next business day.</li>
  <li><strong>Pay the filing fee.</strong> Under the <a href="https://www.tal.gouv.qc.ca/en/filing-an-application/costs-exigible" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">TAL's fee schedule</a> starting November 1, 2026, an application to modify a lease by fixing the rent costs $60 if the rent is $350 or less, $72 if it's more than $350 and no more than $600, and $94 if it's more than $600. A person receiving financial support under a last resort financial assistance program is exempt.</li>
  <li><strong>Follow the TAL's instructions for notifying the landlord.</strong> You may ask the TAL to order repayment of filing and notification costs; check its tariff and keep proof of what you paid.</li>
</ol>
<p className="text-slate-700 leading-relaxed mb-3">If the notice contains a misrepresentation, or the landlord knowingly fails to give the notice, the tenant may ask that the landlord be ordered to pay punitive damages. The TAL notes that this measure doesn't apply to leases entered into before February 21, 2024.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags Before You Sign</h2>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Section G is blank.</strong> Ask the landlord to complete it before you sign, or to explain which exemption applies.</li>
  <li><strong>Section F claims a new-building exemption without details.</strong> Check when the building was built or converted and whether the maximum rent is stated.</li>
  <li><strong>The lease isn't on an official form</strong>, or it's an older printed form presented for a new lease in 2027.</li>
  <li><strong>The previous rent and services don't match what you're offered.</strong> Ask what changed, including heating, appliances, parking, and storage.</li>
  <li><strong>You're pressured to sign immediately.</strong> Take time to read the whole document. The 10-day period starts once the lease is entered into.</li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">Use LeasePlain's <Link href="/upload" className="text-blue-600 hover:underline">free lease review</Link> to go through the rest of the lease, or check one term with the <Link href="/tools/clause-checker" className="text-blue-600 hover:underline">lease clause checker</Link>.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist for New Quebec Tenants and Subtenants</h2>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Ask to see the complete lease before agreeing to sign.</li>
  <li>Read sections F and G and compare section G with the rent you'll pay.</li>
  <li>Confirm which services, parking spaces, and storage areas are included.</li>
  <li>Get a copy of the signed lease and record the signing date.</li>
  <li>For a verbal agreement, the landlord must give you the TAL's mandatory writing form within ten days of the agreement.</li>
  <li>If you already signed and section G is missing, note the start date of the lease and the two-month deadline.</li>
  <li>If you later learn that the previous rent was different from what section G says, save that evidence and note when you learned about it.</li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">Asking the TAL to fix the rent on a new lease is different from responding to an increase proposed when an existing lease renews. See our guide to <Link href="/blog/quebec-rent-increase-rules" className="text-blue-600 hover:underline">Quebec rent increase rules</Link> for renewals.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Lawyer or Licensed Paralegal</h2>
<p className="text-slate-700 leading-relaxed mb-3">Consider contacting a Quebec tenant lawyer promptly if your deadline is close, if the landlord claims an exemption that doesn't appear in section F, or if you suspect the disclosed rent is false. A lawyer can also help if you want to seek punitive damages or need help preparing evidence for a TAL hearing.</p>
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
<li><a href="https://www.tal.gouv.qc.ca/en/signing-a-lease/notice-to-a-new-lessee" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Tribunal administratif du logement: Notice to a new lessee</a></li>
<li><a href="https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:1896" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">LégisQuébec: Civil Code of Québec, article 1896</a></li>
<li><a href="https://www.legisquebec.gouv.qc.ca/en/document/rc/T-15.01,%20r.%203" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">LégisQuébec: Regulation respecting mandatory lease forms and the particulars of a notice to a new lessee, T-15.01, r. 3</a></li>
<li><a href="https://www.tal.gouv.qc.ca/en/application-forms-to-court/appendix-for-adjustment-to-legal-requirements-Lease-forms" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Tribunal administratif du logement: Appendix for Adjustment to Legal Requirements – Lease Forms</a></li>
<li><a href="https://www.tal.gouv.qc.ca/en/signing-a-lease/what-is-a-lease" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Tribunal administratif du logement: What is a lease?</a></li>
<li><a href="https://www.tal.gouv.qc.ca/en/filing-an-application/costs-exigible" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Tribunal administratif du logement: Costs exigible</a></li>
<li><a href="https://www.tal.gouv.qc.ca/en/filing-an-application/procedures-for-filing-an-application" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Tribunal administratif du logement: Procedures for filing an application</a></li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of January 2, 2027. It is not legal advice.</p>
</div>

<ContextCta variant="lease-check" ctaId="blog_quebec_lease_section_g_previous_rent_before_faq" />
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
                    { [{"label":"Renting in Quebec","href":"/canada/quebec"},{"label":"Quebec Rent Increase Rules","href":"/blog/quebec-rent-increase-rules"},{"label":"Quebec Security Deposit Rules","href":"/blog/quebec-security-deposit-rules"},{"label":"Quebec Assignment and Subletting","href":"/blog/quebec-lease-assignment-sublet"}].map((l) => (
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
          <ReviewedBy path="/blog/quebec-lease-section-g-previous-rent" />
        </main>
        <Footer />
      </div>
    </>
  );
}
