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
  title: "Last Month's Rent Deposit in Ontario: Rules, Interest, and Getting It Back | LeasePlain",
  description: "Ontario landlords can only collect a last month's rent deposit, up to one month's rent. Interest is owed every year at the guideline rate: 2.1% in 2026, 1.9% in 2027.",
  path: "/blog/last-months-rent-deposit-ontario",
  ogDescription: "Ontario allows only a last month's rent deposit. What it covers, the yearly interest (1.9% for 2027), and how to claim it back with a T1.",
  type: "article",
  publishedTime: "2026-08-03T00:00:00Z",
  modifiedTime: "2026-12-14T00:00:00Z",
  image: "/blog/last-months-rent-deposit-ontario/opengraph-image.png",
  keywords: [
    "last month's rent deposit ontario",
    "LMR deposit ontario",
    "rent deposit interest ontario",
    "damage deposit ontario illegal",
    "getting deposit back ontario",
  ],
});

const faqItems = [
  {
    q: "Can my landlord charge a damage deposit in Ontario?",
    a: "No. Ontario's standard-lease guide says a rent deposit cannot be used as a damage deposit and lists damage and pet deposits as examples of deposits, fees or penalties the Residential Tenancies Act doesn't permit. If you paid one, ask for it back in writing and, if needed, file a T1 application with the Landlord and Tenant Board (for illegal charges paid in the last 12 months).",
  },
  {
    q: "How much interest is owed on a last month's rent deposit in Ontario?",
    a: "The landlord must pay interest every year at the rent increase guideline rate in effect when the payment becomes due. The guideline was 2.1% for 2026 and is 1.9% for 2027 — about $42 and $38 on a $2,000 deposit.",
  },
  {
    q: "Can my landlord use my last month's rent deposit for damage or cleaning?",
    a: "No. The Landlord and Tenant Board's guide says the rent deposit can only be used as the rent payment for the last month or week before you move out, and nothing else, such as repairing damage. A landlord who thinks you owe money for damage has to apply to the LTB.",
  },
  {
    q: "Do I get my last month's rent deposit back when I move out of an Ontario rental?",
    a: "Usually it isn't returned as cash because it covers your final rental period. If the landlord didn't use it for that period and didn't return it, or owes you interest, you can file a T1 application with the LTB. For a deposit the landlord kept, you must apply within 12 months of the date the money was retained.",
  },
  {
    q: "Can my landlord ask me to top up my deposit when rent goes up?",
    a: "Yes. When the landlord gives a rent increase notice, the landlord can also ask you to increase the rent deposit by the same amount. The deposit still can't be more than one month's rent.",
  },
];

