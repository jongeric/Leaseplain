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
  description: "In New Brunswick only a Residential Tenancies Officer or a Court of King's Bench judge can evict you. How the Tenant and Landlord Relations Office handles evictions, unpaid rent notices and retaliation.",
  path: "/blog/new-brunswick-eviction-process",
  ogDescription: "New Brunswick eviction notice types, 7-day pay windows, and how the Tenant and Landlord Relations Office handles eviction applications.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-12-14T00:00:00Z",
  image: "/blog/new-brunswick-eviction-process/opengraph-image.png",
  keywords: ["new brunswick eviction process", "notice to vacate new brunswick", "how to fight eviction new brunswick", "residential tenancies tribunal nb", "eviction nb"],
});

const faqItems = [
  {
    q: "Can my landlord evict me without an order in New Brunswick?",
    a: "No. Only a Residential Tenancies Officer or a judge of the Court of King's Bench can evict a tenant, and a sheriff only acts under such an order. Locks can only be changed with an officer's written permission or with a sheriff present during an eviction.",
  },
  {
    q: "How much time do I get for unpaid rent in New Brunswick?",
    a: "A Notice to Vacate gives you seven days to pay the rent owed; if you pay, you don't have to leave. If rent goes unpaid again, a Final Notice to Vacate sets a move-out date at least 15 days after service and can't be cancelled by paying.",
  },
  {
    q: "How do I fight an eviction in New Brunswick?",
    a: "When the Tenant and Landlord Relations Office contacts you about the landlord's application, provide your evidence (lease, rent records, messages, photos). The Office investigates and decides whether the eviction proceeds.",
  },
  {
    q: "Who runs residential tenancies in New Brunswick?",
    a: "The Tenant and Landlord Relations Office (1-888-762-8600, renting@gnb.ca) handles applications, holds security deposits and decides eviction applications; only a Residential Tenancies Officer or a Court of King's Bench judge can order an eviction.",
  },
];

export default function NewBrunswickEvictionProcessPage() {
  return (
    <>
      <ArticleSchema
        headline={"The New Brunswick Eviction Process: Notices, Officers & Your Rights"}
        description={"How evictions work in New Brunswick: the Landlord Application for Assistance, the tenant's chance to respond, Notice to Vacate and Final Notice to Vacate for unpaid rent, and protection from retaliatory evictions."}
        url="https://leaseplain.com/blog/new-brunswick-eviction-process"
        datePublished="2026-09-11"
        dateModified="2026-12-14"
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

        <main id="main-content">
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
                The New Brunswick Eviction Process: Notices &amp; Your Rights
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                In New Brunswick a landlord can&apos;t evict you on their own: only a Residential Tenancies Officer or a judge of the Court of King&apos;s Bench can. The landlord applies to the Tenant and Landlord Relations Office, which contacts you for your side and decides. For unpaid rent, paying within seven days of a Notice to Vacate means you don&apos;t have to leave.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "Only a <strong>Residential Tenancies Officer</strong> or a <strong>Court of King's Bench judge</strong> can evict a tenant.",
                  "The landlord applies to the <strong>Tenant and Landlord Relations Office</strong>, which contacts you so you can give evidence, then decides.",
                  "Unpaid rent: pay within <strong>seven days</strong> of a Notice to Vacate and you don't have to leave; a Final Notice to Vacate gives at least <strong>15 days</strong>.",
                  "Locks can't be changed without an officer's written permission or a sheriff present; your belongings can't be withheld.",
                  "Retaliation notice? Apply to the Office <strong>within 15 days</strong> of being served.",
                ]} />
                <ContextCta variant="notice-check" province="NB" ctaId="blog_new_brunswick_eviction_process_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="New Brunswick's Residential Tenancies Act" />
                <TableOfContents />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a New Brunswick landlord evict you on their own?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">No. According to the Government of New Brunswick, an eviction is a legal proceeding: only a <strong>Residential Tenancies Officer</strong> or a judge of the <strong>Court of King&apos;s Bench</strong> can evict a tenant, and a sheriff only acts under such an order. Locks can only be changed with a Residential Tenancies Officer&apos;s written permission or in the presence of a sheriff during an eviction, and a landlord can&apos;t withhold or dispose of your belongings.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How does an eviction work in New Brunswick?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">If a tenant doesn&apos;t move out after a rental agreement ends, the landlord can apply for an eviction:</p>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3"><li><strong>Step 1:</strong> the landlord files a Landlord Application for Assistance with the Tenant and Landlord Relations Office, with a copy of the Notice of Termination, Notice to Vacate, Final Notice to Vacate or Notice to Quit that was served.</li><li><strong>Step 2:</strong> the Office contacts the tenant, who can provide evidence to disagree with the eviction.</li><li><strong>Step 3:</strong> the Office investigates and decides whether the eviction will proceed.</li></ul>                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What happens if you don&apos;t pay rent?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The landlord can serve a <strong>Notice to Vacate</strong> showing the amount owed. If you pay within <strong>seven days</strong>, you don&apos;t need to leave. If rent goes unpaid again, the landlord may serve a <strong>Final Notice to Vacate</strong>: it can&apos;t be cancelled by paying, and the move-out date must be at least <strong>15 days</strong> after you are served.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can you be evicted for complaining about your landlord?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">No. If you get a notice after making a complaint, file a Tenant Application for Assistance with the Tenant and Landlord Relations Office, with the notice, <strong>within 15 days</strong> of being served. Staff will assess the case. Contact: 1-888-762-8600 or renting@gnb.ca.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">For the notice periods a tenant or landlord must give, see <Link href="/blog/new-brunswick-notice-to-end-tenancy" className="text-blue-600 hover:underline">notice to end a tenancy in New Brunswick</Link>.</p>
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
