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
  "title": "BC Landlord Foreclosure: What Happens to Tenants? | LeasePlain",
  "description": "If your BC landlord's property goes into foreclosure, learn whether you still pay rent, how to respond to court papers, and how to protect your deposit.",
  "path": "/blog/bc-landlord-foreclosure-tenant-rights",
  "ogDescription": "What BC renters should do if the landlord can't pay the mortgage: court petitions, response deadlines, rent payments, deposits, and moving out.",
  "type": "article",
  "publishedTime": "2027-01-01T00:00:00Z",
  "modifiedTime": "2027-01-01T00:00:00Z",
  "image": "/blog/bc-landlord-foreclosure-tenant-rights/opengraph-image.png",
  "keywords": [
    "bc landlord foreclosure",
    "tenant rights foreclosure bc",
    "petition for foreclosure tenant british columbia",
    "bc rental foreclosure security deposit"
  ]
});

const faqItems = [
  {
    "q": "Do I have to keep paying rent if my BC landlord is in foreclosure?",
    "a": "Yes. The Province of British Columbia says tenants remain responsible for paying rent during foreclosure and must follow court orders."
  },
  {
    "q": "Can a foreclosure order be enforced against a tenant who wasn't part of the case?",
    "a": "Section 94 of the Residential Tenancy Act says a foreclosure order affecting possession of a rental unit isn't enforceable against a tenant unless that tenant was a party to the proceeding."
  },
  {
    "q": "How long do I have to respond to a BC foreclosure petition?",
    "a": "If you were served in Canada and want to file a response to the petition, Rule 16-1 generally gives you 21 days after service. Different periods apply if you were served outside Canada."
  },
  {
    "q": "Is a new owner responsible for my BC security deposit?",
    "a": "Section 93 of the Residential Tenancy Act says the landlord's obligations regarding security deposits and pet damage deposits run with the land. The Residential Tenancy Branch says a new landlord retains these obligations."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
 headline={"BC Landlord Foreclosure: What Happens to Tenants?"}
 description={"If your BC landlord's property goes into foreclosure, learn whether you still pay rent, how to respond to court papers, and how to protect your deposit."}
 url="https://leaseplain.com/blog/bc-landlord-foreclosure-tenant-rights"
 datePublished="2027-01-01"
 dateModified="2027-01-01"
 keywords={["bc landlord foreclosure", "tenant rights foreclosure bc", "petition for foreclosure tenant british columbia"]}
 />
      <BreadcrumbSchema items={[{"name":"Home","href":"https://leaseplain.com"},{"name":"Blog","href":"https://leaseplain.com/blog"},{"name":"BC Landlord Foreclosure","href":"https://leaseplain.com/blog/bc-landlord-foreclosure-tenant-rights"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/bc-landlord-foreclosure-tenant-rights",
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
                <span>BC Landlord Foreclosure</span>
</nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />Canada</span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  January 1, 2027
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  9 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
BC Landlord Foreclosure: What Happens to Tenants?
</h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">Foreclosure is a court process that can start when a landlord can't pay the mortgage on a rental home. If your British Columbia landlord faces foreclosure, the province says you are still responsible for paying rent and for following court orders. Don't ignore court papers: they come with deadlines, and under the <a href="https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/02078_01" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Residential Tenancy Act</a>, a foreclosure order affecting your unit is enforceable against you only if you were a party to the proceeding.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={["<strong>Keep paying rent:</strong> foreclosure doesn't pause your rent obligations.", "<strong>Read every court document:</strong> if you want to respond to a petition served in Canada, the usual response period is 21 days after service.", "<strong>Document your deposit:</strong> deposit obligations pass with the property when the landlord changes."]} />
                <ContextCta variant="lease-check" ctaId="blog_bc_landlord_foreclosure_tenant_rights_after_takeaways" />
                <ReviewedByline updated="January 2027" jurisdiction={"Residential Tenancy Act (British Columbia) and Supreme Court Civil Rules"} />
                <TableOfContents />

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Foreclosure Means for a BC Tenancy</h2>
  <p className="text-slate-700 leading-relaxed mb-3">According to the <a href="https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/ending-a-tenancy/special-circumstances" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Province of British Columbia</a>, foreclosure happens when a landlord cannot pay the mortgage and the bank or another lender wants to take over ownership. The province explains that the contract between the landlord and the mortgage issuer takes precedence over the tenancy agreement, and that the landlord must follow the court's instructions.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Because a foreclosure can affect your home, treat any notice about the landlord's mortgage as a reason to gather your documents and ask questions early.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a Court Order Force You to Leave?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Section 94 of the <a href="https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/02078_01" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Residential Tenancy Act</a> says that a court order in a foreclosure, estate, matrimonial dispute, or another proceeding affecting possession of a rental unit is not enforceable against a tenant <strong>unless the tenant was a party to the proceeding</strong>.</p>
  <p className="text-slate-700 leading-relaxed mb-3">In the Supreme Court of British Columbia, foreclosure starts with a petition under <a href="https://www.bclaws.gov.bc.ca/civix/document/id/loo84/loo84/168_2009_03" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Rule 21-7 of the Supreme Court Civil Rules</a>. Anyone whose interest is sought to be extinguished, and anyone against whom relief is sought, must be made a respondent. The court can set a period for the owner or others to redeem the property, order a sale, confirm a sale, or grant a final order of foreclosure.</p>
  <p className="text-slate-700 leading-relaxed mb-3">The province says tenants may be served with a petition for foreclosure. If an <strong>Order for the Conduct of Sale</strong> is issued, the tenant will have to move out by the possession date stated in the order. Follow any court order that applies to you, and get legal advice promptly if you don't understand what it requires.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What to Do When You Receive a Foreclosure Petition</h2>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
    <li><strong>Record the date you received it.</strong> Keep the envelope, every page, and any affidavits.</li>
    <li><strong>Check the petition.</strong> Note the court registry, file number, the lender's lawyer or contact, and what orders are being requested. Check whether it asks for possession of the property.</li>
    <li><strong>Decide whether to respond.</strong> If you want to take a position on the request, get advice right away.</li>
    <li><strong>Make sure the court can reach you.</strong> Provide current contact information.</li>
    <li><strong>Keep copies of everything you send.</strong></li>
  </ol>
  <p className="text-slate-700 leading-relaxed mb-3">Under <a href="https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/168_2009_02" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Rule 16-1</a>, a person served with a petition who wants notice of the hearing time and date must file a response to the petition and supporting affidavits and serve them. If you were served anywhere in Canada, the period is <strong>21 days after service</strong>; in the United States it is 35 days, and elsewhere 49 days. The response uses Form 67.</p>
  <p className="text-slate-700 leading-relaxed mb-3">The court's <a href="https://www2.gov.bc.ca/assets/gov/law-crime-and-justice/courthouse-services/court-files-records/court-forms/supreme-civil/125.pdf" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Form 125 informational notice</a> explains that the court may make orders about distributing sale proceeds. To be informed of those orders, you must make the court and the petitioner aware of your contact information, either by filing a response or by notifying the petitioner in writing. If you want to take a position on the relief sought, Form 125 says you must file and serve a response and supporting affidavit within the court rules' timelines.</p>
  <p className="text-slate-700 leading-relaxed mb-3">If your landlord won't tell you what's happening, the province suggests doing a <strong>land title search</strong> to look for information about the legal action.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Do You Still Have to Pay Rent?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Yes. The <a href="https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/ending-a-tenancy/special-circumstances" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">province's foreclosure guidance</a> says the tenant is still responsible for paying rent during foreclosure. Stopping rent because your landlord has mortgage problems can create a separate dispute about your own tenancy.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Keep a clear record of each payment, including the date, amount, and recipient. If someone new asks you to send rent to a different person, ask for written instructions and documents showing that person's authority, such as a court order. If two people are asking you for the same rent, don't pay twice without getting advice from the Residential Tenancy Branch or a lawyer.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Happens to Your Security Deposit?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Under section 93 of the Residential Tenancy Act, a landlord's obligations regarding a <strong>security deposit or pet damage deposit</strong> run with the land. The <a href="https://www2.gov.bc.ca/assets/gov/housing-and-tenancy/residential-tenancies/policy-guidelines/gl17.pdf" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Residential Tenancy Branch's Policy Guideline 17</a> explains that if the landlord changes, the new landlord retains these obligations.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Keep your deposit receipt and condition inspection reports. Give a new landlord or property manager a copy of your lease and deposit records only after confirming who they are.</p>
  <p className="text-slate-700 leading-relaxed mb-3">When your tenancy ends, give the landlord your forwarding address in writing. Section 38 generally requires the landlord, within <strong>15 days after the later of</strong> the end of the tenancy and receipt of your written forwarding address, to return the deposit with interest or apply for dispute resolution to claim against it. Some exceptions apply, including a written agreement to retain part of the deposit. Under section 39, if you don't provide a written forwarding address within <strong>one year</strong> after the tenancy ends, the landlord may keep the deposits.</p>
  <p className="text-slate-700 leading-relaxed mb-3">If the previous landlord has become difficult to reach, the Residential Tenancy Branch can explain the dispute resolution process for deposits.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist If You Learn of a Foreclosure</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
    <li>Find your lease, deposit receipts, and condition inspection reports.</li>
    <li>Save a timeline of every conversation with the landlord, lender, and property manager.</li>
    <li>Continue paying rent and keep proof of payment.</li>
    <li>Calendar any court response deadline and possession date.</li>
    <li>Contact the Residential Tenancy Branch about rent or deposit questions, and a lawyer about the court case.</li>
    <li>If you must move, take dated photos, return keys, and give your written forwarding address to each relevant landlord.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">You can review your agreement with LeasePlain's <Link href="/upload" className="text-blue-600 hover:underline">free lease review</Link> or estimate your deposit using the <Link href="/tools/deposit-calculator" className="text-blue-600 hover:underline">security deposit calculator</Link>.</p>
</div>
<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags Before Signing a New Lease</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
    <li>The person renting the unit won't give their full name or explain their connection to the property. Ask who the owner is and, if you're concerned, consider a land title search.</li>
    <li>The lease says the landlord can end your tenancy immediately and keep your deposit if the property is sold or foreclosed. Ask about this before signing.</li>
    <li>You're asked to pay several months of rent in advance or to pay cash without a receipt.</li>
    <li>You aren't given a receipt for your security or pet damage deposit.</li>
    <li>The unit is advertised while the landlord or another person is already dealing with a court sale, and they avoid answering your questions.</li>
  </ul>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Lawyer or Licensed Paralegal</h2>
  <p className="text-slate-700 leading-relaxed mb-3">The foreclosure itself is a Supreme Court proceeding. Speak with a tenant lawyer promptly if you've been served with a petition, a court order sets a possession date, you weren't made a party but are being told to leave, or different people are demanding your rent. A tenant lawyer or licensed paralegal may also be able to help with a dispute about your deposit before the Residential Tenancy Branch.</p>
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
<li><a href="https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/ending-a-tenancy/special-circumstances" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Province of British Columbia: Special circumstances to end a tenancy</a></li>
<li><a href="https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/02078_01" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">BC Laws: Residential Tenancy Act, SBC 2002, c. 78</a></li>
<li><a href="https://www.bclaws.gov.bc.ca/civix/document/id/loo84/loo84/168_2009_03" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">BC Laws: Supreme Court Civil Rules, Rule 21-7 (Foreclosure and cancellation)</a></li>
<li><a href="https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/168_2009_02" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">BC Laws: Supreme Court Civil Rules, Rule 16-1 (Petitions)</a></li>
<li><a href="https://www2.gov.bc.ca/assets/gov/law-crime-and-justice/courthouse-services/court-files-records/court-forms/supreme-civil/125.pdf" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Supreme Court of British Columbia: Form 125, Informational Notice for Foreclosure Proceedings</a></li>
<li><a href="https://www2.gov.bc.ca/assets/gov/housing-and-tenancy/residential-tenancies/policy-guidelines/gl17.pdf" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">BC Residential Tenancy Branch: Policy Guideline 17, Security Deposits and Set Off</a></li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of January 1, 2027. It is not legal advice.</p>
</div>

<ContextCta variant="lease-check" ctaId="blog_bc_landlord_foreclosure_tenant_rights_before_faq" />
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
                    { [{"label": "Renting in British Columbia", "href": "/canada/british-columbia"}, {"label": "Landlord Selling? Tenant Rights", "href": "/blog/landlord-selling-property-tenant-rights"}, {"label": "BC Security Deposit Rules", "href": "/blog/bc-security-deposit-rules"}, {"label": "Security Deposit Calculator", "href": "/tools/deposit-calculator"}].map((l) => (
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
          <ReviewedBy path="/blog/bc-landlord-foreclosure-tenant-rights" />
        </main>
        <Footer />
      </div>
    </>
  );
}