export default function LastMonthsRentDepositOntarioPage() {
  return (
    <>
      <ArticleSchema
        headline={"Last Month's Rent Deposit in Ontario: Rules, Interest, and Getting It Back"}
        description={"Ontario landlords can only collect a last month's rent deposit of up to one month's rent, usable only for the last rental period. Interest is owed every year at the rent increase guideline rate (2.1% for 2026, 1.9% for 2027). Unpaid money can be claimed with a T1 application."}
        url="https://leaseplain.com/blog/last-months-rent-deposit-ontario"
        datePublished="2026-08-03"
        dateModified="2026-12-14"
        keywords={[
          "last month's rent deposit ontario",
          "LMR deposit ontario",
          "rent deposit interest ontario",
          "damage deposit ontario illegal",
          "getting deposit back ontario",
        ]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "Last Month's Rent Deposit in Ontario", href: "https://leaseplain.com/blog/last-months-rent-deposit-ontario" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/last-months-rent-deposit-ontario",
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
                <span>Last Month&apos;s Rent Deposit in Ontario</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Ontario
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  August 3, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  6 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Last Month&apos;s Rent Deposit in Ontario: Rules, Interest, and Getting It Back
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                In Ontario the only deposit a landlord can collect is a last month&apos;s rent deposit, capped at one month&apos;s rent and usable only for your final rental period — never for damage or cleaning. The landlord must pay you interest every year at the rent increase guideline rate: 2.1% in 2026 and 1.9% in 2027.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "Ontario allows only a <strong>rent deposit</strong> (last month's rent), up to one month's rent — damage and pet deposits aren't permitted.",
                  "It can only be used as rent for your <strong>last rental period</strong>, not for damage, cleaning or arrears.",
                  "Interest is owed <strong>every year</strong> at the rent increase guideline rate: <strong>2.1% (2026), 1.9% (2027)</strong>.",
                  "When rent goes up, a landlord can ask you to <strong>raise the deposit by the same amount</strong>.",
                  "Unpaid interest or a deposit not applied or returned: file a <strong>T1</strong> with the LTB — mind the <strong>12-month</strong> limits.",
                ]} />
                <ContextCta variant="deposit" province="ON" interest ctaId="blog_last_months_rent_deposit_ontario_after_takeaways" />
                <ReviewedByline jurisdiction="Ontario's Residential Tenancies Act" updated="December 2026" />
                <TableOfContents />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What deposit can an Ontario landlord charge?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The only deposit an Ontario landlord can collect is a <strong>rent deposit</strong>, usually called last month&apos;s rent (LMR). The Landlord and Tenant Board (LTB) says it can be collected on or before the start of a new tenancy and can&apos;t be more than <strong>one month&apos;s rent</strong> (or one week&apos;s rent if you pay weekly). The province&apos;s standard-lease guide is just as direct: a rent deposit cannot be used as a damage deposit, and a lease can&apos;t require deposits, fees or penalties the Act doesn&apos;t permit — it names <strong>damage and pet deposits</strong> as examples.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">A key deposit is the one other deposit the standard lease provides for, and the guide says the law limits both its amount and how it is treated. Charges such as key money, premiums, fees, bonuses, commissions or penalties are illegal charges you can ask the LTB to order back (T1 instructions). A landlord can charge a tenant the reasonable cost of replacement keys for lost keys, but not if the landlord decided to change the locks.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What can a last month&apos;s rent deposit be used for?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Only one thing: the rent for the <strong>last rental period</strong> of your tenancy. The LTB&apos;s guide says it cannot be used for anything else, such as repairing damage. That means your landlord can&apos;t apply it to damage, cleaning, utilities or mid-tenancy arrears. If a landlord thinks you owe money for damage, the route is an application to the LTB, not quietly keeping the deposit.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">A landlord must give you a receipt for a rent deposit if you ask for one (and a former tenant, if they ask within 12 months after the tenancy ends), and can&apos;t charge for the receipt. Keep it — it&apos;s your proof of how much you paid and when.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How much interest does a landlord owe on a last month&apos;s rent deposit?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A landlord must pay you interest on the rent deposit <strong>every year</strong>, at a rate equal to the rent increase guideline in effect when the interest payment becomes due (T1 instructions). The guideline was <strong>2.1% for 2026</strong> and the province has set it at <strong>1.9% for 2027</strong>, so an interest payment that falls due in 2027 is calculated at 1.9%.</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3"><li><strong>$2,000 deposit, 2.1% (2026):</strong> $42 for the year.</li><li><strong>$2,000 deposit, 1.9% (2027):</strong> $38 for the year.</li></ul>
                  <p className="text-slate-700 leading-relaxed mb-3">The LTB&apos;s own example: a $1,000 deposit paid August 1, 2013, with $8.00 (0.8%, the 2014 guideline) due July 31, 2014, and the next payment due July 31, 2015 at the 2015 guideline of 1.6%. If your landlord hasn&apos;t paid, ask in writing and note the amount you calculate; the T1 application lets you claim unpaid interest on the deposit (Reason 5).</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a landlord ask me to top up my deposit when rent goes up?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Yes. The LTB&apos;s guide says that when a landlord gives a notice of rent increase, the landlord can also ask the tenant to increase the rent deposit by the same amount — which keeps the deposit equal to one period&apos;s rent. The deposit still can&apos;t exceed one month&apos;s rent.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How do I get my money back when I move out?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Because the deposit is applied to your final rental period, most tenants don&apos;t get a cheque: it simply covers that last month. You are owed money back if the landlord didn&apos;t use the deposit for the last rental period and didn&apos;t return it, owes you interest on it, or collected an illegal charge such as a damage deposit.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Ask the landlord in writing first. If that fails, file a <strong>T1 application</strong> (Tenant Application for a Rebate of Money the Landlord Owes) with the LTB. The T1 instructions set time limits: you can only apply for illegal charges you paid in the last 12 months, and for a last month&apos;s rent deposit the landlord kept, you must apply within 12 months of the date the landlord retained the money illegally — so don&apos;t wait. The LTB can be reached at 1-888-332-3234 (toll-free) or 416-645-8080 (Toronto).</p>
                </div>

                <ContextCta variant="lawyer" ctaId="blog_last_months_rent_deposit_ontario_lawyer_before_faq" />
                <div>
                  <p className="text-slate-700 leading-relaxed">Asked to bring a co-signer or guarantor too? Read <Link href="/blog/cosigner-guarantor-lease-rights-canada" className="text-blue-600 hover:underline">co-signer and guarantor rights in Canada</Link>.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Is your lease hiding an illegal deposit?</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your lease and we&apos;ll flag clauses that don&apos;t hold up under
                    Ontario&apos;s Residential Tenancies Act — in plain English.
                  </p>
                  <Link
                    href="/upload"
                    className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center"
                  >
                    Check My Lease
                  </Link>
                </div>

                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Articles</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "Security Deposit Rules by Province", href: "/blog/security-deposit-rules-canada" },
                      { label: "Normal Wear and Tear vs. Damage", href: "/blog/normal-wear-and-tear-vs-damage-canada" },
                      { label: "Moving Out in Ontario: Deposit Checklist", href: "/blog/moving-out-ontario-checklist" },
                      { label: "Deposit Interest Calculator", href: "/tools/deposit-interest-calculator" },
                      { label: "Tenant Rights in Ontario", href: "/tenant-rights/ontario" },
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
          <ReviewedBy path="/blog/last-months-rent-deposit-ontario" />
        </main>

        <Footer />
      </div>
    </>
  );
}
