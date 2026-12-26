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
  title: "Ithaca NY Tenant Rights & Lease Review | Good Cause Eviction, HSTPA | LeasePlain",
  description: "Your rights as an Ithaca renter: the city opted into New York's Good Cause Eviction law, plus statewide HSTPA protections — one-month deposit cap, 14-day return, capped late fees, 14-day rent demand.",
  path: "/united-states/new-york/ithaca",
});

const faqItems = [
  {
    q: "Does Good Cause Eviction protect me in Ithaca?",
    a: "Ithaca opted into Good Cause Eviction in 2024, so many tenants are covered. For a covered unit, the landlord generally needs a recognized good cause to refuse renewal or evict, and a rent increase above the local standard (the lesser of 10% or local CPI plus 5%) is presumptively unreasonable. But there are exemptions — including landlords who own no more than one unit statewide and units renting above 345% of fair market rent — so check whether your unit qualifies with New York HCR.",
  },
  {
    q: "How much can my rent go up in Ithaca?",
    a: "There is no hard cap, but under Good Cause a rent increase above the local reasonableness standard — the lesser of 10% or local CPI plus 5% — is presumptively unreasonable, and a landlord who wants to charge more has to justify it if challenged. This applies only to units covered by Good Cause; confirm the current CPI-based threshold with New York HCR.",
  },
  {
    q: "I'm a student — does Good Cause apply to me?",
    a: "Good Cause protections turn on the unit and the landlord, not on whether you're a student. If your unit is covered (and not within an exemption like the one-unit landlord rule or the 345%-of-fair-market-rent threshold), you generally have renewal rights and can challenge an unreasonable increase. A separate lease to each roommate or a landlord's exemption claim can complicate things, so check with LawNY or the Ithaca Tenants Union.",
  },
  {
    q: "How much can my landlord charge for a security deposit?",
    a: "No more than one month's rent, including any advance rent, under New York's General Obligations Law 7-108. The landlord must return the deposit within 14 days of move-out with an itemized statement of any deductions, and missing that deadline can forfeit the right to keep any of it.",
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
                      "As an opted-in city, Ithaca's Good Cause Eviction law gives covered tenants the right to lease renewal absent a recognized good cause.",
                      "A rent increase above the local Good Cause standard (the lesser of 10% or local CPI plus 5%) is presumptively unreasonable and can be challenged.",
                      "Good Cause exempts units renting above 345% of fair market rent and landlords who own no more than one unit statewide.",
                      "Security deposits are capped at one month's rent statewide (GOL 7-108), returnable within 14 days with an itemized statement.",
                      "Late fees are capped at the lesser of $50 or 5% of the monthly rent, only after a 5-day grace period (RPL 238-a).",
                      "Nonpayment eviction requires a 14-day written rent demand before a case can be filed.",
                      "Only a court can evict a tenant; self-help lockouts and utility shutoffs are illegal (RPAPL 768).",
                      "Tenants have a statutory right to a habitable home under the warranty of habitability (RPL 235-b).",
];

const redFlags = [
                      "A non-renewal or eviction with no recognized good cause on a covered unit.",
                      "A rent increase above the local Good Cause standard (the lesser of 10% or CPI + 5%) with no justification.",
                      "A security deposit above one month's rent (including extra advance rent).",
                      "A deposit kept past 14 days after move-out with no itemized statement.",
                      "A late fee above the lesser of $50 or 5% of rent, or before the 5-day grace period ends.",
                      "A nonpayment eviction threat without a proper 14-day rent demand, or a self-help lockout.",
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
                Ithaca opted into New York's Good Cause Eviction law in 2024, so covered tenants get renewal rights and a check on unreasonable rent increases — important in a college town with a tight rental market — on top of statewide HSTPA protections.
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
                  "Ithaca <strong>opted into Good Cause Eviction</strong> in 2024, giving covered tenants renewal rights and a limit on 'unreasonable' increases.",
                  "A rent increase above the local standard (the lesser of <strong>10% or CPI + 5%</strong>) is presumptively unreasonable.",
                  "Good Cause exempts units renting above <strong>345% of fair market rent</strong> and landlords who own <strong>no more than one unit</strong> statewide.",
                  "Security deposits are capped at <strong>one month's rent</strong> statewide, returnable within <strong>14 days</strong> with an itemized statement.",
                  "Late fees are capped at the <strong>lesser of $50 or 5%</strong> of rent, and nonpayment eviction needs a <strong>14-day demand</strong>.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_new-york_ithaca_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Good Cause Eviction &amp; New York's HSTPA</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The Ithaca Common Council <strong>opted into New York's Good Cause Eviction law</strong> in 2024, closing the common-ownership loophole by setting the portfolio-size threshold at one unit. For covered units, a landlord generally must have a recognized good cause to refuse to renew a lease or evict, and a rent increase above the local standard — the <strong>lesser of 10% or local CPI plus 5%</strong> — is presumptively unreasonable and can be challenged. Ithaca's version exempts units renting above <strong>345% of fair market rent</strong> and landlords who own <strong>no more than one unit anywhere in New York State</strong>.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Good Cause matters in Ithaca's tight, student-driven rental market, where renewal rights and a check on steep increases give tenants real leverage. It sits on top of New York's statewide <strong>Housing Stability and Tenant Protection Act (HSTPA)</strong>: deposits are capped at <strong>one month's rent</strong> and returned within <strong>14 days</strong> with an itemized statement; late fees are capped at the <strong>lesser of $50 or 5%</strong> after a 5-day grace period; and nonpayment eviction requires a <strong>14-day rent demand</strong>.
                  </p>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Am I Covered by Good Cause in Ithaca?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Ithaca opted into Good Cause Eviction, but the law has exemptions. It generally does not cover tenants of a landlord who owns no more than one rental unit statewide, units renting above 345% of the local fair market rent, owner-occupied small buildings, or newly built units for a set period. If you're covered, your landlord generally needs a recognized good cause to decline renewal, and a rent increase above the local standard (the lesser of 10% or local CPI plus 5%) is presumptively unreasonable. New York's HCR publishes the opt-in details and current thresholds.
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
