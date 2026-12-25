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
  title: "Newfoundland Rent Increase Rules: No Cap, But Real Limits | LeasePlain",
  description: "Newfoundland and Labrador has no rent control, so there's no percentage cap — but rent can rise only once a year with long written notice. How the timing and notice rules protect you.",
  path: "/blog/newfoundland-rent-increase-rules",
  ogDescription: "Newfoundland has no rent cap, but the once-a-year rule and long notice still apply.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-09-11T00:00:00Z",
  image: "/blog/newfoundland-rent-increase-rules/opengraph-image.png",
  keywords: ["newfoundland rent increase", "is there rent control in newfoundland", "how much can landlord raise rent newfoundland", "rent increase notice nl", "nl rent control"],
});

const faqItems = [
  {
    q: "Is there rent control in Newfoundland?",
    a: "No. There's no percentage cap on rent increases. However, rent can only rise once every 12 months, not during a fixed term, and only with long written notice.",
  },
  {
    q: "How much notice for a rent increase in Newfoundland?",
    a: "Under s. 16(3) of the Residential Tenancies Act, 2018, landlords must give at least 6 months' written notice for a month-to-month or fixed-term tenancy, and at least 8 weeks' written notice for a week-to-week tenancy. Short notice is not valid.",
  },
  {
    q: "How often can rent go up in Newfoundland?",
    a: "Not during the first 12 months of the tenancy, not during a fixed term, and not more than once in any 12-month period (s. 16(1)–(2)).",
  },
  {
    q: "Can my landlord raise rent during my lease in Newfoundland?",
    a: "No. Rent is fixed for the term of a fixed-term lease; a new rent can only take effect on renewal or in a periodic tenancy, with proper notice.",
  },
];

export default function NewfoundlandRentIncreaseRulesPage() {
  return (
    <>
      <ArticleSchema
        headline={"Newfoundland & Labrador Rent Increase Rules: How Much and How Often"}
        description={"Newfoundland and Labrador has no rent control, so there's no percentage cap — but rent can rise only once a year with long written notice. How the timing and notice rules protect you."}
        url="https://leaseplain.com/blog/newfoundland-rent-increase-rules"
        datePublished="2026-09-11"
        dateModified="2026-12-24"
        keywords={["newfoundland rent increase", "is there rent control in newfoundland", "how much can landlord raise rent newfoundland"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "Newfoundland Rent Increase Rules", href: "https://leaseplain.com/blog/newfoundland-rent-increase-rules" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/newfoundland-rent-increase-rules",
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
                <span>Newfoundland Rent Increase Rules</span>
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
                Newfoundland Rent Increase Rules: No Cap, But Real Limits
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Newfoundland and Labrador is one of the provinces with no rent control — there&apos;s no percentage limit on increases. But timing and notice rules still apply, and they&apos;re your main protection.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "Newfoundland has <strong>no rent control</strong> — there's no percentage cap on increases.",
                  "Notice is at least <strong>6 months</strong> (month-to-month or fixed-term) or <strong>8 weeks</strong> (week-to-week) under s. 16(3).",
                  "No increase is allowed during the <strong>first 12 months</strong> of a tenancy, during a fixed term, or more than once every 12 months (s. 16(1)–(2)).",
                  "A <strong>short-notice</strong> increase isn't valid.",
                  "A new rent can only take effect on <strong>renewal or in a periodic tenancy</strong>, with proper notice.",
                ]} />
                <ContextCta variant="rent-increase" province="NL" ctaId="blog_newfoundland_rent_increase_rules_after_takeaways" />
                <ReviewedByline jurisdiction="Newfoundland and Labrador's Residential Tenancies Act, 2018" updated="December 2026" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">No Cap on the Amount</h2>
                  <p className="text-slate-700 leading-relaxed">Newfoundland and Labrador has <strong>no rent control</strong>, so there&apos;s no legal maximum percentage for a rent increase. The <strong>timing and notice rules</strong> — plus your ability to move — are the real protections.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Only Once Every 12 Months</h2>
                  <p className="text-slate-700 leading-relaxed">Rent can&apos;t be increased <strong>more than once in a 12-month period</strong>, and not during a fixed term.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Long Written Notice</h2>
                  <p className="text-slate-700 leading-relaxed">Under <strong>s. 16(3)</strong> of Newfoundland and Labrador&apos;s Residential Tenancies Act, 2018, the landlord must give substantial signed written notice effective on the first day of a rental period: <strong>at least 6 months</strong> for a month-to-month or fixed-term tenancy, and <strong>at least 8 weeks</strong> for a week-to-week tenancy. Rent also cannot be raised during the first 12 months of a tenancy (s. 16(2)). Short notice isn&apos;t valid.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Your Real Leverage</h2>
                  <p className="text-slate-700 leading-relaxed">Because there&apos;s no cap, the market and your lease are the main checks. A fixed-term lease locks your rent for the whole term. If an increase is unaffordable, you can give notice and move at the end of your term.</p>
                </div>

                <ContextCta variant="lease-check" province="NL" ctaId="blog_newfoundland_rent_increase_rules_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Is there a 2027 rent increase limit in Newfoundland and Labrador?</h2>
                  <p className="text-slate-700 leading-relaxed">No. Newfoundland and Labrador has no annual percentage limit, so there is no 2027 guideline figure to look up. What still applies in 2027 are the timing and written-notice rules described above. See the <Link href="/rent-increase-rules-canada" className="text-blue-600 hover:underline">2027 limits for every province</Link>.</p>
                </div>

                <div>
                  <p className="text-slate-700 leading-relaxed">Want the other provinces side by side? Our <Link href="/rent-increase-rules-canada" className="text-blue-600 hover:underline">rent increase rules by province</Link> table shows each province&apos;s 2026 and 2027 limits, notice periods and how to dispute an increase.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your increase timing</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Confirm whether an increase&apos;s timing and notice are valid with our free tool.
                  </p>
                  <Link href="/tools/rent-increase-calculator" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center">
                    Rent Increase Calculator
                  </Link>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Articles</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "Newfoundland Security Deposit Rules", href: "/blog/newfoundland-security-deposit-rules" },
                      { label: "Notice to End a Tenancy in Newfoundland", href: "/blog/newfoundland-notice-to-end-tenancy" },
                      { label: "The Newfoundland Eviction Process", href: "/blog/newfoundland-eviction-process" },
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
                <ToolsHubCard />
              </aside>
            </div>
          </section>
          <ReviewedBy path="/blog/newfoundland-rent-increase-rules" />
        </main>

        <Footer />
      </div>
    </>
  );
}
