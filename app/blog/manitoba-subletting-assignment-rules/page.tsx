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
  "title": "Manitoba Subletting and Assignment Rules: Consent, Fees & Forms | LeasePlain",
  "description": "Need to leave a Manitoba rental early? Learn the difference between subletting and assigning, the $75 fee limit, required consent, and what to do if refused.",
  "path": "/blog/manitoba-subletting-assignment-rules",
  "ogDescription": "How to sublet or assign a Manitoba tenancy, when a landlord can refuse, the maximum consent fee, what happens to your security deposit, and how to respond to a refusal.",
  "type": "article",
  "publishedTime": "2026-12-31T00:00:00Z",
  "modifiedTime": "2026-12-31T00:00:00Z",
  "image": "/blog/manitoba-subletting-assignment-rules/opengraph-image.png",
  "keywords": [
    "manitoba subletting",
    "manitoba assignment of tenancy",
    "sublet apartment winnipeg",
    "residential tenancies branch form 3"
  ]
});

const faqItems = [
  {
    "q": "Can a Manitoba landlord refuse to let me sublet?",
    "a": "A landlord can refuse for a reasonable reason, but can't withhold consent unreasonably. If the refusal is unreasonable, the tenant may be able to give notice under section 90 of The Residential Tenancies Act."
  },
  {
    "q": "How much is a subletting or assignment fee in Manitoba?",
    "a": "A landlord may charge reasonable expenses of no more than $75 for consenting to an assignment or sublet."
  },
  {
    "q": "Am I responsible for my sub-tenant in Manitoba?",
    "a": "Yes. During a sublet, the original tenant remains liable to the landlord for breaches of the tenancy obligations. The sub-tenant is responsible to the original tenant."
  },
  {
    "q": "Can I sublet subsidized housing in Manitoba?",
    "a": "No. Section 42(2) says a tenant may not sublet or assign subsidized housing or a caretaker's or employee's unit."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Manitoba Subletting and Assignment Rules: Consent, Fees & Forms"}
        description={"Need to leave a Manitoba rental early? Learn the difference between subletting and assigning, the $75 fee limit, required consent, and what to do if refused."}
        url="https://leaseplain.com/blog/manitoba-subletting-assignment-rules"
        datePublished="2026-12-31"
        dateModified="2026-12-31"
        keywords={["manitoba subletting","manitoba assignment of tenancy","sublet apartment winnipeg"]}
      />
      <BreadcrumbSchema items={[{"name":"Home","href":"https://leaseplain.com"},{"name":"Blog","href":"https://leaseplain.com/blog"},{"name":"Manitoba Subletting and Assignment","href":"https://leaseplain.com/blog/manitoba-subletting-assignment-rules"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/manitoba-subletting-assignment-rules",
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
                <span>Manitoba Subletting and Assignment</span>
</nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />Canada</span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  December 31, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  6 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
Manitoba Subletting and Assignment Rules: Consent, Fees &amp; Forms
</h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">If you need to leave your Manitoba rental before the tenancy ends, subletting or assigning it may let you avoid breaking the lease without a plan. Manitoba's <a href="https://web2.gov.mb.ca/laws/statutes/ccsm/r119.php" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Residential Tenancies Act</a> sets different rules for each option. The choice affects who remains responsible for rent and damage and what happens to the security deposit.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={["<strong>Get written consent first:</strong> an assignment or sublet isn't valid without the landlord's written consent, and the landlord can't withhold consent unreasonably.","<strong>Choose the right transfer:</strong> assign if you won't return; sublet if you plan to move back in before your tenancy ends.","<strong>Fees are limited:</strong> a landlord's reasonable expenses for consenting can't exceed $75."]} />
                <ContextCta variant="lease-check" ctaId="blog_manitoba_subletting_assignment_rules_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction={"The Residential Tenancies Act (Manitoba), sections 41–50 and 90"} />
                <TableOfContents />

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Subletting vs. Assigning a Manitoba Tenancy</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Under section 42 of the Act:</p>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Assignment:</strong> you don't intend to return, and you give up all of your interest in the rental unit to another person.</li>
  <li><strong>Subletting:</strong> you intend to return, and another person occupies the unit until a specified date before your own term ends.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">With a valid assignment, the new tenant is liable to the landlord for breaches relating to the period after the assignment. You remain liable for breaches relating to the period before it. With a sublet, you remain responsible to the landlord during the sublet, while the sub-tenant is responsible to you.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Which Units Can't Be Sublet or Assigned?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">The Act says a tenant may not sublet or assign <strong>subsidized housing</strong> or a <strong>caretaker's or employee's unit</strong>. It also contains special restrictions for certain life leases, tenancies that include tenant services, and occupancy rights under The Condominium Act. If your housing falls into one of these categories, talk to your landlord or the Residential Tenancies Branch before advertising the unit.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Get Your Landlord's Consent</h2>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Read your tenancy agreement.</strong> Check the end date, rent, utilities, pet rules, and any clauses about transfers.</li>
  <li><strong>Tell your landlord your plans.</strong> The <a href="https://www.gov.mb.ca/cca/rtb/ot/gbook/s2tenagree_assign-sublet1.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Residential Tenancies Branch policy</a> suggests speaking with the landlord first, because the landlord may have a waiting list of potential tenants.</li>
  <li><strong>Find a replacement.</strong> You're responsible for finding someone. The Branch says the tenant arranges and pays for advertising.</li>
  <li><strong>Provide the prospective tenant's application and references.</strong> The Branch considers it reasonable for a landlord to take up to five business days to check references, and it may take longer if references are outside Manitoba.</li>
  <li><strong>Sign the required forms.</strong> The landlord's consent must be in writing, on the prescribed form, and signed by the landlord. The Branch's form is <strong>Form 3, Assignment or Subletting of Tenancy Agreement</strong>.</li>
  <li><strong>Wait until consent is confirmed.</strong> If consent depends on reference checks, make sure that condition has been cleared before you commit to other housing.</li>
  </ol>
  <p className="text-slate-700 leading-relaxed mb-3">The assignment or subletting agreement must also use the prescribed form and be signed by you and the incoming tenant or sub-tenant. If you have a written tenancy agreement, a copy must be attached.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">How Much Can a Landlord Charge?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Section 43(2) prohibits a landlord from requesting or receiving anything for consent other than prescribed expenses. Under <a href="https://web2.gov.mb.ca/laws/regs/current/_reg.php?reg=71/2010" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">section 18 of the Residential Tenancies Regulation</a>, a landlord's reasonable expenses for consenting to an assignment or sublet <strong>must not be more than $75</strong>. Ask for a receipt.</p>
  <p className="text-slate-700 leading-relaxed mb-3">You also can't charge an incoming tenant a separate fee for giving up the unit. Section 47 generally bars payments for the assignment or sublet itself, other than reimbursement for rent, tenant services charges, or other charges payable by a tenant under the Act.</p>
  <p className="text-slate-700 leading-relaxed mb-3">For a sublet, the <a href="https://www.gov.mb.ca/cca/rtb/resource_list/subletting.pdf" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Residential Tenancies Branch fact sheet</a> says the original tenant must charge the sub-tenant the same rent that they paid.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Happens to the Security Deposit?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">According to the Branch's fact sheet:</p>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Assignment:</strong> the landlord takes a new security deposit from the new tenant. The original tenant's deposit isn't transferred. The landlord completes an outgoing condition report with the departing tenant and an incoming condition report with the new tenant.</li>
  <li><strong>Sublet:</strong> the landlord keeps the security deposit in the original tenant's name.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">Take dated photos during either handover. If you owe rent or have other unmet obligations, the Branch says the landlord may allow the transfer, end the tenancy, or hold an existing guarantor responsible. You remain responsible for rent outstanding on the date the transfer takes effect.</p>
  <p className="text-slate-700 leading-relaxed mb-3">If you have a guarantor and request a sublet, the landlord must promptly notify the guarantor. Under section 28.9, the guarantor has no obligations under the existing guarantee during the sublet unless they sign a separate written guarantee specific to that sublet.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What If the Landlord Refuses?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">A landlord may have a good reason to refuse, such as a prospective tenant's rental history or references. If you think the refusal is unreasonable, ask for the reason in writing and contact the Residential Tenancies Branch.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Under <strong>section 90</strong>, if the landlord unreasonably withholds consent, you may give a notice of termination. The notice must be <strong>at least one rental payment period</strong> and take effect on the <strong>last day of a rental payment period</strong>. The Branch can decide whether the refusal was reasonable and if and when the tenancy will end, but it won't order the landlord to accept an applicant.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Don't assume a refusal automatically ends your lease. If you're unsure about the timing, get advice before sending the notice.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">If a Sub-Tenant Doesn't Leave</h2>
  <p className="text-slate-700 leading-relaxed mb-3">A sublet ends on the date agreed by the tenant and sub-tenant. If the sub-tenant stays for <strong>60 days after the sublet ends</strong> and neither you nor the landlord takes positive steps to regain possession, section 50 treats the situation as an assignment to the sub-tenant. Act promptly if a sub-tenant overstays, and contact the Residential Tenancies Branch for help.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags Before You Sign</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>You're taking over a unit and the landlord hasn't signed a consent. An unauthorized transfer doesn't give the occupant a tenancy agreement with the landlord, although a landlord can later indicate acceptance.</li>
  <li>You haven't received a copy of the original tenancy agreement.</li>
  <li>Someone asks you to pay a "finder's fee" or key money to take over the lease.</li>
  <li>The landlord asks for more than $75 just to consent.</li>
  <li>A temporary sublet has no written end date.</li>
  <li>The document says "sublet," but everyone expects the original tenant to leave permanently.</li>
  </ul>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist for the Handover</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Keep signed copies of the consent, transfer agreement, and original lease.</li>
  <li>Record the exact start date and, for a sublet, the end date.</li>
  <li>Settle outstanding rent and get a deposit receipt.</li>
  <li>Complete a condition report and take photos.</li>
  <li>Record which keys were handed over and arrange utility transfers.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">You can <Link href="/upload" className="text-blue-600 hover:underline">upload your lease to LeasePlain for a free review</Link>, or use the <Link href="/tools/lease-break-calculator" className="text-blue-600 hover:underline">lease break calculator</Link> to compare your options.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Lawyer or Licensed Paralegal</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Consider consulting a tenant lawyer or licensed paralegal if your landlord refuses consent and you want to end a fixed-term lease, if a sub-tenant won't move out, if your former landlord holds you responsible after an assignment, or if a guarantor dispute arises. The Residential Tenancies Branch can also help tenants and landlords resolve these disputes.</p>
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
<li><a href="https://web2.gov.mb.ca/laws/statutes/ccsm/r119.php" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Manitoba Laws: The Residential Tenancies Act, C.C.S.M. c. R119</a></li>
<li><a href="https://web2.gov.mb.ca/laws/regs/current/_reg.php?reg=71/2010" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Manitoba Laws: Residential Tenancies Regulation, M.R. 71/2010</a></li>
<li><a href="https://www.gov.mb.ca/cca/rtb/resource_list/subletting.pdf" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Manitoba Residential Tenancies Branch: Subletting and Assignment fact sheet</a></li>
<li><a href="https://www.gov.mb.ca/cca/rtb/ot/gbook/s2tenagree_assign-sublet1.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Manitoba Residential Tenancies Branch: Assignment and Subletting policy</a></li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of December 31, 2026. It is not legal advice.</p>
</div>

                <ContextCta variant="lease-check" ctaId="blog_manitoba_subletting_assignment_rules_before_faq" />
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
                    { [{"label":"Renting in Manitoba","href":"/canada/manitoba"},{"label":"Manitoba Notice to End Tenancy","href":"/blog/manitoba-notice-to-end-tenancy"},{"label":"Manitoba Security Deposit Rules","href":"/blog/manitoba-security-deposit-rules"},{"label":"Lease Break Calculator","href":"/tools/lease-break-calculator"}] .map((l) => (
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
          <ReviewedBy path="/blog/manitoba-subletting-assignment-rules" />
        </main>
        <Footer />
      </div>
    </>
  );
}
