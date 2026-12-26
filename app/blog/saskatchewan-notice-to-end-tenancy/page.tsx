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
export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "How Much Notice to End a Tenancy in Saskatchewan? | LeasePlain",
  description: "How much notice you must give to move out of a Saskatchewan rental, and how much your landlord must give you. Month-to-month notice, owner-occupancy, fixed terms, and what makes a notice valid.",
  path: "/blog/saskatchewan-notice-to-end-tenancy",
  ogDescription: "Tenant and landlord notice periods to end a tenancy in Saskatchewan, explained.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-09-11T00:00:00Z",
  image: "/blog/saskatchewan-notice-to-end-tenancy/opengraph-image.png",
  keywords: ["how much notice to move out saskatchewan", "notice to end tenancy saskatchewan", "one month notice saskatchewan", "landlord notice saskatchewan", "ending tenancy sk"],
});

const faqItems = [
  {
    q: "How much notice do I give to move out in Saskatchewan?",
    a: "For a month-to-month tenancy, at least one full month's written notice, received before the last day of the preceding month. A fixed-term lease doesn't end your tenancy by itself: if you stay after the end date, it usually continues month-to-month.",
  },
  {
    q: "How much notice does my landlord give in Saskatchewan?",
    a: "For owner or family occupancy, at least two months. For unpaid rent, notice once rent is 15 days late (which you can usually remedy by paying). Other grounds have their own notice periods.",
  },
  {
    q: "Do I have to move out when my fixed-term lease ends in Saskatchewan?",
    a: "Not necessarily. If you stay without signing a new term, the tenancy usually continues month-to-month. A landlord still needs a valid reason and proper notice to end it.",
  },
  {
    q: "Where are eviction notices handled in Saskatchewan?",
    a: "Through the Office of Residential Tenancies (ORT), which resolves disputes and issues orders. Only that process, not the landlord directly, can force you out.",
  },
];

export default function SaskatchewanNoticeToEndTenancyPage() {
  return (
    <>
      <ArticleSchema
        headline={"How Much Notice to End a Tenancy in Saskatchewan?"}
        description={"How much notice you must give to move out of a Saskatchewan rental, and how much your landlord must give you. Month-to-month notice, owner-occupancy, fixed terms, and what makes a notice valid."}
        url="https://leaseplain.com/blog/saskatchewan-notice-to-end-tenancy"
        datePublished="2026-09-11"
        dateModified="2026-09-11"
        keywords={["how much notice to move out saskatchewan", "notice to end tenancy saskatchewan", "one month notice saskatchewan"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "Notice to End a Tenancy in Saskatchewan", href: "https://leaseplain.com/blog/saskatchewan-notice-to-end-tenancy" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/saskatchewan-notice-to-end-tenancy",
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
                <span>Notice to End a Tenancy in Saskatchewan</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Saskatchewan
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
                How Much Notice to End a Tenancy in Saskatchewan?
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Ending a tenancy in Saskatchewan depends on the type of tenancy and who&apos;s ending it. Getting the timing right is what makes a notice count. Here&apos;s how it works.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "Monthly tenants give at least <strong>one full month's written notice</strong>, received before the last day of the preceding month.",
                  "A fixed-term lease <strong>continues month-to-month</strong> after its end date; a landlord still needs a valid reason and proper notice.",
                  "Landlord owner/family occupancy needs at least <strong>2 months' notice</strong>.",
                  "Unpaid rent: a landlord can give notice once rent is <strong>15 days late</strong> (usually remediable by paying).",
                  "Eviction notices are handled through the <strong>Office of Residential Tenancies (ORT)</strong> — only that process can force you out.",
                ]} />
                <ContextCta variant="notice-check" province="SK" ctaId="blog_saskatchewan_notice_to_end_tenancy_after_takeaways" />
                <ReviewedByline jurisdiction="Saskatchewan's Residential Tenancies Act, 2006" updated="September 2026" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">If You Want to Move Out (Month-to-Month)</h2>
                  <p className="text-slate-700 leading-relaxed">For a <strong>month-to-month tenancy</strong>, you must give at least <strong>one full month&apos;s written notice</strong>, received <strong>before the last day of the preceding month</strong>. So to leave at the end of a month, the landlord must have your notice before that month begins.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Fixed-Term Leases</h2>
                  <p className="text-slate-700 leading-relaxed">A <strong>fixed-term lease</strong> ends on its end date. If you stay past it without a new agreement, it usually continues as a <strong>month-to-month</strong> tenancy with the same one-month notice rules.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When the Landlord Ends a Tenancy</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A landlord needs a valid reason and the right notice, for example:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li><strong>Owner or family occupancy:</strong> at least <strong>two months&apos; notice</strong>.</li>
                    <li><strong>Unpaid rent:</strong> notice once rent is 15 days late (you can usually pay to remedy).</li>
                    <li><strong>Other grounds:</strong> specific notice periods apply, served through the ORT&apos;s process.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Makes a Notice Valid</h2>
                  <p className="text-slate-700 leading-relaxed">Any notice must be <strong>in writing</strong>, dated, name the rental, and give the correct termination date. Landlord notices are served through the <strong>Office of Residential Tenancies (ORT)</strong>. A defective notice can be disputed — read it carefully before acting.</p>
                </div>

                <ContextCta variant="lawyer" province="SK" ctaId="blog_saskatchewan_notice_to_end_tenancy_before_faq" />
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
                      { label: "The Saskatchewan Eviction Process", href: "/blog/saskatchewan-eviction-process" },
                      { label: "Saskatchewan Security Deposit Rules", href: "/blog/saskatchewan-security-deposit-rules" },
                      { label: "Saskatchewan Rent Increase Rules", href: "/blog/saskatchewan-rent-increase-rules" },
                      { label: "Saskatchewan Tenant Rights", href: "/canada/saskatchewan" },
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
          <TenantHelpCities province="SK" />
        </main>

        <Footer />
      </div>
    </>
  );
}
