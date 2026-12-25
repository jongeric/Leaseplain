import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import FAQAccordion from "@/components/FAQAccordion";
import ReviewedByline from "@/components/ReviewedByline";
import { Building2, ChevronRight, AlertTriangle } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { CITIES, NATIONAL_1BR, NATIONAL_2BR, SNAPSHOT, TEMPORAL_COVERAGE, UPDATED } from "@/lib/data/averageRent";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: `Average Rent in Canada (${SNAPSHOT}): Prices by City, 1BR & 2BR | LeasePlain`,
  description: `Average asking rent in Canada was about $${NATIONAL_1BR.toLocaleString("en-CA")} for a one-bedroom and $${NATIONAL_2BR.toLocaleString("en-CA")} for a two-bedroom in ${SNAPSHOT}. See how much rent costs in Canada by city.`,
  path: "/average-rent-by-city-canada",
  ogDescription: "Approximate average one-bedroom rent across major Canadian cities, and how each compares to the national average.",
  type: "article",
  image: "/average-rent-by-city-canada/opengraph-image.png",
  keywords: [
    "average rent by city canada",
    "average rent toronto vancouver montreal",
    "average one bedroom rent canada",
    "cost of rent canada by city",
    "average rent canada 2026",
  ],
});

function delta(v: number) {
  const pct = Math.round(((v - NATIONAL_1BR) / NATIONAL_1BR) * 100);
  return pct === 0 ? "≈ national avg" : pct > 0 ? `+${pct}% vs national` : `${pct}% vs national`;
}

const faqItems = [
  {
    q: "What is the average rent in Canada right now?",
    a: `As of ${SNAPSHOT}, the average asking rent for a one-bedroom in Canada was about $${NATIONAL_1BR.toLocaleString()} and a two-bedroom about $${NATIONAL_2BR.toLocaleString()}, based on the Rentals.ca National Rent Report. National rents have been easing year-over-year.`,
  },
  {
    q: "What is the most expensive city to rent in Canada?",
    a: "Vancouver and Toronto are consistently the most expensive major markets for renters, with one-bedroom asking rents well above the national average. Halifax has also risen sharply in recent years.",
  },
  {
    q: "What is the cheapest major city to rent in Canada?",
    a: "Among large cities, Winnipeg and Edmonton are typically the most affordable, with one-bedroom rents meaningfully below the national average.",
  },
  {
    q: "Are these rent figures exact?",
    a: "No — they're approximate asking rents rounded to the nearest $10 and captured at a point in time. Rents change every month and vary a lot by neighbourhood, building age, and unit. Always check current listings and the source reports for live figures.",
  },
];

export default function AverageRentByCityCanadaPage() {
  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Average One-Bedroom Rent by City in Canada",
    description: `Approximate average one-bedroom asking rent for major Canadian cities as of ${SNAPSHOT}.`,
    url: "https://leaseplain.com/average-rent-by-city-canada",
    temporalCoverage: TEMPORAL_COVERAGE,
    creator: { "@type": "Organization", name: "LeasePlain", url: "https://leaseplain.com" },
    keywords: ["average rent", "Canada", "by city", "one bedroom"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema).replace(/</g, "\\u003c") }} />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <main id="main-content">
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <BreadcrumbNav className="mb-4" items={[{ label: "Home", href: "/" }, { label: "Average Rent by City" }]} />
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-7 h-7 text-indigo-600" aria-hidden="true" />
                <h1 className="text-4xl font-bold text-slate-900">Average Rent in Canada by City</h1>
              </div>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                What does a one-bedroom actually cost across Canada&apos;s major cities? Here&apos;s an
                approximate snapshot for {SNAPSHOT}, from most to least expensive, and how each city compares
                to the national average of about ${NATIONAL_1BR.toLocaleString()}.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-4xl mx-auto space-y-10">
              <ReviewedByline jurisdiction="provincial and territorial residential tenancy law" updated={UPDATED} />

              <div className="rounded-xl bg-amber-50 border border-amber-200 p-5 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-amber-800">
                  <strong>Snapshot, not a live feed.</strong> These are approximate average <em>asking</em>{" "}
                  rents rounded to the nearest $10, for {SNAPSHOT} from the Rentals.ca National Rent
                  Report. Rents change monthly and vary widely by neighbourhood and
                  unit — check current listings for today&apos;s prices.
                </p>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                <table className="w-full text-left border-collapse bg-white text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-4 py-3 font-bold text-slate-700">City</th>
                      <th className="px-4 py-3 font-bold text-slate-700">Province</th>
                      <th className="px-4 py-3 font-bold text-slate-700">Avg 1-bedroom</th>
                      <th className="px-4 py-3 font-bold text-slate-700">vs national</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CITIES.map((c) => (
                      <tr key={c.city} className="border-b border-slate-100 last:border-0">
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {c.href ? <Link href={c.href} className="text-blue-600 hover:underline">{c.city}</Link> : c.city}
                        </td>
                        <td className="px-4 py-3 text-slate-600">{c.prov}</td>
                        <td className="px-4 py-3"><span className="font-bold text-indigo-700">${c.oneBed.toLocaleString()}</span></td>
                        <td className="px-4 py-3 text-slate-600">{delta(c.oneBed)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="prose-none space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">The national picture</h2>
                <p className="text-slate-700 leading-relaxed">
                  As of {SNAPSHOT}, the average asking rent for a one-bedroom in Canada was about{" "}
                  <strong>${NATIONAL_1BR.toLocaleString()}</strong>, and a two-bedroom about{" "}
                  <strong>${NATIONAL_2BR.toLocaleString()}</strong>. After years of steep increases, national
                  rents have been easing year-over-year — but the gap between the priciest cities
                  (Vancouver, Toronto, Halifax) and the most affordable (Winnipeg, Edmonton) remains
                  wide.
                </p>
                <h2 className="text-2xl font-bold text-slate-900">Remember: your rent has legal protection</h2>
                <p className="text-slate-700 leading-relaxed">
                  Market averages are about <em>new</em> listings. Once you&apos;re in a unit, most provinces
                  limit how much your rent can rise each year — see{" "}
                  <Link href="/rent-increase-rules-canada" className="text-blue-600 hover:underline">rent increase rules by province</Link>.
                  Staying put often protects a below-market rent.
                </p>
                <p className="text-sm text-slate-400">
                  Data: {SNAPSHOT} (Rentals.ca National Rent Report, all property types). Page updated{" "}
                  {UPDATED}. Figures are approximate and change monthly.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-100 p-6">
                <h2 className="text-sm font-bold text-slate-900 mb-3">Related</h2>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {[
                    { label: "Rent increase rules by province", href: "/rent-increase-rules-canada" },
                    { label: "Security deposit limits by province", href: "/security-deposit-limits-canada" },
                    { label: "Move-in cost calculator", href: "/tools/move-in-cost-calculator" },
                    { label: "Toronto tenant rights", href: "/canada/ontario/toronto" },
                    { label: "Vancouver tenant rights", href: "/canada/british-columbia/vancouver" },
                    { label: "All Canadian tenant rights", href: "/canada" },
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
        </main>
        <Footer />
      </div>
    </>
  );
}
