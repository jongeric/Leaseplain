import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Globe, ChevronRight, Upload, CheckCircle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import ReviewedByline from "@/components/ReviewedByline";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import KeyTakeaways from "@/components/KeyTakeaways";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";
import { UsStateQuickLinks } from "@/components/UsQuickLinks";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "North Carolina Tenant Rights (2026): Deposits & Late Fees | LeasePlain",
  description: "North Carolina's term-based deposit cap, the 30-day return, the late fee capped at $15 or 5%, and why there's no rent control. A guide for Charlotte and Raleigh renters.",
  path: "/united-states/north-carolina",
  ogDescription: "The term-based deposit cap, the 30-day return, the $15-or-5% late fee, and North Carolina's ban on local rent control. A plain-English guide for NC renters.",
});

const protections = [
  "The security deposit cap depends on the tenancy: 2 weeks' rent for week-to-week, 1.5 months' rent for month-to-month, and 2 months' rent for a longer lease (G.S. 42-51).",
  "The deposit must be held in a trust account at a North Carolina bank or covered by a bond, and the landlord must disclose the bank or surety within 30 days (G.S. 42-50).",
  "The deposit must be returned within 30 days of move-out with an itemized accounting; if damages can't be set in time, an interim accounting is due in 30 days and a final one within 60 days (G.S. 42-52).",
  "A willful failure to follow the deposit, trust-account, or notice rules voids the landlord's right to keep any part of the deposit (G.S. 42-55).",
  "Late fees are capped at the greater of $15 or 5% of the monthly rent, and can only be charged once rent is 5 days late (G.S. 42-46).",
  "There is no rent control in North Carolina — local rent control is prohibited by statute (G.S. 42-14.1) — and no cap on the amount of an increase.",
  "The Residential Rental Agreements Act requires a fit and habitable home (G.S. 42-42); tenants can enforce repairs, though North Carolina does not allow general repair-and-deduct.",
  "A nonpayment eviction (summary ejectment) requires a 10-day demand for the rent first, and only a court (magistrate) can order an eviction — self-help lockouts are illegal.",
];

const cities = [
  { name: "Charlotte", desc: "The state's largest, fastest-growing rental market; statewide deposit and late-fee rules" },
  { name: "Raleigh", desc: "The capital and a booming Triangle market; the term-based deposit cap applies" },
  { name: "Durham", desc: "A fast-growing Triangle city with the same statewide protections" },
  { name: "Greensboro", desc: "A Triad market; statewide deposit, late-fee, and habitability rules" },
];

