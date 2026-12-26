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
  title: "How Much Notice to End a Tenancy in Nova Scotia? | LeasePlain",
  description: "How much notice you must give to move out of a Nova Scotia rental, and how much your landlord must give you. Month-to-month notice (Form C), year-to-year rules, and what makes a notice valid.",
  path: "/blog/nova-scotia-notice-to-end-tenancy",
  ogDescription: "Tenant and landlord notice to quit periods in Nova Scotia, explained.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-09-11T00:00:00Z",
  image: "/blog/nova-scotia-notice-to-end-tenancy/opengraph-image.png",
  keywords: ["notice to quit nova scotia", "how much notice to move out nova scotia", "form c nova scotia", "ending tenancy nova scotia", "notice period nova scotia"],
});

const faqItems = [
  {
    q: "How much notice do I give to move out in Nova Scotia?",
    a: "For a month-to-month tenancy, at least one month's written notice on Form C, received before the day rent is due. Year-to-year tenancies need at least three months' notice before the anniversary date.",
  },
  {
    q: "What is Form C in Nova Scotia?",
    a: "Form C is the Tenant's Notice to Quit used to end a month-to-month tenancy. It must be in writing, dated, and give at least one month's notice ending on the correct date.",
  },
  {
    q: "Can I end my lease early in Nova Scotia?",
    a: "In specific situations — such as fleeing domestic violence or needing long-term/continuing care — a tenant can end a fixed-term tenancy early using Form G or Form H with the required confirmation.",
  },
  {
    q: "How much notice does my landlord give for unpaid rent?",
    a: "A 10-day notice (Form D), which can be served once rent is 3 days late. Paying the overdue rent within that 10-day window cancels the notice.",
  },
];

export default function NovaScotiaNoticeToEndTenancyPage() {
  return (
    <>
      <ArticleSchema
        headline={"How Much Notice to End a Tenancy in Nova Scotia?"}
        description={"How much notice you must give to move out of a Nova Scotia rental, and how much your landlord must give you. Month-to-month notice (Form C), year-to-year rules, and what makes a notice valid."}
        url="https://leaseplain.com/blog/nova-scotia-notice-to-end-tenancy"
        datePublished="2026-09-11"
        dateModified="2026-09-11"
        keywords={["notice to quit nova scotia", "how much notice to move out nova scotia", "form c nova scotia"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "Notice to End a Tenancy in Nova Scotia", href: "https://leaseplain.com/blog/nova-scotia-notice-to-end-tenancy" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/nova-scotia-notice-to-end-tenancy",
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
                <span>Notice to End a Tenancy in Nova Scotia</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Nova Scotia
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
                How Much Notice to End a Tenancy in Nova Scotia?
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Ending a tenancy in Nova Scotia means giving the right notice, on the right form, at the right time. Here&apos;s how much notice you owe, what your landlord owes you, and how to do it properly.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "Monthly tenants give at least <strong>one month's written notice on Form C</strong>, received before the day rent is due.",
                  "<strong>Year-to-year</strong> tenancies need at least <strong>3 months' notice</strong> before the anniversary date.",
                  "Form C is the <strong>Tenant's Notice to Quit</strong> — dated, in writing, ending on the correct date.",
                  "You can end a fixed term early for <strong>domestic violence or care needs</strong>, using Form G or Form H with confirmation.",
                  "A landlord's unpaid-rent notice is <strong>10 days (Form D)</strong>, served once rent is 3 days late — paying within 10 days cancels it.",
                ]} />
                <ContextCta variant="notice-check" province="NS" ctaId="blog_nova_scotia_notice_to_end_tenancy_after_takeaways" />
                <ReviewedByline jurisdiction="Nova Scotia's Residential Tenancies Act" updated="September 2026" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">If You Want to Move Out (Month-to-Month)</h2>
                  <p className="text-slate-700 leading-relaxed">For a <strong>month-to-month tenancy</strong>, you must give at least <strong>one month&apos;s written notice</strong> using <strong>Form C (Tenant&apos;s Notice to Quit)</strong>, and it has to be received before the day rent is due. So to leave at the end of a month, give notice before that month begins.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Year-to-Year and Fixed Terms</h2>
                  <p className="text-slate-700 leading-relaxed"><strong>Year-to-year</strong> tenancies need at least three months' notice before the anniversary date. A <strong>fixed-term lease</strong> ends on its end date; Nova Scotia has specific forms and timelines for leaving at the end of a term — use the right one.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When the Landlord Ends a Tenancy</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A landlord needs a valid reason and the right notice, for example:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li><strong>Unpaid rent:</strong> a <strong>10-day notice (Form D)</strong>, served once rent is 3 days late — paying what&apos;s owed within 10 days cancels the notice.</li>
                    <li><strong>Other grounds</strong> (renovation, owner use, breach): specific longer notice periods apply.</li>
                    <li>The notice must be on the correct form, dated, and state the reason.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Early Termination for Safety or Care</h2>
                  <p className="text-slate-700 leading-relaxed">Nova Scotia lets a tenant end a fixed-term tenancy early in specific situations — including fleeing domestic violence or needing continuing/long-term care — using the province&apos;s early-termination forms (Form G and Form H) with the required confirmation.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Makes a Notice Valid</h2>
                  <p className="text-slate-700 leading-relaxed">Any notice to quit must be <strong>in writing</strong> on the correct form, dated, and give the proper termination date. A defective notice can be challenged through the <strong>Residential Tenancies Program</strong> — so read it carefully before you act.</p>
                </div>

                <ContextCta variant="lawyer" province="NS" ctaId="blog_nova_scotia_notice_to_end_tenancy_before_faq" />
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
                      { label: "The Nova Scotia Eviction Process", href: "/blog/nova-scotia-eviction-process" },
                      { label: "Nova Scotia Security Deposit Rules", href: "/blog/nova-scotia-security-deposit-rules" },
                      { label: "Nova Scotia Rent Increase Rules", href: "/blog/nova-scotia-rent-increase-rules" },
                      { label: "Nova Scotia Tenant Rights", href: "/canada/nova-scotia" },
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
          <TenantHelpCities province="NS" />
        </main>

        <Footer />
      </div>
    </>
  );
}
