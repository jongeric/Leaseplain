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
  title: "Yonkers Tenant Rights & Lease Review | ETPA Rent Stabilization, HSTPA | LeasePlain",
  description: "Your rights as a Yonkers renter: ETPA rent stabilization set by the Westchester County Rent Guidelines Board (2026-27: 3.5%/4.5%), renewal rights, plus statewide HSTPA deposit and notice rules.",
  path: "/united-states/new-york/yonkers",
});

const faqItems = [
  {
    q: "How much can my Yonkers rent go up in 2026?",
    a: "If your apartment is ETPA rent-stabilized, increases are set by the Westchester County Rent Guidelines Board. For leases beginning on or after October 1, 2026, the approved increases are 3.5% for a one-year lease and 4.5% for a two-year lease. If your unit is not stabilized, there is no hard cap, but statewide HSTPA notice and deposit rules still apply.",
  },
  {
    q: "Is my Yonkers apartment rent-stabilized?",
    a: "ETPA rent stabilization generally covers buildings in Yonkers with six or more units built between February 1, 1947 and 1974. Newer or smaller buildings are usually not stabilized. If your unit is stabilized, your increases are set by the Westchester County Rent Guidelines Board and you have lease-renewal rights. New York HCR can confirm your unit's status.",
  },
  {
    q: "Can my landlord refuse to renew my lease?",
    a: "Not if your apartment is ETPA rent-stabilized. Stabilized tenants have the right to a lease renewal, and a landlord generally cannot refuse to renew without legal cause. Even if your unit is not stabilized, New York's eviction rules require proper notice, and nonpayment cases need a 14-day rent demand first.",
  },
  {
    q: "How much can my landlord charge for a security deposit?",
    a: "No more than one month's rent, including any advance rent, under New York's General Obligations Law 7-108. The landlord must return the deposit within 14 days of move-out with an itemized statement of any deductions, and missing that deadline can forfeit the right to keep any of it. This applies to Yonkers tenants whether or not the unit is stabilized.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/new-york/yonkers",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/new-york/yonkers",
};

const protections = [
                      "ETPA rent-stabilized units may be raised only by the increases the Westchester County Rent Guidelines Board sets each year.",
                      "For leases starting on or after October 1, 2026, the increases are 3.5% for one-year leases and 4.5% for two-year leases.",
                      "Rent-stabilized tenants have the right to lease renewals; a landlord generally cannot refuse to renew without legal cause.",
                      "ETPA generally covers buildings with six or more units built between February 1, 1947 and 1974.",
                      "Security deposits are capped at one month's rent statewide (GOL 7-108), returnable within 14 days with an itemized statement.",
                      "Late fees are capped at the lesser of $50 or 5% of the monthly rent, only after a 5-day grace period (RPL 238-a).",
                      "Nonpayment eviction requires a 14-day written rent demand; only a court can evict, and self-help lockouts are illegal.",
                      "Tenants have a statutory right to a habitable home under the warranty of habitability (RPL 235-b).",
];

const redFlags = [
                      "A rent increase on a stabilized unit above the Westchester board's guideline (3.5% one-year / 4.5% two-year for leases from October 1, 2026).",
                      "A refusal to renew a rent-stabilized lease with no legal cause.",
                      "A security deposit above one month's rent (including extra advance rent).",
                      "A deposit kept past 14 days after move-out with no itemized statement.",
                      "A late fee above the lesser of $50 or 5% of rent, or before the 5-day grace period ends.",
                      "A nonpayment eviction threat without a proper 14-day rent demand, or a self-help lockout.",
];

const resources = [
  { name: "Legal Services of the Hudson Valley", desc: "Free civil legal help for low-income Yonkers and Westchester tenants facing eviction and housing problems." },
  { name: "Westchester County Rent Guidelines Board", desc: "Sets the annual ETPA rent-increase guidelines for stabilized apartments in Yonkers and other opted-in Westchester municipalities." },
  { name: "NY Homes and Community Renewal (HCR)", desc: "Administers rent stabilization statewide; confirms whether a unit is ETPA-stabilized and handles overcharge complaints." },
  { name: "Yonkers City Court", desc: "Where Yonkers eviction cases are heard; information on responding to a case." },
  { name: "Westchester Residential Opportunities (WRO)", desc: "Fair-housing and tenant counseling for Westchester County renters." },
];

export default function YonkersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "New York", href: "https://leaseplain.com/united-states/new-york" },
          { name: "Yonkers", href: "https://leaseplain.com/united-states/new-york/yonkers" },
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
                <span>Yonkers</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Yonkers, New York
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Yonkers Tenant Rights: ETPA Rent Stabilization &amp; Renewals
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Yonkers has opted into New York's Emergency Tenant Protection Act (ETPA), so many older apartments are rent-stabilized, with increases set each year by the Westchester County Rent Guidelines Board and guaranteed lease renewals — on top of statewide HSTPA protections.
              </p>
              <UsCityQuickLinks state="New York" stateHref="/united-states/new-york" currentHref="/united-states/new-york/yonkers" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Yonkers Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Yonkers opted into the <strong>Emergency Tenant Protection Act (ETPA)</strong>, making many older apartments rent-stabilized.",
                  "Increases are set yearly by the <strong>Westchester County Rent Guidelines Board</strong>; for leases starting on/after October 1, 2026 it is <strong>3.5% (1-year)</strong> and <strong>4.5% (2-year)</strong>.",
                  "ETPA generally covers buildings with <strong>6 or more units</strong> built between February 1, 1947 and 1974.",
                  "Rent-stabilized tenants have the right to <strong>lease renewals</strong> and limits on how much the rent can rise.",
                  "Statewide <strong>HSTPA</strong> rules add a one-month deposit cap, 14-day return, capped late fees, and a 14-day rent demand.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_new-york_yonkers_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">ETPA Rent Stabilization &amp; New York's HSTPA</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Yonkers has opted into New York's <strong>Emergency Tenant Protection Act (ETPA)</strong>, so many older apartments in the city are rent-stabilized. Increases for stabilized units are set each year by the <strong>Westchester County Rent Guidelines Board</strong>, not New York City's board. For leases beginning on or after <strong>October 1, 2026</strong>, the approved increases are <strong>3.5% for one-year leases and 4.5% for two-year leases</strong>. ETPA generally covers buildings with <strong>six or more units built between February 1, 1947 and 1974</strong>.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Rent-stabilized tenants have the right to <strong>lease renewals</strong> and to the limited increases the board sets — a landlord generally cannot refuse to renew without legal cause. These protections sit on top of New York's statewide <strong>Housing Stability and Tenant Protection Act (HSTPA)</strong>: deposits are capped at <strong>one month's rent</strong> and returned within <strong>14 days</strong> with an itemized statement; late fees are capped at the <strong>lesser of $50 or 5%</strong> after a 5-day grace period; and nonpayment eviction requires a <strong>14-day rent demand</strong>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Yonkers Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Yonkers Apartment Rent-Stabilized?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    ETPA rent stabilization in Yonkers generally covers buildings with six or more units built between February 1, 1947 and 1974. Newer buildings, smaller buildings, and some other categories are usually not stabilized — but New York's statewide HSTPA protections still apply to nearly all Yonkers tenants. If your apartment is stabilized, your increases are set by the Westchester County Rent Guidelines Board and you have renewal rights. New York HCR and the Westchester board can confirm your unit's status and the current guideline.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Yonkers Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Yonkers Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_new-york_yonkers_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Yonkers lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against New York and local Yonkers rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "New York City Tenant Rights", href: "/united-states/new-york/new-york-city" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Yonkers?</h2>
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
