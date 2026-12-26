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
  title: "New Rochelle Tenant Rights & Lease Review | ETPA, Good Cause, HSTPA | LeasePlain",
  description: "Your rights as a New Rochelle renter: ETPA rent stabilization set by the Westchester Rent Guidelines Board, Good Cause Eviction (adopted 2025), and statewide HSTPA deposit and notice rules.",
  path: "/united-states/new-york/new-rochelle",
});

const faqItems = [
  {
    q: "How much can my New Rochelle rent go up in 2026?",
    a: "If your apartment is ETPA rent-stabilized, increases are set by the Westchester County Rent Guidelines Board — for leases beginning on or after October 1, 2026, that is 3.5% for a one-year lease and 4.5% for a two-year lease. If your unit is covered by Good Cause instead, there is no hard cap, but a rent increase above the local reasonableness standard is presumptively unreasonable and can be challenged.",
  },
  {
    q: "Is my New Rochelle apartment rent-stabilized?",
    a: "ETPA rent stabilization generally covers buildings with six or more units built between February 1, 1947 and 1974. Newer or smaller buildings are usually not stabilized, but they may be covered by Good Cause Eviction, which New Rochelle adopted in October 2025, and nearly all tenants have statewide HSTPA protections. New York HCR can confirm your unit's status.",
  },
  {
    q: "What did New Rochelle's Good Cause adoption do?",
    a: "In October 2025 New Rochelle opted into New York's Good Cause Eviction law. For covered units that aren't ETPA-stabilized, the landlord generally needs a recognized good cause to refuse renewal or evict, and a rent increase above the local reasonableness standard is presumptively unreasonable and can be challenged in eviction court. Exemptions apply, so check your unit's status with HCR.",
  },
  {
    q: "How much can my landlord charge for a security deposit?",
    a: "No more than one month's rent, including any advance rent, under New York's General Obligations Law 7-108. The landlord must return the deposit within 14 days of move-out with an itemized statement of any deductions, and missing that deadline can forfeit the right to keep any of it. This applies to New Rochelle tenants whether or not the unit is stabilized.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/new-york/new-rochelle",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/new-york/new-rochelle",
};

const protections = [
                      "ETPA rent-stabilized units may be raised only by the increases the Westchester County Rent Guidelines Board sets each year.",
                      "For leases starting on or after October 1, 2026, the increases are 3.5% for one-year leases and 4.5% for two-year leases.",
                      "ETPA generally covers buildings with six or more units built between February 1, 1947 and 1974; stabilized tenants have renewal rights.",
                      "New Rochelle adopted Good Cause Eviction in October 2025, giving other covered tenants renewal rights and a check on unreasonable increases.",
                      "Security deposits are capped at one month's rent statewide (GOL 7-108), returnable within 14 days with an itemized statement.",
                      "Late fees are capped at the lesser of $50 or 5% of the monthly rent, only after a 5-day grace period (RPL 238-a).",
                      "Nonpayment eviction requires a 14-day written rent demand; only a court can evict, and self-help lockouts are illegal.",
                      "Tenants have a statutory right to a habitable home under the warranty of habitability (RPL 235-b).",
];

const redFlags = [
                      "A rent increase on a stabilized unit above the Westchester board's guideline (3.5% one-year / 4.5% two-year for leases from October 1, 2026).",
                      "A refusal to renew a rent-stabilized lease, or a Good Cause-covered lease, with no legal cause.",
                      "A security deposit above one month's rent (including extra advance rent).",
                      "A deposit kept past 14 days after move-out with no itemized statement.",
                      "A late fee above the lesser of $50 or 5% of rent, or before the 5-day grace period ends.",
                      "A nonpayment eviction threat without a proper 14-day rent demand, or a self-help lockout.",
];

const resources = [
  { name: "Legal Services of the Hudson Valley", desc: "Free civil legal help for low-income New Rochelle and Westchester tenants facing eviction and housing problems." },
  { name: "Westchester County Rent Guidelines Board", desc: "Sets the annual ETPA rent-increase guidelines for stabilized apartments in New Rochelle and other opted-in Westchester municipalities." },
  { name: "NY Homes and Community Renewal (HCR)", desc: "Administers rent stabilization and the Good Cause opt-in list; confirms whether a unit is ETPA-stabilized or Good Cause-covered." },
  { name: "New Rochelle City Court", desc: "Where New Rochelle eviction cases are heard; information on responding to a case." },
  { name: "Westchester Residential Opportunities (WRO)", desc: "Fair-housing and tenant counseling for Westchester County renters." },
];

export default function NewRochellePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "New York", href: "https://leaseplain.com/united-states/new-york" },
          { name: "New Rochelle", href: "https://leaseplain.com/united-states/new-york/new-rochelle" },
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
                <span>New Rochelle</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                New Rochelle, New York
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                New Rochelle Tenant Rights: ETPA, Good Cause &amp; Notice
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                New Rochelle has two layers of protection: many older apartments are ETPA rent-stabilized, with increases set by the Westchester Rent Guidelines Board, and the city adopted Good Cause Eviction in 2025 — all on top of statewide HSTPA rules.
              </p>
              <UsCityQuickLinks state="New York" stateHref="/united-states/new-york" currentHref="/united-states/new-york/new-rochelle" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My New Rochelle Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "New Rochelle has <strong>ETPA rent stabilization</strong> for many older apartments, with increases set by the <strong>Westchester County Rent Guidelines Board</strong>.",
                  "For leases starting on/after October 1, 2026, the ETPA increases are <strong>3.5% (1-year)</strong> and <strong>4.5% (2-year)</strong>.",
                  "ETPA generally covers buildings with <strong>6 or more units</strong> built between February 1, 1947 and 1974.",
                  "New Rochelle also <strong>adopted Good Cause Eviction</strong> in October 2025, giving other covered tenants renewal rights.",
                  "Statewide <strong>HSTPA</strong> adds a one-month deposit cap, 14-day return, capped late fees, and a 14-day rent demand.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_new-york_new_rochelle_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">ETPA, Good Cause &amp; New York's HSTPA</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    New Rochelle gives renters two overlapping layers of protection. Many older apartments are <strong>ETPA rent-stabilized</strong>: increases are set each year by the <strong>Westchester County Rent Guidelines Board</strong>, and for leases beginning on or after <strong>October 1, 2026</strong> the approved increases are <strong>3.5% for one-year leases and 4.5% for two-year leases</strong>. ETPA generally covers buildings with <strong>six or more units built between February 1, 1947 and 1974</strong>, and stabilized tenants have renewal rights.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    For units that aren't stabilized, New Rochelle <strong>adopted Good Cause Eviction in October 2025</strong>: covered tenants generally get lease renewals and can challenge an unreasonable rent increase. Both layers sit on top of New York's statewide <strong>Housing Stability and Tenant Protection Act (HSTPA)</strong>: deposits are capped at <strong>one month's rent</strong> and returned within <strong>14 days</strong> with an itemized statement; late fees are capped at the <strong>lesser of $50 or 5%</strong> after a 5-day grace period; and nonpayment eviction requires a <strong>14-day rent demand</strong>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">New Rochelle Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">ETPA or Good Cause — Which Covers Me?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    New Rochelle tenants may be covered by ETPA rent stabilization (generally buildings with six or more units built between February 1, 1947 and 1974), by Good Cause Eviction (adopted October 2025, for many other units), or by both the statewide HSTPA rules that protect nearly all tenants. If you're ETPA-stabilized, your increases are set by the Westchester County Rent Guidelines Board and you have renewal rights; if you're covered by Good Cause, you generally get renewal rights and can challenge an unreasonable increase. New York HCR can confirm your unit's status.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">New Rochelle Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for New Rochelle Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_new-york_new_rochelle_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your New Rochelle lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against New York and local New Rochelle rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Yonkers Tenant Rights", href: "/united-states/new-york/yonkers" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in New Rochelle?</h2>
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
