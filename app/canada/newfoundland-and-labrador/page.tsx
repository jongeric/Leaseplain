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
import ReviewedByline from "@/components/ReviewedByline";
export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "NL Landlord Tenant Act: Newfoundland & Labrador Tenant Rights (2026–2027) | LeasePlain",
  description: "Under NL's Residential Tenancies Act, 2018, deposits are capped at 3/4 of a month's rent (10-day return), rent increases require 6 months' notice, and monthly landlords must give 3 months' notice.",
  path: "/canada/newfoundland-and-labrador",
});

const tenantProtections = [
  "Security deposits are capped at 75% of one month's rent — a unique limit not found in most other Canadian provinces.",
  "No separate pet deposit is permitted in Newfoundland and Labrador — a landlord cannot charge an additional deposit beyond the 75% cap.",
  "Landlords must give 3 months' written notice (monthly or fixed-term) or 4 weeks (week-to-week) for a no-fault termination (s. 18(2)).",
  "Tenants give at least 1 month's written notice for a monthly tenancy, 2 months before the end of a fixed term, or 7 days for a weekly tenancy (s. 18(1)).",
  "Rent cannot be increased during the first 12 months of a tenancy, during a fixed term, or more than once in 12 months — and requires 6 months' written notice for monthly or fixed-term tenancies (8 weeks for week-to-week) (s. 16).",
  "Landlords must give 24 hours written notice before entering a rental unit, except in genuine emergencies.",
  "The Residential Tenancies Section of Government Services provides accessible hearings to resolve disputes without requiring legal representation.",
  "Landlords cannot apply the security deposit toward rent arrears without the tenant's written agreement — the deposit exists solely to cover damage beyond normal wear and tear.",
];

const watchInLeases = [
  "Deposits exceeding 75% of one month's rent — this exceeds the legal cap under the NL Residential Tenancies Act and is unlawful.",
  "Any clause purporting to charge a separate pet deposit — Newfoundland and Labrador does not permit additional pet deposits.",
  "Clauses shortening the statutory 6-month rent-increase notice period (monthly/fixed-term) or 3-month landlord termination notice period.",
  "Provisions waiving the tenant's right to apply to the Residential Tenancies Section of Government Services for dispute resolution.",
  "Entry clauses purporting to allow the landlord to enter without 24 hours written notice for non-emergency situations.",
];

const cities = [
  { name: "St. John's", desc: "NL's largest city and capital — growing rental demand, historic housing stock, Government Services main office" },
];

const faqItems = [
                  { q: "Is there rent control in Newfoundland and Labrador?", a: "No. Newfoundland and Labrador has no percentage cap on rent increases for 2026 or 2027. However, rent cannot be raised in the first 12 months of a tenancy, during a fixed term, or more than once every 12 months, and landlords must give at least 6 months' written notice for monthly or fixed-term tenancies (8 weeks for week-to-week) under s. 16 of the Residential Tenancies Act, 2018." },
                  { q: "What is the security deposit limit in Newfoundland?", a: "Newfoundland and Labrador caps security deposits at three-quarters (0.75×) of one month's rent — a unique limit compared to most other provinces. The deposit must be returned within 10 days of tenancy end." },
                  { q: "How do I file a landlord-tenant complaint in Newfoundland?", a: "Contact the Residential Tenancies Section of Government Services. Tenants and landlords can file applications for hearings on rent disputes, deposits, evictions, and maintenance issues." },
                  { q: "What happens if a NL landlord doesn't return my deposit?", a: "File a claim with the Residential Tenancies Office (Government Services) within 60 days of the tenancy ending. An officer can order the landlord to return your deposit plus interest, and may award additional compensation for non-compliance." },
                  { q: "What notice does a Newfoundland landlord need to terminate a tenancy?", a: "For non-payment of rent, a landlord can give at least 10 days' written notice once rent is 5 days or more overdue (s. 19). For a no-fault termination, a landlord must give at least 3 months' written notice for a monthly or fixed-term tenancy, or 4 weeks for a week-to-week tenancy (s. 18(2))." }
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/canada/newfoundland-and-labrador",
};

export default function NewfoundlandAndLabradorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Canada", href: "https://leaseplain.com/canada" },
        { name: "Newfoundland & Labrador", href: "https://leaseplain.com/canada/newfoundland-and-labrador" },
      ]} />
      <Navbar />

      <main id="main-content">
        <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
              <Link href="/" className="hover:underline">Home</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/locations" className="hover:underline">Locations</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/canada" className="hover:underline">Canada</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <span>Newfoundland and Labrador</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              Newfoundland and Labrador Tenant Rights
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              Newfoundland and Labrador Tenant Rights: Lease Help for NL Renters
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              Newfoundland and Labrador&apos;s <em>Residential Tenancies Act</em> sets out distinct rules
              for renters across the province — including a unique 75% deposit cap, no pet deposits,
              6-month rent-increase notice for monthly and fixed-term tenancies, and 3-month landlord termination notice.
              Whether you rent in St. John&apos;s or a smaller NL community, knowing these rules is
              essential before signing a lease.
            </p>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <ContextCta variant="lease-check" province="NL" ctaId="canada_newfoundland_and_labrador_after_intro" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Newfoundland and Labrador Landlord and Tenant Act: the Residential Tenancies Act</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  The <em>Residential Tenancies Act</em> (Newfoundland and Labrador) governs residential
                  rental housing across the province. The Act is administered by the{" "}
                  <strong>Residential Tenancies Section of Government Services</strong>, which appoints
                  Residential Tenancies Officers to hear and resolve disputes between landlords and
                  tenants. Hearings are held in St. John&apos;s and at regional offices across the province.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  The Residential Tenancies Section handles applications related to deposit disputes,
                  repair orders, illegal lockout complaints, rent increase disputes, and eviction
                  proceedings. The process is designed to be accessible without legal representation.
                  Officers can issue binding orders, and those orders can be enforced through the courts.
                  Newfoundland and Labrador&apos;s Act contains several rules that are distinct from other
                  Atlantic provinces — including the 75% deposit cap and the prohibition on pet deposits
                  — making it especially important for renters to understand the specific local rules.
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

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <h3 className="font-semibold text-blue-900 mb-3">Deposits in Newfoundland and Labrador</h3>
                <p className="text-sm text-blue-800 leading-relaxed mb-3">
                  Newfoundland and Labrador uses a unique security deposit cap of{" "}
                  <strong>75% of one month&apos;s rent</strong>. This is different from every other Canadian
                  province, which generally caps deposits at either 50% or 100% of one month&apos;s rent.
                  For example, if your rent is $1,200/month, the maximum deposit your landlord can
                  charge is $900. Any amount above this is unlawful and can be recovered through the
                  Residential Tenancies Section.
                </p>
                <p className="text-sm text-blue-800 leading-relaxed">
                  Importantly, <strong>no separate pet deposit is permitted</strong> in NL. Unlike
                  Saskatchewan, landlords in Newfoundland and Labrador cannot charge an additional
                  deposit for tenants who have pets. The 75% cap applies to the total deposit,
                  regardless of whether the tenant has pets. Under s. 14 of the Act, the landlord must credit interest at the rate prescribed by regulations while the deposit is held, and return the deposit within 10 days after you vacate if there is no claim.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">What to Watch for in NL Leases</h2>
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
                <h2 className="text-2xl font-bold text-slate-900 mb-5">NL Cities</h2>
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
                <h2 className="text-2xl font-bold text-slate-900 mb-5">Newfoundland &amp; Labrador Renter Guides</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { label: "Newfoundland Rent Increase Rules", href: "/blog/newfoundland-rent-increase-rules" },
                    { label: "Newfoundland Security Deposit Rules", href: "/blog/newfoundland-security-deposit-rules" },
                    { label: "Notice to End a Tenancy in Newfoundland", href: "/blog/newfoundland-notice-to-end-tenancy" },
                    { label: "The Newfoundland Eviction Process", href: "/blog/newfoundland-eviction-process" },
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


              <div>
                <ContextCta variant="lawyer" ctaId="canada_newfoundland_and_labrador_lawyer_before_faq" className="mb-8" />
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Check your NL lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Our AI reviews your lease against the NL Residential Tenancies Act and flags clauses
                  that may exceed deposit limits, waive Government Services rights, or shorten required notice
                  periods under Newfoundland and Labrador law.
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
        <TenantHelpCities province="NL" />
              <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="Canadian provincial and territorial residential tenancy law" />
        </div>
      </main>

      <Footer />
    </div>
    </>
  );
}
