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
  title: "Nevada Tenant Rights (2026): Deposits, Late Fees & Eviction | LeasePlain",
  description: "Nevada's three-month deposit cap, 30-day return, the 5% late-fee cap, and the new 60-day rent-increase notice. A plain-English guide for Las Vegas and Reno renters.",
  path: "/united-states/nevada",
  ogDescription: "The three-month deposit cap, the 5% late-fee cap, the new 60-day rent-increase notice, and Nevada's fast summary eviction. A plain-English guide for NV renters.",
});

const protections = [
  "Everything held as security — the deposit, any surety bond, and prepaid last month's rent combined — is capped at three months' rent (NRS 118A.242).",
  "A deposit must be returned within 30 days of move-out, with an itemized written accounting for any deductions.",
  "Late fees are capped at 5% of the periodic (usually monthly) rent (NRS 118A.210), and must be in the lease.",
  "As of 2025, a landlord must give 60 days' written notice to raise rent (30 days for a week-to-week tenancy), and advertised rent must show one all-in number including every mandatory fee.",
  "A nonpayment eviction starts with a 7-judicial-day pay-or-quit notice (NRS 40.253); paying the full amount owed within that window voids the notice.",
  "There is no rent control in Nevada and no statewide cap on how much rent can be raised; no Nevada city or county has adopted rent control.",
  "Nevada has a warranty of habitability (NRS 118A.290), with remedies including repair-and-deduct and rights when essential services are cut off.",
  "Nevada uses a fast 'summary eviction' process; 2025's AB 283 tightened the notice steps a landlord must meet before a court can order eviction.",
];

const cities = [
  { name: "Las Vegas", desc: "The state's largest rental market; statewide NRS 118A protections, no rent control" },
  { name: "Henderson", desc: "A large Las Vegas-area city with the same statewide protections" },
  { name: "Reno", desc: "Northern Nevada's biggest rental market; the three-month deposit cap applies" },
  { name: "North Las Vegas", desc: "Statewide deposit, late-fee, and notice protections" },
];

const faqItems = [
  { q: "What is the security deposit limit in Nevada?", a: "Nevada caps everything held as security — the security deposit, any surety bond, and prepaid last month's rent combined — at three months' rent (NRS 118A.242). The landlord must return the balance within 30 days of the end of the tenancy, with an itemized written accounting for any deductions." },
  { q: "How much can a landlord charge for a late fee in Nevada?", a: "Under NRS 118A.210, a late fee can't exceed 5% of the periodic (usually monthly) rent, and it has to be written into the lease. A late fee above 5%, or one not in the lease, is not enforceable." },
  { q: "How much notice to raise rent in Nevada?", a: "As of 2025, a Nevada landlord must give 60 days' written notice before raising rent for a month-to-month tenancy (30 days for a week-to-week tenancy). Advertised rent must also be shown as one all-in number that includes every mandatory fee. There is no rent control and no cap on the amount of an increase." },
  { q: "How fast can you be evicted in Nevada?", a: "Nevada's 'summary eviction' process is fast. A nonpayment case starts with a 7-judicial-day pay-or-quit notice (NRS 40.253); if you pay the full amount owed in that window, the notice is void. No-cause terminations of a month-to-month tenancy generally require 30 days' notice (60 days for tenants 60+ or with a disability). 2025's AB 283 tightened the notice steps a landlord must complete before a judge can order eviction — confirm the current process, since only a court can evict." },
  { q: "Is there rent control in Nevada?", a: "No. Nevada has no rent control and no statewide cap on rent increases, and no Nevada city or county has adopted local rent control. Your protections are the statewide rules: the three-month deposit cap, the 5% late-fee cap, and the 60-day notice to raise rent." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/nevada",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/nevada",
};

export default function NevadaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Nevada", href: "https://leaseplain.com/united-states/nevada" },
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
                <span>Nevada</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Nevada Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Nevada caps everything held as security at three months&apos; rent, caps late fees at
                5%, and now requires 60 days&apos; notice to raise rent. There is no rent control, and
                evictions move fast. Here&apos;s what Nevada law provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Las Vegas tenant rights", href: "/united-states/nevada/las-vegas" },
                { label: "Henderson tenant rights", href: "/united-states/nevada/henderson" },
                { label: "Reno tenant rights", href: "/united-states/nevada/reno" },
                { label: "North Las Vegas tenant rights", href: "/united-states/nevada/north-las-vegas" },
                { label: "Sparks tenant rights", href: "/united-states/nevada/sparks" },
                { label: "Carson City tenant rights", href: "/united-states/nevada/carson-city" },
                { label: "Mesquite tenant rights", href: "/united-states/nevada/mesquite" },
                { label: "Elko tenant rights", href: "/united-states/nevada/elko" },
                { label: "Boulder City tenant rights", href: "/united-states/nevada/boulder-city" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "Everything held as security is capped at <strong>three months' rent</strong> (NRS 118A.242), returned within <strong>30 days</strong>.",
                  "Late fees are capped at <strong>5%</strong> of the periodic rent (NRS 118A.210).",
                  "As of 2025, a landlord must give <strong>60 days'</strong> notice to raise rent (30 for week-to-week).",
                  "A nonpayment case starts with a <strong>7-judicial-day</strong> pay-or-quit notice — paying voids it.",
                  "<strong>No rent control</strong> in Nevada; evictions use a fast summary process.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_nevada_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Nevada Revised Statutes, Chapter 118A" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Nevada Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Nevada residential tenancies are governed by <em>Chapter 118A of the Nevada Revised
                    Statutes</em>. Nevada caps everything held as security — the deposit, any surety
                    bond, and prepaid last month&apos;s rent — at <strong>three months&apos; rent</strong>,
                    and the balance must come back within <strong>30 days</strong> with an itemized
                    accounting. Late fees are capped at <strong>5%</strong> of the periodic rent.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    A 2025 change requires <strong>60 days&apos;</strong> written notice to raise rent
                    (30 for week-to-week) and all-in rent advertising. There is <strong>no rent
                    control</strong>, and Nevada&apos;s fast &quot;summary eviction&quot; process — reformed
                    by AB 283 in 2025 — means deadlines matter.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Nevada Tenant Protections</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">Nevada Cities</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_nevada_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your Nevada lease for a free plain-English review of its key terms and red flags.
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
                      { label: "California Tenant Rights", href: "/united-states/california" },
                      { label: "Oregon Tenant Rights", href: "/united-states/oregon" },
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
                  <strong>General information, not legal advice.</strong> Confirm with Nevada NRS Chapter 118A, the Civil Law Self-Help Center, or a Nevada attorney.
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
