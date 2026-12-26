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

import TenantHelpCities from "@/components/TenantHelpCities";
import ReviewedBy from "@/components/ReviewedBy";
export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Notice to Vacate Alberta: How Much Notice to Move Out (2026) | LeasePlain",
  description: "Monthly tenants give one tenancy month's written notice; landlords need 3 tenancy months, or a year for major renovations. Fixed terms end without notice.",
  path: "/blog/alberta-notice-to-end-tenancy",
  ogDescription: "Tenant and landlord notice periods to end a tenancy in Alberta, explained simply.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-12-14T00:00:00Z",
  image: "/blog/alberta-notice-to-end-tenancy/opengraph-image.png",
  keywords: ["notice to vacate alberta", "how much notice to move out alberta", "notice to end tenancy alberta", "landlord notice alberta", "ending periodic tenancy alberta"],
});

const faqItems = [
  {
    q: "How much notice do I give to move out in Alberta?",
    a: "For a month-to-month tenancy, at least one full tenancy month's written notice, served on or before the first day of that tenancy month. For a weekly tenancy, one tenancy week's notice. A fixed-term lease ends on its last day without notice, even if the agreement says otherwise.",
  },
  {
    q: "How much notice does my landlord have to give in Alberta?",
    a: "To end a monthly periodic tenancy for a reason the Act allows (the landlord or a relative moving in, a completed sale where the buyer asks in writing, demolition), at least three tenancy months' written notice. Major renovations that need the unit empty, or a condo conversion, need one year's notice. For unpaid rent or a substantial breach, a 14-day notice; for serious damage or an assault or threat, as little as 24 hours. A fixed-term lease ends on its end date without any notice.",
  },
  {
    q: "Do I have to give notice when my fixed-term lease ends in Alberta?",
    a: "No. In Alberta a fixed-term lease ends automatically on its last day, and neither party needs to give notice, even if your lease says notice is required.",
  },
  {
    q: "Can I be evicted with only 24 hours' notice in Alberta?",
    a: "Only in serious situations — such as significant damage, or where a person's safety is at risk. Most cause-based and non-payment terminations use a 14-day notice, and you can only be physically removed by an order and a civil enforcement bailiff.",
  },
];

