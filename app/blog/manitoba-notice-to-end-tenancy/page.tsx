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
  title: "Manitoba Notice to End Tenancy: How Much Notice? (2026) | LeasePlain",
  description: "Manitoba tenants give notice on or before the last day of a rental period, effective the last day of the next one. Landlords give 3 to 5 months for own use, by vacancy rate.",
  path: "/blog/manitoba-notice-to-end-tenancy",
  ogDescription: "Tenant and landlord notice periods in Manitoba: monthly tenancies, fixed-term renewals, vacancy-rate tiers, unpaid rent.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-12-14T00:00:00Z",
  image: "/blog/manitoba-notice-to-end-tenancy/opengraph-image.png",
  keywords: ["how much notice to move out manitoba", "notice to end tenancy manitoba", "one month notice manitoba", "landlord notice manitoba", "ending tenancy manitoba"],
});

const faqItems = [
  {
    q: "How much notice do I give to move out in Manitoba?",
    a: "For a month-to-month tenancy, give notice on or before the last day of a rental period, to take effect no earlier than the last day of the following rental period (Residential Tenancies Act, s. 87(2)). If rent is due on the 1st, notice on or before March 31 ends the tenancy April 30.",
  },
  {
    q: "Can I give notice verbally in Manitoba?",
    a: "The Residential Tenancies Branch's guide says a tenant may give notice orally, but a landlord can ask you to sign a notice to confirm you're moving, and if you refuse to sign you haven't given proper notice and the tenancy continues. Put your notice in writing and keep a copy.",
  },
  {
    q: "How much notice does a Manitoba landlord have to give?",
    a: "For own use, demolition, renovation that needs the unit vacant, or a change to non-residential use: 3 months where the vacancy rate is 3% or higher, 4 months at 2% to 2.9%, and 5 months below 2% (Residential Tenancies Regulation, s. 13). For a sale to a buyer who will move in: 1 or 3 months (Regulation, s. 12). For unpaid rent, a notice can be given once rent is three days overdue — on the fifth day of the rental payment period (for example, May 5 when rent was due May 1, per the RTB Guidebook and Act s. 95.1).",
  },
  {
    q: "Do I have to move out when my fixed-term lease ends in Manitoba?",
    a: "Not automatically. The landlord must give you a renewal agreement at least 3 months before the end date, and you have until 2 months before the end date to sign and return it; if you don't, the tenancy ends on the end date. If the landlord fails to give you the renewal and you stay, the agreement is deemed renewed for the same term or 12 months, whichever is shorter (Act, s. 21).",
  },
  {
    q: "Can a Manitoba landlord evict me for unpaid rent?",
    a: "A landlord can give a notice once rent is three days overdue, stating the amount owed and the date you must vacate; paying the full amount in the notice before that date avoids termination (Act, s. 95.1). Only an order of possession, enforced through the court, lets the landlord actually regain possession (s. 80(2), s. 157(2)).",
  },
];

