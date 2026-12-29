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
  title: "Corvallis OR Tenant Rights & Lease Review | SB 608 Rent Cap & Just Cause | LeasePlain",
  description: "Your rights as a Corvallis renter: Oregon's SB 608 rent cap (9.5% for 2026), just-cause eviction, the 31-day deposit return, entry notice, and Benton County legal aid.",
  path: "/united-states/oregon/corvallis",
});

const faqItems = [
  {
    q: "How much can my Corvallis rent go up in 2026?",
    a: "Under Oregon's SB 608 (ORS 90.323), most rent increases are capped at the lesser of 7% plus the West Region CPI or 10% in any 12-month period — 9.5% for 2026, as published by the Oregon Department of Administrative Services. No increase is allowed in the first 12 months of a tenancy, and 90 days' written notice is required. Buildings less than 15 years old are exempt from the percentage cap.",
  },
  {
    q: "Does my landlord need a reason to evict me in Corvallis?",
    a: "After the first 12 months, yes. Under ORS 90.427 the landlord generally needs a legally allowed reason (just cause) to end the tenancy. Qualifying no-fault reasons — sale to a buyer who will move in, demolition, major repairs, or owner move-in — require 90 days' notice and, for landlords with more than four units, one month's rent in relocation assistance. A termination with no stated cause after the first year is a red flag.",
  },
  {
    q: "How long does my landlord have to return my deposit in Corvallis?",
    a: "Oregon has no statewide dollar cap on the deposit amount, but the landlord must return it within 31 days of move-out with a written accounting of any deductions (ORS 90.300). Deductions for ordinary wear and tear are not allowed. Keep dated photos of the unit at move-in and move-out to support a deposit dispute.",
  },
  {
    q: "How much notice before a landlord can enter in Corvallis?",
    a: "At least 24 hours' written notice for entry under ORS 90.322, except in a genuine emergency. Entry must be at reasonable times, and a landlord cannot use repeated or harassing entry to pressure a tenant.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/oregon/corvallis",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/oregon/corvallis",
};

const protections = [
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
                      "A rent increase above the SB 608 cap (9.5% for 2026) where the unit is not exempt.",
                      "A rent increase in the first 12 months of the tenancy, or with less than 90 days' notice.",
                      "A termination with no stated cause after the first 12 months, where just cause is required.",
                      "A qualifying no-fault termination missing the required relocation payment (landlords with more than four units).",
                      "A deposit kept past 31 days after move-out with no written accounting of deductions.",
                      "A lockout or utility shutoff to force you out — illegal self-help eviction.",
];

const resources = [
  { name: "Legal Aid Services of Oregon — Linn-Benton (Albany)", desc: "Free civil legal help for low-income Corvallis and Benton County tenants facing eviction." },
  { name: "Community Alliance of Tenants (CAT)", desc: "Oregon's statewide renters' rights hotline and know-your-rights resources." },
  { name: "OSU Student Legal Services", desc: "Free landlord-tenant advice for enrolled Oregon State University students." },
  { name: "Benton County Circuit Court", desc: "Where Corvallis eviction (FED) cases are heard; information on responding to a case." },
  { name: "211info", desc: "Referrals to rent assistance and housing services in Benton County." },
];

export default function CorvallisPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Oregon", href: "https://leaseplain.com/united-states/oregon" },
          { name: "Corvallis", href: "https://leaseplain.com/united-states/oregon/corvallis" },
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
                <span>Corvallis</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Corvallis, Oregon
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Corvallis Tenant Rights: Rent Cap, Just Cause &amp; Deposits
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Corvallis renters are protected by Oregon's statewide SB 608 rent cap and just-cause law. Home to Oregon State University, Corvallis has a large student market under the statewide rules, with no separate local rent ordinance.
              </p>
              <UsCityQuickLinks state="Oregon" stateHref="/united-states/oregon" currentHref="/united-states/oregon/corvallis" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Corvallis Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Oregon's <strong>SB 608</strong> caps most rent increases at 7% + CPI, up to 10% — <strong>9.5% for 2026</strong> — with none in the first year.",
                  "<strong>Just cause</strong> is required to end a tenancy after the first 12 months (ORS 90.427).",
                  "A rent increase needs <strong>90 days'</strong> written notice.",
                  "Security deposits return within <strong>31 days</strong> with a written accounting (ORS 90.300).",
                  "Buildings less than <strong>15 years old</strong> are exempt from the percentage cap.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_oregon_corvallis_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Oregon's SB 608 Rent Cap &amp; Just Cause</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Corvallis renters are covered by Oregon's statewide <strong>SB 608</strong> rent cap (ORS 90.323), which limits most annual increases to the lesser of 7% plus the West Region CPI or 10% — <strong>9.5% for 2026</strong> — with no increase in the first 12 months of a tenancy and 90 days' written notice required. Buildings whose first certificate of occupancy was issued less than 15 years ago are exempt from the percentage cap.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Oregon also requires <strong>just cause</strong> to end a tenancy after the first 12 months (ORS 90.427). Qualifying no-fault reasons (sale, demolition, major repairs, owner move-in) require 90 days' notice and, for landlords with more than four units, one month's rent in relocation assistance. Home to Oregon State University, Corvallis has a large student-rental market, so watch the 31-day deposit-return rule and joint-and-several liability in shared leases closely.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Corvallis Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Students: Watch the Deposit and the Shared Lease</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Corvallis's rental market revolves around Oregon State University, and student renters run into the same two issues most often: deposit returns and shared-lease liability. Oregon's SB 608 cap (9.5% for 2026) and the just-cause law protect you, but the deposit must come back within 31 days with a written accounting, and in a joint lease every roommate can be on the hook for the whole rent and all damages. Document the unit's condition at move-in and move-out, and contact Legal Aid Services of Oregon's Linn-Benton office if something looks wrong.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Corvallis Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Corvallis Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="oregon" citySlug="corvallis" />

                <ContextCta variant="lease-check" ctaId="united_states_oregon_corvallis_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Corvallis lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Oregon and local Corvallis rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Corvallis?</h2>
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
