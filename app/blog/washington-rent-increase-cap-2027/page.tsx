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
  title: "Washington Rent Increase Cap 2027: The 10% Limit & Notice | LeasePlain",
  description:
    "Washington's 2027 rent increase cap is 10%. No increase in the first 12 months, 90 days' written notice, exemptions, and tenant remedies.",
  path: "/blog/washington-rent-increase-cap-2027",
  ogDescription:
    "Washington's 2027 rent increase cap is 10%. How the limit works, the 90-day notice and required notice form, which tenancies are exempt, and what to do about an increase above the cap.",
  type: "article",
  publishedTime: "2026-12-28T00:00:00Z",
  modifiedTime: "2026-12-28T00:00:00Z",
  image: "/blog/washington-rent-increase-cap-2027/opengraph-image.png",
  keywords: [
    "washington rent increase cap 2027",
    "washington rent cap 10%",
    "rcw 59.18.700 rent increase",
    "washington rent increase notice 90 days",
    "hb 1217 rent stabilization",
  ],
});

const faqItems = [
  {
    q: "What is Washington's rent increase cap for 2027?",
    a: "The Washington State Department of Commerce says the maximum annual rent increase percentage allowed for properties subject to the Residential Landlord-Tenant Act (RCW 59.18), unless specifically exempted, is 10% between January 1, 2027 and December 31, 2027. For 2026 it was 9.683%.",
  },
  {
    q: "Can my Washington landlord raise my rent in the first year?",
    a: "No, unless an exemption applies. RCW 59.18.700 says a landlord may not increase the rent for any type of tenancy during the first 12 months after the tenancy begins.",
  },
  {
    q: "How much notice must a landlord give before raising rent in Washington?",
    a: "Generally at least 90 days' prior written notice, and the increase may not take effect before the end of the rental agreement term (RCW 59.18.140). For a subsidized tenancy where rent is based on the tenant's income or household circumstances, the minimum is 30 days.",
  },
  {
    q: "Which rentals are exempt from Washington's rent cap?",
    a: "RCW 59.18.710 lists exemptions including units whose first certificate of occupancy was issued 12 or fewer years before the notice of increase; certain units owned by public housing authorities, public development authorities, or nonprofits with regulated rents; certain low-income housing tax credit developments; units where the tenant shares a kitchen or bathroom with the owner who lives there; certain single-family owner-occupied residences; and certain owner-occupied duplexes, triplexes, and fourplexes. A landlord claiming an exemption must include supporting facts in the notice.",
  },
  {
    q: "What can I do if my rent increase is above the cap?",
    a: "Under RCW 59.18.700, if an increase is above the limit and not authorized by an exemption, the tenant must offer the landlord an opportunity to cure by giving a written demand to reduce the increase to a compliant amount. The tenant may also terminate the rental agreement before the increase takes effect by giving written notice at least 20 days before terminating, and owes rent for the full month in which they vacate. A tenant or the attorney general may also bring a court action, and the court must award excess rent paid, up to three months of unlawful rent, fees, or costs, and reasonable attorneys' fees and costs.",
  },
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Washington Rent Increase Cap 2027: The 10% Limit, Notice & Exemptions"}
        description={
          "Washington's 2027 rent increase cap is 10%. No increase in the first 12 months, 90 days' written notice, exemptions, and tenant remedies."
        }
        url="https://leaseplain.com/blog/washington-rent-increase-cap-2027"
        datePublished="2026-12-28"
        dateModified="2026-12-28"
        keywords={[
          "washington rent increase cap 2027",
          "washington rent cap 10%",
          "rcw 59.18.700 rent increase",
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "Blog", href: "https://leaseplain.com/blog" },
          { name: "Washington Rent Increase Cap 2027", href: "https://leaseplain.com/blog/washington-rent-increase-cap-2027" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/washington-rent-increase-cap-2027",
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
                <span>Washington Rent Increase Cap 2027</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  United States
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  December 28, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  7 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Washington Rent Increase Cap 2027: The 10% Limit, Notice &amp; Exemptions
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Starting January 1, 2027, most Washington renters are protected by a 10% maximum annual rent
                increase, up from 9.683% in 2026. If you rent in Seattle, Tacoma, Spokane, or anywhere else in the
                state, here&apos;s how the cap works, the notice your landlord must give, which tenancies are
                exempt, and what to do if an increase looks too high.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways
                  items={[
                    "<strong>2027 cap: 10%</strong> for increases between January 1 and December 31, 2027 (Washington Department of Commerce). The 2026 cap was 9.683%.",
                    "<strong>No increase in the first 12 months</strong> after the tenancy begins, unless an exemption applies (RCW 59.18.700).",
                    "<strong>At least 90 days&apos; written notice</strong> is generally required, and the increase can&apos;t take effect before the end of the rental agreement term (RCW 59.18.140).",
                    "<strong>Required notice form:</strong> landlords must use a notice substantially the same as the form in RCW 59.18.720, and must include supporting facts for any claimed exemption.",
                    "<strong>Remedies:</strong> a written demand to cure, an option to end the tenancy early, and court remedies including excess rent and attorneys&apos; fees.",
                  ]}
                />
                <ContextCta variant="rent-increase" ctaId="blog_washington_rent_cap_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Washington RCW 59.18 and Department of Commerce rent cap publications" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Washington&apos;s Rent Increase Limit for 2027</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    Under RCW 59.18.700, unless an exemption under RCW 59.18.710 applies, a landlord may not
                    increase the rent for any type of tenancy — month-to-month or for a term — during the first 12
                    months after the tenancy begins, and during any 12-month period of the tenancy in an amount
                    greater than seven percent plus the consumer price index, or 10 percent, whichever is less.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    The Department of Commerce calculates and publishes the maximum each year, using the June
                    12-month percent change in the CPI-U for the Seattle area. Commerce lists:
                  </p>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4">Period</th>
                          <th className="py-3 px-4">Maximum annual rent increase (Commerce)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-3 px-4 font-medium">January 1 – December 31, 2026</td>
                          <td className="py-3 px-4">9.683%</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">January 1 – December 31, 2027</td>
                          <td className="py-3 px-4">10%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    For 2027, Commerce shows that 7% plus the CPI change came to about 11.53%, which is above the
                    10% ceiling, so the maximum is 10%. The statute does not stop a landlord from adjusting rent by
                    any amount after a tenant vacates and the tenancy ends. The required notice form also explains
                    that &quot;rent&quot; includes all recurring and periodic charges identified in the rental
                    agreement for the use and occupancy of the unit.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Notice: 90 Days, in the Required Form</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>
                      <strong>90 days:</strong> except for subsidized tenancies, a landlord must give at least 90
                      days&apos; prior written notice of a rent increase, and the increase may not become effective
                      before the term of the rental agreement ends (RCW 59.18.140(3)(a)).
                    </li>
                    <li>
                      <strong>30 days for some subsidized tenancies:</strong> where rent is based on the
                      tenant&apos;s income or circumstances specific to the subsidized household, the minimum is 30
                      days (RCW 59.18.140(3)(b)).
                    </li>
                    <li>
                      <strong>Prescribed form:</strong> RCW 59.18.720 requires the notice to be substantially the
                      same as the statutory form, which tells tenants about the limit and any exemption claimed.
                    </li>
                    <li>
                      <strong>Exemptions must be explained:</strong> if a landlord increases rent above the limit
                      under an exemption, the notice must include facts supporting the claimed exemption
                      (RCW 59.18.700(2)).
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Which Tenancies Are Exempt?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    RCW 59.18.710 says rent increases are not limited by RCW 59.18.700 for certain tenancies,
                    including:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>A unit whose first certificate of occupancy was issued 12 or fewer years before the date of the notice of the rent increase</li>
                    <li>Units owned by a public housing authority or public development authority, and certain nonprofit-owned units where maximum rents are regulated by other laws or affordable housing program requirements</li>
                    <li>Certain qualified low-income housing developments, including those with federal low-income housing tax credits and an enforceable regulatory agreement with the Washington State Housing Finance Commission</li>
                    <li>A unit where the tenant shares a bathroom or kitchen with the owner who maintains a principal residence at the property</li>
                    <li>A single-family owner-occupied residence, including one where the owner-occupant rents no more than two units or bedrooms, such as an accessory dwelling unit</li>
                    <li>A duplex, triplex, or fourplex where the owner occupied one of the units as their principal residence at the beginning of the tenancy and continues to live there</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    The owner-occupied exemptions apply only where the owner is not a real estate investment trust,
                    a corporation, or an LLC in which at least one member is a corporation. An exemption from the
                    cap doesn&apos;t remove the notice requirements, so check the notice carefully.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Month-to-Month vs. Fixed-Term Rent</h2>
                  <p className="text-slate-700 leading-relaxed">
                    RCW 59.18.700(4) requires parity between lease types: for leases a landlord offers for a
                    specific unit, the landlord may not charge a tenant more than a five percent difference in rent
                    depending on the type of lease or rental agreement offered, and that difference may not cause
                    the rent to exceed the rent increase limit. If you&apos;re offered a renewal with a much higher
                    month-to-month price than a fixed term, ask how it fits this rule.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Check a Rent Increase Notice</h2>
                  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>Find the effective date and confirm you received at least 90 days&apos; written notice (or 30 days for an income-based subsidized tenancy).</li>
                    <li>Check whether you&apos;ve lived there less than 12 months. If so, and no exemption applies, rent can&apos;t be increased.</li>
                    <li>Calculate the percentage increase, including recurring fees, and compare it with the cap for the year the increase takes effect.</li>
                    <li>If the notice claims an exemption, check that it states supporting facts and matches one of the exemptions in RCW 59.18.710.</li>
                    <li>Confirm the notice uses the required form and that the increase doesn&apos;t start before your lease term ends.</li>
                    <li>
                      Upload your lease and notice to{" "}
                      <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain&apos;s free lease review</Link>{" "}
                      to see the rent, renewal, and fee terms explained in plain English.
                    </li>
                  </ol>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">If the Increase Is Above the Limit</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    Under RCW 59.18.700(3), if a landlord increases rent above the allowed amount and no exemption
                    authorizes it, the tenant must offer the landlord an opportunity to cure by providing a written
                    demand to reduce the increase to an amount that complies with the limit. In addition to other
                    remedies, the tenant may terminate the rental agreement at any time before the increase takes
                    effect by giving written notice at least 20 days before terminating. The tenant owes rent for
                    the full month in which they vacate, and the landlord may not charge fines or fees for
                    terminating this way.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    A tenant or the attorney general may bring a court action. If the court finds a violation, it
                    must award the tenant damages in the amount of any excess rent, fees, or other costs paid; up to
                    three months of any unlawful rent, fees, or other costs charged; and reasonable attorneys&apos;
                    fees and costs. A landlord also may not report the tenant to a tenant screening service for
                    failing to pay the portion of rent that was unlawfully increased.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Attorney</h2>
                  <p className="text-slate-700 leading-relaxed">
                    Consider speaking with a tenant-rights attorney or legal aid if your landlord won&apos;t correct
                    an increase above the cap, claims an exemption you think doesn&apos;t apply, raises rent during
                    your first 12 months, or gives short notice. Because the statute provides for attorneys&apos;
                    fees, legal advice may be worthwhile. Find help through our{" "}
                    <Link href="/tenant-lawyer" className="text-blue-600 hover:underline">tenant lawyer directory</Link>.
                    This guide is general information, not legal advice.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    U.S. Tenant-Rights Attorneys: Reach Renters Checking Rent Increases
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Renters use LeasePlain to review leases and rent increase notices before deciding what to do.
                    Claim a free verified listing to connect with renters in your state who need legal counsel.
                  </p>
                  <Link
                    href="/for-attorneys"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Join the U.S. Attorney Directory (Free)
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <ContextCta variant="rent-increase" ctaId="blog_washington_rent_cap_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your lease before you sign</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your PDF or paste a clause to flag rent, renewal, and fee terms in seconds.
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
                      { label: "Oregon Rent Increase Cap 2027", href: "/blog/oregon-rent-increase-cap-2027" },
                      { label: "Rent Control by U.S. State", href: "/united-states/rent-control-by-state" },
                      { label: "Renting in Washington", href: "/united-states/washington" },
                      { label: "Breaking a Lease Early in the U.S.", href: "/blog/breaking-a-lease-early-us-tenant-rights" },
                      { label: "When to Hire a Tenant Rights Attorney", href: "/blog/when-to-hire-a-tenant-rights-attorney-us" },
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
          <ReviewedBy path="/blog/washington-rent-increase-cap-2027" />
        </main>
        <Footer />
      </div>
    </>
  );
}
