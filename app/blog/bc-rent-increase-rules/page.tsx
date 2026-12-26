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
  title: "BC Rent Increase 2027: 2.2% Limit, Notice & Rules | LeasePlain",
  description: "BC's 2027 rent increase limit is 2.2% (2.3% in 2026). Rent can rise once a year with three full months' notice on Form RTB-7. How to check and dispute it.",
  path: "/blog/bc-rent-increase-rules",
  ogDescription: "BC's 2027 rent increase limit is 2.2%. How much and how often rent can rise, the notice required, and how to dispute an illegal increase.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-12-14T00:00:00Z",
  image: "/blog/bc-rent-increase-rules/opengraph-image.png",
  keywords: ["bc rent increase 2027", "bc rent increase rules", "rent increase bc", "bc tenancy act rent increase", "how much can landlord raise rent bc", "rent increase notice bc"],
});

const faqItems = [
  {
    q: "How much can my landlord raise my rent in BC?",
    a: "For increases that take effect in 2027, no more than 2.2% (it was 2.3% in 2026), and only once every 12 months. The landlord must give three full months' written notice on Form RTB-7, stating the exact dollar amount and the date it takes effect.",
  },
  {
    q: "How often can rent be increased in BC?",
    a: "Only once every 12 months: at least 12 months must pass since the rent was set at the start of the tenancy or since the last lawful increase. This applies even if the landlord changes, or a new tenant takes over through a sublet or assignment.",
  },
  {
    q: "How much notice is required for a rent increase in BC?",
    a: "At least three full months' written notice, on the government's Notice of Rent Increase (Form RTB-7). You don't have to pay an increase given without proper notice.",
  },
  {
    q: "Can a landlord raise rent above the annual limit in BC?",
    a: "Only if you agree to it in a signed written agreement (you don't have to), or if the Residential Tenancy Branch approves an additional rent increase, for example for certain capital expenditures. A landlord can't add last year's unused increase on top of this year's limit.",
  },
];

