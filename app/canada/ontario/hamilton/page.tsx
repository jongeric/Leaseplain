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
  title: "Lease Help in Hamilton, Ontario | Tenant Rights | LeasePlain",
  description: "Hamilton renters: understand your rights under the Ontario Residential Tenancies Act. Learn about Hamilton's fast-growing rental market and GTA-spillover pressures on local tenants.",
  path: "/canada/ontario/hamilton",
});

const hamiltonRights = [
  "The Ontario Residential Tenancies Act (RTA) applies fully to all private residential rentals in Hamilton.",
  "Rent increases for rent-controlled units (first occupied on or before November 15, 2018) are limited to the Ontario annual guideline, unless the LTB approves an above-guideline increase. Units first occupied after that date are exempt from the guideline.",
  "Landlords must use the Ontario standard lease form for most residential tenancies.",
  "Tenants can file applications with the Landlord and Tenant Board (LTB) — most tenant applications (T1, T2, T6) cost $53 to file, and fee waivers are available for low-income applicants.",
  "Hamilton tenants have the right to request repairs; failure to maintain a unit allows tenants to apply for a rent abatement.",
  "Older rental stock (pre-2018) benefits from full rent control; newer builds after November 15, 2018 are exempt from the guideline.",
];

const hamiltonLeaseIssues = [
  "Older housing stock may have maintenance and habitability issues — ensure your lease includes clear language about who is responsible for major repairs.",
  "Some Hamilton landlords operating older multi-unit buildings include outdated clauses that have been superseded by the RTA.",
  "Renovation-eviction (\"renoviction\") attempts — a growing issue in Hamilton as landlords seek to upgrade older units. An N13 is only a notice: the landlord must apply to the LTB, and the tenancy doesn't end unless the Board orders it. For renovations or repairs, tenants who give written notice before moving out have a right of first refusal to move back in at the same rent.",
  "Informal month-to-month arrangements without a written lease — you still have full RTA protection, but documenting everything in writing is strongly advised.",
  "Basement apartment leases with clauses that purport to limit the landlord's maintenance obligations — these are void under the RTA.",
];

const faqItems = [
                  { q: "Is Hamilton affordable for renters compared to Toronto?", a: "Hamilton is generally more affordable than Toronto, though the GTA's housing pressure has pushed rents higher in recent years. Average one-bedroom units range widely by neighbourhood and building type." },
                  { q: "What tenant protections apply in Hamilton?", a: "Hamilton tenants are protected by Ontario's Residential Tenancies Act, including rent-increase guidelines, maintenance obligations, and the right to file complaints with the Landlord and Tenant Board (LTB)." },
                  { q: "What should I look for in a Hamilton lease?", a: "Check whether utilities are included or separate, what the parking situation is, whether the unit is in a legal building, what the notice period is, and whether there are any extra fees for amenities. LeasePlain can flag problem clauses automatically." },
                  { q: "Does Hamilton have a tenant support organization?", a: "Yes. The Hamilton Community Legal Clinic offers free support to tenants facing eviction or maintenance issues, and ACORN Hamilton is an active tenant-organizing group. The Ontario LTB also accepts applications from Hamilton tenants." },
                  { q: "How do I report a maintenance problem to the City of Hamilton?", a: "Call the City of Hamilton (311) to reach Municipal Law Enforcement / Property Standards. An officer can inspect and order your landlord to fix property-standards violations like no heat, pests, or unsafe conditions. You can do this alongside an LTB T6 maintenance application — a city order is useful evidence at the Board." },
                  { q: "Does Hamilton have a renoviction by-law?", a: "Yes. Hamilton's Renovation Licence and Relocation By-law 24-055, in effect since January 1, 2025, applies when a landlord serves an N13 notice and the tenant must move out for extensive repairs or renovations. The landlord must apply for a Renovation Licence within seven days of serving the N13, and the work can't begin until a licence is issued. N13 disputes are still decided by the Landlord and Tenant Board." },
                  { q: "Can a Hamilton landlord refuse to rent to someone on ODSP or Ontario Works?", a: "No. Under the Ontario Human Rights Code, source-of-income discrimination (including refusing ODSP or Ontario Works recipients) is prohibited. Landlords cannot reject a tenant solely because their income comes from social assistance." }
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/canada/ontario/hamilton",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/canada/ontario/hamilton",
};

