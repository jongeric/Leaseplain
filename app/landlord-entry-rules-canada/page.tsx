import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import FAQAccordion from "@/components/FAQAccordion";
import ReviewedByline from "@/components/ReviewedByline";
import { DoorOpen, ChevronRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Landlord Entry Rules by Province in Canada (2026) | LeasePlain",
  description: "How much notice a landlord must give before entering your rental, and the hours entry is allowed, in every Canadian province — Ontario, BC, Alberta, Quebec, and more — in one citable table. Nearly all require 24 hours' written notice.",
  path: "/landlord-entry-rules-canada",
  ogDescription: "Notice required and permitted hours for a landlord to enter your rental, for every Canadian province in one table.",
  type: "article",
  image: "/landlord-entry-rules-canada/opengraph-image.png",
  keywords: [
    "landlord entry rules canada",
    "can my landlord enter without notice",
    "24 hours notice landlord",
    "landlord entry hours by province",
    "right to privacy tenant canada",
  ],
});

// Verified against provincial residential-tenancy authorities (Oct 2026).
// Nearly every province requires 24 hours' written notice; the permitted
// hours window and statutory wording differ.
const ROWS: Array<{
  prov: string;
  href?: string;
  notice: string;
  hours: string;
  note: string;
}> = [
  { prov: "Ontario", href: "/blog/landlord-entry-notice-canada", notice: "24 hours, written", hours: "8 a.m. – 8 p.m.", note: "Notice (RTA s.27) must state the reason, date, and time. No notice needed for genuine emergencies or if you consent." },
  { prov: "British Columbia", notice: "24 hours to 30 days, written", hours: "8 a.m. – 9 p.m.", note: "Residential Tenancy Act s. 29. Routine monthly inspections are limited to once per month unless you agree otherwise." },
  { prov: "Alberta", notice: "24 hours, written", hours: "8 a.m. – 8 p.m.", note: "RTA s. 23. No entry on a holiday or the tenant's day of religious worship without consent or an emergency." },
  { prov: "Quebec", notice: "24 hours", hours: "7 a.m. – 7 p.m. (work/checks); 9 a.m. – 9 p.m. (visits)", note: "Civil Code art. 1931–1932 set the notice and hours; art. 1902 prohibits harassment. You can refuse entry outside statutory hours." },
  { prov: "Manitoba", notice: "24 hours, written (up to 2 weeks ahead)", hours: "Reasonable times", note: "Residential Tenancies Act s. 54. Notice must state the proposed time(s) of entry." },
  { prov: "Saskatchewan", notice: "24 hours to 7 days, written (2 hours for showings after notice)", hours: "Max 4-hour window, 8 a.m. – 8 p.m.", note: "Residential Tenancies Act, 2006 s. 45. Prospective-tenant showings cannot occur on a Sunday or day of religious worship." },
  { prov: "Nova Scotia", notice: "24 hours to 30 days, written", hours: "8 a.m. – 8 p.m.", note: "Residential Tenancies Act, statutory condition 7: written notice stating the purpose, date and a time between 8 a.m. and 8 p.m., given at least 24 hours and not more than 30 days before the day of entry. Emergencies and tenant consent are the exceptions." },
  { prov: "New Brunswick", notice: "24 hours (viewings/inspections); 7 days (routine maintenance)", hours: "8 a.m. – 8 p.m. (excl. Sundays & holidays)", note: "GNB rules: 24 hours' notice for viewings/inspections, 7 days' written notice for routine maintenance, or without notice within 2 working days of a tenant's written repair request (24h after that)." },
  { prov: "Prince Edward Island", notice: "24 hours, written", hours: "9 a.m. – 9 p.m. (prospective-tenant showings); not specified otherwise", note: "Residential Tenancy Act s. 23. Written notice required at least 24 hours before entry for repairs, inspections, viewing by a potential purchaser, or showings. The 9 a.m. to 9 p.m. limit applies to showing the unit to a prospective tenant after the tenancy is ending." },
  { prov: "Newfoundland & Labrador", notice: "24 hours, written", hours: "Reasonable time", note: "Residential Tenancies Act, 2018. Once notice to end the tenancy is given, only 4 hours' notice is needed for showings." },
];

const faqItems = [
  {
    q: "Can my landlord enter without notice?",
    a: "Only in a genuine emergency (fire, flood, burst pipe, gas leak) or if you give consent at the time. For any routine purpose — repairs, inspections, showings — every Canadian province requires advance written notice, almost always 24 hours.",
  },
  {
    q: "How much notice does a landlord have to give to enter in Canada?",
    a: "In most provinces the standard is 24 hours' written notice (New Brunswick requires 7 days' written notice for routine maintenance), stating the reason and the time of entry. Entry is also limited to specific daytime hours that vary by province (for example 8 a.m.–8 p.m. in Ontario, 8 a.m.–9 p.m. in BC).",
  },
  {
    q: "Can I refuse to let my landlord in?",
    a: "You can refuse entry if proper notice was not given or the entry is outside permitted hours. If valid notice was given for a lawful reason, you generally cannot unreasonably refuse — the landlord can apply to the tenancy board for an order if you repeatedly block lawful entry.",
  },
  {
    q: "What counts as an emergency that lets a landlord enter without notice?",
    a: "A genuine, urgent threat to the unit or safety: fire, flooding, a burst pipe, a gas leak, or a reasonable belief someone inside needs urgent help. A routine repair that simply wasn't scheduled is not an emergency, and repeatedly claiming 'emergency' can amount to harassment.",
  },
];

