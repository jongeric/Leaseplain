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
import UsCityNearbyLinks from "@/components/UsCityNearbyLinks";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Portland OR Tenant Rights & Lease Review | Relocation Assistance, SB 608 | LeasePlain",
  description: "Your rights as a Portland renter: Oregon's SB 608 rent cap (9.5% for 2026), just-cause eviction, and Portland's Mandatory Renter Relocation Assistance ($2,900–$4,500) for no-cause moves and big increases.",
  path: "/united-states/oregon/portland",
});

const faqItems = [
  {
    q: "What is Portland's relocation assistance?",
    a: "Under Portland's Mandatory Renter Relocation Assistance ordinance (PCC 30.01.085), a landlord generally must pay relocation assistance — currently $2,900 for a studio or SRO, $3,300 for one bedroom, $4,200 for two bedrooms, and $4,500 for three or more — when ending a tenancy without cause, declining to renew an expiring lease, or raising the rent 10% or more in a rolling 12 months. Some single-unit landlords are exempt. The city has considered changing the trigger and amounts, so confirm with the Portland Housing Bureau.",
  },
  {
    q: "How much can my Portland rent go up in 2026?",
    a: "Under Oregon's SB 608 (ORS 90.323), most rent increases are capped at the lesser of 7% plus the West Region CPI or 10% in any 12-month period — 9.5% for 2026, as published by the Oregon Department of Administrative Services. No increase is allowed in the first 12 months of a tenancy, and 90 days' written notice is required. Buildings less than 15 years old are exempt from the percentage cap.",
  },
  {
    q: "Does my landlord need a reason to evict me in Portland?",
    a: "After the first 12 months, yes. Under ORS 90.427 the landlord generally needs a legally allowed reason (just cause) to end the tenancy. Qualifying no-fault reasons — sale to a buyer who will move in, demolition, major repairs, or owner move-in — require 90 days' notice and, for landlords with more than four units, one month's rent in relocation assistance. A termination with no stated cause after the first year is a red flag.",
  },
  {
    q: "How long does my landlord have to return my deposit in Portland?",
    a: "Oregon has no statewide dollar cap on the deposit amount, but the landlord must return it within 31 days of move-out with a written accounting of any deductions (ORS 90.300). Deductions for ordinary wear and tear are not allowed. Keep dated photos of the unit at move-in and move-out to support a deposit dispute.",
  },
  {
    q: "How much notice before a landlord can enter in Portland?",
    a: "At least 24 hours' written notice for entry under ORS 90.322, except in a genuine emergency. Entry must be at reasonable times, and a landlord cannot use repeated or harassing entry to pressure a tenant.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/oregon/portland",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/oregon/portland",
};

const protections = [
                      "Portland's Mandatory Renter Relocation Assistance (PCC 30.01.085) requires tiered payments of $2,900–$4,500 for qualifying moves.",
                      "Relocation assistance applies to no-cause terminations, non-renewals of an expiring lease, and rent increases of 10% or more in a rolling 12 months.",
                      "Rent increases are capped by SB 608 (ORS 90.323) at the lesser of 7% plus the West Region CPI or 10% per 12-month period — 9.5% for 2026 — with no increase in the first 12 months of a tenancy.",
                      "Buildings whose first certificate of occupancy was issued less than 15 years ago are exempt from the percentage cap.",
                      "A rent increase requires 90 days' written notice, and the notice must state the applicable cap.",
                      "Just cause is required to end a tenancy after the first 12 months (ORS 90.427); a lease simply expiring is not enough.",
                      "Qualifying no-fault reasons (sale to a buyer who will occupy, demolition, major repairs, owner move-in) require 90 days' notice and, for landlords with more than four units, one month's rent in relocation assistance.",
                      "No statewide dollar cap on security deposits, but the landlord must return the deposit within 31 days of move-out with a written accounting of deductions (ORS 90.300).",
                      "Landlords must give at least 24 hours' notice before entering, except in emergencies (ORS 90.322).",
                      "Only a court can evict a tenant through an FED (eviction) action; self-help lockouts and utility shutoffs are illegal.",
];

const redFlags = [
                      "A no-cause termination, non-renewal, or 10%+ rent increase with no offer of Portland relocation assistance.",
                      "A rent increase above the SB 608 cap (9.5% for 2026) where the unit is not exempt.",
                      "A rent increase in the first 12 months of the tenancy, or with less than 90 days' notice.",
                      "A termination with no stated cause after the first 12 months, where just cause is required.",
                      "A qualifying no-fault termination missing the required relocation payment (landlords with more than four units).",
                      "A deposit kept past 31 days after move-out with no written accounting of deductions.",
                      "A lockout or utility shutoff to force you out — illegal self-help eviction.",
];

const resources = [
  { name: "Portland Housing Bureau — Rental Services Office", desc: "Administers Portland's Mandatory Renter Relocation Assistance and tenant protections; publishes current amounts and exemptions (portland.gov)." },
  { name: "Community Alliance of Tenants (CAT)", desc: "Oregon's statewide renters' rights hotline and organizing group, based in Portland." },
  { name: "Oregon Law Center / Legal Aid Services of Oregon", desc: "Free civil legal help for low-income Portland and Multnomah County tenants facing eviction." },
  { name: "Multnomah County Circuit Court", desc: "Where Portland eviction (FED) cases are heard; information on responding to a case." },
  { name: "211info", desc: "Referrals to rent assistance and housing services across the Portland metro area." },
];

export default function PortlandPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Oregon", href: "https://leaseplain.com/united-states/oregon" },
          { name: "Portland", href: "https://leaseplain.com/united-states/oregon/portland" },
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
                <Link href="/united-states/oregon" className="hover:underline">Oregon</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Portland</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Portland, Oregon
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Portland Tenant Rights: Relocation Assistance &amp; Rent Cap
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Portland renters get Oregon's statewide SB 608 rent cap plus the city's signature protection: Mandatory Renter Relocation Assistance, which pays $2,900–$4,500 when a landlord ends a tenancy without cause or raises the rent 10% or more.
              </p>
              <UsCityQuickLinks state="Oregon" stateHref="/united-states/oregon" currentHref="/united-states/oregon/portland" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Portland Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Oregon's <strong>SB 608</strong> caps most rent increases at 7% + CPI, up to 10% — <strong>9.5% for 2026</strong> — with none in the first year.",
                  "Portland's <strong>Mandatory Renter Relocation Assistance</strong> (PCC 30.01.085) pays <strong>$2,900–$4,500</strong> by unit size.",
                  "Relocation assistance is triggered by a no-cause termination, a non-renewal, or a rent increase of <strong>10% or more</strong> in a rolling 12 months.",
                  "<strong>Just cause</strong> is required to end a tenancy after the first 12 months (ORS 90.427).",
                  "Security deposits return within <strong>31 days</strong> with a written accounting (ORS 90.300).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_oregon_portland_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">SB 608 &amp; Portland's Relocation Assistance</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Portland renters are covered by Oregon's statewide <strong>SB 608</strong> rent cap (ORS 90.323), which limits most annual increases to the lesser of 7% plus the West Region CPI or 10% — <strong>9.5% for 2026</strong> — with no increase in the first 12 months and 90 days' written notice required. Just cause is required to end a tenancy after the first year (ORS 90.427).
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Portland's signature local protection is its <strong>Mandatory Renter Relocation Assistance</strong> ordinance (PCC 30.01.085). A landlord must pay tiered relocation assistance — currently <strong>$2,900 for a studio or SRO, $3,300 for one bedroom, $4,200 for two bedrooms, and $4,500 for three or more</strong> — when ending a tenancy without cause, declining to renew an expiring lease, or raising the rent <strong>10% or more</strong> in a rolling 12-month period. The city has considered lowering the trigger below 10% and raising the amounts, so confirm the current rule with the Portland Housing Bureau.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Portland Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Portland's Relocation Assistance — How It Works</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Portland's Mandatory Renter Relocation Assistance (PCC 30.01.085) is the city's standout protection. If a landlord ends your tenancy without cause, declines to renew your lease, or raises your rent 10% or more in a rolling 12 months, they generally must pay relocation assistance — currently $2,900 (studio/SRO), $3,300 (1 bedroom), $4,200 (2 bedrooms), or $4,500 (3+ bedrooms). Some small landlords renting a single unit may be exempt. The city has considered lowering the 10% trigger and raising the amounts, so confirm the current figures with the Portland Housing Bureau before relying on them.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Portland Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Portland Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="oregon" citySlug="portland" />

                <ContextCta variant="lease-check" ctaId="united_states_oregon_portland_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Portland lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Oregon and local Portland rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Oregon Tenant Rights", href: "/united-states/oregon" },
                      { label: "Eugene Tenant Rights", href: "/united-states/oregon/eugene" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Portland?</h2>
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
        </main>
        <Footer />
      </div>
    </>
  );
}
