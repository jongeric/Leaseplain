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
  title: "How Much Notice to End a Tenancy in Newfoundland? | LeasePlain",
  description: "Newfoundland and Labrador tenants give 1 month's notice on a monthly tenancy, 2 months before a fixed term ends. Landlords give 3 months without cause; unpaid rent, 10 days.",
  path: "/blog/newfoundland-notice-to-end-tenancy",
  ogDescription: "Tenant and landlord notice periods to end a tenancy in Newfoundland & Labrador: monthly, fixed-term, unpaid rent, and valid service.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-12-14T00:00:00Z",
  image: "/blog/newfoundland-notice-to-end-tenancy/opengraph-image.png",
  keywords: ["notice to end tenancy newfoundland", "how much notice to move out newfoundland", "notice to quit nl", "ending tenancy newfoundland labrador", "one month notice nl"],
});

const faqItems = [
  {
    q: "How much notice do I give to move out in Newfoundland and Labrador?",
    a: "For a month-to-month tenancy, not less than one month before the end of a rental period; for week-to-week, 7 days; for a fixed term, not less than 2 months before the end of the term (Residential Tenancies Act, 2018, s. 18(1)). The notice must be signed, given by the first day of a rental period, and name the last day of a rental period as your move-out date.",
  },
  {
    q: "How much notice does my landlord give in Newfoundland and Labrador?",
    a: "For a no-fault end to a tenancy, 3 months for a month-to-month or fixed-term tenancy and 4 weeks for week-to-week (s. 18(2)). For unpaid rent, a notice requiring you to vacate at least 10 days after it's served can be given once rent is 5 days or more overdue (s. 19).",
  },
  {
    q: "Do I have to move out when my fixed-term lease ends in Newfoundland and Labrador?",
    a: "The Act requires tenants to give at least 2 months' notice and landlords at least 3 months' notice before the end of a fixed term (s. 18). It doesn't spell out what happens if neither gives notice and you stay, so confirm your position in writing and contact the Residential Tenancies Office if you're unsure.",
  },
  {
    q: "Does a Newfoundland and Labrador landlord need a reason to end my tenancy?",
    a: "The Act's standard notice (s. 18) doesn't require the landlord to state a reason; the Residential Tenancies Office guide calls it termination without cause. Notices for cause (unpaid rent, breach of a material term, unfit premises, interference with peaceful enjoyment) have their own rules in ss. 19-24.",
  },
  {
    q: "Where are tenancy disputes decided in Newfoundland and Labrador?",
    a: "Through the Residential Tenancies Office (Government Services), where the director decides applications. You can reach it at 709-729-2608 or toll-free at 1-877-829-2608.",
  },
];