const faqItems = [
  { q: "What is the security deposit limit in North Carolina?", a: "North Carolina's cap depends on how the tenancy runs (G.S. 42-51): 2 weeks' rent for a week-to-week tenancy, 1.5 months' rent for a month-to-month tenancy, and 2 months' rent for a lease longer than month-to-month. The deposit must be held in a trust account at an NC bank or covered by a bond, and returned within 30 days of move-out with an itemized accounting. A reasonable nonrefundable pet fee is allowed separately." },
  { q: "How much can a landlord charge for a late fee in North Carolina?", a: "Under G.S. 42-46, a late fee on monthly rent is capped at the greater of $15 or 5% of the monthly rent, and it can only be charged once rent is 5 days late. A higher fee, or one charged before the 5-day mark, is not enforceable." },
  { q: "How much notice before eviction for nonpayment in North Carolina?", a: "Before filing a summary ejectment (eviction) for nonpayment, a landlord must make a 10-day demand for the overdue rent (G.S. 42-3), unless the lease clearly waives that. If you pay what's owed, the case generally can't proceed. Only a magistrate can order an eviction, and self-help lockouts are illegal." },
  { q: "Is there rent control in North Carolina?", a: "No. Local rent control is prohibited by statute in North Carolina (G.S. 42-14.1), so no city or county can cap rent, and there is no limit on the amount of a rent increase. For a month-to-month tenancy, a landlord generally gives 7 days' written notice to raise rent or end the tenancy, and a fixed-term lease can't be changed mid-term." },
  { q: "Can my North Carolina landlord refuse to make repairs?", a: "No. The Residential Rental Agreements Act (G.S. 42-42) requires the landlord to keep the home fit and habitable and make repairs. North Carolina does not allow tenants to use general repair-and-deduct or to withhold rent on their own, so the usual path is to give written notice and, if needed, ask a court to order repairs or a rent reduction. Keep written records and contact Legal Aid of North Carolina for help." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/north-carolina",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/north-carolina",
};

export default function NorthCarolinaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "North Carolina", href: "https://leaseplain.com/united-states/north-carolina" },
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
                <span>North Carolina</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                North Carolina Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                North Carolina&apos;s deposit cap depends on your tenancy — 2 weeks, 1.5 months, or 2
                months&apos; rent — with a 30-day return. Late fees are capped at $15 or 5%, and there is
                no rent control. Here&apos;s what North Carolina law provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Charlotte tenant rights", href: "/united-states/north-carolina/charlotte" },
                { label: "Raleigh tenant rights", href: "/united-states/north-carolina/raleigh" },
                { label: "Greensboro tenant rights", href: "/united-states/north-carolina/greensboro" },
                { label: "Durham tenant rights", href: "/united-states/north-carolina/durham" },
                { label: "Winston-Salem tenant rights", href: "/united-states/north-carolina/winston-salem" },
                { label: "Fayetteville tenant rights", href: "/united-states/north-carolina/fayetteville" },
                { label: "Cary tenant rights", href: "/united-states/north-carolina/cary" },
                { label: "Wilmington tenant rights", href: "/united-states/north-carolina/wilmington" },
                { label: "High Point tenant rights", href: "/united-states/north-carolina/high-point" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "Deposit cap by tenancy: <strong>2 weeks</strong> (week-to-week), <strong>1.5 months</strong> (month-to-month), <strong>2 months</strong> (longer lease).",
                  "The deposit is held in a <strong>trust account</strong> and returned within <strong>30 days</strong> with an itemized accounting.",
                  "Late fees are capped at the greater of <strong>$15 or 5%</strong>, only after rent is 5 days late.",
                  "<strong>No rent control</strong> — local rent control is banned by statute (G.S. 42-14.1).",
                  "A nonpayment eviction needs a <strong>10-day</strong> demand for rent first; only a magistrate can evict.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_north_carolina_after_takeaways" />
                <ReviewedByline updated="January 2027" jurisdiction="North Carolina General Statutes, Chapter 42" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">North Carolina Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    North Carolina residential tenancies are governed by <em>Chapter 42 of the General
                    Statutes</em> — the Tenant Security Deposit Act and the Residential Rental Agreements
                    Act. The deposit cap is <strong>tied to the tenancy</strong>: 2 weeks&apos; rent
                    week-to-week, 1.5 months&apos; rent month-to-month, and 2 months&apos; rent for a
                    longer lease, held in a trust account and returned within <strong>30 days</strong>.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Late fees are capped at the greater of <strong>$15 or 5%</strong> of the monthly
                    rent, charged only after rent is 5 days late. There is <strong>no rent
                    control</strong> (it&apos;s banned by G.S. 42-14.1), and while the landlord must keep
                    the home habitable, North Carolina does not allow general repair-and-deduct.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key North Carolina Tenant Protections</h2>
                  <ul className="flex flex-col gap-3">
                    {protections.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">North Carolina Cities</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_north_carolina_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your North Carolina lease for a free plain-English review of its key terms and red flags.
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
                      { label: "Rent Control by State", href: "/united-states/rent-control-by-state" },
                      { label: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state" },
                      { label: "Eviction Notice Periods by State", href: "/united-states/eviction-notice-periods-by-state" },
                      { label: "United States Overview", href: "/united-states" },
                      { label: "Virginia Tenant Rights", href: "/united-states/virginia" },
                      { label: "Georgia Tenant Rights", href: "/united-states/georgia" },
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
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800">
                  <strong>General information, not legal advice.</strong> Confirm with the North Carolina General Statutes (Chapter 42) or a North Carolina attorney.
                </div>
              </aside>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
