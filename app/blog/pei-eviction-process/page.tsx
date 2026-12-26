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
import ToolsHubCard from "@/components/ToolsHubCard";

import TenantHelpCities from "@/components/TenantHelpCities";
export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "The PEI Eviction Process: Notices & Your Rights | LeasePlain",
  description: "An eviction notice in PEI isn't an automatic removal. The notice types, the 20-day unpaid-rent notice (Form 4(A)) with its 10-day window to pay or dispute, and how to dispute through IRAC's Residential Tenancy Office.",
  path: "/blog/pei-eviction-process",
  ogDescription: "PEI eviction notice types, the Form 4(A) 20-day notice and 10-day pay-or-dispute window, and the IRAC process.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-12-06T00:00:00Z",
  image: "/blog/pei-eviction-process/opengraph-image.png",
  keywords: ["pei eviction process", "form 4a pei", "how to fight eviction pei", "residential tenancy office pei", "eviction prince edward island"],
});

const faqItems = [
  {
    q: "Can my landlord evict me without IRAC in PEI?",
    a: "No. A landlord can serve a notice, but removing you over your objection goes through the Residential Tenancy Office (IRAC). Locking you out is illegal.",
  },
  {
    q: "What is Form 4(A) in PEI?",
    a: "Form 4(A) is the notice of termination for unpaid rent. Its end date must be at least 20 days after you receive it. Within 10 days you can pay the overdue rent, which cancels the notice, or dispute it (Residential Tenancy Act, s. 60).",
  },
  {
    q: "How do I fight an eviction in PEI?",
    a: "Respond before the deadline and make your case to the Residential Tenancy Office, with your lease, payment records, and evidence. Appeals go to IRAC.",
  },
  {
    q: "Who runs residential tenancies in PEI?",
    a: "The Residential Tenancy Office, part of the Island Regulatory and Appeals Commission (IRAC).",
  },
];

export default function PeiEvictionProcessPage() {
  return (
    <>
      <ArticleSchema
        headline={"The PEI Eviction Process: Notices, IRAC & Your Rights"}
        description={"An eviction notice in PEI isn't an automatic removal. The notice types, the 20-day unpaid-rent notice (Form 4(A)) with its 10-day window to pay or dispute, and how to dispute through IRAC's Residential Tenancy Office."}
        url="https://leaseplain.com/blog/pei-eviction-process"
        datePublished="2026-09-11"
        dateModified="2026-12-06"
        keywords={["pei eviction process", "form 4a pei", "how to fight eviction pei"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "PEI Eviction Process", href: "https://leaseplain.com/blog/pei-eviction-process" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/pei-eviction-process",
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
                <span>PEI Eviction Process</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Prince Edward Island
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
                The PEI Eviction Process: Notices &amp; Your Rights
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                A notice of eviction in PEI is the start of a process, not the end of your tenancy. Knowing the notice types and your right to pay or dispute can change the outcome.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "Removing you over your objection goes through the <strong>Residential Tenancy Office (IRAC)</strong>; lockouts are illegal.",
                  "<strong>Form 4(A)</strong> is the unpaid-rent notice: at least <strong>20 days</strong>, and within <strong>10 days</strong> you can pay (which cancels it) or dispute it.",
                  "Paying the overdue rent <strong>usually stops</strong> the eviction.",
                  "<strong>Respond before the deadline</strong> with your lease, payment records, and evidence; appeals go to IRAC.",
                  "Residential tenancies are run by the <strong>Residential Tenancy Office (IRAC)</strong>.",
                ]} />
                <ContextCta variant="notice-check" province="PE" ctaId="blog_pei_eviction_process_after_takeaways" />
                <ReviewedByline jurisdiction="Prince Edward Island's Residential Tenancy Act" updated="December 2026" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">A Notice Is Not an Eviction</h2>
                  <p className="text-slate-700 leading-relaxed">In PEI, a landlord can serve a notice, but they <strong>can&apos;t remove you themselves</strong>. The <strong>Residential Tenancy Office</strong> (part of IRAC) decides disputes and issues orders. Only that process — not the landlord — can end your tenancy over your objection.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">The Main Notice Types</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">What you&apos;re facing depends on the notice:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li><strong>Unpaid rent — Form 4(A):</strong> the end date must be at least <strong>20 days</strong> after you get it; within <strong>10 days</strong> you can pay the overdue rent (which cancels it) or dispute it (s. 60).</li>
                    <li><strong>Other cause</strong> (breach, damage): set notice periods apply.</li>
                    <li><strong>Owner use, renovation, or sale:</strong> longer notice on the proper form.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Respond</h2>
                  <p className="text-slate-700 leading-relaxed">Don&apos;t just move out. For unpaid rent, paying within the window voids the notice. Otherwise you can dispute it at the <strong>Residential Tenancy Office</strong> within the time limit — appeals go to IRAC.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Build Your Evidence</h2>
                  <p className="text-slate-700 leading-relaxed">Keep the notice, your rent records, texts and emails, photos, and any witnesses. Documentation is what decides a disputed eviction.</p>
                </div>

                <ContextCta variant="lawyer" province="PE" ctaId="blog_pei_eviction_process_before_faq" />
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
                      { label: "Notice to End a Tenancy in PEI", href: "/blog/pei-notice-to-end-tenancy" },
                      { label: "PEI Rent Increase Rules", href: "/blog/pei-rent-increase-rules" },
                      { label: "PEI Security Deposit Rules", href: "/blog/pei-security-deposit-rules" },
                      { label: "PEI Tenant Rights", href: "/canada/prince-edward-island" },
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
          <TenantHelpCities province="PE" />
          <ReviewedBy path="/blog/pei-eviction-process" />
        </main>

        <Footer />
      </div>
    </>
  );
}