export default function NewfoundlandNoticeToEndTenancyPage() {
  return (
    <>
      <ArticleSchema
        headline={"How Much Notice to End a Tenancy in Newfoundland & Labrador?"}
        description={"Newfoundland and Labrador tenants must give one month's notice on a monthly tenancy and two months before a fixed term ends; landlords must give three months for a no-fault end, and ten days for unpaid rent once rent is five days overdue."}
        url="https://leaseplain.com/blog/newfoundland-notice-to-end-tenancy"
        datePublished="2026-09-11"
        dateModified="2026-12-14"
        keywords={["notice to end tenancy newfoundland", "how much notice to move out newfoundland", "notice to quit nl"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "Notice to End a Tenancy in Newfoundland", href: "https://leaseplain.com/blog/newfoundland-notice-to-end-tenancy" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/newfoundland-notice-to-end-tenancy",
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
                <span>Notice to End a Tenancy in Newfoundland</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Newfoundland & Labrador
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
                How Much Notice to End a Tenancy in Newfoundland?
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                In Newfoundland and Labrador, a tenant gives at least one month&apos;s written notice before the end of a rental period on a monthly tenancy, or at least two months before the end of a fixed term. A landlord ending a tenancy without cause must give three months&apos; notice, or four weeks for a weekly tenancy.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "Monthly tenants give notice <strong>not less than one month</strong> before the end of a rental period; weekly tenants 7 days; fixed-term tenants <strong>2 months before the end of the term</strong> (s. 18(1)).",
                  "Landlords give <strong>3 months</strong> (monthly or fixed term) or 4 weeks (weekly) to end a tenancy without cause (s. 18(2)).",
                  "A notice must be <strong>signed</strong>, given by the first day of a rental period, name the last day of a rental period, and be served as the Act allows.",
                  "Unpaid rent: <strong>10 days'</strong> notice once rent is 5+ days overdue; paying in full voids the first two such notices in 12 months (s. 19).",
                  "Disputes go to the <strong>Residential Tenancies Office</strong>.",
                ]} />
                <ContextCta variant="notice-check" province="NL" ctaId="blog_newfoundland_notice_to_end_tenancy_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Newfoundland and Labrador's Residential Tenancies Act, 2018" />
                <TableOfContents />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How much notice do I give to move out in Newfoundland and Labrador?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A tenant must give notice <strong>not less than one month before the end of a rental period</strong> for a month-to-month tenancy, <strong>7 days</strong> for week-to-week, and <strong>not less than 2 months before the end of the term</strong> for a fixed-term tenancy (<em>Residential Tenancies Act, 2018</em>, s. 18(1)). The notice must be signed, given no later than the first day of a rental period, and name a date that is the <em>last day</em> of a rental period (s. 18(9)).</p>
                  <p className="text-slate-700 leading-relaxed mb-3">The Residential Tenancies Office&apos;s guide gives an example: with rent due on the 1st, a notice issued before April 1 ends the tenancy April 30; a notice on March 15 naming April 14 isn&apos;t valid because it doesn&apos;t cover the full rental period. The notice goes on the Tenant&apos;s Notice to Terminate form (Standard) in the guide&apos;s Appendix A.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">A tenant can give <strong>one month&apos;s notice</strong> in some situations even if the lease is longer — income reduced by ill health, a person who helped pay rent can no longer do so because of ill health, having to live with an ill family member, permanent admission to a personal-care home, or the tenant&apos;s death — with evidence attached (s. 18(8)). A tenant with a family-violence certificate from the director can end the tenancy with 30 days&apos; notice (s. 26).</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How much notice does a Newfoundland and Labrador landlord have to give?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">For a no-fault end of the tenancy, a landlord must give <strong>3 months&apos; notice</strong> for a month-to-month tenancy, <strong>4 weeks</strong> for week-to-week, and <strong>3 months before the end of the term</strong> for a fixed term (s. 18(2)). The notice has to be signed, given by the first day of a rental period, and name the last day of a rental period as the move-out date (s. 18(9)). The RTO&apos;s guide describes these as terminations <em>without cause</em> — the Act&apos;s standard notice doesn&apos;t require the landlord to state a reason.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">For other situations the Act sets shorter notices: <strong>10 days</strong> for unpaid rent once rent is overdue by 5 days or more (3 days overdue and a 3-day notice for week-to-week) (s. 19), <strong>one month</strong> for a tenant who ignores a written notice to fix a breach of a material term (s. 20), and <strong>immediately</strong> where the premises are unfit for habitation because of the tenant (s. 21). Special rules apply to mobile-home sites (s. 18(3)).</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What happens when a fixed-term lease ends in Newfoundland and Labrador?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A fixed term doesn&apos;t simply lapse under the notice rules: the Act requires a tenant to give at least 2 months&apos; notice, and a landlord at least 3 months&apos; notice, <em>before the end of the term</em> (s. 18(1)(c), (2)(c)). The Act&apos;s notice provisions don&apos;t spell out what happens if neither side gives notice and the tenant stays, so if you&apos;re approaching the end of a term, give written notice or agree on the next step in writing — a landlord and tenant can also agree in writing to end the agreement on a specific date, with no notice required (s. 18(5)). If you aren&apos;t sure where you stand, contact the Residential Tenancies Office.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a Newfoundland and Labrador landlord evict for unpaid rent?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A landlord can give notice once rent is overdue by 5 days or more (3 days for week-to-week), requiring you to vacate on a date at least 10 days after the notice is served (3 days for week-to-week) (s. 19(1)). If you pay all the overdue rent, including any late fee, before that date, the notice is void — but only for the first two notices in a 12-month period; a third notice in 12 months isn&apos;t cancelled by paying (s. 19(2)–(3)). A notice doesn&apos;t itself remove you; disputes go to the Residential Tenancies Office, where the director decides applications.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What makes a termination notice valid in Newfoundland and Labrador?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The notice must be in writing, signed by the person giving it, and state the date the agreement ends — and it must be served in a way the Act allows (s. 34, s. 35). For a landlord serving a tenant, that includes handing it to the tenant or to someone 16 or older who apparently lives there, posting it in a conspicuous place at the unit, putting it in the mailbox or under the door, prepaid registered mail or express post, courier, or electronically where the tenant has provided an electronic address (s. 35(2)). A tenant serves a landlord in similar ways (s. 35(1)).</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Keep a copy and proof of how and when you served it. If a notice doesn&apos;t cover a full rental period, isn&apos;t signed, or isn&apos;t served properly, it may not be valid — check it before you act, and contact the Residential Tenancies Office at <strong>709-729-2608</strong> or toll-free <strong>1-877-829-2608</strong>.</p>
                </div>

                <ContextCta variant="lawyer" province="NL" ctaId="blog_newfoundland_notice_to_end_tenancy_before_faq" />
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
                      { label: "The Newfoundland Eviction Process", href: "/blog/newfoundland-eviction-process" },
                      { label: "Newfoundland Security Deposit Rules", href: "/blog/newfoundland-security-deposit-rules" },
                      { label: "Newfoundland Rent Increase Rules", href: "/blog/newfoundland-rent-increase-rules" },
                      { label: "Newfoundland Tenant Rights", href: "/canada/newfoundland-and-labrador" },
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
          <TenantHelpCities province="NL" />
          <ReviewedBy path="/blog/newfoundland-notice-to-end-tenancy" />
        </main>

        <Footer />
      </div>
    </>
  );
}
