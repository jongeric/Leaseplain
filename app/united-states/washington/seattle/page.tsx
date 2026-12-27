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
  title: "Seattle Tenant Rights & Lease Review | 180-Day Notice, Just Cause, EDRA | LeasePlain",
  description: "Your rights as a Seattle renter: 180-day notice for any rent increase, Just Cause Eviction, Economic Displacement Relocation Assistance (EDRA), move-in fee caps, and Washington's statewide rent cap.",
  path: "/united-states/washington/seattle",
});

const faqItems = [
  {
    q: "How much notice must my Seattle landlord give to raise the rent?",
    a: "180 days' written notice for any rent increase, regardless of the amount — the longest requirement in the United States. (Washington State alone requires 90 days, but Seattle's longer rule controls inside the city.) The notice must be on the correct form and include City contact information; a notice that's short or missing that information is unenforceable.",
  },
  {
    q: "How much can my rent go up in Seattle in 2026?",
    a: "Washington's HB 1217 rent cap limits most annual increases to 7% plus CPI, with a hard maximum of 10% — which works out to 9.683% for 2026. No increase is allowed in the first 12 months of tenancy, and manufactured-home lots are capped at 5%. If the increase is 10% or more, you may also qualify for Economic Displacement Relocation Assistance.",
  },
  {
    q: "What is EDRA and could I qualify?",
    a: "Economic Displacement Relocation Assistance (SMC 22.12) helps tenants who are priced out by a large rent increase. If your housing costs rise 10% or more within 12 months and your household earns at or below 80% of area median income, you can choose to move and claim relocation assistance of up to three times your monthly rent, paid by the landlord. The landlord must attach an EDRA notice to any qualifying increase.",
  },
  {
    q: "Can my Seattle landlord evict me when my lease ends?",
    a: "Not automatically. Seattle's Just Cause Eviction Ordinance requires a landlord to have one of the specifically listed reasons to end a tenancy — including when a fixed-term lease expires. Without a valid just cause, the landlord generally must renew. Seattle also bars most evictions between December 1 and March 1 and protects families and school staff during the school year.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/washington/seattle",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/washington/seattle",
};

const protections = [
                      "Seattle requires 180 days' advance written notice for any rent increase, on the state-mandated form that includes required City contact information — a defective notice is unenforceable.",
                      "Washington's HB 1217 rent cap limits most annual increases to 7% plus CPI, with a hard maximum of 10% (9.683% for 2026), bars any increase in the first 12 months, and caps manufactured-home lots at 5%.",
                      "The Just Cause Eviction Ordinance (SMC 22.205) allows a landlord to end a tenancy — including a fixed-term lease that's expiring — only for a listed just cause.",
                      "Economic Displacement Relocation Assistance (EDRA, SMC 22.12): when housing costs rise 10%+ in 12 months, a tenant at or below 80% of area median income can claim relocation assistance of up to three times the monthly rent.",
                      "Move-in fees are capped — the total of security deposit plus non-refundable move-in fees generally can't exceed one month's rent — and tenants can pay deposits and last month's rent in installments.",
                      "A winter eviction defense bars most evictions between December 1 and March 1, and a school-year defense protects families and educators during the academic year.",
                      "The 'first-in-time' rule requires landlords to offer tenancy to the first qualified applicant, reducing arbitrary screening.",
                      "Seattle's Rental Registration and Inspection Ordinance requires rentals to be registered and periodically inspected for basic habitability.",
];

const redFlags = [
                      "A rent-increase notice giving less than 180 days, or missing the required City contact information — it's unenforceable in Seattle.",
                      "An increase above Washington's HB 1217 cap (7% + CPI, max 10%; 9.683% for 2026), or any increase in the first 12 months.",
                      "A notice ending your tenancy for no stated reason — Seattle requires a listed just cause even when a fixed-term lease expires.",
                      "A rent increase of 10%+ with no mention of EDRA — lower-income tenants may be owed up to three months' rent in relocation help.",
                      "Move-in charges (deposit + fees + last month) exceeding the caps, or a refusal to let you pay them in installments.",
                      "A lease clause purporting to waive just-cause, EDRA, or installment rights — unenforceable under Seattle law.",
];

const resources = [
  { name: "SDCI – Renting in Seattle", desc: "The City's official renter program (Seattle.gov/rentinginseattle): rules on notice, just cause, EDRA, and move-in fees, plus a renter's helpline." },
  { name: "Housing Justice Project", desc: "Free legal representation for Seattle/King County tenants facing eviction; staffs eviction court." },
  { name: "Tenants Union of Washington State", desc: "Tenant counseling, a hotline, and organizing on rent increases, deposits, and habitability." },
  { name: "King County Bar Association – Housing Justice Project", desc: "Volunteer attorneys who advise and represent tenants in eviction proceedings." },
  { name: "Northwest Justice Project / CLEAR", desc: "Statewide legal-aid hotline (CLEAR) for low-income Washington tenants." },
];

export default function SeattlePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Washington", href: "https://leaseplain.com/united-states/washington" },
          { name: "Seattle", href: "https://leaseplain.com/united-states/washington/seattle" },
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
                <Link href="/united-states/washington" className="hover:underline">Washington</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Seattle</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Seattle, Washington
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Seattle Tenant Rights: 180-Day Notice, Just Cause &amp; EDRA
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Seattle gives renters some of the strongest local protections in the country — 180 days' notice for any rent increase (the longest in the U.S.), just-cause eviction, relocation money when rent jumps 10%+, and caps on move-in costs. Washington's new statewide rent cap sits on top.
              </p>
              <UsCityQuickLinks state="Washington" stateHref="/united-states/washington" currentHref="/united-states/washington/seattle" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Seattle Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Seattle requires <strong>180 days' written notice</strong> for <em>any</em> rent increase — the longest in the U.S.",
                  "Washington's <strong>rent cap (HB 1217)</strong> limits most increases to <strong>7% + CPI, max 10%</strong> (9.683% for 2026).",
                  "The <strong>Just Cause Eviction Ordinance</strong> means your tenancy can end only for a listed reason.",
                  "<strong>EDRA</strong>: a rent increase of <strong>10%+</strong> can entitle lower-income tenants to relocation help of up to 3 months' rent.",
                  "<strong>Move-in fees</strong> (deposit + fees + last month) are capped and can be paid in installments.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_washington_seattle_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Seattle's Layered Tenant Protections</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Seattle renters are protected by both Washington State law and a dense set of City ordinances. The state's <strong>Residential Landlord-Tenant Act</strong> and the 2025 rent-stabilization law (<strong>HB 1217</strong>) cap most annual increases at 7% plus CPI, never above 10% — 9.683% for 2026 — and require 90 days' notice statewide. Seattle then goes much further.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The City requires <strong>180 days' written notice</strong> for any rent increase, regardless of size — the longest notice requirement in the country. Its <strong>Just Cause Eviction Ordinance</strong> (SMC 22.205) lets a landlord end a tenancy only for a specifically listed reason. The <strong>Economic Displacement Relocation Assistance</strong> program (EDRA, SMC 22.12) gives qualifying lower-income tenants relocation money when the rent rises 10% or more. And Seattle caps move-in costs and limits winter and school-year evictions.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Seattle Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">How Seattle's Rules Stack With State Law</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    When City and State rules both apply, the one more protective of the tenant usually governs. So even though Washington requires 90 days' notice for a rent increase, in Seattle you get 180 days. The statewide HB 1217 cap (7% + CPI, max 10%) sets the ceiling on the amount, while Seattle's ordinances govern how you're evicted, what relocation help you may get, and what you can be charged up front. The City's SDCI 'Renting in Seattle' program is the authoritative source and runs a renter's helpline.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Seattle Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Seattle Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="washington" citySlug="seattle" />


                <ContextCta variant="lease-check" ctaId="united_states_washington_seattle_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Seattle lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Washington and local Seattle rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Washington Tenant Rights", href: "/united-states/washington" },
                      { label: "Rent Control by State", href: "/united-states/rent-control-by-state" },
                      { label: "Eviction Notice Periods by State", href: "/united-states/eviction-notice-periods-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Seattle?</h2>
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
