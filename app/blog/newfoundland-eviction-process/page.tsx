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

import TenantHelpCities from "@/components/TenantHelpCities";
import ReviewedBy from "@/components/ReviewedBy";
export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "The Newfoundland Eviction Process: Notices & Your Rights | LeasePlain",
  description: "An eviction notice in Newfoundland and Labrador isn't an automatic removal. The notice types, the pay-and-stay window for unpaid rent, and how Residential Tenancies (Government Services) decides disputes.",
  path: "/blog/newfoundland-eviction-process",
  ogDescription: "Newfoundland eviction notice types, pay windows, and the Residential Tenancies process.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-09-11T00:00:00Z",
  image: "/blog/newfoundland-eviction-process/opengraph-image.png",
  keywords: ["newfoundland eviction process", "eviction notice newfoundland", "how to fight eviction newfoundland", "residential tenancies newfoundland", "eviction nl"],
});

const faqItems = [
  {
    q: "Can my landlord evict me without Residential Tenancies in Newfoundland?",
    a: "No. A landlord can serve a notice, but removing you over your objection goes through Residential Tenancies (Government Services). Locking you out is illegal.",
  },
  {
    q: "How long is an eviction notice for unpaid rent in Newfoundland?",
    a: "Once rent is 5 days or more overdue, the landlord can serve a notice requiring you to vacate at least 10 days after it is served (3 days overdue and a 3-day notice for week-to-week). If you pay all the overdue rent, including any late fee, before the vacate date, the notice is void, but only for the first two such notices in a 12-month period (s. 19).",
  },
  {
    q: "How do I fight an eviction in Newfoundland?",
    a: "Respond before the deadline and make your case to Residential Tenancies, with your lease, payment records, and evidence. For unpaid rent, paying all the overdue rent, including any late fee, before the vacate date voids the notice, but only for the first two such notices in a 12-month period (s. 19).",
  },
  {
    q: "Who runs residential tenancies in Newfoundland?",
    a: "Residential Tenancies, administered through the Department of Government Services.",
  },
];

export default function NewfoundlandEvictionProcessPage() {
  return (
    <>
      <ArticleSchema
        headline={"The Newfoundland & Labrador Eviction Process: Notices & Your Rights"}
        description={"An eviction notice in Newfoundland and Labrador isn't an automatic removal. The notice types, the pay-and-stay window for unpaid rent, and how Residential Tenancies (Government Services) decides disputes."}
        url="https://leaseplain.com/blog/newfoundland-eviction-process"
        datePublished="2026-09-11"
        dateModified="2026-09-11"
        keywords={["newfoundland eviction process", "eviction notice newfoundland", "how to fight eviction newfoundland"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "Newfoundland Eviction Process", href: "https://leaseplain.com/blog/newfoundland-eviction-process" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/newfoundland-eviction-process",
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
                <span>Newfoundland Eviction Process</span>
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
                The Newfoundland Eviction Process: Notices &amp; Your Rights
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                An eviction notice in Newfoundland and Labrador is the start of a process, not the end of your tenancy. Knowing the notice types and your right to pay or dispute can change the outcome.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "Removing you over your objection goes through <strong>Residential Tenancies (Government Services)</strong>; lockouts are illegal.",
                  "Unpaid rent: once rent is <strong>5 days or more</strong> overdue, the landlord can serve a notice to vacate at least <strong>10 days</strong> after it is served (s. 19).",
                  "Paying all overdue rent before the vacate date <strong>voids the notice</strong>, but only for the first two such notices in 12 months (s. 19).",
                  "<strong>Respond before the deadline</strong> with your lease, payment records, and evidence.",
                  "Residential tenancies are administered through <strong>Government Services</strong>.",
                ]} />
                <ContextCta variant="notice-check" province="NL" ctaId="blog_newfoundland_eviction_process_after_takeaways" />
                <ReviewedByline jurisdiction="Newfoundland and Labrador's Residential Tenancies Act, 2018" updated="September 2026" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">A Notice Is Not an Eviction</h2>
                  <p className="text-slate-700 leading-relaxed">In Newfoundland and Labrador, a landlord can serve a notice, but they <strong>can&apos;t remove you themselves</strong>. <strong>Residential Tenancies</strong> (Government Services) decides disputes and issues orders. Only that process — not the landlord — can end your tenancy over your objection.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">The Main Notice Types</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">What you&apos;re facing depends on the notice:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li><strong>Unpaid rent:</strong> once rent is <strong>5 days or more</strong> overdue, the landlord can serve a notice to vacate at least <strong>10 days</strong> after service; paying all overdue rent before the vacate date voids it, for the first two such notices in 12 months.</li>
                    <li><strong>Other cause</strong> (breach, damage): set notice periods apply.</li>
                    <li><strong>No-fault end of a periodic tenancy:</strong> the landlord may give <strong>3 months&apos;</strong> notice.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Respond</h2>
                  <p className="text-slate-700 leading-relaxed">Don&apos;t just move out. For unpaid rent, paying all the overdue rent, including any late fee, before the vacate date voids the notice, but only for the first two such notices in a 12-month period. Otherwise you can dispute it through <strong>Residential Tenancies</strong>, which reviews the evidence.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Build Your Evidence</h2>
                  <p className="text-slate-700 leading-relaxed">Keep the notice, your rent records, texts and emails, photos, and any witnesses. Documentation is what decides a disputed eviction.</p>
                </div>

                <ContextCta variant="lawyer" province="NL" ctaId="blog_newfoundland_eviction_process_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Is your notice valid?</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Check the notice type and days given against the rules with our free checker.
                  </p>
                  <Link href="/tools/eviction-notice-checker" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center">
                    Eviction Notice Checker
                  </Link>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Articles</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "Notice to End a Tenancy in Newfoundland", href: "/blog/newfoundland-notice-to-end-tenancy" },
                      { label: "Newfoundland Rent Increase Rules", href: "/blog/newfoundland-rent-increase-rules" },
                      { label: "Newfoundland Security Deposit Rules", href: "/blog/newfoundland-security-deposit-rules" },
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
          <TenantHelpCities province="NL" />
          <ReviewedBy path="/blog/newfoundland-eviction-process" />
        </main>

        <Footer />
      </div>
    </>
  );
}
