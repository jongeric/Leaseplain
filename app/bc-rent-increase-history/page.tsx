import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import FAQAccordion from "@/components/FAQAccordion";
import ReviewedByline from "@/components/ReviewedByline";
import { TrendingUp, ChevronRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import ReviewedBy from "@/components/ReviewedBy";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "BC Rent Increase History by Year (2003–2027) | LeasePlain",
  description: "Every BC maximum allowable rent increase from 2003 to 2027 in one table: 2.2% for 2027, 2.3% for 2026, the 2021 freeze and the old inflation-plus-2% years.",
  path: "/bc-rent-increase-history",
  ogDescription: "Every BC maximum allowable rent increase from 2003 to 2027, from the Residential Tenancy Branch's official table.",
  type: "article",
  image: "/bc-rent-increase-history/opengraph-image.png",
  keywords: [
    "bc rent increase history",
    "bc rent increase by year",
    "bc maximum allowable rent increase",
    "bc rent freeze 2021",
    "bc rent increase 2027",
    "bc rent increase 2016",
  ],
});

// BC's annual maximum allowable rent increase, as published in the Residential
// Tenancy Branch's historical table (gov.bc.ca rent increases page, checked
// December 14, 2026). Since 2019 the limit has been tied to inflation (CPI); the
// older formula added 2%. 2021 was a rent freeze.
const HISTORY: Array<{ year: string; pct: string; note: string }> = [
  { year: "2027", pct: "2.2%", note: "Announced August 27, 2026; takes effect January 1, 2027." },
  { year: "2026", pct: "2.3%", note: "Set from BC inflation." },
  { year: "2025", pct: "3%", note: "Set from BC inflation." },
  { year: "2024", pct: "3.5%", note: "Set by the province." },
  { year: "2023", pct: "2%", note: "Capped at 2%; BC inflation for the period was 5.4%." },
  { year: "2022", pct: "1.5%", note: "Equal to BC inflation (1.5%)." },
  { year: "2021", pct: "0%", note: "Rent freeze; BC inflation was 1.4%." },
  { year: "2020", pct: "2.6%", note: "Equal to BC inflation; no increases were allowed after March 2020." },
  { year: "2019", pct: "2.5%", note: "First year at inflation only, after the province removed the extra 2% (it would otherwise have been 4.5%)." },
  { year: "2018", pct: "4.0%", note: "Inflation (2.0%) plus 2% under the former formula." },
  { year: "2017", pct: "3.7%", note: "Inflation (1.7%) plus 2% under the former formula." },
  { year: "2016", pct: "2.9%", note: "Inflation (0.9%) plus 2% under the former formula." },
  { year: "2015", pct: "2.5%", note: "Inflation (0.5%) plus 2% under the former formula." },
  { year: "2014", pct: "2.2%", note: "Inflation (0.2%) plus 2% under the former formula." },
  { year: "2013", pct: "3.8%", note: "Inflation (1.8%) plus 2% under the former formula." },
  { year: "2012", pct: "4.3%", note: "Inflation (2.3%) plus 2% under the former formula." },
  { year: "2011", pct: "2.3%", note: "Inflation (0.3%) plus 2% under the former formula." },
  { year: "2010", pct: "3.2%", note: "Inflation (1.2%) plus 2% under the former formula." },
  { year: "2009", pct: "3.7%", note: "Inflation (1.7%) plus 2% under the former formula." },
  { year: "2008", pct: "3.7%", note: "Inflation (1.7%) plus 2% under the former formula." },
  { year: "2007", pct: "4.0%", note: "Inflation (2.0%) plus 2% under the former formula." },
  { year: "2006", pct: "4.0%", note: "Inflation (2.0%) plus 2% under the former formula." },
  { year: "2005", pct: "3.9%", note: "Former inflation-plus-2% formula. A 2023 Ministry backgrounder lists 3.8%; the RTB table shows 3.9%." },
  { year: "2004", pct: "4.6%", note: "From the RTB historical table." },
  { year: "2003", pct: "3.7%", note: "From the RTB historical table." },
];

const faqItems = [
  {
        q: "What is the BC rent increase limit for 2027?",
    a: "The 2027 maximum allowable rent increase in British Columbia is 2.2%, down from 2.3% in 2026. It takes effect January 1, 2027, applies to existing tenancies, can only be applied once every 12 months, and requires three full months' written notice on Form RTB-7.",
  },
  {
    q: "Why was the 2021 BC rent increase 0%?",
    a: "The BC government froze rents for 2021, so the maximum allowable increase was 0% even though BC inflation for the period was 1.4%. Increases had also been paused after March 2020.",
  },
  {
    q: "How is the BC rent increase cap set?",
    a: "Since 2019 the limit equals BC inflation: the 12-month average change in the all-items Consumer Price Index for BC ending in July of the year before. Under the previous formula, set in 2004, landlords could add 2% on top of inflation. The province announced the change in September 2018. In some years (such as 2021 and 2023) the province set the limit below inflation.",
  },
  {
    q: "Does the BC cap apply when a new tenant moves in?",
    a: "No. BC has no vacancy control. The annual cap limits increases during an existing tenancy, but when a tenancy ends the landlord can set any starting rent for a new tenant.",
  },
];

