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
  title: "Ithaca NY Tenant Rights & Lease Review | Good Cause Eviction, HSTPA | LeasePlain",
  description: "Your rights as an Ithaca renter: the city opted into New York's Good Cause Eviction law, plus statewide HSTPA protections — one-month deposit cap, 14-day return, capped late fees, 14-day rent demand.",
  path: "/united-states/new-york/ithaca",
});

const faqItems = [
  {
    q: "Does Good Cause Eviction protect me in Ithaca?",
    a: "Ithaca opted into Good Cause Eviction in 2024 and set the portfolio-size threshold at one unit. If your unit is covered, the landlord generally needs a recognized good cause to refuse renewal or evict.",
  },
  {
    q: "How much can my rent go up in Ithaca?",
    a: "There is no hard cap. On a covered Good Cause unit, an increase above the lesser of 10% or local CPI plus 5% is presumptively unreasonable.",
  },
  {
    q: "I'm a student — does Good Cause apply to me?",
    a: "It can, if the unit is covered and not exempt. The Ithaca Tenants Union and New York HCR can help you check coverage, including in shared student housing.",
  },
  {
    q: "Where are Ithaca eviction cases heard?",
    a: "Ithaca City Court hears Ithaca eviction cases. For nonpayment, the landlord must serve a 14-day written rent demand before filing.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/new-york/ithaca",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/new-york/ithaca",
};

const protections = [
  "Ithaca's Common Council opted into Good Cause Eviction in 2024, so covered tenants can expect renewal unless a recognized good cause exists.",
  "On a covered Ithaca unit, an increase above the lesser of 10% or local CPI plus 5% is presumptively unreasonable.",
  "Ithaca set the small-landlord portfolio threshold at one unit, which narrows the common-ownership exemption.",
  "Student and non-student renters alike use the statewide one-month deposit cap (GOL 7-108).",
  "Ithaca landlords must return the deposit within 14 days after move-out, with an itemized statement of deductions.",
  "A late fee cannot exceed the lesser of $50 or 5% of monthly rent and cannot be charged before the 5-day grace period ends.",
  "Nonpayment eviction in Ithaca starts with a written 14-day rent demand.",
  "Ithaca City Court hears city eviction cases. Self-help lockouts and utility shutoffs are illegal (RPAPL 768).",
];

const redFlags = [
  "A lease non-renewal in Ithaca with no recognized good cause, on a unit covered by the 2024 opt-in.",
  "A rent increase above the lesser of 10% or CPI plus 5% on a covered Ithaca apartment.",
  "A deposit larger than one month's rent, common in shared student housing if several months are demanded up front.",
  "A deposit withheld past 14 days after move-out without an itemized statement.",
  "A late fee above the lesser of $50 or 5%, or charged before five days have passed.",
  "A demand to leave that skips the 14-day rent demand, or a lockout without a court order.",
];

const resources = [
  { name: "Legal Assistance of Western New York (LawNY) — Ithaca", desc: "Free civil legal help for low-income Ithaca and Tompkins County tenants facing eviction and housing problems." },
  { name: "Tompkins County Office / City of Ithaca — Housing", desc: "Local information on the Good Cause Eviction opt-in and tenant resources." },
  { name: "Ithaca Tenants Union", desc: "Tenant organizing and know-your-rights support for Ithaca renters, including Good Cause questions." },
  { name: "Ithaca City Court", desc: "Where Ithaca eviction cases are heard; information on responding to a case." },
  { name: "NY Homes and Community Renewal (HCR)", desc: "State agency with the Good Cause Eviction opt-in list, thresholds, and tenant information." },
];

export default function IthacaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "New York", href: "https://leaseplain.com/united-states/new-york" },
          { name: "Ithaca", href: "https://leaseplain.com/united-states/new-york/ithaca" },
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
                <span>Ithaca</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Ithaca, New York
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Ithaca Tenant Rights: Good Cause Eviction, Deposits &amp; Notice
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Ithaca's Common Council opted into Good Cause Eviction in 2024 and set the portfolio-size threshold at one unit. That local choice matters for students and other renters in a tight college-town market.
              </p>
              <UsCityQuickLinks state="New York" stateHref="/united-states/new-york" currentHref="/united-states/new-york/ithaca" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Ithaca Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Ithaca's Common Council <strong>opted into Good Cause Eviction in 2024</strong> and set the portfolio-size threshold at one unit.",
                  "Covered tenants have renewal rights, and increases above the lesser of <strong>10% or CPI + 5%</strong> are presumed unreasonable.",
                  "Good Cause matters in Ithaca's <strong>student-driven rental market</strong>.",
                  "Deposits are capped at <strong>one month's rent</strong> and returned within <strong>14 days</strong>.",
                  "Ithaca eviction cases are heard in <strong>Ithaca City Court</strong>.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_new-york_ithaca_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Good Cause Eviction &amp; New York's HSTPA</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">The Ithaca Common Council opted into Good Cause Eviction in 2024 and closed the common-ownership loophole by setting the portfolio-size threshold at one unit. Covered renters generally cannot be refused a renewal unless the landlord has a recognized good cause. An increase above the lesser of 10% or local CPI plus 5% is presumptively unreasonable on a covered unit.</p>
                  <p className="text-slate-700 leading-relaxed">Ithaca's rental market is shaped by the academic calendar, so renewal timing matters. The Common Council's 2024 Good Cause opt-in, including a one-unit portfolio threshold, is the local rule to check before you assume a landlord can simply decline to renew.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Ithaca Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Does Good Cause cover an Ithaca rental?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Ithaca's 2024 opt-in does not cover every apartment. A landlord who owns no more than one rental unit statewide, a unit renting above the local fair-market-rent threshold, an owner-occupied small building, or a newly built unit for a set period may be exempt. Ithaca set its portfolio threshold at one unit. If the apartment is covered, renewal generally requires a recognized good cause. New York HCR publishes opt-in details and current thresholds.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Ithaca Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Ithaca Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Ithaca-Specific Notes: Local Rules, Courts, and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The Ithaca Common Council opted into Good Cause Eviction in 2024 and set the portfolio-size threshold at one unit. That local choice matters in a college town where many leases turn over on the academic calendar.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Eviction cases for Ithaca renters are heard in <strong>Ithaca City Court</strong>. <strong>Legal Assistance of Western New York (LawNY)</strong> provides free civil legal help to income-eligible tenants.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The <strong>Ithaca Tenants Union</strong> offers organizing and know-your-rights support, including Good Cause questions from students and other renters.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="new-york" citySlug="ithaca" />


                <ContextCta variant="lease-check" ctaId="united_states_new-york_ithaca_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Ithaca lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against New York and local Ithaca rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Ithaca?</h2>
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
