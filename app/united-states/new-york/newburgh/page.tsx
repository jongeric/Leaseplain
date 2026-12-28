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
  title: "Newburgh NY Tenant Rights & Lease Review | Good Cause Eviction, HSTPA | LeasePlain",
  description: "Your rights as a Newburgh renter: the city opted into New York's Good Cause Eviction law, plus statewide HSTPA protections — one-month deposit cap, 14-day return, capped late fees, 14-day rent demand.",
  path: "/united-states/new-york/newburgh",
});

const faqItems = [
  {
    q: "When did Newburgh adopt Good Cause Eviction?",
    a: "Newburgh opted into Good Cause Eviction in 2024 and set the small-landlord threshold at one unit. On a covered unit, the landlord generally needs a recognized good cause to refuse renewal or evict.",
  },
  {
    q: "How much can my rent go up in Newburgh?",
    a: "There is no hard cap. On a covered Good Cause unit, an increase above the lesser of 10% or local CPI plus 5% is presumptively unreasonable. This does not apply to exempt units.",
  },
  {
    q: "Where are Newburgh eviction cases heard?",
    a: "Newburgh City Court hears Newburgh eviction cases. A nonpayment case requires a 14-day written rent demand first. Legal Services of the Hudson Valley can help if you are served.",
  },
  {
    q: "What is the security deposit limit in Newburgh?",
    a: "No more than one month's rent, including advance rent, returned within 14 days of move-out with an itemized statement.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/new-york/newburgh",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/new-york/newburgh",
};

const protections = [
  "Newburgh's 2024 Good Cause opt-in gives covered tenants renewal rights unless a recognized good cause exists.",
  "Newburgh set the small-landlord threshold at one unit.",
  "A covered Newburgh tenant can challenge an increase above the lesser of 10% or local CPI plus 5% as presumptively unreasonable.",
  "Landlords owning no more than one unit statewide, and units above 345% of fair market rent, are exempt from Newburgh's Good Cause coverage.",
  "Deposits are capped at one month's rent under GOL 7-108.",
  "The deposit must come back within 14 days of move-out, with an itemized statement.",
  "A late fee is limited to the lesser of $50 or 5% of monthly rent and only after a 5-day grace period.",
  "Newburgh City Court hears eviction cases. The landlord must serve a 14-day written rent demand before a nonpayment case, and self-help lockouts are illegal.",
];

const redFlags = [
  "A Newburgh non-renewal in 2024-opt-in coverage without a recognized good cause.",
  "An increase above the lesser of 10% or CPI plus 5% on a covered Newburgh unit, with no justification.",
  "A deposit larger than one month's rent.",
  "No deposit refund and no itemized statement within 14 days after move-out.",
  "A late fee above the lesser of $50 or 5%, or charged before the grace period ends.",
  "A nonpayment threat that skips the 14-day rent demand, or a lockout without a court order.",
];

const resources = [
  { name: "Legal Services of the Hudson Valley", desc: "Free civil legal help for low-income Newburgh and Orange County tenants facing eviction and housing problems." },
  { name: "City of Newburgh — Good Cause / Housing", desc: "Local information on the Good Cause Eviction opt-in and tenant resources." },
  { name: "NY Homes and Community Renewal (HCR)", desc: "State agency with the Good Cause Eviction opt-in list, thresholds, and tenant information." },
  { name: "Newburgh City Court", desc: "Where Newburgh eviction cases are heard; information on responding to a case." },
  { name: "For the Many (Hudson Valley tenant organizing)", desc: "Tenant organizing and know-your-rights support for Newburgh and the Hudson Valley." },
];

export default function NewburghPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "New York", href: "https://leaseplain.com/united-states/new-york" },
          { name: "Newburgh", href: "https://leaseplain.com/united-states/new-york/newburgh" },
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
                <span>Newburgh</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Newburgh, New York
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Newburgh Tenant Rights: Good Cause Eviction, Deposits &amp; Notice
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Newburgh adopted Good Cause Eviction in 2024 and set the small-landlord threshold at one unit. The City of Newburgh publishes information on that opt-in, and Newburgh City Court hears local eviction cases.
              </p>
              <UsCityQuickLinks state="New York" stateHref="/united-states/new-york" currentHref="/united-states/new-york/newburgh" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Newburgh Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Newburgh opted into <strong>Good Cause Eviction in 2024</strong> and set the small-landlord threshold at one unit.",
                  "Covered Newburgh tenants generally cannot be refused renewal without a recognized good cause.",
                  "The City of Newburgh publishes local information on its Good Cause opt-in.",
                  "Newburgh City Court hears Newburgh eviction cases.",
                  "Legal Services of the Hudson Valley and For the Many are local sources of tenant help.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_new-york_newburgh_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Good Cause Eviction &amp; New York's HSTPA</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">In 2024, Newburgh opted into Good Cause Eviction and set the small-landlord threshold at one unit. Covered renters generally keep a right to renew unless the landlord has a recognized good cause. An increase above the lesser of 10% or local CPI plus 5% can be challenged as presumptively unreasonable.</p>
                  <p className="text-slate-700 leading-relaxed">Newburgh's version leaves out landlords who own no more than one unit statewide and units renting above 345% of fair market rent. Separate statewide rules still limit the deposit to one month's rent, require its return within 14 days, cap late fees, and require a 14-day rent demand before a nonpayment case.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Newburgh Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Newburgh Good Cause: Who Is Covered?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Newburgh opted into Good Cause Eviction in 2024, but the law has exemptions. It generally does not cover tenants of a landlord who owns no more than one rental unit statewide, units renting above 345% of local fair market rent, owner-occupied small buildings, or newly built units for a set period. Covered tenants generally need a recognized good cause before renewal is refused, and an increase above the local standard (the lesser of 10% or local CPI plus 5%) is presumptively unreasonable. Check current thresholds with New York's HCR.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Newburgh Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Newburgh Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Newburgh-Specific Notes: Local Rules, Courts, and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Newburgh opted into Good Cause Eviction in 2024 and set the small-landlord threshold at one unit. The City of Newburgh publishes local information on its Good Cause opt-in.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Eviction cases for Newburgh renters are heard in <strong>Newburgh City Court</strong>. <strong>Legal Services of the Hudson Valley</strong> provides free civil legal help to income-eligible tenants.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>For the Many</strong> offers Hudson Valley tenant organizing support.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="new-york" citySlug="newburgh" />


                <ContextCta variant="lease-check" ctaId="united_states_new-york_newburgh_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Newburgh lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against New York and local Newburgh rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Newburgh?</h2>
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
