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
  title: "The New Brunswick Eviction Process: Notices & Your Rights | LeasePlain",
  description: "An eviction notice in New Brunswick isn't an automatic removal. The notice types, the 15-day/7-day pay window for unpaid rent, and how the Residential Tenancies Tribunal decides disputes.",
  path: "/blog/new-brunswick-eviction-process",
  ogDescription: "New Brunswick eviction notice types, pay windows, and the Residential Tenancies Tribunal process.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-09-11T00:00:00Z",
  image: "/blog/new-brunswick-eviction-process/opengraph-image.png",
  keywords: ["new brunswick eviction process", "notice to vacate new brunswick", "how to fight eviction new brunswick", "residential tenancies tribunal nb", "eviction nb"],
});

const faqItems = [
  {
    q: "Can my landlord evict me without the Tribunal in New Brunswick?",
    a: "No. A landlord can serve a notice, but removing you over your objection goes through the Residential Tenancies Tribunal. Locking you out or removing your belongings is illegal.",
  },
  {
    q: "How long is an eviction notice for unpaid rent in New Brunswick?",
    a: "A Notice to Vacate of at least 15 days, which you can usually cancel by paying the overdue rent within 7 days of being served.",
  },
  {
    q: "How do I fight an eviction in New Brunswick?",
    a: "Respond before the deadline and make your case to the Residential Tenancies Tribunal, with your lease, payment records, and evidence. For unpaid rent, paying within the window cancels the notice.",
  },
  {
    q: "Who runs residential tenancies in New Brunswick?",
    a: "Evictions go through the Residential Tenancies Tribunal; only a Residential Tenancies Officer or a judge of the Court of King's Bench can evict a tenant. The Tenant and Landlord Relations Office holds security deposits and takes tenant applications.",
  },
];

export default function NewBrunswickEvictionProcessPage() {
  return (
    <>
      <ArticleSchema
        headline={"The New Brunswick Eviction Process: Notices, the Tribunal & Your Rights"}
        description={"An eviction notice in New Brunswick isn't an automatic removal. The notice types, the 15-day/7-day pay window for unpaid rent, and how the Residential Tenancies Tribunal decides disputes."}
        url="https://leaseplain.com/blog/new-brunswick-eviction-process"
        datePublished="2026-09-11"
        dateModified="2026-09-11"
        keywords={["new brunswick eviction process", "notice to vacate new brunswick", "how to fight eviction new brunswick"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "New Brunswick Eviction Process", href: "https://leaseplain.com/blog/new-brunswick-eviction-process" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/new-brunswick-eviction-process",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <ReadingProgress />

        <main>
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
                <Link href="/" className="hover:underline">Home</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <Link href="/blog" className="hover:underline">Blog</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>New Brunswick Eviction Process</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  New Brunswick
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
                The New Brunswick Eviction Process: Notices &amp;amp; Your Rights
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                A notice to vacate in New Brunswick is the start of a process, not the end of your tenancy. Knowing the notice types and your right to pay or dispute can change the outcome.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "Removing you over your objection goes through the <strong>Residential Tenancies Tribunal</strong>; lockouts and removing belongings are illegal.",
                  "An unpaid-rent <strong>Notice to Vacate is at least 15 days</strong>, usually cancellable by paying within 7 days of service.",
                  "<strong>Respond before the deadline</strong> with your lease, payment records, and evidence.",
                  "Paying the overdue rent <strong>within the window cancels</strong> the notice.",
                  "The Tribunal (Service NB) also <strong>holds deposits</strong> and resolves disputes.",
                ]} />
                <ContextCta variant="notice-check" province="NB" ctaId="blog_new_brunswick_eviction_process_after_takeaways" />
                <ReviewedByline jurisdiction="New Brunswick's Residential Tenancies Act" updated="September 2026" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">A Notice Is Not an Eviction</h2>
                  <p className="text-slate-700 leading-relaxed">In New Brunswick, a landlord can serve a notice, but they <strong>can&apos;t remove you themselves</strong>. The <strong>Residential Tenancies Tribunal</strong> (Service New Brunswick) decides disputes and issues orders. Only that process — not the landlord — can end your tenancy over your objection.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">The Main Notice Types</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">What you&apos;re facing depends on the notice:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li><strong>Unpaid rent:</strong> a Notice to Vacate of at least <strong>15 days</strong>; you can usually cancel it by paying within <strong>7 days</strong>.</li>
                    <li><strong>Other cause</strong> (breach, damage): set notice periods apply.</li>
                    <li><strong>Owner use or other grounds:</strong> longer notice, with the reason stated.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Respond</h2>
                  <p className="text-slate-700 leading-relaxed">Don&apos;t just move out. For unpaid rent, paying within the window cancels the notice. Otherwise, you can dispute it with the <strong>Residential Tenancies Tribunal</strong>, which reviews the evidence from both sides.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Build Your Evidence</h2>
                  <p className="text-slate-700 leading-relaxed">Keep the notice, your rent records, texts and emails, photos, and any witnesses. Documentation is what decides a disputed eviction.</p>
                </div>

                <ContextCta variant="lawyer" province="NB" ctaId="blog_new_brunswick_eviction_process_before_faq" />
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
                      { label: "Notice to End a Tenancy in New Brunswick", href: "/blog/new-brunswick-notice-to-end-tenancy" },
                      { label: "New Brunswick Rent Increase Rules", href: "/blog/new-brunswick-rent-increase-rules" },
                      { label: "New Brunswick Security Deposit Rules", href: "/blog/new-brunswick-security-deposit-rules" },
                      { label: "New Brunswick Tenant Rights", href: "/canada/new-brunswick" },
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
          <TenantHelpCities province="NB" />
          <ReviewedBy path="/blog/new-brunswick-eviction-process" />
        </main>

        <Footer />
      </div>
    </>
  );
}