export default function LandlordEntryRulesCanadaPage() {
  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Landlord Entry Rules by Province in Canada",
    description:
      "Notice required and permitted hours for a landlord to enter a rental unit in each Canadian province.",
    url: "https://leaseplain.com/landlord-entry-rules-canada",
    creator: { "@type": "Organization", name: "LeasePlain", url: "https://leaseplain.com" },
    keywords: ["landlord entry", "notice of entry", "right to privacy", "Canada", "by province"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema).replace(/</g, "\\u003c") }} />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <main id="main-content">
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <BreadcrumbNav className="mb-4" items={[{ label: "Home", href: "/" }, { label: "Landlord Entry Rules by Province" }]} />
              <div className="flex items-center gap-3 mb-4">
                <DoorOpen className="w-7 h-7 text-indigo-600" aria-hidden="true" />
                <h1 className="text-4xl font-bold text-slate-900">Landlord Entry Rules by Province in Canada</h1>
              </div>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Your landlord can&apos;t just show up. In every Canadian province they must give
                written notice — almost always 24 hours — and enter only during set hours. Here&apos;s
                the rule for every province in one table.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto space-y-10">
              <ReviewedByline jurisdiction="provincial and territorial residential tenancy law" updated="October 2026" />

              <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                <table className="w-full text-left border-collapse bg-white text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-4 py-3 font-bold text-slate-700">Province</th>
                      <th className="px-4 py-3 font-bold text-slate-700">Notice required</th>
                      <th className="px-4 py-3 font-bold text-slate-700">Permitted hours</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map((r) => (
                      <tr key={r.prov} className="border-b border-slate-100 last:border-0 align-top">
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {r.href ? <Link href={r.href} className="text-blue-600 hover:underline">{r.prov}</Link> : r.prov}
                        </td>
                        <td className="px-4 py-3"><span className="font-bold text-indigo-700">{r.notice}</span></td>
                        <td className="px-4 py-3 text-slate-700">{r.hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-slate-900">Notes by province</h2>
                <ul className="space-y-2">
                  {ROWS.map((r) => (
                    <li key={r.prov} className="text-sm text-slate-700 leading-relaxed">
                      <strong className="text-slate-900">{r.prov}:</strong> {r.note}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="prose-none space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">The big picture</h2>
                <p className="text-slate-700 leading-relaxed">
                  In most provinces the rule is similar: <strong>24 hours&apos; written notice,
                  stating the reason and time, and entry only during daytime hours</strong>. The main
                  differences are the exact hours window, New Brunswick&apos;s 7 days&apos; written notice for routine maintenance, and whether showings get a shorter notice once
                  you&apos;ve given notice to move out. The two universal exceptions are a genuine
                  emergency and your own consent at the time.
                </p>
                <p className="text-sm text-slate-400">
                  Last reviewed: October 2026. Rules change — confirm the current requirement with your
                  provincial residential-tenancy authority before relying on it.
                </p>
              </div>

              <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                <strong>Renting in the U.S.?</strong>{" "}
                <Link href="/united-states/landlord-entry-rules-by-state" className="font-semibold text-blue-600 hover:underline">See U.S. landlord entry rules by state →</Link>{" "}
                How much notice a landlord must give before entering, in eight U.S. states.
              </p>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-100 p-6">
                <h2 className="text-sm font-bold text-slate-900 mb-3">Related guides &amp; comparisons</h2>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {[
                    { label: "Landlord entry notice: the full guide", href: "/blog/landlord-entry-notice-canada" },
                    { label: "Can my landlord enter without notice? (Ontario)", href: "/answers/can-my-landlord-enter-without-notice-ontario" },
                    { label: "Can my landlord enter without notice? (BC)", href: "/answers/can-my-landlord-enter-without-notice-bc" },
                    { label: "How much notice does a landlord have to give to enter in Canada?", href: "/answers/how-much-notice-does-a-landlord-need-to-enter-canada" },
                    { label: "Can my landlord enter without notice in Alberta?", href: "/answers/can-my-landlord-enter-without-notice-alberta" },
                    { label: "Landlord harassment: your rights", href: "/blog/landlord-harassment-ontario" },
                    { label: "Rent increase rules by province", href: "/rent-increase-rules-canada" },
                    { label: "Eviction notice periods by province", href: "/eviction-notice-periods-canada" },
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
                <strong>General information, not legal advice.</strong> Entry rules vary by province and
                lease. Confirm with your provincial tenancy authority for your situation.
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
