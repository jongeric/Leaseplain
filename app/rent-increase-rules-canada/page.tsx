import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import FAQAccordion from "@/components/FAQAccordion";
import ReviewedByline from "@/components/ReviewedByline";
import ReviewedBy from "@/components/ReviewedBy";
import { TrendingUp, ChevronRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Which Provinces Have Rent Control? Rent Increase Rules by Province (2027) | LeasePlain",
  description: "2027 rent increase limits by province: Ontario 1.9%, BC 2.2%, Manitoba 3.0%, PEI 2.1%, New Brunswick 3%, Nova Scotia 5%; Quebec not yet published; no cap in Alberta, Saskatchewan or Newfoundland.",
  path: "/rent-increase-rules-canada",
  ogDescription: "Rent control status, 2026 and 2027 maximum increase, and notice required for every Canadian province in one table.",
  type: "article",
  image: "/rent-increase-rules-canada/opengraph-image.png",
  keywords: [
    "rent increase rules by province canada",
    "how much can landlord raise rent 2027",
    "rent increase limit 2027 by province",
    "how much can landlord raise rent 2026",
    "rent control by province canada",
    "rent increase cap 2026",
    "rent increase notice by province",
  ],
});

// Verified against provincial authorities (updated Dec 14, 2026). Figures are the
// maximum allowable increase for existing tenancies where a cap exists. 2027 figures
// are official announcements only; Quebec has not published one.
const ROWS: Array<{
  prov: string;
  href?: string;
  control: string;
  max2026: string;
  max2027: string;
  notice: string;
  note: string;
}> = [
  { prov: "Ontario", href: "/blog/ontario-rent-increase-2027-guideline", control: "Yes (guideline)", max2026: "2.1%", max2027: "1.9%", notice: "90 days", note: "The 2027 guideline of 1.9% is set by the province (Ontario.ca). Units first occupied after Nov 15, 2018 are exempt from the guideline." },
  { prov: "British Columbia", href: "/blog/bc-rent-increase-rules", control: "Yes", max2026: "2.3%", max2027: "2.2%", notice: "3 months", note: "The 2027 limit of 2.2% was announced by the BC government on August 27, 2026. No vacancy control — a new tenancy can start at any rent." },
  { prov: "Alberta", href: "/blog/alberta-rent-increase-rules", control: "No cap", max2026: "No limit", max2027: "No cap", notice: "3 full tenancy months (month-to-month); 12 full tenancy weeks (week-to-week); 90 days (other periodic); none during a fixed term", note: "Alberta.ca describes no percentage limit; only timing and notice rules apply: one increase per 12 months, and none in the first year." },
  { prov: "Quebec", href: "/blog/quebec-rent-increase-rules", control: "Mediated", max2026: "No fixed cap (TAL base 3.1%)", max2027: "Not yet published", notice: "3–6 months", note: "No hard cap, but you can refuse an increase and stay while the TAL fixes a fair rent. As of December 14, 2026 the TAL's page shows only the 2025 and 2026 percentages; no 2027 figure has been published." },
  { prov: "Manitoba", href: "/blog/manitoba-rent-increase-rules", control: "Yes (guideline)", max2026: "1.8%", max2027: "3.0%", notice: "3 months", note: "The 2027 guideline is 3.0%, effective January 1, 2027 (Manitoba RTB). Units renting at $1,670+ (2026) or $2,000+ (2027) and buildings first occupied after March 7, 2005 (for 20 years) are exempt." },
  { prov: "Saskatchewan", href: "/blog/saskatchewan-rent-increase-rules", control: "No cap", max2026: "No limit", max2027: "No cap", notice: "12 months (6 if the landlord belongs to a prescribed association)", note: "No percentage limit in the Act, but a periodic tenancy needs 12 months' notice (6 months for landlords in good standing of a prescribed association), and the increase can't take effect until the later of 18 months after the tenancy began and 12 months after the last increase (s. 54)." },
  { prov: "Nova Scotia", href: "/blog/nova-scotia-rent-increase-rules", control: "Yes (temporary cap)", max2026: "5%", max2027: "5% (cap in force through Dec 31, 2027)", notice: "4 months", note: "The 5% cap is in force through December 31, 2027; no figure beyond that date has been announced." },
  { prov: "New Brunswick", href: "/blog/new-brunswick-rent-increase-rules", control: "Yes (3% cap)", max2026: "3%", max2027: "3%", notice: "6 months", note: "Landlords can't increase rent by more than 3% every 12 months and must give six months' written notice (GNB). The province maintained the 3% cap for the 2027 calendar year, with the next review in May 2027." },
  { prov: "Prince Edward Island", href: "/blog/pei-rent-increase-rules", control: "Yes (IRAC)", max2026: "2%", max2027: "2.1%", notice: "3 months", note: "The Director of Residential Tenancy sets the allowable annual increase each year; for 2027 it is 2.1%. Rent is tied to the unit, so it can't jump for a new tenant." },
  { prov: "Newfoundland & Labrador", href: "/blog/newfoundland-rent-increase-rules", control: "No cap", max2026: "No limit", max2027: "No cap", notice: "8 weeks (weekly) / 6 months (monthly or fixed term)", note: "The Act sets no percentage limit. Rent can't be raised in the first 12 months or more than once in 12 months, and not during a fixed term; notice is 8 weeks for week-to-week and 6 months for month-to-month or fixed-term tenancies (s. 16)." },
];

