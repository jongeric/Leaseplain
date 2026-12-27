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
import UsCityNearbyLinks from "@/components/UsCityNearbyLinks";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Kingston NY Tenant Rights & Lease Review | ETPA Rent Stabilization, HSTPA | LeasePlain",
  description: "Your rights as a Kingston renter: the first upstate city to adopt ETPA rent stabilization, with a Rent Guidelines Board that has frozen rents, plus statewide HSTPA deposit and notice rules.",
  path: "/united-states/new-york/kingston",
});

const faqItems = [
  {
    q: "Does Kingston have rent stabilization?",
    a: "Yes. Kingston adopted ETPA in 2022, the first upstate city to do so, and the courts upheld that adoption. The Kingston Rent Guidelines Board sets the yearly increase and has authorized a 0% increase for one- and two-year renewals in recent years.",
  },
  {
    q: "Is my Kingston apartment rent stabilized?",
    a: "ETPA generally covers buildings with six or more units built between February 1, 1947 and 1974. HCR's Office of Rent Administration can confirm a unit's status.",
  },
  {
    q: "How much can a Kingston landlord charge for a security deposit?",
    a: "No more than one month's rent under General Obligations Law 7-108, returned within 14 days of move-out with an itemized statement.",
  },
  {
    q: "Where are Kingston eviction cases heard?",
    a: "Kingston City Court hears Kingston eviction cases. Legal Services of the Hudson Valley can help income-eligible tenants.",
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
  "Kingston adopted ETPA rent stabilization in 2022, the first upstate city to do so.",
  "On a stabilized Kingston unit, the annual increase is set by the Kingston Rent Guidelines Board.",
  "ETPA generally covers buildings with six or more units built between February 1, 1947 and 1974.",
  "HCR's Office of Rent Administration can confirm whether a Kingston unit is stabilized.",
  "Stabilized tenants generally have a right to a renewal lease.",
  "The deposit cap is one month's rent statewide, and the deposit is due back within 14 days with an itemized statement.",
  "Late fees cannot exceed the lesser of $50 or 5% of monthly rent after a 5-day grace period.",
  "Kingston City Court hears Kingston eviction cases. A nonpayment case requires a 14-day written rent demand.",
];

const redFlags = [
  "A stabilized Kingston renewal offered above the guideline set by the Kingston Rent Guidelines Board, including years when that board froze rents at 0%.",
  "A refusal to offer a renewal lease on a stabilized Kingston apartment without a legal cause.",
  "A deposit larger than one month's rent.",
  "Deposit money still held more than 14 days after move-out, with no itemized statement.",
  "A late charge above $50 or 5% of rent, or billed before five days.",
  "A nonpayment case started without a 14-day written demand, or a lockout without a court order.",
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
                  <p className="text-slate-700 leading-relaxed">Kingston became the first upstate city to adopt ETPA rent stabilization, in 2022. For a stabilized Kingston apartment, the Kingston Rent Guidelines Board sets the annual guideline, which is a different process from the Good Cause standard used in cities that opted into that law instead.</p>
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

                <div data-local-notes>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Kingston-Specific Notes: Local Rules, Courts, and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Kingston became the first upstate city to adopt ETPA rent stabilization, in 2022. The Kingston Rent Guidelines Board sets the annual guideline for stabilized apartments.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Eviction cases for Kingston renters are heard in <strong>Kingston City Court</strong>. HCR's Office of Rent Administration can confirm whether a unit is stabilized.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Legal Services of the Hudson Valley</strong> provides free civil legal help to income-eligible tenants facing eviction and housing problems.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="new-york" citySlug="kingston" />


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
