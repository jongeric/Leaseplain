import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, ChevronRight, Upload, CheckCircle, AlertTriangle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";

import TenantHelpCities from "@/components/TenantHelpCities";
import ReviewedBy from "@/components/ReviewedBy";
export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "New Brunswick Tenant Rights 2026: Rent, Deposits & Eviction | LeasePlain",
  description: "Understand your rights as a New Brunswick renter under the Residential Tenancies Act. Learn about the Residential Tenancies Tribunal (RTT), rent control cap, deposit rules, and lease protections in Moncton, Fredericton, and Saint John.",
  path: "/canada/new-brunswick",
});

const tenantProtections = [
  "Security deposits are capped at one month's rent and must be remitted by the landlord to the Residential Tenancies Tribunal (RTT) within 15 days of collection — landlords do not hold deposits themselves.",
  "Rent can only be increased once every 12 months, and the landlord must give 6 months written notice before the increase takes effect.",
  "Tenants who receive a rent increase notice can accept it, end the tenancy with written notice, or request a review within 60 days.",
  "Landlords must give 24 hours written notice before entering a rental unit, except in genuine emergencies.",
  "Tenants cannot be evicted without a formal order from the Residential Tenancies Tribunal — self-help eviction is illegal.",
  "Security deposits must be returned within 7 days if there is no dispute, or within 30 days with an itemized written statement.",
  "The Residential Tenancies Tribunal offers fully bilingual services in English and French — Canada's only officially bilingual province.",
  "Landlords must maintain the rental unit in a habitable condition and comply with health and safety standards.",
];

const watchInLeases = [
  "Deposits exceeding one month's rent — this is above New Brunswick's legal maximum and is unlawful.",
  "Clauses allowing the landlord to enter without 24 hours written notice for routine repairs or inspections.",
  "Rent increase clauses that do not comply with the 6-month written notice requirement or that allow more than one increase per 12 months.",
  "Provisions attempting to waive the tenant's right to apply to the Residential Tenancies Tribunal.",
  "Leases that try to waive the tenant's right to request a review of a rent increase within 60 days of the notice.",
];

const cities = [
  { name: "Moncton", desc: "New Brunswick's fastest-growing city — strong bilingual rental market, RTT office located here" },
  { name: "Fredericton", desc: "Provincial capital — government and university rental market, RTT main office in Fredericton" },
  { name: "Saint John", desc: "New Brunswick's oldest city — affordable rental market with heritage housing stock" },
];

const faqItems = [
                  { q: "Is there rent control in New Brunswick?", a: "Yes. New Brunswick introduced a 3% annual rent increase cap effective February 1, 2025. Landlords must apply for permission to go above the cap, up to 9%, for justified capital expenditures on renovations, with supporting evidence. Landlords must give tenants 6 months written notice before any rent increase takes effect." },
                  { q: "What is the maximum security deposit in New Brunswick?", a: "New Brunswick caps security deposits at one month's rent. The landlord must remit the deposit to the Residential Tenancies Tribunal (RTT) within 15 days of collection — the landlord does not hold it. The deposit is returned within 7 days of the tenancy ending, minus any valid deductions." },
                  { q: "How do I resolve a landlord-tenant dispute in New Brunswick?", a: "File a complaint with the Residential Tenancies Tribunal (RTT), administered by Service New Brunswick. The RTT mediates and adjudicates disputes at little or no cost, with fully bilingual services in English and French." },
                  { q: "Can a New Brunswick landlord evict a tenant without cause?", a: "Not without a listed reason. Under the Residential Tenancies Act (s. 24.12), a landlord can only serve a notice of termination for reasons such as the landlord or a close family member moving in for at least three months, or converting the unit to a non-residential use. For a month-to-month tenancy the notice must be served at least one month before the end of a month (s. 24(1)), and the tenant can ask a residential tenancies officer to review it within 15 days. Non-payment of rent uses a separate Notice to Vacate." },
                  { q: "Is New Brunswick's tenancy law available in French?", a: "Yes. New Brunswick is Canada's only officially bilingual province. The Residential Tenancies Act and government services are fully available in both English and French." }
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/canada/new-brunswick",
};