const faqItems = [
  {
    q: "How much can a landlord raise rent in 2027?",
    a: "Where an official 2027 figure exists: Ontario 1.9%, British Columbia 2.2%, Manitoba 3.0%, Prince Edward Island 2.1%, New Brunswick 3%, and Nova Scotia 5% (the temporary cap is in force through December 31, 2027). Quebec has not published a 2027 figure as of December 14, 2026. Alberta, Saskatchewan and Newfoundland and Labrador set no percentage limit, though timing and notice rules still apply.",
  },
  {
    q: "How much can a landlord raise rent in 2026?",
    a: "Where there's a cap: Ontario 2.1%, BC 2.3%, Manitoba 1.8%, PEI 2%, New Brunswick 3%, and Nova Scotia 5%. Alberta, Saskatchewan, and Newfoundland and Labrador have no percentage limit, though timing and notice rules still apply.",
  },
  {
    q: "Which Canadian provinces have rent control?",
    a: "Ontario, British Columbia, Manitoba, Prince Edward Island, New Brunswick (a 3% cap), and, through a temporary cap, Nova Scotia limit annual increases. Quebec has no fixed cap but lets tenants refuse an increase and have the TAL set a fair rent. Alberta, Saskatchewan, and Newfoundland and Labrador set no rent cap.",
  },
  {
    q: "How much notice must a landlord give to raise rent?",
    a: "It varies: 90 days in Ontario; three months in British Columbia, Manitoba and PEI; in Alberta, 3 full tenancy months for a month-to-month tenancy, 12 full tenancy weeks week-to-week and 90 days for other periodic tenancies, with no increase during a fixed term; four months in Nova Scotia; six months in New Brunswick and, for monthly or fixed-term tenancies, Newfoundland and Labrador; and 12 months in Saskatchewan (6 months for landlords in a prescribed association). Rent can generally be increased only once every 12 months.",
  },
  {
    q: "Can a landlord raise rent by any amount in some provinces?",
    a: "In Alberta, Saskatchewan and Newfoundland and Labrador the official sources describe no percentage limit, so the protection is the notice period and the once-a-year rule. New Brunswick is not one of them: it caps increases at 3% every 12 months.",
  },
];

