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
  title: "Oregon Rent Increase Cap 2027: 10% Limit, Notice & Exemptions | LeasePlain",
  description:
    "Oregon's maximum rent increase for 2027 is 10%, up from 9.5% in 2026. Learn the 90-day notice rule, the first-year ban on increases, the 15-year exemption, and what to do if an increase is too high.",
  path: "/blog/oregon-rent-increase-cap-2027",
  ogDescription:
    "Oregon's 2027 maximum rent increase is 10%. The 90-day notice rule, first-year restriction, exemptions, and remedies under ORS 90.323.",
  type: "article",
  publishedTime: "2026-12-27T00:00:00Z",
  modifiedTime: "2026-12-27T00:00:00Z",
  image: "/blog/oregon-rent-increase-cap-2027/opengraph-image.png",
  keywords: [
    "oregon rent increase cap 2027",
    "oregon maximum rent increase 10%",
    "oregon rent increase notice 90 days",
    "ORS 90.323 rent increase",
    "oregon rent control exemptions 15 years",
  ],
});

const faqItems = [
  {
    q: "What is the maximum rent increase in Oregon for 2027?",
    a: "The Oregon Department of Administrative Services published a maximum allowable rent increase of 10% for 2027 for tenancies subject to ORS 90.324(b), which includes ordinary residential tenancies under ORS 90.323. The allowable percentage for 2026 was 9.5%. The cap is a maximum, not an automatic increase.",
  },
  {
    q: "Can my Oregon landlord raise my rent during the first year?",
    a: "No, for tenancies other than week-to-week. ORS 90.323(2)(a) says the landlord may not increase the rent during the first year after the tenancy begins.",
  },
  {
    q: "How much notice does an Oregon landlord have to give for a rent increase?",
    a: "After the first year, the landlord must give written notice at least 90 days before the increase takes effect. For a week-to-week tenancy, the notice must be at least seven days. Rent also may not be increased more than once in any 12-month period.",
  },
  {
    q: "Are newer buildings exempt from Oregon's rent cap?",
    a: "A landlord is not subject to the percentage cap if the first certificate of occupancy for the dwelling unit was issued less than 15 years before the date of the notice of the rent increase (ORS 90.323(5)(a)). There is also an exception for certain regulated affordable housing. The first-year rule, notice, and once-per-12-months limits still apply.",
  },
  {
    q: "What can I do if my rent increase is above the cap?",
    a: "A landlord that increases rent in violation of the cap is liable to the tenant for three months' rent plus actual damages (ORS 90.323(6)). Keep the notice, check the building's age and the dates, and consider contacting a tenant-rights attorney or legal aid before responding.",
  },
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Oregon Rent Increase Cap 2027: The 10% Limit, Notice & Exemptions"}
        description={
          "Oregon's maximum rent increase for 2027 is 10%, up from 9.5% in 2026. Learn the 90-day notice rule, the first-year ban on increases, the 15-year exemption, and what to do if an increase is too high."
        }
        url="https://leaseplain.com/blog/oregon-rent-increase-cap-2027"
        datePublished="2026-12-27"
        dateModified="2026-12-27"
        keywords={[
          "oregon rent increase cap 2027",
          "oregon maximum rent increase 10%",
          "ORS 90.323 rent increase",
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "Blog", href: "https://leaseplain.com/blog" },
          { name: "Oregon Rent Increase Cap 2027", href: "https://leaseplain.com/blog/oregon-rent-increase-cap-2027" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/oregon-rent-increase-cap-2027",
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
                <span>Oregon Rent Increase Cap 2027</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  United States
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  December 27, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  6 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Oregon Rent Increase Cap 2027: The 10% Limit, Notice &amp; Exemptions
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Oregon sets a statewide maximum on rent increases each year. For 2027, that maximum is 10% for
                most covered rentals, up from 9.5% in 2026. Here&apos;s how to check whether a rent increase
                notice you receive in 2027 follows the rules on amount, timing, and notice.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways
                  items={[
                    "<strong>2027 cap: 10%.</strong> Oregon DAS published a 10% maximum for 2027 for tenancies subject to ORS 90.324(b). The 2026 maximum was 9.5%.",
                    "<strong>No increase in the first year</strong> of a tenancy other than week-to-week (ORS 90.323(2)(a)).",
                    "<strong>90 days&apos; written notice</strong> is required after the first year, and rent can&apos;t be increased more than once in any 12-month period.",
                    "<strong>Exemption:</strong> units whose first certificate of occupancy was issued less than 15 years before the notice are not subject to the percentage cap.",
                    "If an increase breaks the cap, the landlord can be liable for <strong>three months&apos; rent plus actual damages</strong>. A <a href='/tenant-lawyer' class='text-blue-700 underline'>tenant-rights attorney</a> can help you assess a notice.",
                  ]}
                />
                <ContextCta variant="lease-check" ctaId="blog_oregon_rent_cap_2027_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Oregon Revised Statutes 90.323–90.324 and Oregon DAS publications" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Oregon&apos;s 2027 Maximum Rent Increase: 10%</h2>
                  <p className="text-slate-700 leading-relaxed">
                    On September 28, 2026, the Oregon Department of Administrative Services (DAS) published the
                    annual maximum rent increases allowed for calendar year 2027. For tenancies subject to ORS
                    90.324(b) — which covers tenancies subject to ORS 90.323, including ordinary apartment and
                    house rentals — the maximum is 10%. DAS noted that the allowable percentage for 2026 was 9.5%.
                    Under ORS 90.324, the percentage is the lesser of 10% or 7% plus the Consumer Price Index.
                    The cap is a ceiling: a landlord is not required to raise rent by that amount, and can raise
                    it by less or not at all.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">The Rules on Timing and Notice</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li><strong>First year:</strong> during any tenancy other than week-to-week, the landlord may not increase the rent during the first year after the tenancy begins.</li>
                    <li><strong>90 days&apos; notice:</strong> after the first year, the landlord may not increase rent without giving written notice at least 90 days before the increase takes effect.</li>
                    <li><strong>Once per 12 months:</strong> rent may not be increased more than once in any 12-month period.</li>
                    <li><strong>Week-to-week:</strong> the landlord must give written notice at least seven days before the increase takes effect.</li>
                    <li>
                      <strong>What the notice must say:</strong> the amount of the increase, the amount of the new
                      rent, the date it takes effect, and, if the increase is above the cap based on an exemption,
                      the facts supporting that exemption.
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Exemptions From the Percentage Cap</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    Under ORS 90.323(5), a landlord is not subject to the percentage cap if:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>The first certificate of occupancy for the dwelling unit was issued less than 15 years before the date of the rent increase notice; or</li>
                    <li>
                      The unit is regulated or certified as affordable housing by a federal, state, or local
                      government and the change does not increase the tenant&apos;s portion of the rent, or is
                      required by program eligibility rules or a change in the tenant&apos;s income.
                    </li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    An exemption from the percentage cap does not remove the first-year rule, the notice
                    requirement, or the once-per-12-months limit. ORS 90.323 also does not apply to tenancies in
                    manufactured dwelling or floating home facilities, which are governed by ORS 90.505 to 90.850.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">2026 vs. 2027 at a Glance</h2>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4">Rule</th>
                          <th className="py-3 px-4">Details</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-3 px-4 font-medium">Maximum increase, 2026</td>
                          <td className="py-3 px-4">9.5%</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">Maximum increase, 2027</td>
                          <td className="py-3 px-4">10%</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">Notice after first year</td>
                          <td className="py-3 px-4">At least 90 days, in writing</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">Frequency</td>
                          <td className="py-3 px-4">No more than once in any 12-month period</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">Remedy for exceeding the cap</td>
                          <td className="py-3 px-4">Three months&apos; rent plus actual damages</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Check a Rent Increase Notice</h2>
                  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li><strong>Check the date.</strong> Has it been at least one year since your tenancy began? Is the effective date at least 90 days after you received written notice?</li>
                    <li><strong>Check the frequency.</strong> Was your rent increased within the last 12 months?</li>
                    <li><strong>Do the math.</strong> Compare the increase with the 10% maximum for 2027 (or 9.5% if the increase took effect in 2026).</li>
                    <li><strong>Check for an exemption.</strong> If the increase is above the cap, does the notice state facts supporting an exemption, such as a newer building?</li>
                    <li>
                      <strong>Review your lease.</strong> Upload it to{" "}
                      <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain&apos;s free lease review</Link>{" "}
                      to see rent increase and renewal clauses in plain English.
                    </li>
                    <li><strong>Respond in writing.</strong> If something looks wrong, write to your landlord explaining the issue and keep a copy.</li>
                  </ol>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">If You&apos;re About to Sign a Lease in Oregon</h2>
                  <p className="text-slate-700 leading-relaxed">
                    The cap limits increases during a tenancy, not the starting rent a landlord sets for a new
                    tenant. Before signing, note the starting rent, when your first year ends, and any clauses
                    about rent increases or renewal. Also check whether the lease requires renter&apos;s liability
                    insurance: under ORS 90.222, a landlord may require it in a written rental agreement, subject
                    to limits and exceptions in that section. See our guide to{" "}
                    <Link href="/united-states/rent-control-by-state" className="text-blue-600 hover:underline">
                      rent control by state
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Attorney</h2>
                  <p className="text-slate-700 leading-relaxed">
                    A landlord that increases rent in violation of the cap is liable to the tenant for three
                    months&apos; rent plus actual damages. If you receive an increase that appears to exceed the
                    cap, come too early, or lack proper notice, consider contacting a tenant-rights attorney or
                    legal aid. You can look for help through our{" "}
                    <Link href="/tenant-lawyer" className="text-blue-600 hover:underline">tenant lawyer directory</Link>.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    U.S. Tenant-Rights Attorneys: Reach Renters Facing Rent Increases
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Renters use LeasePlain to understand rent increase notices and lease clauses before they
                    respond. Claim a free verified listing to connect with renters in your state who need legal
                    counsel.
                  </p>
                  <Link
                    href="/for-attorneys"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Join the U.S. Attorney Directory (Free)
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <ContextCta variant="lease-check" ctaId="blog_oregon_rent_cap_2027_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your lease before you sign</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your PDF or paste a clause to flag rent increase and renewal terms in seconds.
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
                      { label: "Rent Control by State", href: "/united-states/rent-control-by-state" },
                      { label: "Breaking a Lease Early in the U.S.", href: "/blog/breaking-a-lease-early-us-tenant-rights" },
                      { label: "No Heat? Tenant Rights by U.S. State", href: "/blog/no-heat-tenant-rights-by-us-state" },
                      { label: "When to Hire a Tenant Rights Attorney", href: "/blog/when-to-hire-a-tenant-rights-attorney-us" },
                      { label: "For U.S. Tenant Attorneys", href: "/for-attorneys" },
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
          <ReviewedBy path="/blog/oregon-rent-increase-cap-2027" />
        </main>
        <Footer />
      </div>
    </>
  );
}
