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
  title: "North Las Vegas Tenant Rights & Lease Review | Deposits | LeasePlain",
  description: "Your rights as a North Las Vegas renter: the three-month deposit cap, the 5% late-fee cap, the new 60-day rent-increase notice, and Nevada's fast summary eviction.",
  path: "/united-states/nevada/north-las-vegas",
});

const faqItems = [
  {
    q: "How much can my North Las Vegas rent go up?",
    a: "There is no rent control in Nevada and no statewide cap on rent increases, so North Las Vegas has no percentage limit on how much your rent can go up. But as of 2025 a landlord must give 60 days' written notice before raising rent for a month-to-month tenancy (30 days for week-to-week), and a fixed-term lease can't be changed mid-term. Late fees are capped at 5% of the periodic rent (NRS 118A.210).",
  },
  {
    q: "What is the security deposit limit in North Las Vegas?",
    a: "Nevada caps everything held as security — the deposit, any surety bond, and prepaid last month's rent combined — at three months' rent (NRS 118A.242). The landlord must return the balance within 30 days of move-out with an itemized written accounting for any deductions.",
  },
  {
    q: "How much notice to raise rent in North Las Vegas?",
    a: "As of 2025, a Nevada landlord must give 60 days' written notice before raising rent for a month-to-month tenancy (30 days for week-to-week), and advertised rent must be shown as one all-in number including every mandatory fee. There is no rent control and no cap on the amount. A late fee can't exceed 5% of the periodic rent.",
  },
  {
    q: "How fast can you be evicted in North Las Vegas?",
    a: "Nevada's 'summary eviction' process is fast. A nonpayment case starts with a 7-judicial-day pay-or-quit notice (NRS 40.253); paying the full amount owed in that window voids it. No-cause terminations of a month-to-month tenancy generally need 30 days' notice (60 days for tenants 60+ or with a disability). 2025's AB 283 tightened the steps a landlord must complete before a judge can order eviction. Only a court can evict — contact the Civil Law Self-Help Center for help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/nevada/north-las-vegas",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/nevada/north-las-vegas",
};

const protections = [
                      "Everything held as security — the deposit, any surety bond, and prepaid last month's rent combined — is capped at three months' rent (NRS 118A.242).",
                      "A deposit must be returned within 30 days of move-out, with an itemized written accounting for any deductions.",
                      "Late fees are capped at 5% of the periodic (usually monthly) rent (NRS 118A.210), and must be in the lease.",
                      "As of 2025, a landlord must give 60 days' written notice to raise rent (30 days for week-to-week), and advertised rent must show one all-in number including every mandatory fee.",
                      "A nonpayment eviction starts with a 7-judicial-day pay-or-quit notice (NRS 40.253); paying the full amount owed within that window voids the notice.",
                      "There is no rent control in Nevada and no statewide cap on rent increases; no Nevada city or county has adopted rent control.",
                      "Nevada has a warranty of habitability (NRS 118A.290), with remedies including repair-and-deduct and rights when essential services are cut off.",
                      "Only a court can order an eviction; Nevada uses a fast 'summary eviction' process that 2025's AB 283 tightened, so deadlines matter.",
];

const redFlags = [
                      "More than three months' rent held as security (deposit + surety bond + last month combined) in North Las Vegas — the NRS 118A.242 cap.",
                      "A deposit kept past 30 days after move-out, or deductions without an itemized written accounting.",
                      "A late fee above 5% of the periodic rent, or one not stated in the lease.",
                      "A rent increase with less than 60 days' notice (30 for week-to-week), the rule since 2025.",
                      "Advertised rent that hides mandatory fees instead of showing one all-in number.",
                      "A lockout or utility shutoff to force you out — only a court can evict in Nevada.",
];

const resources = [
  { name: "Civil Law Self-Help Center (Clark County)", desc: "Free help for North Las Vegas tenants with eviction answers, deposit claims, and court forms." },
  { name: "Legal Aid Center of Southern Nevada", desc: "Free civil legal help for low-income North Las Vegas tenants facing eviction and deposit disputes." },
  { name: "North Las Vegas Justice Court", desc: "Where North Las Vegas summary-eviction and landlord-tenant cases are heard." },
  { name: "Nevada Housing Division", desc: "State rental assistance and housing resources." },
  { name: "City of North Las Vegas Code Enforcement", desc: "Handles habitability and housing-code complaints for local rentals." },
];

export default function NorthLasVegasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Nevada", href: "https://leaseplain.com/united-states/nevada" },
          { name: "North Las Vegas", href: "https://leaseplain.com/united-states/nevada/north-las-vegas" },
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
                <Link href="/united-states/nevada" className="hover:underline">Nevada</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>North Las Vegas</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                North Las Vegas, Nevada
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                North Las Vegas Tenant Rights: Deposits &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                North Las Vegas renters get Nevada's statewide protections: a three-month cap on everything held as security, a 5% late-fee cap, and the new 60-day rent-increase notice. There's no rent control.
              </p>
              <UsCityQuickLinks state="Nevada" stateHref="/united-states/nevada" currentHref="/united-states/nevada/north-las-vegas" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My North Las Vegas Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Everything held as security is capped at <strong>three months' rent</strong> (NRS 118A.242), returned within <strong>30 days</strong>.",
                  "Late fees are capped at <strong>5%</strong> of the periodic rent (NRS 118A.210).",
                  "As of 2025, a landlord must give <strong>60 days'</strong> notice to raise rent (30 for week-to-week).",
                  "A nonpayment case starts with a <strong>7-judicial-day</strong> pay-or-quit notice — paying voids it.",
                  "<strong>No rent control</strong> in Nevada; evictions use a fast summary process.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_nevada_north_las_vegas_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Nevada Law in North Las Vegas</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    North Las Vegas renters are protected by Nevada's statewide tenant law (NRS Chapter 118A). North Las Vegas, a fast-growing Clark County city, has no local rent cap. Everything held as security — the deposit, any surety bond, and prepaid last month's rent — is capped at <strong>three months' rent</strong>, and the balance must come back within <strong>30 days</strong> with an itemized accounting. Late fees are capped at <strong>5%</strong> of the periodic rent.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    A 2025 change requires <strong>60 days'</strong> written notice to raise rent (30 for week-to-week) and all-in rent advertising. There is no rent control in Nevada, and its fast &quot;summary eviction&quot; process — reformed by AB 283 in 2025 — means deadlines matter: a nonpayment case starts with a <strong>7-judicial-day</strong> pay-or-quit notice, and paying in full voids it. Only a court can evict.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">North Las Vegas Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Know Your Deadlines in North Las Vegas</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    North Las Vegas renters should watch the clock: Nevada's summary eviction is fast, and a nonpayment pay-or-quit notice gives just 7 judicial days — but paying the full amount owed voids it. On the money side, no more than three months' rent can be held as security, it must come back within 30 days with an itemized accounting, and a late fee can't exceed 5% of the rent. If you get a notice, contact the Civil Law Self-Help Center or Nevada Legal Services right away.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">North Las Vegas Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for North Las Vegas Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="nevada" citySlug="north-las-vegas" />

                <ContextCta variant="lease-check" ctaId="united_states_nevada_north_las_vegas_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your North Las Vegas lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Nevada and local North Las Vegas rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Nevada Tenant Rights", href: "/united-states/nevada" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in North Las Vegas?</h2>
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
