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
  title: "South Portland ME Tenant Rights & Lease Review | Rent Control, Deposits | LeasePlain",
  description: "Your rights as a South Portland renter: the city's local rent control ordinance, Maine's two-month deposit cap, the 45-day notice rule, and local legal aid.",
  path: "/united-states/maine/south-portland",
});

const faqItems = [
  {
    q: "How much can my South Portland rent go up?",
    a: "South Portland has adopted a local rent control ordinance — one of only two in Maine (Portland is the other). It limits how much and how often rent on covered units can rise and adds tenant protections. Because the specific cap and exemptions are set locally and can change, confirm the current allowable increase and whether your unit is covered with the City of South Portland. Maine's statewide rules — a 45-day notice to raise rent, a two-month deposit cap, and a 4% late-fee cap — apply on top.",
  },
  {
    q: "What is the security deposit limit in South Portland?",
    a: "Maine caps the security deposit at two months' rent (14 M.R.S. § 6032), and pet deposits count toward that limit. The deposit must be returned within 30 days under a written lease (21 days for a tenancy at will). A landlord who wrongfully withholds it can owe twice the amount plus attorney's fees.",
  },
  {
    q: "How much notice to raise rent in South Portland?",
    a: "Statewide, a landlord must give at least 45 days' written notice before raising rent or ending an at-will tenancy (14 M.R.S. § 6015). A late fee can only be charged after a 15-day grace period and is capped at 4% of the monthly rent.",
  },
  {
    q: "What can I do if my South Portland landlord won't make repairs?",
    a: "Maine has an implied warranty of habitability. Report serious problems to your local code-enforcement office in writing; if the landlord still won't fix them, you may be able to repair-and-deduct or withhold rent, and you can raise habitability as a defense to an eviction. Keep written records and contact Pine Tree Legal Assistance for help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/maine/south-portland",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/maine/south-portland",
};

const protections = [
                      "Statewide, there is no rent cap, but a landlord must give at least 45 days' written notice before raising rent or ending an at-will tenancy (14 M.R.S. § 6015).",
                      "Security deposits are capped at two months' rent (14 M.R.S. § 6032); pet deposits count toward that limit.",
                      "A deposit must be returned within 30 days under a written lease (21 days for a tenancy at will); wrongful withholding can cost the landlord twice the amount plus attorney's fees.",
                      "Late fees are capped at 4% of the monthly rent, can only be charged after a 15-day grace period, and must be disclosed in writing (14 M.R.S. § 6028).",
                      "Maine has an implied warranty of habitability; tenants can report code violations and, in some cases, repair-and-deduct or withhold rent.",
                      "A nonpayment eviction requires a 7-day notice; only a court can evict, and self-help lockouts are illegal.",
                      "A landlord cannot retaliate against a tenant for asserting legal rights, including complaining to code enforcement.",
];

const redFlags = [
                      "A rent increase with less than 45 days' written notice in South Portland (or, in a rent-controlled city, above the local cap).",
                      "A security deposit above two months' rent (pet deposits count toward the cap).",
                      "A deposit kept past 30 days after move-out (21 days for a tenancy at will).",
                      "A late fee above 4% of the monthly rent, or one charged before the 15-day grace period ends.",
                      "A lockout or utility shutoff to force you out — only a court can evict.",
                      "A lease that waives the warranty of habitability or your right to the statutory notice.",
];

const resources = [
  { name: "City of South Portland — rent control / code enforcement", desc: "Administers South Portland's rent-control ordinance and handles housing-code complaints. Information at southportland.org." },
  { name: "Pine Tree Legal Assistance", desc: "Free civil legal help for low-income South Portland tenants facing eviction and deposit disputes." },
  { name: "Maine District Court — Portland", desc: "Where South Portland eviction (forcible entry and detainer) cases are heard." },
  { name: "Maine Attorney General — Consumer Protection", desc: "Statewide guidance on security deposits and landlord-tenant rights." },
  { name: "211 Maine", desc: "Referrals to rental assistance and housing support across Maine." },
];

export default function SouthPortlandPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Maine", href: "https://leaseplain.com/united-states/maine" },
          { name: "South Portland", href: "https://leaseplain.com/united-states/maine/south-portland" },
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
                <Link href="/united-states/maine" className="hover:underline">Maine</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>South Portland</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                South Portland, Maine
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                South Portland Tenant Rights: Rent Control
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                South Portland is one of only two Maine cities with local rent control, alongside Maine's statewide protections — a two-month deposit cap, a 45-day notice to raise rent, and a 4% late-fee cap.
              </p>
              <UsCityQuickLinks state="Maine" stateHref="/united-states/maine" currentHref="/united-states/maine/south-portland" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My South Portland Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>South Portland</strong> is one of only two Maine cities with <strong>local rent control</strong>.",
                  "The ordinance limits how much and how often covered rent can rise — confirm the current cap with the city.",
                  "Statewide, a landlord must give <strong>45 days'</strong> notice to raise rent (14 M.R.S. § 6015).",
                  "Security deposits are capped at <strong>two months' rent</strong>, returned within <strong>30 days</strong>.",
                  "Late fees are capped at <strong>4%</strong> of the monthly rent, after a 15-day grace period.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_maine_south_portland_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">South Portland's Rent Control</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    South Portland is <strong>one of only two Maine cities with local rent control</strong> (Portland is the other). The city's ordinance limits how much and how often rent on covered units can increase and adds tenant protections. The precise cap, formula, and exemptions are set locally and can be adjusted, so <strong>confirm the current allowable increase and your unit's coverage with the City of South Portland</strong>.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    On top of the local ordinance, Maine's statewide protections apply: a landlord must give at least <strong>45 days'</strong> written notice before raising rent or ending an at-will tenancy, security deposits are capped at <strong>two months' rent</strong> and must be returned within 30 days (21 for a tenancy at will), and late fees are capped at <strong>4%</strong> of the monthly rent after a 15-day grace period.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">South Portland Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Confirm South Portland's Cap With the City</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Because South Portland's rent-control details are set locally and can change, the safest step if you get a large increase is to confirm the current allowable amount and whether your unit is covered with the City of South Portland. Maine's statewide rules still protect you regardless: 45 days' notice to raise rent, a two-month deposit cap, a 30-day deposit return, and a 4% late-fee cap. Pine Tree Legal Assistance can help if you need it.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">South Portland Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for South Portland Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="maine" citySlug="south-portland" />

                <ContextCta variant="lease-check" ctaId="united_states_maine_south_portland_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your South Portland lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Maine and local South Portland rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Maine Tenant Rights", href: "/united-states/maine" },
                      { label: "Eviction Notice Periods by State", href: "/united-states/eviction-notice-periods-by-state" },
                      { label: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in South Portland?</h2>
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
