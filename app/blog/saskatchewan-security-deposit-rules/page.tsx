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

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Saskatchewan Damage Deposit: 1-Month Cap & 7 Business Days | LeasePlain",
  description: "A Saskatchewan security deposit is capped at one month's rent. The landlord has 7 business days after move-out to repay or claim it; you have 60 days to apply to the ORT.",
  path: "/blog/saskatchewan-security-deposit-rules",
  ogDescription: "Deposit cap, the 50% rule, the 7-business-day return deadline and the 60-day ORT application window in Saskatchewan.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-12-14T00:00:00Z",
  image: "/blog/saskatchewan-security-deposit-rules/opengraph-image.png",
  keywords: ["saskatchewan security deposit", "damage deposit saskatchewan", "getting deposit back saskatchewan", "how much deposit saskatchewan", "security deposit rules sk"],
});

const faqItems = [
  {
    q: "How much can a landlord charge for a security deposit in Saskatchewan?",
    a: "No more than one month's rent, and only one deposit. A landlord can require at most 50% when the tenancy agreement is signed, with the balance due within two months after you take possession (Residential Tenancies Act, 2006, s. 26).",
  },
  {
    q: "How long does a Saskatchewan landlord have to return a security deposit?",
    a: "Seven business days after the landlord knows, or should reasonably know, that you have moved out. In that time they must pay back the deposit with any accrued interest, or pay back the part they aren't claiming and serve a notice of claim for the rest. The notice only has to be served if you gave a forwarding address (s. 32).",
  },
  {
    q: "Do you earn interest on a security deposit in Saskatchewan?",
    a: "Only if the tenancy lasts five years or more. Under the Regulations, no interest is payable on a tenancy shorter than five years.",
  },
  {
    q: "Can I use my security deposit as my last month's rent in Saskatchewan?",
    a: "Not unless the landlord agrees in writing (s. 27). The deposit is held in trust as security, not prepaid rent.",
  },
  {
    q: "What if my Saskatchewan landlord won't return my deposit?",
    a: "Apply to the Office of Residential Tenancies (ORT) within 60 days after the tenancy ends. The filing fee is $50, subject to The Fee Waiver Act. The landlord must file the disputed amount with the director, and if they don't pay by the date set the ORT may order the landlord to pay it to you.",
  },
];

