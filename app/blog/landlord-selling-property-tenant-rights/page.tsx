import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronRight, Tag, Calendar, Clock } from "lucide-react";
import ReviewedByline from "@/components/ReviewedByline";
import TableOfContents from "@/components/TableOfContents";
import ReadingProgress from "@/components/ReadingProgress";
import FAQAccordion from "@/components/FAQAccordion";
import ArticleSchema from "@/components/ArticleSchema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import KeyTakeaways from "@/components/KeyTakeaways";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";
import ToolsHubCard from "@/components/ToolsHubCard";

import ReviewedBy from "@/components/ReviewedBy";
export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Landlord Selling the House? Tenant Rights in Ontario, BC & Alberta (2026) | LeasePlain",
  description: "Selling doesn't end your tenancy by itself. A buyer can end it only with a specific notice: Ontario N12 (60 days), BC three-month notice, or Alberta's sale-based notice.",
  path: "/blog/landlord-selling-property-tenant-rights",
  image: "/blog/landlord-selling-property-tenant-rights/opengraph-image.png",
  type: "article",
  publishedTime: "2026-06-03T00:00:00Z",
  modifiedTime: "2026-12-14T00:00:00Z",
  keywords: [
    "landlord selling property tenant rights",
    "does lease survive sale Ontario",
    "N12 purchaser Ontario",
    "can landlord sell and evict tenant Canada",
  ],
});

const faqItems = [
  {
    q: "Do I have to move out if my landlord sells the house in Ontario?",
    a: "Not automatically. A sale doesn't end the tenancy. A buyer can only end it through an N12 notice, given by the landlord, if the buyer or an immediate family member (or caregiver) wants to move in, the complex has no more than three residential units, and there's an agreement of purchase and sale. Even then you don't have to leave on the termination date: the landlord must apply to the Landlord and Tenant Board, and only a Board order can evict you.",
  },
  {
    q: "What is a purchaser N12 in Ontario?",
    a: "It's the Landlord and Tenant Board's Form N12, used by a landlord to end a tenancy so a purchaser can move in. It needs a termination date at least 60 days after the notice and on the last day of a rental period, and the landlord must pay one month's rent or offer another acceptable unit by the termination date. The September 21, 2026 rule that waives compensation for 120 days' notice doesn't apply to purchaser notices.",
  },
  {
    q: "Can a new owner end my tenancy in British Columbia?",
    a: "Yes, if the sale's conditions have been satisfied and the purchaser asks the landlord in writing to end the tenancy because the purchaser or a close family member wants to occupy the unit. The landlord must generate a Three Month Notice to End Tenancy for Purchaser's Use (RTB-32P) through the RTB portal, and you have 21 days to dispute it. The purchaser or family member must then live there for at least 12 months.",
  },
  {
    q: "Can a new owner end my tenancy in Alberta?",
    a: "For a periodic tenancy, yes, once all the conditions of the sales agreement are satisfied or waived and the buyer asks the landlord in writing to give notice, if the buyer or a relative wants to move in — or, for a detached or semi-detached home or one condominium unit, regardless of whether the buyer occupies it. The usual notice applies: 3 months for monthly, 90 days for yearly, one week for weekly. A fixed term ends on its date and isn't shortened by a sale.",
  },
  {
    q: "What happens to my deposit when my landlord sells?",
    a: "In Alberta, a person who acquires a landlord's interest has the previous landlord's rights and obligations for your security deposit and must serve you a statement of the deposit and interest (Residential Tenancies Act, s. 47). In other provinces, keep your receipt and ask the new owner and the previous landlord to confirm the deposit in writing.",
  },
];

