import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, ChevronRight, Upload, CheckCircle, AlertTriangle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import KeyTakeaways from "@/components/KeyTakeaways";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";
import { UsCityQuickLinks } from "@/components/UsQuickLinks";
import ReviewedByline from "@/components/ReviewedByline";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Kingston NY Tenant Rights & Lease Review | ETPA Rent Stabilization, HSTPA | LeasePlain",
  description: "Your rights as a Kingston renter: the first upstate city to adopt ETPA rent stabilization, with a Rent Guidelines Board that has frozen rents, plus statewide HSTPA deposit and notice rules.",
  path: "/united-states/new-york/kingston",
});

const faqItems = [
  {
    q: "How much can my Kingston rent go up in 2026?",
    a: "If your apartment is ETPA rent-stabilized, the increase is set each year by the Kingston Rent Guidelines Board. The board authorized a 0% freeze for one- and two-year leases beginning October 1, 2025 through September 30, 2026, and it sets the guideline for leases starting October 1, 2026 separately — so check its latest order. If your unit is not stabilized, there is no hard cap, but statewide HSTPA notice and deposit rules still apply.",
  },
  {
    q: "Is my Kingston apartment rent-stabilized?",
    a: "ETPA rent stabilization in Kingston generally covers buildings with six or more units built before 1974 — roughly 1,000 units citywide. Newer or smaller buildings are usually not stabilized. If your unit is stabilized, your increase is set by the Kingston Rent Guidelines Board and you have lease-renewal rights. New York HCR can confirm your unit's status.",
  },
  {
    q: "Why have Kingston rents been frozen?",
    a: "Kingston's Rent Guidelines Board, which was created when the city adopted the ETPA in 2022, has repeatedly set the allowable increase at 0% — a rent freeze — for stabilized units, including for leases beginning October 1, 2025. The board reconsiders the guideline each year, so a future year could differ. The freeze applies only to ETPA-stabilized apartments.",
  },
  {
    q: "How much can my landlord charge for a security deposit?",
    a: "No more than one month's rent, including any advance rent, under New York's General Obligations Law 7-108. The landlord must return the deposit within 14 days of move-out with an itemized statement of any deductions, and missing that deadline can forfeit the right to keep any of it. This applies to Kingston tenants whether or not the unit is stabilized.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/new-york/kingston",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/new-york/kingston",
};

const protections = [
                      "ETPA rent-stabilized units in Kingston may be raised only by the increase the Kingston Rent Guidelines Board sets each year.",
                      "The board authorized a 0% freeze for one- and two-year leases beginning October 1, 2025 through September 30, 2026.",
                      "Stabilized tenants have the right to lease renewals; a landlord generally cannot refuse to renew without legal cause.",
                      "ETPA covers roughly 1,000 units in buildings with six or more units built before 1974.",
                      "Security deposits are capped at one month's rent statewide (GOL 7-108), returnable within 14 days with an itemized statement.",
                      "Late fees are capped at the lesser of $50 or 5% of the monthly rent, only after a 5-day grace period (RPL 238-a).",
                      "Nonpayment eviction requires a 14-day written rent demand; only a court can evict, and self-help lockouts are illegal.",
                      "Tenants have a statutory right to a habitable home under the warranty of habitability (RPL 235-b).",
];

const redFlags = [
                      "A rent increase on a stabilized unit above the Kingston Rent Guidelines Board's current guideline.",
                      "A refusal to renew a rent-stabilized lease with no legal cause.",
                      "A security deposit above one month's rent (including extra advance rent).",
                      "A deposit kept past 14 days after move-out with no itemized statement.",
                      "A late fee above the lesser of $50 or 5% of rent, or before the 5-day grace period ends.",
                      "A nonpayment eviction threat without a proper 14-day rent demand, or a self-help lockout.",
];

const resources = [
  { name: "Legal Services of the Hudson Valley", desc: "Free civil legal help for low-income Kingston and Ulster County tenants facing eviction and housing problems." },
  { name: "Kingston Rent Guidelines Board", desc: "Sets the annual ETPA rent-increase guideline for stabilized apartments in Kingston." },
  { name: "NY Homes and Community Renewal (HCR) — Office of Rent Administration", desc: "Administers rent stabilization; confirms whether a unit is ETPA-stabilized and handles overcharge complaints." },
  { name: "For the Many (formerly Nobody Leaves Mid-Hudson)", desc: "Tenant organizing and know-your-rights support for Kingston and the Hudson Valley." },
  { name: "Ulster County / Kingston City Court", desc: "Where Kingston eviction cases are heard; information on responding to a case." },
];

export default function KingstonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "New York", href: "https://leaseplain.com/united-states/new-york" },
          { name: "Kingston", href: "https://leaseplain.com/united-states/new-york/kingston" },
        ]} />
        <Navbar />
        <main id="main-content">
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
                <Link href="/" className="hover:underline">Home</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <Link href="/united-states" className="hover:underline">United States</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <Link href="/united-states/new-york" className="hover:underline">New York</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Kingston</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Kingston, New York
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Kingston Tenant Rights: ETPA Rent Stabilization &amp; Notice
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Kingston became the first upstate New York city to adopt ETPA rent stabilization in 2022. Its Rent Guidelines Board sets the yearly increase for covered apartments — and has frozen rents at 0% for three years running — on top of statewide HSTPA protections.
              </p>
              <UsCityQuickLinks state="New York" stateHref="/united-states/new-york" currentHref="/united-states/new-york/kingston" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Kingston Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Kingston was the <strong>first upstate city to adopt the Emergency Tenant Protection Act (ETPA)</strong>, in 2022.",
                  "The <strong>Kingston Rent Guidelines Board</strong> sets the yearly increase for stabilized units — it approved a <strong>0% freeze</strong> for leases starting October 1, 2025.",
                  "ETPA covers roughly <strong>1,000 units</strong> in buildings with <strong>six or more units built before 1974</strong>.",
                  "Stabilized tenants have the right to <strong>lease renewals</strong> and the board-set increases.",
                  "Statewide <strong>HSTPA</strong> adds a one-month deposit cap, 14-day return, capped late fees, and a 14-day rent demand.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_new-york_kingston_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">ETPA Rent Stabilization &amp; New York's HSTPA</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Kingston became the <strong>first upstate New York city to adopt the Emergency Tenant Protection Act (ETPA)</strong>, in 2022, and the courts have upheld the city's adoption and its Rent Guidelines Board. The <strong>Kingston Rent Guidelines Board</strong> sets the yearly increase for stabilized apartments — and it has repeatedly chosen to <strong>freeze rents</strong>, authorizing a <strong>0% increase</strong> for one- and two-year renewal and vacancy leases beginning October 1, 2025 through September 30, 2026. ETPA in Kingston covers roughly <strong>1,000 units</strong> in buildings with <strong>six or more units built before 1974</strong>.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Stabilized tenants have the right to <strong>lease renewals</strong> and to the limited increases the board sets each year; the guideline for leases starting October 1, 2026 is set by the Kingston Rent Guidelines Board, so check its latest order. These protections sit on top of New York's statewide <strong>Housing Stability and Tenant Protection Act (HSTPA)</strong>: deposits are capped at <strong>one month's rent</strong> and returned within <strong>14 days</strong> with an itemized statement; late fees are capped at the <strong>lesser of $50 or 5%</strong> after a 5-day grace period; and nonpayment eviction requires a <strong>14-day rent demand</strong>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Kingston Tenant Protections</h2>
                  <ul className="flex flex-col gap-3">
                    {protections.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Kingston Apartment Rent-Stabilized?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    ETPA rent stabilization in Kingston generally covers buildings with six or more units built before 1974 — roughly 1,000 units citywide. Newer or smaller buildings are usually not stabilized, but New York's statewide HSTPA protections still apply to nearly all Kingston tenants. If your apartment is stabilized, your increase is set by the Kingston Rent Guidelines Board (which has frozen rents in recent years) and you have renewal rights. New York HCR's Office of Rent Administration and the city can confirm your unit's status and the current guideline.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Kingston Lease Red Flags</h2>
                  <ul className="flex flex-col gap-3">
                    {redFlags.map((r) => (
                      <li key={r} className="flex items-start gap-3 text-sm leading-relaxed">
                        <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                        <span className="text-slate-700">{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Kingston Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_new-york_kingston_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Kingston lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against New York and local Kingston rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
                  </p>
                  <Link href="/upload" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center">
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    Analyze My Lease
                  </Link>
                  <p className="text-xs text-blue-200 mt-3 text-center">Not legal advice</p>
                </div>

                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Pages</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "New York Tenant Rights", href: "/united-states/new-york" },
                      { label: "Rochester Tenant Rights", href: "/united-states/new-york/rochester" },
                      { label: "Rent Control by State", href: "/united-states/rent-control-by-state" },
                      { label: "United States Overview", href: "/united-states" },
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

          <section className="py-16 px-4 bg-blue-600">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Kingston?</h2>
                <p className="text-blue-100 leading-relaxed max-w-xl">
                  Upload your lease and get a plain-English breakdown before you sign.
                </p>
              </div>
              <Link href="/upload" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-7 py-3.5 rounded-xl hover:bg-blue-50 transition-colors whitespace-nowrap flex-shrink-0">
                <Upload className="w-4 h-4" aria-hidden="true" />
                Analyze My Lease
              </Link>
            </div>
          </section>
                <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="U.S. state and local landlord-tenant law" />
        </div>
      </main>
        <Footer />
      </div>
    </>
  );
}
