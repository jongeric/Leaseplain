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
  title: "Portland ME Tenant Rights & Lease Review | Rent Control 2.2% Cap 2026 | LeasePlain",
  description: "Your rights as a Portland, Maine renter: rent control capping 2026 increases at 2.2%, the Rent Board, just-cause eviction, the two-month deposit cap, and local legal aid.",
  path: "/united-states/maine/portland",
});

const faqItems = [
  {
    q: "How much can my Portland rent go up?",
    a: "Portland has rent control. Its Rent Board sets the annual allowable increase at 70% of the change in the Greater Boston CPI — 2.2% for 2026 and 2.6% for 2027. A landlord can raise covered rent only once every 12 months, and no single increase can exceed 10% even using banked increases. When a tenant moves out voluntarily, the landlord may add up to 5% for the new tenancy. Some units are exempt, and a landlord can petition the Rent Board for a fair-return increase, so confirm your unit's status with the city.",
  },
  {
    q: "What is the security deposit limit in Portland?",
    a: "Maine caps the security deposit at two months' rent (14 M.R.S. § 6032), and pet deposits count toward that limit. The deposit must be returned within 30 days under a written lease (21 days for a tenancy at will). A landlord who wrongfully withholds it can owe twice the amount plus attorney's fees.",
  },
  {
    q: "How much notice to raise rent in Portland?",
    a: "Statewide, a landlord must give at least 45 days' written notice before raising rent or ending an at-will tenancy (14 M.R.S. § 6015). A late fee can only be charged after a 15-day grace period and is capped at 4% of the monthly rent.",
  },
  {
    q: "What can I do if my Portland landlord won't make repairs?",
    a: "Maine has an implied warranty of habitability. Report serious problems to your local code-enforcement office in writing; if the landlord still won't fix them, you may be able to repair-and-deduct or withhold rent, and you can raise habitability as a defense to an eviction. Keep written records and contact Pine Tree Legal Assistance for help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/maine/portland",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/maine/portland",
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
                      "A rent increase with less than 45 days' written notice in Portland (or, in a rent-controlled city, above the local cap).",
                      "A security deposit above two months' rent (pet deposits count toward the cap).",
                      "A deposit kept past 30 days after move-out (21 days for a tenancy at will).",
                      "A late fee above 4% of the monthly rent, or one charged before the 15-day grace period ends.",
                      "A lockout or utility shutoff to force you out — only a court can evict.",
                      "A lease that waives the warranty of habitability or your right to the statutory notice.",
];

const resources = [
  { name: "City of Portland Rent Board / Housing Safety Office", desc: "Administers Portland's rent-control ordinance, the annual allowable increase, and exemption and fair-return petitions. Information at portlandmaine.gov." },
  { name: "Pine Tree Legal Assistance", desc: "Free civil legal help for low-income Portland tenants facing eviction and deposit disputes." },
  { name: "Maine District Court — Portland", desc: "Where Portland eviction (forcible entry and detainer) cases are heard." },
  { name: "Maine Attorney General — Consumer Protection", desc: "Statewide guidance on security deposits and landlord-tenant rights." },
  { name: "211 Maine", desc: "Referrals to rental assistance and housing support across Maine." },
];

export default function PortlandMePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Maine", href: "https://leaseplain.com/united-states/maine" },
          { name: "Portland", href: "https://leaseplain.com/united-states/maine/portland" },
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
                <span>Portland</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Portland, Maine
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Portland, ME Tenant Rights: Rent Control
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Portland, Maine has voter-enacted rent control: the Rent Board caps the 2026 increase at 2.2% (2.6% for 2027), increases are limited to once a year, and just-cause eviction applies — on top of Maine's two-month deposit cap and 45-day notice rule.
              </p>
              <UsCityQuickLinks state="Maine" stateHref="/united-states/maine" currentHref="/united-states/maine/portland" />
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
                  "Portland's <strong>Rent Board</strong> caps the annual increase at 70% of the Greater Boston CPI — <strong>2.2% for 2026</strong>, 2.6% for 2027.",
                  "Rent can rise <strong>only once every 12 months</strong>, and no single increase can exceed <strong>10%</strong>.",
                  "Portland adds <strong>just-cause eviction</strong>; some units are exempt — confirm with the Rent Board.",
                  "Maine caps security deposits at <strong>two months' rent</strong>, returned within <strong>30 days</strong>.",
                  "Late fees are capped at <strong>4%</strong> of the monthly rent, after a 15-day grace period.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_maine_portland_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Portland's Rent Control</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Portland is one of only two Maine cities with <strong>rent control</strong> (South Portland is the other). Its <strong>Rent Board</strong> sets the annual allowable increase at <strong>70% of the change in the Greater Boston CPI</strong> — <strong>2.2% for 2026</strong> and 2.6% for 2027. A landlord can raise covered rent only <strong>once every 12 months</strong>, and no single increase can exceed <strong>10%</strong> even when using banked (previously unused) increases.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The ordinance adds <strong>just-cause eviction</strong> protection and allows up to a 5% increase for a new tenancy when the prior tenant left voluntarily. Some units are exempt, and a landlord can petition the Rent Board for a fair-return increase — so confirm your unit's status with the city. On top of the local rules, Maine's statewide protections apply: a <strong>two-month</strong> deposit cap, a 30-day return, a 45-day notice rule, and a 4% late-fee cap.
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
                  <h3 className="font-semibold text-blue-900 mb-3">How Portland's Rent Control Works</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    If your Portland rent goes up by more than 2.2% for 2026, check whether your unit is covered (some are exempt) and whether the landlord has an approved Rent Board exception. Covered rent can rise only once in 12 months, and no single increase can top 10%. If you think an increase breaks the rules, contact the city's Rent Board or Pine Tree Legal Assistance. Maine's two-month deposit cap, 30-day return, and 4% late-fee cap apply too.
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

                <UsCityNearbyLinks stateSlug="maine" citySlug="portland" />

                <ContextCta variant="lease-check" ctaId="united_states_maine_portland_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Portland lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Maine and local Portland rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