export default function LandlordSellingPropertyTenantRightsPage() {

  return (
    <>
      <ArticleSchema
        headline={"What Happens to Your Lease When Your Landlord Sells? Tenant Rights in Canada"}
        description={"A sale doesn't end a tenancy by itself in Ontario, BC or Alberta. A buyer can end it only with a specific notice if the buyer or a relative will move in (Ontario N12, BC three-month notice), or in Alberta for certain sales. Notice periods, compensation and tenant rights."}
        url="https://leaseplain.com/blog/landlord-selling-property-tenant-rights"
        datePublished="2026-06-03"
        dateModified="2026-12-14"
        keywords={[
          "landlord selling property tenant rights",
          "does lease survive sale Ontario",
          "N12 purchaser Ontario",
          "can landlord sell and evict tenant Canada",
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "Blog", href: "https://leaseplain.com/blog" },
          {
            name: "Landlord Selling Property — Tenant Rights",
            href: "https://leaseplain.com/blog/landlord-selling-property-tenant-rights",
          },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "speakable": {
            "@type": "SpeakableSpecification",
            "cssSelector": ["h1", ".speakable-summary"],
          },
          "url": "https://leaseplain.com/blog/landlord-selling-property-tenant-rights",
        }).replace(/</g, "<") }}
      />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <ReadingProgress />

        <main id="main-content">
          {/* Hero */}
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
                <Link href="/" className="hover:underline">Home</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <Link href="/blog" className="hover:underline">Blog</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Landlord Selling Property — Tenant Rights</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-slate-50 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-slate-200">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Canada
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  June 3, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  7 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                What Happens to Your Lease When Your Landlord Sells? Tenant Rights in Canada
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                No — a sale doesn&apos;t end your tenancy by itself. A buyer can end it only with a specific notice, and generally only if the buyer or a relative will move in: an N12 with at least 60 days&apos; notice in Ontario, a three-month notice in BC, or a sale-based notice for a periodic tenancy in Alberta.
              </p>
            </div>
          </section>

          {/* Body */}
          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 min-w-0 space-y-8">
                <KeyTakeaways items={[
                  "A sale <strong>doesn't end your tenancy by itself</strong>; nothing changes until you get a formal written notice.",
                  "<strong>Ontario:</strong> a purchaser N12 needs 60+ days' notice, complex of 3 units or fewer, a signed purchase agreement and one month's compensation from the landlord.",
                  "<strong>BC:</strong> a Three Month Notice (RTB-32P); the buyer must occupy for 12 months or may owe 12 months' rent.",
                  "<strong>Alberta:</strong> periodic tenancies only, with the usual notice (3 months for monthly), after sale conditions are met.",
                  "You don't have to move on the notice date in Ontario — only an <strong>LTB order</strong> can evict you.",
                ]} />
                <ContextCta variant="notice-check" ctaId="blog_landlord_selling_property_tenant_rights_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Ontario, British Columbia and Alberta residential tenancy law" />
                <TableOfContents />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Does your tenancy end when your landlord sells the property?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">No. In Ontario, BC and Alberta, a sale on its own is not a reason to end a tenancy. The official sources list sale-related grounds only where the <strong>buyer (or a family member) wants to move in</strong> — and, in Alberta, certain sales of a house or condominium unit — and each one requires a specific written notice. Until you receive one, nothing changes: same rent, same terms, and you still need to pay rent to whoever is now the landlord.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">In Alberta the statute is explicit that the &quot;landlord&quot; under the <em>Residential Tenancies Act</em> includes the owner&apos;s heirs, assigns and successors in title (s. 1(1)(f)), and a person who acquires a landlord&apos;s interest has the previous landlord&apos;s rights and obligations for your security deposit (s. 47).</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a buyer evict you in Ontario? (the purchaser N12)</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Only in a narrow case. A landlord can give an <strong>N12 notice</strong> on behalf of a purchaser if the purchaser, a member of the purchaser&apos;s immediate family, or a person who provides care services to them wants to move into the unit, the complex has <strong>no more than three residential units</strong>, and the landlord has entered into an <strong>agreement of purchase and sale</strong> (LTB N12 instructions). The notice must come from an individual landlord, not a corporation.</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3"><li><strong>Notice:</strong> the termination date must be at least <strong>60 days</strong> after the notice is given, and fall on the last day of a rental period (or the end of a fixed term).</li><li><strong>Compensation:</strong> the <em>landlord</em> must pay one month&apos;s rent, or offer another unit acceptable to you, on or before the termination date. Since September 21, 2026, a landlord who gives 120 days&apos; notice for their <em>own</em> use no longer has to pay — but the LTB says that change <strong>does not apply to purchaser notices</strong>.</li><li><strong>You don&apos;t have to leave on the termination date:</strong> the landlord must apply to the LTB (Form L2) within 30 days after that date, and a landlord can&apos;t recover possession without a Board order (s. 39). You can also end the tenancy earlier with at least 10 days&apos; written notice.</li><li><strong>Bad faith:</strong> if the LTB finds a notice was given in bad faith — including where the landlord or purchaser doesn&apos;t move in — it can order the landlord to pay the rent difference for up to a year, up to 12 months&apos; rent, and moving expenses. Fines for RTA offences can reach $100,000 for an individual and $500,000 for a corporation (Ontario.ca).</li></ul>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a buyer evict you in British Columbia?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Yes, in a narrow case. A landlord can end a tenancy if they&apos;ve reached an agreement to sell, <strong>all conditions of the sale have been satisfied</strong>, and the purchaser asks the landlord <strong>in writing</strong> to end it because the purchaser or a close family member (spouse, or parents or children of the purchaser or spouse) wants to occupy the unit. The landlord must generate a <strong>Three Month Notice to End Tenancy for Purchaser&apos;s Use (RTB-32P)</strong> through the RTB web portal; for notices generated on or after August 21, 2024 you have <strong>21 days</strong> to dispute it.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">After the tenancy ends, the purchaser or close family member must occupy the unit for at least <strong>12 months</strong>, beginning within a reasonable period after the effective date. If they don&apos;t, then unless there were extenuating circumstances, they must pay you 12 months&apos; rent (RTB Policy Guideline 50). RTB Policy Guideline 50 also describes compensation of one month&apos;s rent for a valid notice to end a tenancy for landlord&apos;s use (s. 51(1)).</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a buyer evict you in Alberta?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Yes — Alberta does allow it, but only for <strong>periodic</strong> tenancies. A fixed-term tenancy ends on its end date without notice, and the sale-based grounds Alberta.ca lists apply to periodic tenancies. For a periodic tenancy, Alberta.ca says a landlord may end it if the landlord agrees to sell the rental premises, <strong>all conditions of the sales agreement have been satisfied or waived</strong>, and the buyer or a relative of the buyer wants to move in. A buyer of a <strong>detached or semi-detached dwelling or one condominium unit</strong> can also have the tenancy ended after the same conditions are met, and in that case neither the buyer nor the buyer&apos;s relatives have to occupy it. Either way, the buyer must ask the landlord in writing to give you the notice.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">The notice must be in writing, include the address, the date the tenancy ends, the landlord&apos;s signature, and the landlord&apos;s reasons. The notice period depends on the tenancy: <strong>one week</strong> for weekly, <strong>3 months</strong> for monthly, and <strong>90 days</strong> before the last day of the tenancy year for yearly tenancies. A late notice pushes the end date back to the end of the next full period. You can challenge a notice through the Residential Tenancy Dispute Resolution Service (RTDRS) or in court.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What if the new owner plans to demolish, renovate or convert the building?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Different notices, longer notice periods and more compensation apply:</p>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 mb-3"><table className="w-full text-left text-sm border-collapse bg-white"><thead><tr className="bg-slate-50 border-b border-slate-200"><th className="px-4 py-2 font-bold text-slate-700">Province</th><th className="px-4 py-2 font-bold text-slate-700">Notice</th><th className="px-4 py-2 font-bold text-slate-700">Notice period</th><th className="px-4 py-2 font-bold text-slate-700">Compensation</th></tr></thead><tbody><tr className="border-b border-slate-100"><td className="px-4 py-2 align-top">Ontario</td><td className="px-4 py-2 align-top">N13 (demolition, repairs or renovations, conversion)</td><td className="px-4 py-2 align-top">At least 120 days</td><td className="px-4 py-2 align-top">Demolition or conversion: 3 months&apos; rent if the complex has 5 or more units; 1 month&apos;s rent (or another unit you accept) if fewer than 5. Renovations: the same amounts, reduced to the rent for the repair period if that is less, when you tell the landlord in writing you&apos;ll move back — plus a right of first refusal at no more than the rent you would otherwise have paid.</td></tr><tr className="border-b border-slate-100"><td className="px-4 py-2 align-top">British Columbia</td><td className="px-4 py-2 align-top">Four-month notice for demolition or conversion</td><td className="px-4 py-2 align-top">4 months</td><td className="px-4 py-2 align-top">One month&apos;s rent</td></tr><tr className="border-b border-slate-100"><td className="px-4 py-2 align-top">Alberta</td><td className="px-4 py-2 align-top">Notice for major renovations that require vacancy, or conversion to a condominium unit</td><td className="px-4 py-2 align-top">1 year</td><td className="px-4 py-2 align-top">None listed on Alberta.ca</td></tr></tbody></table></div>
                  <p className="text-slate-700 leading-relaxed mb-3">Sources for each row are listed below. A new owner can only use these notices if the statutory conditions are met — check the dates, the form and the compensation before you act.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What should you do when you learn your landlord is selling?</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3"><li><strong>Keep paying rent</strong> to your landlord until you get written instructions about a new payee, and keep records of every payment.</li><li><strong>Check any notice carefully:</strong> the form, the termination date, whether it gives enough notice for your province, and whether compensation is included.</li><li><strong>Be careful before agreeing to move out.</strong> A signed move-out agreement may make it harder to dispute a notice later — get independent advice first.</li><li><strong>Attend any hearing</strong> the LTB or RTB schedules, and bring evidence that the stated use isn&apos;t genuine.</li><li><strong>Ask for the deposit confirmation in writing</strong> from the new owner and the previous landlord. In Alberta the new owner must serve a statement of the deposit and interest owing to you (s. 47(2)).</li></ul>
                </div>

                <ContextCta variant="lawyer" ctaId="blog_landlord_selling_property_tenant_rights_before_faq" />
                {/* FAQ */}
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">
                    Frequently Asked Questions
                  </h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              {/* Sidebar */}
              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Received an N12 or eviction notice?</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Analyze your notice with LeasePlain to check for defects, missing compensation,
                    and wrong dates before you decide whether to dispute.
                  </p>
                  <Link
                    href="/tools/eviction-notice-checker"
                    className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center"
                  >
                    Eviction Notice Checker
                  </Link>
                </div>

                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "Eviction Notices Overview", href: "/tenant-rights/eviction-notices" },
                      { label: "N12 Eviction Ontario", href: "/blog/n12-eviction-ontario" },
                      { label: "Renoviction in Canada", href: "/blog/renoviction-canada-tenant-rights" },
                      { label: "Eviction Notice Checker", href: "/tools/eviction-notice-checker" },
                      { label: "Can my landlord evict me to move in a family member?", href: "/answers/can-my-landlord-evict-me-to-move-in-a-family-member-canada" },
                    ].map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className="text-sm text-blue-600 hover:underline flex items-center gap-1"
                        >
                          <ChevronRight className="w-3 h-3" aria-hidden="true" />
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <ToolsHubCard />
              </aside>
            </div>
          </section>
          <ReviewedBy path="/blog/landlord-selling-property-tenant-rights" />
        </main>

        <Footer />
      </div>
    </>
  );
}