export default function BcRentIncreaseRulesPage() {
  return (
    <>
      <ArticleSchema
        headline={"BC Rent Increase Rules 2027: The 2.2% Limit, Notice and Disputes"}
        description={"BC's 2027 rent increase limit is 2.2% (2.3% in 2026). Rent can rise once a year with three full months' notice on Form RTB-7. How to check and dispute it."}
        url="https://leaseplain.com/blog/bc-rent-increase-rules"
        datePublished="2026-09-11"
        dateModified="2026-12-14"
        keywords={["bc rent increase 2027", "bc rent increase rules", "rent increase bc", "rent increase notice bc"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "BC Rent Increase Rules", href: "https://leaseplain.com/blog/bc-rent-increase-rules" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/bc-rent-increase-rules",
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
                <span>BC Rent Increase Rules</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  British Columbia
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  September 11, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  6 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                BC Rent Increase Rules 2027: The 2.2% Limit, Notice &amp; Disputes
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                In BC, a landlord can raise rent by no more than 2.2% for increases that take effect in 2027 (2.3% in 2026). Rent can go up only once every 12 months, and only with three full months&apos; written notice on Form RTB-7. You don&apos;t have to pay an increase that breaks these rules.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "The <strong>2027 limit is 2.2%</strong> (2.3% in 2026), and rent can rise only <strong>once every 12 months</strong>.",
                  "Increases need <strong>three full months' written notice</strong> on Form RTB-7, with the exact dollar amount and start date.",
                  "Unused increases <strong>don't carry over</strong>: a landlord can't add last year's skipped increase to this year's.",
                  "If you paid an illegal increase, you can <strong>deduct the overpayment</strong> from future rent, explaining why in writing.",
                  "Above the limit only if <strong>you agree in writing</strong> or the <strong>RTB approves</strong> an additional increase.",
                ]} />
                <ContextCta variant="rent-increase" province="BC" ctaId="blog_bc_rent_increase_rules_after_takeaways" />
                <ReviewedByline jurisdiction="British Columbia's Residential Tenancy Act" updated="December 2026" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Is the BC Rent Increase Limit for 2027?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The maximum allowable rent increase for 2027 is <strong>2.2%</strong>, down from <strong>2.3%</strong> in 2026. The province announced it on August 27, 2026, and it applies to increases that take effect on or after <strong>January 1, 2027</strong>. The limit equals the 12-month average change in BC&apos;s all-items Consumer Price Index ending in July of the year before.</p>
                  <p className="text-slate-700 leading-relaxed mb-4">The limit covers your whole rent. If utilities or other services are included, the landlord can&apos;t go above it even if their own costs rose more. It doesn&apos;t apply to commercial tenancies, non-profit housing where rent is geared to income, co-op housing, or some assisted-living facilities.</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border border-slate-200 rounded-xl">
                      <caption className="text-left text-xs text-slate-500 pb-2">BC maximum allowable rent increase by year (Residential Tenancy Branch)</caption>
                      <thead className="bg-slate-50 text-left text-slate-900">
                        <tr><th className="p-3 font-semibold">Year</th><th className="p-3 font-semibold">Limit</th><th className="p-3 font-semibold">On $2,000 rent</th></tr>
                      </thead>
                      <tbody className="text-slate-700 divide-y divide-slate-200">
                        <tr><td className="p-3">2027</td><td className="p-3 font-semibold">2.2%</td><td className="p-3">up to $44.00</td></tr>
                        <tr><td className="p-3">2026</td><td className="p-3 font-semibold">2.3%</td><td className="p-3">up to $46.00</td></tr>
                        <tr><td className="p-3">2025</td><td className="p-3 font-semibold">3%</td><td className="p-3">up to $60.00</td></tr>
                        <tr><td className="p-3">2024</td><td className="p-3 font-semibold">3.5%</td><td className="p-3">up to $70.00</td></tr>
                        <tr><td className="p-3">2023</td><td className="p-3 font-semibold">2%</td><td className="p-3">up to $40.00</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mt-3">Every year back to 2003 is in our <Link href="/bc-rent-increase-history" className="text-blue-600 hover:underline">BC rent increase history</Link>. For 2026 details, see the <Link href="/blog/bc-rent-increase-2026" className="text-blue-600 hover:underline">BC 2026 rent increase guide</Link>.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How Do You Calculate a Legal Increase?</h2>
                  <p className="text-slate-700 leading-relaxed">Multiply your current rent by the limit for the year the increase takes effect. On $2,000 a month, a 2027 increase can be at most $2,000 &times; 2.2% = <strong>$44</strong>, for a new rent of $2,044. Landlords can&apos;t round up. The province&apos;s <a href="https://www.housing.gov.bc.ca/rtb/WebTools/RentIncrease.html" className="text-blue-600 hover:underline" rel="noopener" target="_blank">rent increase calculator</a> also checks the earliest date an increase is allowed.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How Often Can Rent Go Up, and How Much Notice Is Needed?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Rent can be increased <strong>once every 12 months</strong>. At least 12 months must have passed since the rent was set at the start of your tenancy or since the last lawful increase. That holds even if there&apos;s a new landlord, or a new tenant through a sublet or assignment.</p>
                  <p className="text-slate-700 leading-relaxed">The landlord must give <strong>three full months&apos; written notice</strong> on the Notice of Rent Increase, <strong>Form RTB-7</strong>. It has to state the exact dollar amount of the increase and the date it takes effect. Utilities and other fees agreed in writing can&apos;t be raised without your agreement.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a Landlord Catch Up on Skipped Increases?</h2>
                  <p className="text-slate-700 leading-relaxed">No. A landlord can only apply the current year&apos;s limit, even if they skipped last year&apos;s increase or used only part of it. If last year&apos;s limit was 2% and they raised rent by 1%, they can&apos;t add the missing 1% this year.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Does the Limit Apply to a New Tenant?</h2>
                  <p className="text-slate-700 leading-relaxed">No. The annual limit applies while you stay in the unit. When a tenancy ends and a <strong>new tenant</strong> moves in, the landlord can set any starting rent they want, because BC doesn&apos;t have vacancy control. That&apos;s why staying put often protects a below-market rent.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When Can Rent Go Above the Limit?</h2>
                  <p className="text-slate-700 leading-relaxed">Only in two ways. You can <strong>agree</strong> to a bigger increase, but you don&apos;t have to; if you do, it must be in a written agreement you sign, showing the exact dollar amount, the start date and any conditions. Or the landlord can apply to the Residential Tenancy Branch for an <strong>additional rent increase</strong> for certain costs and expenditures, which you can respond to.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Can You Do About an Illegal Increase?</h2>
                  <p className="text-slate-700 leading-relaxed">You don&apos;t have to pay an increase above the legal amount or one given without proper notice. Raise it with your landlord in writing first. If you&apos;ve already paid it, you can deduct the overpayment from future rent; explain in writing why you&apos;re paying less. If you can&apos;t resolve it, apply to the RTB for dispute resolution. The filing fee is $100, and it can be waived if you have a low income or recent extraordinary expenses.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">More on Renting in BC</h2>
                  <p className="text-slate-700 leading-relaxed">For deposits, notice to end a tenancy, evictions and the RTB process, read our full guide to <Link href="/tenant-rights/british-columbia" className="text-blue-600 hover:underline">BC tenant rights under the Residential Tenancy Act</Link>. For key numbers and city guides (Vancouver, Burnaby, Surrey, Victoria), start at <Link href="/canada/british-columbia" className="text-blue-600 hover:underline">renting in British Columbia</Link>.</p>
                </div>

                <ContextCta variant="lease-check" province="BC" ctaId="blog_bc_rent_increase_rules_before_faq" />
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
                  <h3 className="font-bold text-lg mb-2">Is your rent increase legal?</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Check any proposed increase against the rules with our free calculator.
                  </p>
                  <Link href="/tools/rent-increase-calculator" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center">
                    Rent Increase Calculator
                  </Link>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Articles</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "BC Rent Increase History (2003–2027)", href: "/bc-rent-increase-history" },
                      { label: "BC 2026 Rent Increase Guide", href: "/blog/bc-rent-increase-2026" },
                      { label: "BC Tenant Rights Guide", href: "/tenant-rights/british-columbia" },
                      { label: "Renting in British Columbia", href: "/canada/british-columbia" },
                      { label: "How Much Notice to End a Tenancy in BC", href: "/blog/bc-notice-to-end-tenancy" },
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
          <ReviewedBy path="/blog/bc-rent-increase-rules" />
        </main>

        <Footer />
      </div>
    </>
  );
}
