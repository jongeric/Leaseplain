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
  title: "Fayetteville NC Tenant Rights & Lease Review | Deposits, Fees | LeasePlain",
  description: "Your rights as a Fayetteville renter: the term-based deposit cap, the 30-day return, the $15-or-5% late fee, and military tenant protections.",
  path: "/united-states/north-carolina/fayetteville",
});

const faqItems = [
  {
    q: "How much can my Fayetteville rent go up?",
    a: "There is no rent control in North Carolina — local rent control is prohibited by statute (G.S. 42-14.1) — so Fayetteville has no percentage limit on how much your rent can go up. For a month-to-month tenancy, a landlord generally gives 7 days' written notice to raise rent or end the tenancy, and a fixed-term lease can't be changed mid-term. Late fees are capped at the greater of $15 or 5% of the monthly rent.",
  },
  {
    q: "What is the security deposit limit in Fayetteville?",
    a: "North Carolina's cap depends on the tenancy (G.S. 42-51): 2 weeks' rent for week-to-week, 1.5 months' rent for month-to-month, and 2 months' rent for a lease longer than month-to-month. The deposit must be held in a trust account at an NC bank or covered by a bond, and returned within 30 days of move-out with an itemized accounting. A willful violation voids the landlord's right to keep any of it.",
  },
  {
    q: "How much can a landlord charge for a late fee in Fayetteville?",
    a: "Under G.S. 42-46, a late fee on monthly rent is capped at the greater of $15 or 5% of the monthly rent, and it can only be charged once rent is 5 days late. A higher fee, or one charged before the 5-day mark, is not enforceable.",
  },
  {
    q: "How much notice before eviction for nonpayment in Fayetteville?",
    a: "Before filing a summary ejectment for nonpayment, a North Carolina landlord must make a 10-day demand for the overdue rent (G.S. 42-3) unless the lease clearly waives it. Paying what's owed generally stops the case. Only a magistrate can order an eviction, and self-help lockouts are illegal. Contact Legal Aid of North Carolina if you get a notice.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/north-carolina/fayetteville",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/north-carolina/fayetteville",
};

const protections = [
                      "The security deposit cap depends on the tenancy: 2 weeks' rent for week-to-week, 1.5 months' rent for month-to-month, and 2 months' rent for a longer lease (G.S. 42-51).",
                      "The deposit must be held in a trust account at a North Carolina bank or covered by a bond, with the bank or surety disclosed within 30 days (G.S. 42-50).",
                      "The deposit must be returned within 30 days of move-out with an itemized accounting; if damages can't be set in time, an interim accounting is due in 30 days and a final one within 60 days (G.S. 42-52).",
                      "A willful failure to follow the deposit, trust-account, or notice rules voids the landlord's right to keep any part of the deposit (G.S. 42-55).",
                      "Late fees are capped at the greater of $15 or 5% of the monthly rent, and can only be charged once rent is 5 days late (G.S. 42-46).",
                      "There is no rent control in North Carolina — local rent control is prohibited by statute (G.S. 42-14.1) — and no cap on the amount of an increase.",
                      "The Residential Rental Agreements Act requires a fit and habitable home (G.S. 42-42); North Carolina does not allow general repair-and-deduct, so repairs are enforced through notice and, if needed, the courts.",
                      "A nonpayment eviction (summary ejectment) requires a 10-day demand for rent first, and only a magistrate can order an eviction — self-help lockouts are illegal.",
];

const redFlags = [
                      "A security deposit above the cap for your tenancy in Fayetteville — 2 weeks (week-to-week), 1.5 months (month-to-month), or 2 months (longer lease).",
                      "A deposit not held in a trust account or bond, or no disclosure of the bank/surety within 30 days.",
                      "A deposit kept past 30 days after move-out, or deductions without an itemized accounting.",
                      "A late fee above the greater of $15 or 5% of the monthly rent, or one charged before rent is 5 days late.",
                      "A nonpayment eviction filed without a 10-day demand for the rent, or a lockout instead of a court order.",
                      "A lease clause that waives the landlord's duty to keep the home fit and habitable.",
];

const resources = [
  { name: "Legal Aid of North Carolina — Fayetteville", desc: "Free civil legal help for low-income Fayetteville tenants facing eviction and deposit disputes." },
  { name: "Fort Bragg Legal Assistance Office", desc: "Legal help for active-duty service members on leases and SCRA rights." },
  { name: "Cumberland County Small Claims / Magistrate", desc: "Where Fayetteville summary-ejectment (eviction) and deposit cases are heard." },
  { name: "Fayetteville Code Enforcement", desc: "Handles housing-code and habitability complaints for Fayetteville rentals." },
  { name: "North Carolina Attorney General — Consumer Protection", desc: "Statewide guidance on deposits and landlord-tenant rights." },
];

export default function FayettevillePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "North Carolina", href: "https://leaseplain.com/united-states/north-carolina" },
          { name: "Fayetteville", href: "https://leaseplain.com/united-states/north-carolina/fayetteville" },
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
                <Link href="/united-states/north-carolina" className="hover:underline">North Carolina</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Fayetteville</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Fayetteville, North Carolina
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Fayetteville Tenant Rights: Deposits &amp; Rent
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Fayetteville renters get North Carolina's statewide protections: a term-based deposit cap, a 30-day return, and a late fee capped at $15 or 5%. Military tenants near Fort Bragg also have federal SCRA rights. There is no rent control.
              </p>
              <UsCityQuickLinks state="North Carolina" stateHref="/united-states/north-carolina" currentHref="/united-states/north-carolina/fayetteville" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Fayetteville Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Deposit cap by tenancy: <strong>2 weeks</strong> (week-to-week), <strong>1.5 months</strong> (month-to-month), <strong>2 months</strong> (longer lease).",
                  "The deposit is held in a <strong>trust account</strong> and returned within <strong>30 days</strong> with an itemized accounting.",
                  "Late fees are capped at the greater of <strong>$15 or 5%</strong>, only after rent is 5 days late.",
                  "<strong>No rent control</strong> — local rent control is banned by statute (G.S. 42-14.1).",
                  "A nonpayment eviction needs a <strong>10-day</strong> demand for rent first; only a magistrate can evict.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_north_carolina_fayetteville_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">North Carolina Law in Fayetteville</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Fayetteville renters are protected by North Carolina's Chapter 42 — the Tenant Security Deposit Act and the Residential Rental Agreements Act. Fayetteville, home to Fort Bragg, has a large military-renter population but no local rent cap. The deposit cap is <strong>tied to the tenancy</strong>: 2 weeks' rent week-to-week, 1.5 months' rent month-to-month, and 2 months' rent for a longer lease, held in a trust account and returned within <strong>30 days</strong> with an itemized accounting.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Late fees are capped at the greater of <strong>$15 or 5%</strong> of the monthly rent and only after rent is 5 days late. There is no rent control in North Carolina (it's banned by G.S. 42-14.1), and while the landlord must keep the home habitable, North Carolina does not allow general repair-and-deduct — a nonpayment eviction still requires a 10-day demand for rent first. Active-duty service members near Fort Bragg also have early-termination rights under the federal Servicemembers Civil Relief Act (SCRA) when they receive qualifying orders.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Fayetteville Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Know Your Deposit Rights in Fayetteville</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Fayetteville's strongest protection is North Carolina's deposit law. Your cap depends on the tenancy (2 weeks, 1.5 months, or 2 months' rent), the money must sit in a trust account, and it must come back within 30 days with an itemized accounting — a willful violation voids the landlord's right to keep any of it. Late fees can't top the greater of $15 or 5%. If your deposit is withheld or you get an eviction notice, contact Legal Aid of North Carolina.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Fayetteville Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Fayetteville Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="north-carolina" citySlug="fayetteville" />

                <ContextCta variant="lease-check" ctaId="united_states_north_carolina_fayetteville_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Fayetteville lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against North Carolina and local Fayetteville rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "North Carolina Tenant Rights", href: "/united-states/north-carolina" },
                      { label: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Fayetteville?</h2>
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