export default function SaskatchewanSecurityDepositRulesPage() {
  return (
    <>
      <ArticleSchema
        headline={"Saskatchewan Security Deposit Rules: How Much, and When You Get It Back"}
        description={"A Saskatchewan security deposit can't exceed one month's rent, with at most half due at signing. The landlord has 7 business days after move-out to repay it or serve a claim, and tenants have 60 days to apply to the ORT."}
        url="https://leaseplain.com/blog/saskatchewan-security-deposit-rules"
        datePublished="2026-09-11"
        dateModified="2026-12-14"
        keywords={["saskatchewan security deposit", "damage deposit saskatchewan", "getting deposit back saskatchewan"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "Saskatchewan Security Deposits", href: "https://leaseplain.com/blog/saskatchewan-security-deposit-rules" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/saskatchewan-security-deposit-rules",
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
                <span>Saskatchewan Security Deposits</span>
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
                Saskatchewan Security Deposit Rules: How Much, and When You Get It Back
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                A Saskatchewan landlord can ask for a security deposit of up to one month&apos;s rent, with no more than half due at signing. After you move out, the landlord has 7 business days to repay it or serve a claim. If they don&apos;t, you have 60 days to apply to the Office of Residential Tenancies.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "The deposit can't be more than <strong>one month's rent</strong>, and a landlord can require only <strong>one</strong> security deposit.",
                  "At most <strong>50% is due when the agreement is signed</strong>; the balance is due within two months after you take possession.",
                  "The landlord has <strong>7 business days</strong> after they know (or should know) you've moved out to repay it or serve a claim.",
                  "<strong>No interest</strong> is owed unless the tenancy lasts five years or more.",
                  "Apply to the ORT within <strong>60 days</strong> after the tenancy ends — the filing fee is $50, subject to the Fee Waiver Act.",
                ]} />
                <ContextCta variant="deposit" province="SK" ctaId="blog_saskatchewan_security_deposit_rules_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Saskatchewan's Residential Tenancies Act, 2006" />
                <TableOfContents />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How much can a Saskatchewan landlord charge for a security deposit?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A landlord can ask for a security deposit of <strong>no more than one month&apos;s rent</strong>, and only <strong>one</strong> security deposit. The landlord can&apos;t make you pay it all at once: at most <strong>50% can be required when the tenancy agreement is signed</strong>, and the balance is due within <strong>two months after you take possession</strong> (<em>Residential Tenancies Act, 2006</em>, s. 26).</p>
                  <p className="text-slate-700 leading-relaxed mb-3">A landlord also can&apos;t give notice to vacate, or refuse to renew, for the sole purpose of increasing the deposit, and the agreement can&apos;t say the landlord automatically keeps all or part of it at the end of the tenancy.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Where does the landlord keep the deposit, and do you earn interest?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The deposit is held <strong>in trust for you</strong>. The landlord must invest it in securities authorized by <em>The Trustee Act, 2009</em> or keep it in a trust account at a bank, trust company or credit union, and creditors can&apos;t seize it (ss. 28, 29, 31).</p>
                  <p className="text-slate-700 leading-relaxed mb-3"><strong>Interest is owed only if the tenancy lasts five years or more.</strong> Under the Regulations, no interest is payable on a tenancy shorter than five years. You also can&apos;t treat the deposit as your last month&apos;s rent unless the landlord agrees in writing (s. 27).</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When does the landlord have to return the deposit?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Within <strong>seven business days</strong> after the landlord knows, or should reasonably know, that you&apos;ve moved out, the landlord must do one of two things (s. 32):</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3"><li>pay you the full deposit plus any accrued interest; or</li><li>pay you the part they aren&apos;t claiming and serve you with the approved <strong>Notice of Landlord&apos;s Claim for Security Deposit</strong> for the rest, keeping the claimed part in trust for 30 days from the end of the tenancy.</li></ul>
                  <p className="text-slate-700 leading-relaxed mb-3">The landlord only has to serve the claim on you if you gave a <strong>forwarding address</strong>, so give one in writing when you leave. A landlord also doesn&apos;t need to serve a claim if you both agree in writing that they can keep part of the deposit and they&apos;ve paid you the rest.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What can a landlord claim from a Saskatchewan security deposit?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The deposit is held as security for any liability or obligation of the tenant respecting the property (s. 2(n)), such as unpaid rent or damage you caused. But you must leave the unit &ldquo;reasonably clean and undamaged, <strong>except for reasonable wear and tear</strong>&rdquo; (s. 51), so ordinary ageing — faded paint, carpet worn by normal use — isn&apos;t a valid deduction.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">A claim has to go through the approved notice described above. A landlord can&apos;t simply keep the money and say nothing.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What can you do if the landlord doesn&apos;t return your deposit?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Apply to the <strong>Office of Residential Tenancies (ORT)</strong> for the return of your deposit within <strong>60 days after the tenancy ends</strong> (s. 33). The filing fee is <strong>$50</strong>, subject to <em>The Fee Waiver Act</em>.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">The ORT sends the landlord a notice of the application and hearing. The landlord must then file the deposit (or the disputed part) with the director within 10 business days of receiving it, and if the landlord doesn&apos;t pay the amount requested by the date set, the ORT may issue an order directing the landlord to pay it to you. Move-in and move-out photos, texts and your forwarding-address message are the evidence that matters.</p>
                </div>

                <ContextCta variant="lease-check" province="SK" ctaId="blog_saskatchewan_security_deposit_rules_before_faq" />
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
                      { label: "Saskatchewan Rent Increase Rules", href: "/blog/saskatchewan-rent-increase-rules" },
                      { label: "Notice to End a Tenancy in Saskatchewan", href: "/blog/saskatchewan-notice-to-end-tenancy" },
                      { label: "Security Deposit Rules Across Canada", href: "/blog/security-deposit-rules-canada" },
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
                <ToolsHubCard />
              </aside>
            </div>
          </section>
          <ReviewedBy path="/blog/saskatchewan-security-deposit-rules" />
        </main>

        <Footer />
      </div>
    </>
  );
}