export default function NewBrunswickPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Canada", href: "https://leaseplain.com/canada" },
        { name: "New Brunswick", href: "https://leaseplain.com/canada/new-brunswick" },
      ]} />
      <Navbar />

      <main>
        <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
              <Link href="/" className="hover:underline">Home</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/locations" className="hover:underline">Locations</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/canada" className="hover:underline">Canada</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <span>New Brunswick</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              New Brunswick Tenant Rights
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              New Brunswick Tenant Rights: Lease Help &amp; Renter Protections
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              New Brunswick's <em>Residential Tenancies Act</em> governs landlord-tenant relationships
              across Canada's only officially bilingual province. With a 3% annual rent increase cap
              (effective February 1, 2025), strong notice requirements, and a fully bilingual
              Residential Tenancies Tribunal (RTT), NB renters in Moncton, Fredericton, and Saint John
              need to understand exactly what protections the law provides.
            </p>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <ContextCta variant="lease-check" province="NB" ctaId="canada_new_brunswick_after_intro" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">New Brunswick Residential Tenancies Act</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  The <em>Residential Tenancies Act</em> (New Brunswick) governs the rights and obligations
                  of landlords and tenants for most residential rental units in the province. Administered
                  by <strong>Service New Brunswick</strong>, the Act establishes the{" "}
                  <strong>Residential Tenancies Tribunal (RTT)</strong> as the body responsible for
                  resolving disputes. The RTT operates offices in Fredericton and Moncton and provides
                  fully bilingual services in both English and French.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  The RTT handles a broad range of landlord-tenant issues including security deposit
                  disputes, eviction proceedings, repair orders, and illegal lockout complaints. Hearings
                  can be conducted in person or online. As Canada's only officially bilingual province,
                  New Brunswick gives tenants the right to conduct all RTT proceedings in the official
                  language of their choice — a meaningful protection for the province's Francophone
                  community.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Tenant Protections</h2>
                <ul className="flex flex-col gap-3">
                  {tenantProtections.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-xl p-6">
                <h3 className="font-semibold text-amber-900 mb-3">New Brunswick Rent Cap Explained</h3>
                <p className="text-sm text-amber-800 leading-relaxed mb-3">
                  New Brunswick introduced a <strong>3% annual rent increase cap effective February 1,
                  2025</strong>. Landlords must apply for permission to go above the cap, up to 9%, for justified capital
                  expenditures on renovations, with supporting evidence. Rent can only be increased once
                  every 12 months, and the landlord must give <strong>6 months written notice</strong>{" "}
                  before the increase takes effect.
                </p>
                <p className="text-sm text-amber-800 leading-relaxed">
                  If you receive a rent increase notice you can accept it, end your tenancy, or request a
                  review through the Tenant and Landlord Relations Office. A review request must be made
                  within <strong>60 days</strong> of receiving the notice, and there is no fee. To leave
                  instead, give at least one month&apos;s written notice before the increase starts (one week
                  for a week-to-week lease). The province has maintained the 3% cap for 2027.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">What to Watch for in New Brunswick Leases</h2>
                <ul className="flex flex-col gap-3">
                  {watchInLeases.map((w) => (
                    <li key={w} className="flex items-start gap-3 text-sm leading-relaxed">
                      <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span className="text-slate-700">{w}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">New Brunswick Cities</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {cities.map((c) => (
                    <div
                      key={c.name}
                      className="block bg-white border border-slate-200 rounded-2xl p-5"
                    >
                      <h3 className="font-bold text-slate-900 mb-2">
                        {c.name}
                      </h3>
                      <p className="text-sm text-slate-600">{c.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">New Brunswick Renter Guides</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { label: "New Brunswick Rent Increase Rules", href: "/blog/new-brunswick-rent-increase-rules" },
                    { label: "New Brunswick Security Deposit Rules", href: "/blog/new-brunswick-security-deposit-rules" },
                    { label: "Notice to End a Tenancy in New Brunswick", href: "/blog/new-brunswick-notice-to-end-tenancy" },
                    { label: "The New Brunswick Eviction Process", href: "/blog/new-brunswick-eviction-process" },
                  ].map((g) => (
                    <Link
                      key={g.href}
                      href={g.href}
                      className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 hover:shadow-sm transition-all"
                    >
                      <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0" aria-hidden="true" />
                      {g.label}
                    </Link>
                  ))}
                </div>
              </div>

            </div>

              <div>
                <ContextCta variant="lease-check" province="NB" ctaId="canada_new_brunswick_before_faq" className="mb-8" />
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>


            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Check your New Brunswick lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Our AI reviews your lease against the New Brunswick Residential Tenancies Act and
                  flags clauses that may exceed deposit limits, waive your RTT rights, or create
                  unenforceable obligations.
                </p>
                <Link
                  href="/upload"
                  className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Lease
                </Link>
                <p className="text-xs text-blue-200 mt-3 text-center">Not legal advice</p>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Pages</h3>
                <ul className="flex flex-col gap-2">
                  {[
                    { label: "Canadian Tenant Rights Guide", href: "/tenant-rights/canada" },
                    { label: "Canada Overview", href: "/canada" },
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
        <TenantHelpCities province="NB" />
        <ReviewedBy path="/canada/new-brunswick" />
      </main>

      <Footer />
    </div>
    </>
  );
}
