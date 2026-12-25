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

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Manitoba Security Deposit Rules: Half a Month & Getting It Back | LeasePlain",
  description: "In Manitoba a security deposit can't exceed half a month's rent, must earn interest, and has to be returned within 14 days of the tenancy ending. The rules on deductions and how to get your deposit back.",
  path: "/blog/manitoba-security-deposit-rules",
  ogDescription: "Deposit cap, interest, and the 14-day return rule in Manitoba — plus what a landlord can deduct.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-09-11T00:00:00Z",
  image: "/blog/manitoba-security-deposit-rules/opengraph-image.png",
  keywords: ["manitoba security deposit", "damage deposit manitoba", "getting deposit back manitoba", "how much deposit manitoba", "security deposit interest manitoba"],
});

const faqItems = [
  {
    q: "How much can a landlord charge for a deposit in Manitoba?",
    a: "No more than half of one month's rent for the security deposit, calculated on the full rent. If the landlord allows a pet, they may also charge a separate pet damage deposit of up to one full month's rent (collected on or after August 1, 2014; not allowed for service animals). Extra cleaning or key deposits are not permitted.",
  },
  {
    q: "When do I get my deposit back in Manitoba?",
    a: "Within 14 days of the tenancy ending if the landlord has no claim against it. If they want to keep part of it for unpaid rent or damage, they must make a claim rather than simply withholding it.",
  },
  {
    q: "Does my deposit earn interest in Manitoba?",
    a: "Yes. The landlord must hold your deposit in trust and pay interest at the province's set rate, which is added when the deposit is returned.",
  },
  {
    q: "What if my landlord won't return my deposit in Manitoba?",
    a: "Contact the Residential Tenancies Branch (RTB). The Branch can order the deposit returned and decide any claim. Move-out photos and your inspection notes are strong evidence.",
  },
];

export default function ManitobaSecurityDepositRulesPage() {
  return (
    <>
      <ArticleSchema
        headline={"Manitoba Security Deposit Rules: How Much, Interest & Refunds"}
        description={"In Manitoba a security deposit can't exceed half a month's rent, must earn interest, and has to be returned within 14 days of the tenancy ending. The rules on deductions and how to get your deposit back."}
        url="https://leaseplain.com/blog/manitoba-security-deposit-rules"
        datePublished="2026-09-11"
        dateModified="2026-09-11"
        keywords={["manitoba security deposit", "damage deposit manitoba", "getting deposit back manitoba"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "Manitoba Security Deposits", href: "https://leaseplain.com/blog/manitoba-security-deposit-rules" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/manitoba-security-deposit-rules",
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
                <span>Manitoba Security Deposits</span>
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
                Manitoba Security Deposit Rules: Half a Month &amp; Getting It Back
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Manitoba caps what a landlord can hold and gives them a tight deadline to give it back. Here&apos;s exactly what a landlord can charge, what they can keep, and how to recover your deposit.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "Manitoba caps the security deposit at <strong>half a month's rent</strong>; landlords who allow pets may also charge a <strong>pet damage deposit up to one month's rent</strong> (not for service animals).",
                  "It must be <strong>returned within 14 days</strong> of the tenancy ending if the landlord has no claim.",
                  "To keep any of it, the landlord must <strong>make a claim</strong> — not just withhold it; deductions only for unpaid rent or damage.",
                  "The deposit is <strong>held in trust and earns interest</strong> at the province's set rate.",
                  "Dispute an unfair hold through the <strong>Residential Tenancies Branch (RTB)</strong> — photos and inspection notes are strong evidence.",
                ]} />
                <ContextCta variant="deposit" province="MB" ctaId="blog_manitoba_security_deposit_rules_after_takeaways" />
                <ReviewedByline jurisdiction="Manitoba's Residential Tenancies Act" updated="September 2026" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How Much Can They Charge?</h2>
                  <p className="text-slate-700 leading-relaxed">In Manitoba a <strong>security deposit can&apos;t be more than half of one month&apos;s rent</strong>, calculated on the full rent — not a discounted or promotional rate. If a landlord permits a pet, Manitoba&apos;s Residential Tenancies Act also allows a <strong>separate pet damage deposit of up to one full month&apos;s rent</strong> (one per unit, not permitted for service animals). Extra cleaning or key deposits are not allowed.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Your Deposit Earns Interest</h2>
                  <p className="text-slate-700 leading-relaxed">The landlord holds your deposit in trust, and it must <strong>earn interest</strong> at the rate set by the province each year. It&apos;s modest, but it&apos;s owed to you when the deposit is returned.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">The 14-Day Return Rule</h2>
                  <p className="text-slate-700 leading-relaxed">After your tenancy ends, the landlord generally has <strong>14 days</strong> to return your deposit (with interest) if they have no claim against it. If they want to keep part of it for unpaid rent or damage, they must make a claim — they can&apos;t simply hold onto it.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What They Can Deduct</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Deductions are limited to specific things:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li><strong>Unpaid rent</strong> you owe at the end of the tenancy.</li>
                    <li><strong>Damage</strong> beyond normal wear and tear.</li>
                    <li><strong>Not</strong> normal wear and tear — faded paint, worn carpet, minor marks.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">If There&apos;s a Dispute</h2>
                  <p className="text-slate-700 leading-relaxed">If the landlord won&apos;t return your deposit or you disagree with a deduction, contact Manitoba&apos;s <strong>Residential Tenancies Branch (RTB)</strong>. The Branch can order the deposit returned and resolve the claim. Take photos at move-out to back up your case.</p>
                </div>

                <ContextCta variant="lease-check" province="MB" ctaId="blog_manitoba_security_deposit_rules_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">How much should you get back?</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Estimate your deposit refund and the landlord&apos;s deadline with our free calculator.
                  </p>
                  <Link href="/tools/deposit-calculator" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center">
                    Deposit Return Calculator
                  </Link>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Articles</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "Manitoba Rent Increase Rules", href: "/blog/manitoba-rent-increase-rules" },
                      { label: "Notice to End a Tenancy in Manitoba", href: "/blog/manitoba-notice-to-end-tenancy" },
                      { label: "Security Deposit Rules Across Canada", href: "/blog/security-deposit-rules-canada" },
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
                <ToolsHubCard />
              </aside>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