export default function BcRentIncreaseHistoryPage() {
  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "BC Rent Increase History (2003–2027)",
    description:
      "The annual maximum allowable rent increase in British Columbia for each year from 2003 to 2027, including the 2021 rent freeze, as published by the Residential Tenancy Branch.",
    temporalCoverage: "2003/2027",
    isBasedOn: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/rent-rtb/rent-increases",
    url: "https://leaseplain.com/bc-rent-increase-history",
    creator: { "@type": "Organization", name: "LeasePlain", url: "https://leaseplain.com" },
    keywords: ["British Columbia", "rent increase", "rent control"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema).replace(/</g, "\\u003c") }} />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <main id="main-content">
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <BreadcrumbNav className="mb-4" items={[{ label: "Home", href: "/" }, { label: "BC Rent Increase History" }]} />
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-7 h-7 text-indigo-600" aria-hidden="true" />
                <h1 className="text-4xl font-bold text-slate-900">BC Rent Increase History</h1>
              </div>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                BC&apos;s maximum allowable rent increase is 2.2% for 2027 and was 2.3% for 2026. This table lists
                every year from 2003 to 2027, from the Residential Tenancy Branch&apos;s official figures, including
                the 2021 rent freeze and the years when landlords could add 2% on top of inflation. Free to reference and cite.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-4xl mx-auto space-y-10">
              <ReviewedByline jurisdiction="British Columbia's Residential Tenancy Act" updated="December 2026" />
              <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                <table className="w-full text-left border-collapse bg-white">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-5 py-3 text-sm font-bold text-slate-700">Year</th>
                      <th className="px-5 py-3 text-sm font-bold text-slate-700">Max Increase</th>
                      <th className="px-5 py-3 text-sm font-bold text-slate-700">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {HISTORY.map((row) => (
                      <tr key={row.year} className="border-b border-slate-100 last:border-0">
                        <td className="px-5 py-3 font-semibold text-slate-900">{row.year}</td>
                        <td className="px-5 py-3">
                          <span className="inline-block font-bold text-indigo-700">{row.pct}</span>
                        </td>
                        <td className="px-5 py-3 text-sm text-slate-600">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="prose-none space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">How BC sets the cap</h2>
                <p className="text-slate-700 leading-relaxed">
                  From 2004 until 2018, the formula let landlords raise rent by inflation plus 2%. In September 2018
                  the province removed the extra 2%, so since 2019 the limit has equalled BC inflation: the
                  12-month average change in BC&apos;s all-items Consumer Price Index ending in July of the year
                  before. The 2019 limit became 2.5% instead of 4.5%. Two later moments stand out: the{" "}
                  <strong>2021 rent freeze</strong>, and <strong>2023</strong>, when the limit was capped at 2%
                  while BC inflation was 5.4%.
                </p>
                <h2 className="text-2xl font-bold text-slate-900">Using this data</h2>
                <p className="text-slate-700 leading-relaxed">
                  You&apos;re welcome to cite this page. For the current-year details — notice periods,
                  what&apos;s exempt, and how to respond to an increase — see our{" "}
                  <Link href="/blog/bc-rent-increase-rules" className="text-blue-600 hover:underline">
                    BC rent increase rules for 2027
                  </Link>{" "}
                  and the{" "}
                  <Link href="/blog/bc-rent-increase-2026" className="text-blue-600 hover:underline">
                    BC 2026 rent increase guide
                  </Link>. Check a specific increase with the{" "}
                  <Link href="/tools/rent-increase-calculator" className="text-blue-600 hover:underline">
                    Rent Increase Calculator
                  </Link>.
                </p>
                <p className="text-sm text-slate-400">Last checked against the Residential Tenancy Branch&apos;s historical table: December 14, 2026.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-100 p-6">
                <h2 className="text-sm font-bold text-slate-900 mb-3">Related</h2>
                <ul className="flex flex-col gap-2">
                  {[
                    { label: "BC rent increase rules (2027)", href: "/blog/bc-rent-increase-rules" },
                    { label: "BC 2026 rent increase guide", href: "/blog/bc-rent-increase-2026" },
                    { label: "BC tenant rights guide", href: "/tenant-rights/british-columbia" },
                    { label: "Ontario rent increase history", href: "/ontario-rent-increase-history" },
                    { label: "Renting in British Columbia", href: "/canada/british-columbia" },
                  ].map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                        <ChevronRight className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
                        {r.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
                  <ReviewedBy path="/bc-rent-increase-history" />
        </main>
        <Footer />
      </div>
    </>
  );
}
