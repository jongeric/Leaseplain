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
  title: "Beacon NY Tenant Rights & Lease Review | Good Cause Eviction, HSTPA | LeasePlain",
  description: "Your rights as a Beacon renter: the city opted into New York's Good Cause Eviction law, plus statewide HSTPA protections — one-month deposit cap, 14-day return, capped late fees, 14-day rent demand.",
  path: "/united-states/new-york/beacon",
});

const faqItems = [
  {
    q: "Does Good Cause Eviction protect me in Beacon?",
    a: "Beacon opted into Good Cause Eviction and set the small-landlord threshold at one unit. On a covered unit, the landlord generally needs a recognized good cause to refuse renewal or evict. Check exemptions with New York HCR or the City of Beacon.",
  },
  {
    q: "How much can my rent go up in Beacon?",
    a: "Beacon has no flat rent cap. On a covered Good Cause unit, an increase above the lesser of 10% or local CPI plus 5% is presumptively unreasonable, and the landlord may have to justify a higher increase if it is challenged.",
  },
  {
    q: "Where are Beacon eviction cases heard?",
    a: "Beacon City Court hears Beacon eviction cases. For nonpayment, the landlord must first serve a 14-day written rent demand. Legal Services of the Hudson Valley can help if you are served.",
  },
  {
    q: "What is the security deposit limit in Beacon?",
    a: "One month's rent, including advance rent. The landlord must return it within 14 days of move-out with an itemized statement, and missing that deadline can forfeit the right to keep any of it.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/new-york/beacon",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/new-york/beacon",
};

const protections = [
  "Beacon adopted Good Cause Eviction and chose a one-unit small-landlord threshold.",
  "A covered Beacon tenant generally has a right to renew unless the landlord has a recognized good cause.",
  "If the proposed increase is above the lesser of 10% or local CPI plus 5%, a covered tenant can challenge it as presumptively unreasonable.",
  "Units priced above 345% of fair market rent, and landlords who own no more than one unit statewide, are outside Beacon's Good Cause coverage.",
  "The security deposit cannot be more than one month's rent (GOL 7-108).",
  "Return of the deposit, with an itemized statement, is due within 14 days after move-out.",
  "Late fees start only after five days and cannot exceed the lesser of $50 or 5% of monthly rent.",
  "Beacon City Court hears eviction cases. A nonpayment filing needs a written 14-day rent demand first, and a lockout without a court order is illegal.",
];

const redFlags = [
  "Beacon renewal refused on a covered unit without a recognized good cause.",
  "A Beacon increase above the lesser of 10% or CPI plus 5%, with no justification offered.",
  "More than one month's rent collected as a deposit, including prepaid rent.",
  "Deposit still held after 14 days, with no itemized deduction list.",
  "Late charge above $50 or 5% of rent, or billed before five days.",
  "Nonpayment case threatened without a 14-day written demand, or locks changed without a court order.",
];

const resources = [
  { name: "Legal Services of the Hudson Valley", desc: "Free civil legal help for low-income Beacon and Dutchess County tenants facing eviction and housing problems." },
  { name: "City of Beacon — Good Cause / Housing", desc: "Local information on the Good Cause Eviction opt-in and tenant resources." },
  { name: "NY Homes and Community Renewal (HCR)", desc: "State agency with the Good Cause Eviction opt-in list, thresholds, and tenant information." },
  { name: "Beacon City Court", desc: "Where Beacon eviction cases are heard; information on responding to a case." },
  { name: "Hudson Valley tenant organizing (For the Many)", desc: "Tenant organizing and know-your-rights support for Beacon and the Hudson Valley." },
];

export default function BeaconPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "New York", href: "https://leaseplain.com/united-states/new-york" },
          { name: "Beacon", href: "https://leaseplain.com/united-states/new-york/beacon" },
        ]} />
        <Navbar />
        <main>
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
                <Link href="/" className="hover:underline">Home</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <Link href="/united-states" className="hover:underline">United States</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <Link href="/united-states/new-york" className="hover:underline">New York</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Beacon</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Beacon, New York
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Beacon Tenant Rights: Good Cause Eviction, Deposits &amp; Notice
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Beacon opted into Good Cause Eviction and set the small-landlord threshold at one unit. Covered renters can expect a renewal unless the landlord has a recognized good cause, and a steep increase can be challenged as unreasonable.
              </p>
              <UsCityQuickLinks state="New York" stateHref="/united-states/new-york" currentHref="/united-states/new-york/beacon" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Beacon Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Beacon opted into <strong>Good Cause Eviction</strong> and set the small-landlord threshold at <strong>one unit</strong>.",
                  "Covered Beacon tenants generally cannot be refused renewal without a recognized good cause.",
                  "An increase above the lesser of <strong>10% or CPI + 5%</strong> is presumed unreasonable on a covered unit.",
                  "Beacon City Court hears Beacon eviction cases.",
                  "For the Many offers Hudson Valley tenant organizing and know-your-rights support.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_new-york_beacon_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Good Cause Eviction &amp; New York's HSTPA</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Beacon's Good Cause opt-in set the small-landlord threshold at one unit, closing the common-ownership loophole. For a covered apartment, refusing to renew or starting an eviction generally requires a recognized good cause. A rent increase above the lesser of 10% or local CPI plus 5% is presumptively unreasonable.</p>
                  <p className="text-slate-700 leading-relaxed">Beacon also exempts units renting above 345% of fair market rent, and landlords who own no more than one unit anywhere in New York State. Deposit, late-fee, and rent-demand rules come from the statewide Housing Stability and Tenant Protection Act and apply even when Good Cause does not.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Beacon Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Good Cause Coverage in Beacon: Check the Exemptions</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Beacon opted into Good Cause Eviction, but exemptions apply. The law generally does not cover tenants whose landlord owns no more than one rental unit statewide, units renting above 345% of local fair market rent, owner-occupied small buildings, or newly built units for a set period. Covered tenants generally cannot be refused renewal without a recognized good cause, and an increase above the local standard (the lesser of 10% or local CPI plus 5%) is presumptively unreasonable. New York's HCR publishes opt-in details and current thresholds.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Beacon Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Beacon Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Beacon-Specific Notes: Local Rules, Courts, and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Beacon opted into Good Cause Eviction and set the small-landlord threshold at one unit. The City of Beacon publishes local information on that opt-in and on tenant resources.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Eviction cases for Beacon renters are heard in <strong>Beacon City Court</strong>. <strong>Legal Services of the Hudson Valley</strong> provides free civil legal help to income-eligible tenants.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>For the Many</strong> offers tenant organizing and know-your-rights support in the Hudson Valley, including Beacon.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="new-york" citySlug="beacon" />


                <ContextCta variant="lease-check" ctaId="united_states_new-york_beacon_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Beacon lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against New York and local Beacon rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Poughkeepsie Tenant Rights", href: "/united-states/new-york/poughkeepsie" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Beacon?</h2>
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
