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
  title: "How Much Notice to End a Tenancy in New Brunswick? | LeasePlain",
  description: "New Brunswick notice to end a tenancy: one full month for month-to-month, one week for week-to-week, three months before the lease year ends for year-to-year; fixed terms end automatically.",
  path: "/blog/new-brunswick-notice-to-end-tenancy",
  ogDescription: "Tenant and landlord notice periods to end a tenancy in New Brunswick, explained.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-12-14T00:00:00Z",
  image: "/blog/new-brunswick-notice-to-end-tenancy/opengraph-image.png",
  keywords: ["notice to end tenancy new brunswick", "how much notice to move out new brunswick", "notice to quit nb", "ending tenancy new brunswick", "one month notice nb"],
});

const faqItems = [
  {
    q: "How much notice do I give to move out in New Brunswick?",
    a: "One full month's written notice for a month-to-month lease, one full week for week-to-week, and three months before the end of the lease year for year-to-year. A fixed-term lease ends automatically at the end of the agreed period.",
  },
  {
    q: "What must my notice to end a tenancy include?",
    a: "It must be in writing and include the address of the rental unit, the date the tenancy will end, and your signature.",
  },
  {
    q: "What can a landlord do if I don't pay rent in New Brunswick?",
    a: "Serve a Notice to Vacate showing the rent owed. If you pay within seven days, you don't have to leave. If rent goes unpaid again, the landlord may serve a Final Notice to Vacate with a move-out date at least 15 days after service, which can't be cancelled by paying.",
  },
  {
    q: "Can a New Brunswick landlord end my tenancy to renovate?",
    a: "Only with approval. The landlord must first apply to the Tenant and Landlord Relations Office, which investigates and decides whether a Notice of Termination may be served.",
  },
];

export default function NewBrunswickNoticeToEndTenancyPage() {
  return (
    <>
      <ArticleSchema
        headline={"How Much Notice to End a Tenancy in New Brunswick?"}
        description={"How much notice tenants and landlords give to end a tenancy in New Brunswick, what a notice must include, and the reasons a landlord can use, from the Government of New Brunswick."}
        url="https://leaseplain.com/blog/new-brunswick-notice-to-end-tenancy"
        datePublished="2026-09-11"
        dateModified="2026-12-14"
        keywords={["notice to end tenancy new brunswick", "how much notice to move out new brunswick", "notice to quit nb"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "Notice to End a Tenancy in New Brunswick", href: "https://leaseplain.com/blog/new-brunswick-notice-to-end-tenancy" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/new-brunswick-notice-to-end-tenancy",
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
                <span>Notice to End a Tenancy in New Brunswick</span>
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
                How Much Notice to End a Tenancy in New Brunswick?
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                In New Brunswick a tenant gives one full month&apos;s written notice to end a month-to-month lease, one full week for week-to-week, and three months before the end of the lease year for year-to-year. A fixed-term lease ends automatically at the end of the agreed period.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "Month-to-month: <strong>one full month</strong>; week-to-week: <strong>one full week</strong>; year-to-year: <strong>three months</strong> before the lease year ends.",
                  "A <strong>fixed-term lease ends automatically</strong> at the end of the agreed period.",
                  "Your notice must be in writing with the unit address, the end date and your signature.",
                  "Landlords can only use listed reasons; renovation terminations need <strong>prior approval</strong> from the Tenant and Landlord Relations Office.",
                  "Unpaid rent: pay within <strong>seven days</strong> of a Notice to Vacate and you don't have to leave.",
                ]} />
                <ContextCta variant="notice-check" province="NB" ctaId="blog_new_brunswick_notice_to_end_tenancy_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="New Brunswick's Residential Tenancies Act" />
                <TableOfContents />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How much notice does a tenant give to end a lease in New Brunswick?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">According to the Government of New Brunswick, the notice depends on the lease term:</p>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3"><li><strong>Fixed-term lease:</strong> ends automatically at the end of the agreed period.</li><li><strong>Week-to-week:</strong> one full week of notice.</li><li><strong>Month-to-month:</strong> one full month of notice.</li><li><strong>Year-to-year:</strong> three months of notice before the end of the lease year.</li></ul>                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What must a tenant&apos;s notice include?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The notice must be <strong>in writing</strong> and include the address of the rental unit, the date the tenancy will end, and the tenant&apos;s signature.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can you end your lease because of a rent increase?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Yes. A tenant can give notice to end the lease the day before a rent increase would take effect. For a fixed-term, year-to-year or month-to-month lease, give at least one month&apos;s written notice before the increase starts (one week for week-to-week). See <Link href="/blog/new-brunswick-rent-increase-rules" className="text-blue-600 hover:underline">New Brunswick rent increase rules</Link>.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When can a landlord end a tenancy with a Notice of Termination?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The Government of New Brunswick lists these reasons:</p>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3"><li>the landlord or their immediate family intends to live in the unit;</li><li>the unit will be used for something other than residential premises;</li><li>the unit will be renovated significantly, requiring vacant possession;</li><li>the tenant works for the landlord maintaining or managing the property and the job ends.</li></ul>
                  <p className="text-slate-700 leading-relaxed mt-3">To end a tenancy for renovations, the landlord must <strong>first apply to the Tenant and Landlord Relations Office for approval</strong>, and show permits, good faith, that the work needs the unit vacant and is necessary, and that ending the tenancy is the only reasonable way. The Office decides whether the Notice of Termination may be served.</p>                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What about unpaid rent?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">For unpaid rent the landlord serves a <strong>Notice to Vacate</strong> showing the rent owed; if you pay within <strong>seven days</strong>, you don&apos;t have to leave. If rent goes unpaid again, the landlord may serve a <strong>Final Notice to Vacate</strong>, which can&apos;t be cured by paying, with a move-out date at least <strong>15 days</strong> after you are served. See <Link href="/blog/new-brunswick-eviction-process" className="text-blue-600 hover:underline">the New Brunswick eviction process</Link>.</p>
                </div>

                <ContextCta variant="lawyer" province="NB" ctaId="blog_new_brunswick_notice_to_end_tenancy_before_faq" />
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
                      { label: "The New Brunswick Eviction Process", href: "/blog/new-brunswick-eviction-process" },
                      { label: "New Brunswick Security Deposit Rules", href: "/blog/new-brunswick-security-deposit-rules" },
                      { label: "New Brunswick Rent Increase Rules", href: "/blog/new-brunswick-rent-increase-rules" },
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
              </aside>
            </div>
          </section>
          <TenantHelpCities province="NB" />
          <ReviewedBy path="/blog/new-brunswick-notice-to-end-tenancy" />
        </main>

        <Footer />
      </div>
    </>
  );
}
