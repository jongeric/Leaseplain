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
  title: "Poughkeepsie Tenant Rights & Lease Review | Good Cause Eviction, HSTPA | LeasePlain",
  description: "Your rights as a Poughkeepsie renter: the city and town opted into New York's Good Cause Eviction law, plus statewide HSTPA protections — one-month deposit cap, 14-day return, capped late fees.",
  path: "/united-states/new-york/poughkeepsie",
});

const faqItems = [
  {
    q: "Does Good Cause Eviction protect me in Poughkeepsie?",
    a: "Both the City and the Town of Poughkeepsie opted into Good Cause Eviction. Confirm whether your address is in the city or the town, then check whether the unit is covered or exempt.",
  },
  {
    q: "How much can my rent go up in Poughkeepsie?",
    a: "There is no hard cap. On a covered Good Cause unit, an increase above the lesser of 10% or local CPI plus 5% is presumptively unreasonable. Poughkeepsie's version exempts units above 345% of fair market rent.",
  },
  {
    q: "How much notice before an eviction in Poughkeepsie?",
    a: "A nonpayment case requires a 14-day written rent demand. A lease-violation case requires a written 10-day notice. City cases are heard in Poughkeepsie City Court.",
  },
  {
    q: "How much can my landlord charge for a security deposit?",
    a: "No more than one month's rent under General Obligations Law 7-108, returned within 14 days of move-out with an itemized statement.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/new-york/poughkeepsie",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/new-york/poughkeepsie",
};

const protections = [
  "Both the City of Poughkeepsie and the Town of Poughkeepsie opted into Good Cause Eviction.",
  "Covered tenants in either municipality have renewal rights unless the landlord has a recognized good cause.",
  "An increase above the lesser of 10% or local CPI plus 5% is presumptively unreasonable on a covered unit.",
  "Poughkeepsie's version exempts units renting above 345% of fair market rent.",
  "Deposits are limited to one month's rent under General Obligations Law 7-108 and returned within 14 days with an itemized statement.",
  "Late fees cannot exceed the lesser of $50 or 5% of monthly rent, and only after a 5-day grace period.",
  "A nonpayment case needs a written 14-day rent demand. A lease-violation case needs a written 10-day notice.",
  "City of Poughkeepsie eviction cases are heard in Poughkeepsie City Court. Only a court can order an eviction (RPAPL 768).",
];

const redFlags = [
  "A non-renewal in the City or Town of Poughkeepsie with no recognized good cause on a covered unit.",
  "An increase above the lesser of 10% or CPI plus 5% on a covered Poughkeepsie unit.",
  "A deposit above one month's rent.",
  "A deposit kept longer than 14 days after move-out with no itemized statement.",
  "A late fee above the lesser of $50 or 5% of rent, or charged before the grace period ends.",
  "A lease-violation eviction started without a written 10-day notice, or a nonpayment case without a 14-day rent demand.",
];

const resources = [
  { name: "Legal Services of the Hudson Valley", desc: "Free civil legal help for low-income Poughkeepsie and Dutchess County tenants facing eviction and housing problems." },
  { name: "City / Town of Poughkeepsie — Good Cause / Housing", desc: "Local information on the Good Cause Eviction opt-in and tenant resources." },
  { name: "NY Homes and Community Renewal (HCR)", desc: "State agency with the Good Cause Eviction opt-in list, thresholds, and tenant information." },
  { name: "Poughkeepsie City Court", desc: "Where City of Poughkeepsie eviction cases are heard; information on responding to a case." },
  { name: "Hudson Valley tenant organizing (For the Many)", desc: "Tenant organizing and know-your-rights support for Poughkeepsie and the Hudson Valley." },
];

export default function PoughkeepsiePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "New York", href: "https://leaseplain.com/united-states/new-york" },
          { name: "Poughkeepsie", href: "https://leaseplain.com/united-states/new-york/poughkeepsie" },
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
                <span>Poughkeepsie</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Poughkeepsie, New York
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Poughkeepsie Tenant Rights: Good Cause Eviction &amp; Notice
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Both the City and the Town of Poughkeepsie opted into Good Cause Eviction. Check which municipality your address is in, because the local office and the court follow that line.
              </p>
              <UsCityQuickLinks state="New York" stateHref="/united-states/new-york" currentHref="/united-states/new-york/poughkeepsie" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Poughkeepsie Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Both the <strong>City and Town of Poughkeepsie</strong> opted into Good Cause Eviction.",
                  "Covered tenants have renewal rights, and increases above the lesser of <strong>10% or CPI + 5%</strong> are presumed unreasonable.",
                  "A lease-violation case requires a written <strong>10-day notice</strong>.",
                  "Deposits are capped at <strong>one month's rent</strong> and returned within <strong>14 days</strong>.",
                  "City of Poughkeepsie eviction cases are heard in <strong>Poughkeepsie City Court</strong>.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_new-york_poughkeepsie_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Good Cause Eviction &amp; New York's HSTPA</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Both the City and the Town of Poughkeepsie opted into Good Cause Eviction. On a covered unit, refusing to renew or starting an eviction generally requires a recognized good cause, and an increase above the lesser of 10% or local CPI plus 5% is presumptively unreasonable and can be raised as a defense in eviction court. Poughkeepsie's version exempts units renting above 345% of fair market rent.</p>
                  <p className="text-slate-700 leading-relaxed">Poughkeepsie is split between the City and the Town, and both opted into Good Cause Eviction. Confirm which municipality your address is in before relying on a notice period, because the court that hears the case follows that boundary.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Poughkeepsie Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">City or Town of Poughkeepsie?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Good Cause applies in both the City and the Town of Poughkeepsie, but exemptions still matter. The law generally does not cover a landlord who owns no more than one rental unit statewide, units above 345% of fair market rent, owner-occupied small buildings, or newly built units for a set period. Confirm the municipality of your address, then check coverage with New York HCR.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Poughkeepsie Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Poughkeepsie Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Poughkeepsie-Specific Notes: Local Rules, Courts, and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Both the City and the Town of Poughkeepsie opted into Good Cause Eviction. Check whether your address is in the city or the town, because that determines which local office and which court apply.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Eviction cases for City of Poughkeepsie renters are heard in <strong>Poughkeepsie City Court</strong>.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Legal Services of the Hudson Valley</strong> provides free civil legal help to income-eligible tenants facing eviction and housing problems.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="new-york" citySlug="poughkeepsie" />


                <ContextCta variant="lease-check" ctaId="united_states_new-york_poughkeepsie_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Poughkeepsie lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against New York and local Poughkeepsie rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Poughkeepsie?</h2>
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