export default function ManitobaNoticeToEndTenancyPage() {
  return (
    <>
      <ArticleSchema
        headline={"How Much Notice to End a Tenancy in Manitoba?"}
        description={"Manitoba tenants on month-to-month tenancies give notice on or before the last day of a rental period, effective the last day of the next one. Landlords must give 3, 4 or 5 months for own use, demolition or renovation, depending on the local vacancy rate."}
        url="https://leaseplain.com/blog/manitoba-notice-to-end-tenancy"
        datePublished="2026-09-11"
        dateModified="2026-12-14"
        keywords={["how much notice to move out manitoba", "notice to end tenancy manitoba", "one month notice manitoba"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "Notice to End a Tenancy in Manitoba", href: "https://leaseplain.com/blog/manitoba-notice-to-end-tenancy" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/manitoba-notice-to-end-tenancy",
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
                <span>Notice to End a Tenancy in Manitoba</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Manitoba
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  September 11, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  5 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                How Much Notice to End a Tenancy in Manitoba?
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                A Manitoba tenant on a month-to-month tenancy gives notice on or before the last day of a rental period, to take effect no earlier than the last day of the next one — in practice, one full period. A landlord who needs the unit for own use, demolition or renovation must give 3, 4 or 5 months, depending on the local vacancy rate.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "Month-to-month tenants give notice <strong>on or before the last day of a rental period</strong>, effective the last day of the next one (s. 87(2)).",
                  "A written fixed term ends on its end date, but the landlord must offer a <strong>renewal at least 3 months before</strong> it; you must sign and return it at least 2 months before.",
                  "Own use, demolition, renovation or non-residential use: <strong>3, 4 or 5 months</strong> depending on the vacancy rate (Regulation, s. 13).",
                  "Unpaid rent: a notice can be given once rent is <strong>three days overdue</strong> (on the fifth day of the rental period, e.g., May 5 if due May 1); paying the full amount before the move-out date stops it (s. 95.1).",
                  "A notice isn't an eviction: a landlord can't take possession without an <strong>order of possession</strong> that is enforced through the court.",
                ]} />
                <ContextCta variant="notice-check" province="MB" ctaId="blog_manitoba_notice_to_end_tenancy_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Manitoba's Residential Tenancies Act and Regulation" />
                <TableOfContents />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How much notice do I give to move out of a Manitoba rental?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">On a month-to-month tenancy you give notice <strong>on or before the last day of a rental period</strong>, and it takes effect no earlier than the <strong>last day of the following rental period</strong> (<em>Residential Tenancies Act</em>, s. 87(2)). In practice that is one full rental period. The RTB&apos;s guide gives two examples: if rent is due on the 1st, give notice on or before March 31 to move out April 30; if rent is due on the 15th, give notice on or before March 14 to move out April 14.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">The RTB&apos;s guide says a tenant may give notice orally, but a landlord can ask you to sign a notice confirming you&apos;re leaving — and if you won&apos;t sign, you haven&apos;t given proper notice and the tenancy continues. So put it in writing, date it, and keep a copy.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Shorter notice is possible only in narrow cases. The guide says a tenant can give <strong>five days&apos; notice</strong> if their health or safety is at risk, and a tenant who didn&apos;t get possession of the unit on the day the tenancy was to begin may end it without notice (s. 88(1)).</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What happens when a fixed-term lease ends in Manitoba?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A written fixed-term tenancy ends on its end date if the tenant doesn&apos;t renew (s. 86). But the landlord must, <strong>at least 3 months before the end date</strong>, give you a new agreement for the same term with the same benefits and obligations, subject to any lawful rent increase (s. 21(1)). To renew, you sign and return it <strong>at least 2 months before the end date</strong>; if you don&apos;t, the tenancy ends on the date specified (s. 21(3)–(4)).</p>
                  <p className="text-slate-700 leading-relaxed mb-3">If the landlord <em>doesn&apos;t</em> give you the renewal on time and you stay, the existing agreement is deemed renewed for the <strong>same term or 12 months, whichever is shorter</strong> (s. 21(5)). If a fixed term isn&apos;t in writing but has an end date, you can end it on that date with at least one rental payment period&apos;s notice (s. 87(1)).</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How much notice does a Manitoba landlord have to give?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">It depends on the reason. For the landlord (or a spouse, parent, spouse&apos;s parent, or adult child of the landlord or spouse) moving in (s. 98(1)(b)), and for demolition, renovations that require the unit to be vacant, or a change to non-residential use (s. 99), the Residential Tenancies Regulation (s. 13) sets the notice by the local vacancy rate:</p>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 mb-3"><table className="w-full text-left text-sm border-collapse bg-white"><thead><tr className="bg-slate-50 border-b border-slate-200"><th className="px-4 py-2 font-bold text-slate-700">Vacancy rate</th><th className="px-4 py-2 font-bold text-slate-700">Notice required</th></tr></thead><tbody><tr className="border-b border-slate-100"><td className="px-4 py-2">3% or higher</td><td className="px-4 py-2">3 months</td></tr><tr className="border-b border-slate-100"><td className="px-4 py-2">2% to 2.9%</td><td className="px-4 py-2">4 months</td></tr><tr><td className="px-4 py-2">Less than 2%</td><td className="px-4 py-2">5 months</td></tr></tbody></table></div>
                  <p className="text-slate-700 leading-relaxed mb-3">The vacancy rate is taken from the most recent fall CMHC Rental Market Report: for Winnipeg, Brandon, Portage la Prairie, Steinbach or Thompson, that centre&apos;s rate; elsewhere, the Manitoba average for centres of 10,000 or more (Regulation, s. 11).</p>
                  <p className="text-slate-700 leading-relaxed mb-3">If the landlord has sold the building to a buyer who wants to move in (s. 98(1)(a)), Regulation s. 12 sets <strong>1 month</strong> for a tenancy with no end date where the vacancy rate is 3% or higher, and <strong>3 months</strong> otherwise or for a fixed-term tenancy. A notice can&apos;t take effect before a fixed term ends, and a tenant who lives with a child attending a school reasonably accessible to the unit can&apos;t be required to leave before the end of the school year (June 30) (s. 98(2), s. 99(2)).</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How much notice does a landlord need for unpaid rent or a breach?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3"><strong>Unpaid rent:</strong> if rent isn&apos;t paid within three days after it&apos;s due, the landlord may give a notice on the prescribed form stating the total owed (split into rent and any tenant services charge), the date you must vacate, and that you can avoid termination by paying the full amount before that date (s. 95.1). The Act doesn&apos;t fix a minimum number of days for the move-out date, and the director can void the notice if you pay in full before an order of possession is made, unless you&apos;ve been habitually late without reasonable cause (s. 95.1(5)).</p>
                  <p className="text-slate-700 leading-relaxed mb-3"><strong>Breach of the Act or agreement:</strong> a notice must be at least one rental payment period, effective on the last day of a period, and only after you got written notice to fix the problem and didn&apos;t within a reasonable time (s. 96(1)–(2)). <strong>Serious cases</strong> — a significant risk to health or safety, extraordinary damage, or an extraordinary disturbance — can take effect after as little as five days (s. 96(3)).</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What makes a Manitoba termination notice valid?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A landlord&apos;s notice must be on the prescribed form and state the reason; the RTB guide says a notice that isn&apos;t on the prescribed form may not be valid and enforceable. The landlord should deliver it to you in person or hand it to an adult at the unit, with every tenant named on it.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">A notice doesn&apos;t end the tenancy by itself if you disagree. A landlord can&apos;t take possession unless you&apos;ve left or abandoned the unit, or a writ of possession has been issued on an order of possession (s. 80(2)). If you get a notice, contact the Residential Tenancies Branch before you act on it.</p>
                </div>

                <ContextCta variant="lawyer" province="MB" ctaId="blog_manitoba_notice_to_end_tenancy_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Leaving your rental?</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Generate a clear notice to end your tenancy the right way.
                  </p>
                  <Link href="/letters/notice-to-end-tenancy-letter" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center">
                    Notice to End Tenancy Letter
                  </Link>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Articles</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "The Manitoba Eviction Process", href: "/blog/manitoba-eviction-process" },
                      { label: "Manitoba Security Deposit Rules", href: "/blog/manitoba-security-deposit-rules" },
                      { label: "Manitoba Rent Increase Rules", href: "/blog/manitoba-rent-increase-rules" },
                      { label: "Manitoba Tenant Rights", href: "/canada/manitoba" },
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
          <TenantHelpCities province="MB" />
          <ReviewedBy path="/blog/manitoba-notice-to-end-tenancy" />
        </main>

        <Footer />
      </div>
    </>
  );
}