export default function HamiltonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Canada", href: "https://leaseplain.com/canada" },
        { name: "Ontario", href: "https://leaseplain.com/canada/ontario" },
        { name: "Hamilton", href: "https://leaseplain.com/canada/ontario/hamilton" },
      ]} />
      <Navbar />

      <main id="main-content">
        <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
              <Link href="/" className="hover:underline">Home</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/canada" className="hover:underline">Canada</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/canada/ontario" className="hover:underline">Ontario</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <span>Hamilton</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              Hamilton, Ontario
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              Lease Help in Hamilton, Ontario | Tenant Rights
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              Hamilton's rental market has been transformed by GTA spillover demand, bringing rising
              rents, increased renoviction pressure, and new landlords to an older housing stock.
              The Ontario RTA protects every Hamilton renter — here's what you need to know.
            </p>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <ContextCta variant="lease-check" province="ON" ctaId="canada_ontario_hamilton_after_intro" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Hamilton's Rental Market Overview</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Hamilton has undergone significant gentrification over the past decade. Renters
                  priced out of Toronto and Mississauga moved to Hamilton, driving up demand and rents
                  in neighbourhoods like Beasley, Stipley, Crown Point, and the downtown core.
                  McMaster University and Mohawk College also contribute a large student renter population.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Much of Hamilton's rental stock is older — single-family homes converted to multi-unit
                  buildings, Victorian-era row houses, and mid-century walk-up apartments. This means
                  maintenance and repair issues are common, and tenants should understand their rights
                  to demand a habitable unit before and throughout their tenancy.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Your Rights as a Hamilton Renter</h2>
                <ul className="flex flex-col gap-3">
                  {hamiltonRights.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <h3 className="font-semibold text-blue-900 mb-3">Renovictions in Hamilton</h3>
                <p className="text-sm text-blue-800 leading-relaxed">
                  Hamilton has seen a notable rise in "renovictions" — landlords serving N13 notices
                  (eviction for extensive renovations or demolition) in order to remove long-term
                  tenants paying below-market rents. Under the Ontario RTA, a landlord cannot evict
                  you for renovation without first obtaining an LTB order, paying compensation, and
                  offering you the right of first refusal to return at your previous rent. If you
                  receive an N13 notice, seek legal advice immediately.
                </p>
                <p className="text-sm text-blue-800 leading-relaxed mt-3">
                  Learn the full playbook in our{" "}
                  <Link href="/blog/renoviction-canada-tenant-rights" className="font-semibold underline">renoviction guide</Link>.
                  If a landlord instead offers you money to leave voluntarily, read{" "}
                  <Link href="/blog/cash-for-keys-ontario" className="font-semibold underline">cash for keys: should you take the deal?</Link>{" "}
                  before signing anything.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Older Housing Stock &amp; City Enforcement</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Much of Hamilton&apos;s rental supply is in older houses and low-rise buildings, where
                  maintenance and habitability problems are common. The city can order landlords to fix
                  them:
                </p>
                <ul className="flex flex-col gap-3 text-sm text-slate-700 leading-relaxed">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span><strong>Call 311</strong> to report property-standards violations to the City of Hamilton&apos;s Municipal Law Enforcement. An officer can inspect and issue an order to your landlord.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span><strong>Basement and second units.</strong> Renting an unregistered basement apartment doesn&apos;t strip you of tenant rights — see our <Link href="/blog/illegal-basement-apartment-ontario" className="text-blue-700 underline">illegal basement apartment guide</Link>.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span><strong>Heat and pests</strong> are the landlord&apos;s responsibility. Pair a 311 complaint with an LTB <strong>T6 (maintenance)</strong> application for a rent abatement.</span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Hamilton&apos;s Renovation Licence and Relocation By-law</h2>
                <p className="text-slate-700 text-sm leading-relaxed">
                  Hamilton&apos;s Renovation Licence and Relocation By-law 24-055 came into effect on January 1, 2025. It applies when a landlord serves an N13 notice and the tenant must move out for extensive repairs or renovations. The landlord must apply for a Renovation Licence within seven days of serving the N13, and the work can&apos;t begin until the City&apos;s requirements are met and a licence is issued. The by-law works alongside the Residential Tenancies Act, and disputes about N13 notices are still handled by the Landlord and Tenant Board.{" "}
                  <a href="https://www.hamilton.ca/build-invest-grow/starting-small-business/business-licences/renovation-licence-and-relocation-by" className="text-blue-600 hover:underline" rel="noopener">City of Hamilton: Renovation Licence and Relocation By-law</a>
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Common Lease Issues in Hamilton</h2>
                <ul className="flex flex-col gap-3">
                  {hamiltonLeaseIssues.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                      <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span className="text-slate-700">{i}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">LTB & Tenant Resources in Hamilton</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Hamilton tenants file LTB applications through the Tribunals Ontario portal. Hearings
                  are primarily held by videoconference. Free resources in the area include:
                </p>
                <ul className="flex flex-col gap-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                    <span><strong>Hamilton Community Legal Clinic</strong> — free legal advice for low-income tenants</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                    <span><strong>Tenant Duty Counsel</strong> — free legal representation at LTB hearings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                    <span><strong>McMaster Student Union Off-Campus Resource Centre</strong> — student tenancy help</span>
                  </li>
                </ul>
              </div>


              <div>
                <ContextCta variant="lease-check" province="ON" ctaId="canada_ontario_hamilton_before_faq" className="mb-8" />
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Review your Hamilton lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Upload your lease and our AI will check for clauses that conflict with the Ontario RTA —
                  including issues common in older Hamilton rental units.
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
                    { label: "Above-Guideline Increase Checker", href: "/tools/agi-checker" },
                    { label: "Deposit Interest Calculator", href: "/tools/deposit-interest-calculator" },
                    { label: "LTB Fees & Wait Times", href: "/ltb-fees-timeline" },
                    { label: "Toronto Lease Help", href: "/canada/ontario/toronto" },
                    { label: "Ottawa Lease Help", href: "/canada/ontario/ottawa" },
                    { label: "Ontario Tenant Rights Guide", href: "/tenant-rights/ontario" },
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
        <TenantHelpCities province="ON" city="hamilton" />
              <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="Canadian provincial and territorial residential tenancy law" />
        </div>
      </main>

      <Footer />
    </div>
    </>
  );
}