export default function RentIncreaseRulesCanadaPage() {
  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Rent Increase Rules by Province in Canada (2026 and 2027)",
    description:
      "Rent control status, 2026 and 2027 maximum allowable rent increase, and required notice for each Canadian province.",
    url: "https://leaseplain.com/rent-increase-rules-canada",
    creator: { "@type": "Organization", name: "LeasePlain", url: "https://leaseplain.com" },
    keywords: ["rent increase", "rent control", "Canada", "by province", "2026", "2027"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema).replace(/</g, "\\u003c") }} />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <main id="main-content">
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <BreadcrumbNav className="mb-4" items={[{ label: "Home", href: "/" }, { label: "Rent Increase Rules by Province" }]} />
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-7 h-7 text-indigo-600" aria-hidden="true" />
                <h1 className="text-4xl font-bold text-slate-900">Rent Increase Rules by Province in Canada</h1>
              </div>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                For 2027, the official maximum rent increase is 1.9% in Ontario, 2.2% in British Columbia, 3.0% in
                Manitoba, 2.1% in PEI, 3% in New Brunswick and 5% in Nova Scotia. Quebec hasn&apos;t published a 2027
                figure yet, and Alberta, Saskatchewan and Newfoundland and Labrador set no percentage limit.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto space-y-10">
              <ReviewedByline updated="December 2026" jurisdiction="each province's residential tenancy law" />

              <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                <table className="w-full text-left border-collapse bg-white text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-4 py-3 font-bold text-slate-700">Province</th>
                      <th className="px-4 py-3 font-bold text-slate-700">Rent control</th>
                      <th className="px-4 py-3 font-bold text-slate-700">2026 max increase</th>
                      <th className="px-4 py-3 font-bold text-slate-700">2027 max increase</th>
                      <th className="px-4 py-3 font-bold text-slate-700">Notice</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map((r) => (
                      <tr key={r.prov} className="border-b border-slate-100 last:border-0 align-top">
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {r.href ? <Link href={r.href} className="text-blue-600 hover:underline">{r.prov}</Link> : r.prov}
                        </td>
                        <td className="px-4 py-3 text-slate-700">{r.control}</td>
                        <td className="px-4 py-3"><span className="font-bold text-indigo-700">{r.max2026}</span></td>
                        <td className="px-4 py-3"><span className="font-bold text-indigo-700">{r.max2027}</span></td>
                        <td className="px-4 py-3 text-slate-700">{r.notice}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-slate-900">What should you know about each province?</h2>
                <ul className="space-y-2">
                  {ROWS.map((r) => (
                    <li key={r.prov} className="text-sm text-slate-700 leading-relaxed">
                      <strong className="text-slate-900">{r.prov}:</strong> {r.note}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="prose-none space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">Which provinces cap rent increases?</h2>
                <p className="text-slate-700 leading-relaxed">
                  Rent control in Canada is a patchwork. <strong>Ontario, BC, Manitoba, PEI and New Brunswick</strong> set a
                  limit on annual increases (a yearly guideline in four, a fixed 3% in New Brunswick);{" "}
                  <strong>Nova Scotia</strong> holds a temporary 5% cap through December 31, 2027;{" "}
                  <strong>Quebec</strong> has no cap but lets you refuse an increase and stay. In{" "}
                  <strong>Alberta, Saskatchewan and Newfoundland and Labrador</strong>, the official sources describe
                  no percentage limit — your protection is the once-a-year rule, the notice period, and the
                  option to move.
                </p>
                <p className="text-sm text-slate-400">
                  Last reviewed: December 14, 2026. Guidelines are announced yearly and rules change — confirm
                  the current figure with your provincial authority before relying on it.
                </p>
              </div>

              <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                <strong>Renting in the U.S.?</strong>{" "}
                <Link href="/united-states/rent-control-by-state" className="font-semibold text-blue-600 hover:underline">See U.S. rent control by state →</Link>{" "}
                Which U.S. states cap rent increases and which ban rent control.
              </p>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-100 p-6">
                <h2 className="text-sm font-bold text-slate-900 mb-3">Rent increase guides &amp; tools</h2>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {[
                    { label: "Ontario 2027 rent increase guideline", href: "/blog/ontario-rent-increase-2027-guideline" },
                    { label: "Ontario 2026 rent increase guideline", href: "/blog/ontario-rent-increase-guideline-2026" },
                    { label: "New Brunswick rent increase rules", href: "/blog/new-brunswick-rent-increase-rules" },
                    { label: "BC rent increase rules", href: "/blog/bc-rent-increase-rules" },
                    { label: "Alberta rent increase rules", href: "/blog/alberta-rent-increase-rules" },
                    { label: "Quebec rent increase rules", href: "/blog/quebec-rent-increase-rules" },
                    { label: "Manitoba rent increase rules", href: "/blog/manitoba-rent-increase-rules" },
                    { label: "Nova Scotia rent increase rules", href: "/blog/nova-scotia-rent-increase-rules" },
                    { label: "PEI rent increase rules", href: "/blog/pei-rent-increase-rules" },
                    { label: "Ontario post-2018 rent control exemption", href: "/blog/post-2018-rent-control-exemption-ontario" },
                    { label: "Rent Increase Date Calculator", href: "/tools/rent-increase-date-calculator" },
                    { label: "Rent Increase Calculator", href: "/tools/rent-increase-calculator" },
                    { label: "Ontario rent increase history", href: "/ontario-rent-increase-history" },
                    { label: "Security deposit limits by province", href: "/security-deposit-limits-canada" },
                    { label: "Eviction notice periods by province", href: "/eviction-notice-periods-canada" },
                    { label: "Average rent by city in Canada", href: "/average-rent-by-city-canada" },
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

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
                <strong>General information, not legal advice.</strong> Rent rules vary by province, unit
                type, and lease. Confirm with your provincial tenancy authority for your situation.
              </div>
              <ReviewedBy path="/rent-increase-rules-canada" />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
