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
  "title": "What Happens to a Quebec Lease When a Tenant Dies? | LeasePlain",
  "description": "When a tenant dies in Quebec, the lease continues. Learn who can stay, who pays rent, and the deadlines for ending the lease or challenging non-renewal.",
  "path": "/blog/quebec-tenant-death-lease-rules",
  "ogDescription": "When a Quebec tenant dies, the lease doesn't end automatically. Who can stay in the home, who pays the rent, and the deadlines for ending the lease or objecting to a landlord's non-renewal.",
  "type": "article",
  "publishedTime": "2026-12-29T00:00:00Z",
  "modifiedTime": "2026-12-29T00:00:00Z",
  "image": "/blog/quebec-tenant-death-lease-rules/opengraph-image.png",
  "keywords": [
    "quebec tenant dies lease",
    "death of lessee quebec",
    "terminate lease after death quebec",
    "tribunal administratif du logement death of a lessee",
    "occupant rights after tenant death quebec"
  ]
});

const faqItems = [
  {
    "q": "Does a lease automatically end when a tenant dies in Quebec?",
    "a": "No. The lease continues until the end of its term and may be renewed in the name of one or all of the heirs. The estate can end it early by following the notice rules."
  },
  {
    "q": "Can my landlord make me leave if the tenant I lived with dies?",
    "a": "A person who lived with the tenant at the time of death can become the tenant by continuing to occupy the home and notifying the landlord within two months after the death. The Tribunal administratif du logement says the landlord cannot object to this. Special renewal rules apply in low-rental housing."
  },
  {
    "q": "How much notice does an estate give to end a Quebec lease?",
    "a": "If the tenant lived alone, the liquidator or an heir gives two months' notice within six months after the death. If someone lived with the tenant and does not take over the lease, the liquidator or heir can give one month's notice during the following month."
  },
  {
    "q": "Can a Quebec landlord remove a deceased tenant's belongings?",
    "a": "Not unilaterally. If no liquidator comes forward and the rent is more than three weeks late, the landlord can apply to the Tribunal administratif du logement. A bailiff is needed to carry out a decision and remove the property."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"What Happens to a Quebec Lease When a Tenant Dies?"}
        description={"When a tenant dies in Quebec, the lease continues. Learn who can stay, who pays rent, and the deadlines for ending the lease or challenging non-renewal."}
        url="https://leaseplain.com/blog/quebec-tenant-death-lease-rules"
        datePublished="2026-12-29"
        dateModified="2026-12-29"
        keywords={[
  "quebec tenant dies lease",
  "death of lessee quebec",
  "terminate lease after death quebec"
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
    "name": "What Happens to a Quebec Lease When a Tenant Dies",
    "href": "https://leaseplain.com/blog/quebec-tenant-death-lease-rules"
  }
]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/quebec-tenant-death-lease-rules",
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
                <span>What Happens to a Quebec Lease When a Tenant Dies</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />Canada</span>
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
                What Happens to a Quebec Lease When a Tenant Dies?
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">Losing someone is hard enough without having to work out what to do with their apartment. In Quebec, a tenant's death does not end the lease. What happens next depends mainly on whether anyone else was living there. This guide explains the deadlines under the Civil Code of Québec and the rules described by the Tribunal administratif du logement (TAL), the tribunal that handles residential rental disputes in Quebec.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
  "<strong>The lease continues:</strong> a Quebec landlord cannot unilaterally end the lease because the tenant died or remove the tenant's belongings.",
  "<strong>Two months to stay:</strong> a person who lived with the deceased tenant can become the tenant by staying and notifying the landlord within two months of the death.",
  "<strong>If the tenant lived alone:</strong> the liquidator or an heir can end the lease with two months' notice, given within six months after the death.",
  "<strong>Rent still runs:</strong> rent remains payable until the lease ends, on a pro-rated basis for part of a month.",
  "<strong>Object quickly:</strong> the estate has the month in which it receives a landlord's non-renewal notice to apply to the TAL to object."
]} />
                <ContextCta variant="lease-check" province="QC" ctaId="blog_quebec_tenant_death_lease_rules_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction={"Civil Code of Québec and Tribunal administratif du logement guidance"} />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Does a Quebec Lease End When the Tenant Dies?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">No. According to the <a href="https://www.tal.gouv.qc.ca/en/being-a-lessee/death-of-a-lessee" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Tribunal administratif du logement</a>, the lease continues until the end of its term and may be renewed in the name of one or all of the heirs. The landlord cannot end it alone and cannot remove the belongings from the home on their own.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">The rest of the process depends on who lived in the home at the time of death. Quebec distinguishes between a <strong>co-lessee</strong>, who is a party to the lease, and an <strong>occupant</strong>, who lives there without being a party to the lease. Check the lease first to see who signed it.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">The person in charge of settling the estate is called the <strong>liquidator of the succession</strong>. If there is no liquidator, an heir can act in the situations described below.</p>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl mb-3">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr><th className="py-3 px-4">Situation</th><th className="py-3 px-4">What can happen</th><th className="py-3 px-4">Deadline</th></tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr><td className="py-3 px-4 font-medium">Someone lived with the tenant and wants to stay</td><td className="py-3 px-4">That person continues living there, notifies the landlord, and becomes the tenant</td><td className="py-3 px-4">Within two months after the death</td></tr>
                        <tr><td className="py-3 px-4 font-medium">Someone lived with the tenant but does not take over the lease</td><td className="py-3 px-4">The liquidator or an heir may give one month's notice to end the lease</td><td className="py-3 px-4">During the month after the two-month period expires</td></tr>
                        <tr><td className="py-3 px-4 font-medium">The tenant lived alone</td><td className="py-3 px-4">The liquidator or an heir may give two months' notice to end the lease</td><td className="py-3 px-4">Within six months after the death</td></tr>
                        <tr><td className="py-3 px-4 font-medium">The landlord sends a non-renewal notice</td><td className="py-3 px-4">The liquidator or an heir may apply to the TAL to object</td><td className="py-3 px-4">During the month the notice is received</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">If Someone Else Lived With the Tenant</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Under <a href="https://www.legisquebec.gouv.qc.ca/en/version/cs/ccq-1991?code=se:1938" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">article 1938 of the Civil Code of Québec</a>, a person living with the tenant at the time of death can keep occupying the home and becomes the tenant if they continue to occupy it and notify the landlord within two months after the death.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">The TAL says the landlord cannot object to that person becoming the tenant. The person is not, however, considered a new tenant under article 1950 of the Civil Code, so they cannot apply to the TAL to have their rent fixed on that basis.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">If the person does not use this right, the liquidator or, if there is none, an heir may end the lease with <strong>one month's notice</strong>. That notice must be given in the month following the end of the two-month period.</p>
                  <p className="text-slate-700 leading-relaxed mb-3"><strong>Low-rental housing is different.</strong> If the person who becomes the tenant no longer meets the regulatory requirements, they are not automatically entitled to renewal. The landlord may then end the lease with a three-month notice before the end of the lease. The tenant may object; otherwise, the tenant is deemed to have accepted it.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">A subtenant has fewer protections. Under article 1940, a sublessee is not entitled to maintain occupancy, and a sublease ends no later than the main lease. A sublessee does not have to vacate before receiving 10 days' notice from the sublessor or, failing that, from the main landlord.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">If the Tenant Lived Alone</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Under <a href="https://www.legisquebec.gouv.qc.ca/en/version/cs/ccq-1991?code=se:1939" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">article 1939</a>, the liquidator, or an heir if there is no liquidator, may end the lease early by giving the landlord <strong>two months' notice within six months after the death</strong>. The TAL publishes a model notice.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">The TAL calculates these periods in calendar months. For example, if the notice is sent and received on October 15, the lease ends on December 15.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">The lease can end sooner if the liquidator or heir and the landlord agree, or if the landlord re-leases the dwelling during the notice period. If you agree to an earlier date, get the agreement in writing.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">If no liquidator comes forward, the landlord still cannot end the lease or clear out the home unilaterally. If the rent is more than three weeks late, the landlord can apply to the TAL against the deceased tenant's succession to end the lease for non-payment. The application must be served at the dwelling by a bailiff. If the landlord obtains a decision, a bailiff must carry it out to remove the property.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Who Pays Rent After the Tenant Dies?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The liquidator or, if there is no liquidator, an heir must pay the rent until the lease is terminated. If the lease ends partway through a month, the amount is pro-rated.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">If part of the rent covers personal services, such as help with medication, dressing, or bathing, only the portion for services provided before the death is owed. This also applies to personal services provided by the landlord under a separate contract. Check the lease to see whether housing and personal care are listed separately.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Keep proof of every payment you make. Before stopping an automatic payment, confirm the date the lease actually ends.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can the Landlord Refuse to Renew the Lease?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Yes, under certain conditions. If the liquidator does not end the lease early or delays doing so, the landlord can send a notice of non-renewal. The landlord does not have to wait for the six-month period to expire, but must use this right at the first opportunity: when the lease would first be renewed after the tenant's death.</p>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl mb-3">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr><th className="py-3 px-4">Type of lease</th><th className="py-3 px-4">When the landlord must send the non-renewal notice</th></tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr><td className="py-3 px-4 font-medium">12 months or more</td><td className="py-3 px-4">Between 3 and 6 months before the end of the lease</td></tr>
                        <tr><td className="py-3 px-4 font-medium">Less than 12 months</td><td className="py-3 px-4">Between 1 and 2 months before the end of the lease</td></tr>
                        <tr><td className="py-3 px-4 font-medium">Indeterminate term</td><td className="py-3 px-4">Between 1 and 2 months before the proposed change</td></tr>
                        <tr><td className="py-3 px-4 font-medium">A room</td><td className="py-3 px-4">Between 10 and 20 days before the end of a fixed-term lease, or before the proposed change if the term is indeterminate</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-slate-700 leading-relaxed mb-3">The notice must be addressed to the liquidator in that capacity. If no liquidator has been identified, it is addressed to the liquidator of the deceased person's succession and served at the dwelling by a bailiff.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">If you want to challenge the notice, the liquidator or heir must apply to the TAL <strong>during the month in which the notice is received</strong>. Otherwise, the end of the lease is deemed accepted. Write down the date you received the notice and keep the envelope or delivery record.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags and Questions Before You Sign a Shared Lease</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">It's worth settling a few points before moving in with a partner, parent, or roommate:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
                    <li>Ask to be listed as a tenant if you want a direct contractual relationship with the landlord. The TAL notes that an occupant generally has no lease with the landlord.</li>
                    <li>Check for a solidarity clause. If joint tenants are solidarily responsible, any one of them can be sued for the full rent.</li>
                    <li>In a seniors' residence, check whether the rent includes personal services and how those costs are separated.</li>
                    <li>Question any lease clause that says the lease ends automatically when a tenant dies or lets the landlord dispose of belongings immediately.</li>
                    <li>Tell a trusted person where you keep your lease and rent receipts.</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mb-3">You can use <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain's free lease review</Link> to understand these clauses, or compare the general rules for <Link href="/blog/quebec-ending-your-lease" className="text-blue-600 hover:underline">ending a lease in Quebec</Link>.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist</h2>
                  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
                    <li>Find the lease and note everyone named as a tenant, the end date, and the rent.</li>
                    <li>Record the date of death and calendar the two-month and six-month dates.</li>
                    <li>Inform the landlord in a way that gives you proof of delivery.</li>
                    <li>If you lived there and want to stay, notify the landlord in writing within two months.</li>
                    <li>If the estate wants to end the lease, use the TAL model notice and keep a copy.</li>
                    <li>Photograph the home and make an inventory before removing belongings, and get written confirmation when you return the keys.</li>
                    <li>Continue paying the rent owed until the lease ends, and give the landlord a forwarding address.</li>
                    <li>Open mail addressed to the estate promptly, especially around renewal time.</li>
                    <li>Review your lease with <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain's free lease review</Link> before signing or if a dispute comes up.</li>
                  </ol>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Lawyer or Paralegal</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Consider speaking with a Quebec tenant lawyer, a notary familiar with successions, or legal aid if several people claim the right to stay, the landlord removes belongings, the estate and landlord disagree about rent, or you receive a non-renewal notice and need to object. A tenant lawyer or, where permitted, a licensed paralegal can also help you prepare for a Tribunal administratif du logement proceeding.</p>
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
                    <li><a href="https://www.tal.gouv.qc.ca/en/being-a-lessee/death-of-a-lessee" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Tribunal administratif du logement: Death of a lessee</a></li>
                    <li><a href="https://www.legisquebec.gouv.qc.ca/en/version/cs/ccq-1991?code=se:1938" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Légis Québec: Civil Code of Québec, article 1938</a></li>
                    <li><a href="https://www.legisquebec.gouv.qc.ca/en/version/cs/ccq-1991?code=se:1939" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Légis Québec: Civil Code of Québec, article 1939</a></li>
                    <li><a href="https://www.legisquebec.gouv.qc.ca/en/version/cs/ccq-1991?code=se:1940" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Légis Québec: Civil Code of Québec, article 1940</a></li>
                    <li><a href="https://www.tal.gouv.qc.ca/en/signing-a-lease/joint-tenancy" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Tribunal administratif du logement: Joint tenancy</a></li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of December 29, 2026. It is not legal advice.</p>
                </div>

                <ContextCta variant="lease-check" province="QC" ctaId="blog_quebec_tenant_death_lease_rules_before_faq" />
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
    "label": "Ending a Lease in Quebec",
    "href": "/blog/quebec-ending-your-lease"
  },
  {
    "label": "Quebec Lease Assignment & Subletting",
    "href": "/blog/quebec-lease-assignment-sublet"
  },
  {
    "label": "Move-Out Notice Calculator",
    "href": "/tools/move-out-notice-calculator"
  },
  {
    "label": "Renting in Quebec",
    "href": "/canada/quebec"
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
          <ReviewedBy path="/blog/quebec-tenant-death-lease-rules" />
        </main>
        <Footer />
      </div>
    </>
  );
}