export default function AlbertaNoticeToEndTenancyPage() {
  return (
    <>
      <ArticleSchema
        headline={"How Much Notice to End a Tenancy in Alberta?"}
        description={"How much notice you must give to move out of an Alberta rental, and how much your landlord must give you. Periodic tenancy notice, landlord reasons, fixed-term rules, and what makes a notice valid."}
        url="https://leaseplain.com/blog/alberta-notice-to-end-tenancy"
        datePublished="2026-09-11"
        dateModified="2026-12-14"
        keywords={["how much notice to move out alberta", "notice to end tenancy alberta", "one month notice alberta"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "Notice to End a Tenancy in Alberta", href: "https://leaseplain.com/blog/alberta-notice-to-end-tenancy" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/alberta-notice-to-end-tenancy",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
          }).replace(/</g, "\\u003c"),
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
                <span>Notice to End a Tenancy in Alberta</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Alberta
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  September 11, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  6 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                How Much Notice to End a Tenancy in Alberta?
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                In Alberta, a monthly tenant must give one full tenancy month&apos;s written notice to move out. A landlord needs at least three tenancy months&apos; notice to end a monthly tenancy, and only for a reason the law allows, or one year for major renovations. A fixed-term lease ends on its end date with no notice needed.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "Monthly tenants give <strong>one full tenancy month's</strong> written notice, on or before the first day of that tenancy month (one week for weekly).",
                  "A <strong>fixed-term lease ends automatically</strong> on its last day — no notice needed, even if your agreement says otherwise.",
                  "Landlord reasons on a monthly tenancy (moving in, a completed sale, demolition) need <strong>three tenancy months' notice</strong>; major renovations or a condo conversion need <strong>one year</strong>.",
                  "Unpaid rent or a substantial breach is a <strong>14-day notice</strong>; serious safety or damage cases as little as 24 hours.",
                  "You can only be physically removed by an <strong>order and a civil enforcement bailiff</strong> — never by the landlord.",
                ]} />
                <ContextCta variant="notice-check" province="AB" ctaId="blog_alberta_notice_to_end_tenancy_after_takeaways" />
                <ReviewedByline jurisdiction="Alberta's Residential Tenancies Act" updated="December 2026" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Alberta Notice Periods at a Glance</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">People often call it a &ldquo;notice to vacate&rdquo;; the <em>Residential Tenancies Act</em> calls it a notice to terminate. Every notice must be in writing. These are the minimums Alberta sets:</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border border-slate-200 rounded-xl">
                      <thead className="bg-slate-50 text-left text-slate-900">
                        <tr><th className="p-3 font-semibold">Type of tenancy</th><th className="p-3 font-semibold">Tenant gives</th><th className="p-3 font-semibold">Landlord gives</th></tr>
                      </thead>
                      <tbody className="text-slate-700 divide-y divide-slate-200">
                        <tr><td className="p-3">Weekly</td><td className="p-3">One tenancy week</td><td className="p-3">One tenancy week</td></tr>
                        <tr><td className="p-3">Monthly</td><td className="p-3">One tenancy month</td><td className="p-3">Three tenancy months, for a reason the Act allows</td></tr>
                        <tr><td className="p-3">Yearly</td><td className="p-3">60 days before the end of a tenancy year</td><td className="p-3">90 days before the end of a tenancy year</td></tr>
                        <tr><td className="p-3">Periodic: major renovation needing the unit empty, or condo conversion</td><td className="p-3">n/a</td><td className="p-3">One year</td></tr>
                        <tr><td className="p-3">Fixed term</td><td className="p-3">None: it ends on its end date</td><td className="p-3">None: it ends on its end date</td></tr>
                        <tr><td className="p-3">Unpaid rent or substantial breach</td><td className="p-3">n/a</td><td className="p-3">14 clear days</td></tr>
                        <tr><td className="p-3">Significant damage, or an assault or threat</td><td className="p-3">n/a</td><td className="p-3">24 hours</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mt-3">A late notice doesn&apos;t fail outright. On a monthly tenancy it ends the tenancy on the last day of the next complete tenancy month instead. For example, a tenant who gives notice on June 2 to leave June 30 is on the hook until July 31. Source: Alberta.ca, Ending a tenancy.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">If You Want to Move Out (Periodic Tenancy)</h2>
                  <p className="text-slate-700 leading-relaxed">For a <strong>month-to-month tenancy</strong>, you must give at least <strong>one full tenancy month&apos;s written notice</strong>, and it has to be served on or before the first day of that tenancy month. So to leave at the end of a month, the landlord must have your notice by the first day of that month. For a <strong>weekly</strong> tenancy, the notice is one tenancy week.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Fixed-Term Leases End on Their Own</h2>
                  <p className="text-slate-700 leading-relaxed">A <strong>fixed-term lease</strong> simply ends on the last day of the term — in Alberta neither party has to give notice for it to end, even if your agreement says otherwise. If you want to leave before the end date, that&apos;s breaking the lease; see <Link href="/blog/alberta-breaking-a-lease" className="text-blue-600 hover:underline">breaking a lease in Alberta</Link>.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When the Landlord Ends a Periodic Tenancy</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A landlord can end a periodic tenancy for specific reasons with set notice, such as:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li><strong>The landlord or a relative moving in, a sale where all conditions are met and the buyer asks in writing, demolition, or a change to non-residential use:</strong> at least three tenancy months&apos; written notice on a monthly tenancy.</li>
                    <li><strong>Major renovations that need the unit empty, or conversion to a condo:</strong> one year&apos;s notice. Painting, new flooring and routine maintenance don&apos;t count as major renovations.</li>
                    <li>The notice must be in writing, signed, dated, state the reason, and give the correct effective date.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Ending for Non-Payment or Breach</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Problems have their own faster process:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li><strong>Unpaid rent:</strong> a 14-day notice — which you can stop by paying the rent due and any overdue rent by the termination date in the notice.</li>
                    <li><strong>Substantial breach:</strong> a 14-day notice to end the tenancy.</li>
                    <li><strong>Serious cases</strong> (major damage, endangering others): as little as 24 hours&apos; notice.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Makes a Notice Valid</h2>
                  <p className="text-slate-700 leading-relaxed">Any notice to end a tenancy must be <strong>in writing</strong>, signed and dated, name the rental, give the correct termination date, and (for landlord notices) state the reason. A notice with the wrong date or missing details can be challenged through the RTDRS or court — so read it carefully before you act.</p>
                </div>

                <ContextCta variant="lawyer" province="AB" ctaId="blog_alberta_notice_to_end_tenancy_before_faq" />
                <div>
                  <p className="text-slate-700 leading-relaxed">If the landlord is selling the property, see <Link href="/blog/landlord-selling-property-tenant-rights" className="text-blue-600 hover:underline">landlord selling the property: tenant rights in Ontario, BC and Alberta</Link>.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Ending your lease early?</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    See what breaking a fixed-term lease in Alberta involves before you decide.
                  </p>
                  <Link href="/blog/alberta-breaking-a-lease" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center">
                    Breaking a Lease in Alberta
                  </Link>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Articles</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "Breaking a Lease in Alberta", href: "/blog/alberta-breaking-a-lease" },
                      { label: "Alberta Eviction Process", href: "/blog/alberta-eviction-process" },
                      { label: "Alberta Security Deposit Rules", href: "/blog/alberta-security-deposit-rules" },
                      { label: "Alberta Tenant Rights", href: "/canada/alberta" },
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
          <TenantHelpCities province="AB" />
          <ReviewedBy path="/blog/alberta-notice-to-end-tenancy" />
        </main>

        <Footer />
      </div>
    </>
  );
}
