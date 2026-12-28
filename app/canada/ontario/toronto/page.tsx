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
  title: "Lease Help in Toronto, Ontario | Tenant Rights & Lease Review | LeasePlain",
  description: "Toronto renters: understand your rights under the Ontario Residential Tenancies Act. Learn about condo leases, above-guideline rent increases, and LTB hearings in Toronto.",
  path: "/canada/ontario/toronto",
});

const torontoRights = [
  "The Ontario RTA applies in full to all private residential rentals in Toronto, including condominiums.",
  "Rent increases for rent-controlled units (first occupied on or before November 15, 2018) are limited to the provincial guideline, and your landlord cannot raise rent above it without an LTB order. Units first occupied after that date are exempt from the guideline.",
  "Above-guideline rent increases (AGI) require the landlord to apply to the LTB, citing extraordinary cost increases for capital work.",
  "Toronto tenants can file applications at the LTB — most tenant applications (T1, T2, T6) cost $53 to file, and fee waivers are available for low-income applicants. Landlord applications (L1/L2) cost more.",
  "Condominium units first occupied for residential purposes after November 15, 2018 are exempt from rent control under Ontario's 2018 RTA amendments.",
  "Condo landlords are bound by the condo corporation's rules, but they cannot pass these to you as enforceable lease obligations beyond what the RTA permits.",
];

const torontoLeaseIssues = [
  "Condo-specific rules (amenity bookings, move-in/out restrictions) added as lease schedules — some may not be enforceable if they limit your RTA rights.",
  "Above-market \"key money\" or upfront fees demanded before move-in — illegal under the Ontario RTA.",
  "Illegal rent-to-income screening thresholds that discriminate contrary to the Ontario Human Rights Code.",
  "Clauses requiring tenant liability insurance at specific dollar amounts — while insurance itself may be required, the amount must be reasonable.",
  "Short-notice entry clauses — landlords must give 24 hours written notice to enter for most reasons.",
];

const faqItems = [
                  { q: "Is rent controlled in Toronto?", a: "Toronto follows Ontario's rent-control rules under the Residential Tenancies Act. Units first occupied on or before November 15, 2018 are subject to the annual rent-increase guideline. Units first occupied for residential purposes after that date are exempt from the guideline." },
                  { q: "What is the average rent in Toronto?", a: "Toronto is one of Canada's most expensive rental markets. The Rentals.ca National Rent Report put the average asking rent for a one-bedroom in Toronto at about $2,226 in November 2026, varying significantly by neighbourhood and building type. Always verify current market data before signing." },
                  { q: "How do I file a complaint about my Toronto landlord?", a: "For maintenance and property-standards problems, you can call 311 to reach Toronto's Municipal Licensing & Standards, and larger apartment buildings are covered by RentSafeTO. For rent, illegal entry, harassment, or eviction disputes, file an application with the Ontario Landlord and Tenant Board (LTB) — most tenant applications cost $53, with fee waivers for low-income applicants." },
                  { q: "What is RentSafeTO?", a: "RentSafeTO is Toronto's bylaw program that requires owners of apartment buildings with three or more storeys and 10 or more units to register and meet maintenance standards. If your building qualifies and your landlord isn't keeping up common areas or your unit, you can call 311 to have the city investigate — separately from any LTB application." },
                  { q: "Can a Toronto landlord charge a pet deposit?", a: "No. Under Ontario's Residential Tenancies Act, landlords cannot charge a pet deposit or any deposit other than the last month's rent. A no-pet clause in an Ontario lease is void, so a landlord can't evict you simply for having a pet. A landlord can apply to evict only if the pet causes a problem, such as damage, danger or substantial interference with others, or if a condominium declaration or rule prohibits pets." },
                  { q: "What is Toronto's renoviction bylaw?", a: "Toronto's Rental Renovation Licence Bylaw requires a landlord to get a City licence before starting repairs or renovations that require tenants to move out where an N13 notice is issued. If the tenant plans to return, the landlord must arrange temporary accommodation acceptable to the tenant or pay monthly rent-gap payments, plus applicable moving expenses. If the tenant does not plan to return, the landlord must pay a lump sum equal to three months of rent-gap payments, plus applicable moving expenses. The bylaw does not replace the Landlord and Tenant Board process." },
                  { q: "What is the difference between a condo lease and an apartment lease in Toronto?", a: "The RTA applies to both, but condo leases may include condo corporation rules (which override parts of the lease). Condo rules about noise, amenity use, and move-in/move-out procedures are generally binding on tenants." }
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/canada/ontario/toronto",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/canada/ontario/toronto",
};

export default function TorontoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Canada", href: "https://leaseplain.com/canada" },
        { name: "Ontario", href: "https://leaseplain.com/canada/ontario" },
        { name: "Toronto", href: "https://leaseplain.com/canada/ontario/toronto" },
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
              <span>Toronto</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              Toronto, Ontario
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              Lease Help in Toronto, Ontario | Tenant Rights &amp; Lease Review
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              Toronto is Canada's most competitive rental market. With sky-high rents, a surge of
              condo investor-landlords, and growing awareness of tenant rights, knowing the Ontario RTA
              is essential before signing any Toronto lease.
            </p>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <ContextCta variant="lease-check" province="ON" ctaId="canada_ontario_toronto_after_intro" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Toronto's Rental Market</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Toronto consistently ranks as one of the most expensive rental markets in North America.
                  The city's housing market is characterized by a large share of investor-owned condominiums
                  rented out by individual landlords, many of whom are new to the rental business and
                  unfamiliar with their obligations under the <em>Residential Tenancies Act</em>.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  This dynamic creates both risks and opportunities for tenants. On one hand, you may
                  encounter landlords who include illegal clauses. On the other hand, the LTB regularly
                  dismisses or limits enforcement of clauses that violate the RTA — and Toronto has a
                  strong tenant advocacy ecosystem to help you navigate disputes.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Your Rights as a Toronto Renter</h2>
                <ul className="flex flex-col gap-3">
                  {torontoRights.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <h3 className="font-semibold text-blue-900 mb-3">Above-Guideline Rent Increases (AGI) in Toronto</h3>
                <p className="text-sm text-blue-800 leading-relaxed">
                  Toronto has seen a rise in landlords applying to the LTB for above-guideline rent
                  increases, often citing major capital expenditures like elevator replacements, roof
                  repairs, or HVAC upgrades. If your landlord files an AGI application, you have the
                  right to respond and participate in the LTB hearing. The LTB will only grant an AGI
                  if the landlord meets a strict evidentiary threshold. You can obtain free help from
                  the Tenant Duty Counsel program at LTB hearings.
                </p>
                <p className="text-sm text-blue-800 leading-relaxed mt-3">
                  Not sure whether a proposed increase is even legal? Run the numbers through our{" "}
                  <Link href="/tools/agi-checker" className="font-semibold underline">Above-Guideline Increase Checker</Link>{" "}
                  before you agree to anything.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">RentSafeTO &amp; Municipal Enforcement</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Toronto runs one of Canada&apos;s most developed municipal enforcement systems for rentals.
                  Beyond the LTB, the city can order landlords to fix problems directly:
                </p>
                <ul className="flex flex-col gap-3 text-sm text-slate-700 leading-relaxed">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span><strong>RentSafeTO</strong> covers apartment buildings of three or more storeys and 10 or more units. Registered buildings are audited and must meet maintenance standards for common areas, pests, heat, and more.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span><strong>Call 311</strong> to report a maintenance or property-standards issue to Municipal Licensing &amp; Standards. This is often faster than the LTB for urgent repairs, and you can do it alongside a T6 application.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span><strong>Heat.</strong> Toronto&apos;s bylaw requires landlords to maintain a minimum indoor temperature during the cold-weather months — a shut-off or chronic under-heating is both a bylaw and an RTA violation.</span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Toronto&apos;s Rental Renovation Licence Bylaw (Renovictions)</h2>
                <p className="text-slate-700 text-sm leading-relaxed mb-3">
                  In Toronto, a landlord must get a Rental Renovation Licence from the City before starting repairs or renovations that require tenants to move out where an N13 notice is issued. The landlord must post a Tenant Information Notice and ask the tenant to confirm in writing whether they intend to return after the work.
                </p>
                <p className="text-slate-700 text-sm leading-relaxed">
                  If the tenant intends to return, the landlord must arrange temporary accommodation acceptable to the tenant or pay monthly rent-gap payments during the work, plus applicable moving expenses. If the tenant does not intend to return, the landlord must pay a one-time lump sum equal to three months of rent-gap payments, plus applicable moving expenses. The bylaw does not override or delay the Landlord and Tenant Board process, and only the LTB can issue an eviction order.{" "}
                  <a href="https://www.toronto.ca/services-payments/permits-licences-bylaws/renovictions-bylaw-development/information-for-tenants/" className="text-blue-600 hover:underline" rel="noopener">City of Toronto: Rental Renovation Licence Bylaw information for tenants</a>
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Common Lease Issues in Toronto</h2>
                <ul className="flex flex-col gap-3">
                  {torontoLeaseIssues.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                      <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span className="text-slate-700">{i}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">LTB & Tenant Resources in Toronto</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  The LTB holds hearings at locations across Toronto and also via videoconference. Tenants
                  can file applications online through the Tribunals Ontario portal. For free help:
                </p>
                <ul className="flex flex-col gap-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                    <span><strong>Tenant Duty Counsel</strong> — free legal assistance at LTB hearings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                    <span><strong>FMTA (Federation of Metro Toronto Tenants' Associations)</strong> — tenant rights education and organizing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                    <span><strong>Community Legal Aid Clinics</strong> — free legal advice for low-income renters across Toronto neighbourhoods</span>
                  </li>
                </ul>
              </div>


              <div>
                <ContextCta variant="lease-check" province="ON" ctaId="canada_ontario_toronto_before_faq" className="mb-8" />
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Review your Toronto lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Our AI flags common Toronto lease issues — condo schedules, illegal fees, and clauses
                  that conflict with the Ontario RTA.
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
                    { label: "Ontario Tenant Rights Guide", href: "/tenant-rights/ontario" },
                    { label: "Ottawa Lease Help", href: "/canada/ontario/ottawa" },
                    { label: "Hamilton Lease Help", href: "/canada/ontario/hamilton" },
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
        <TenantHelpCities province="ON" city="toronto" />
              <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="Canadian provincial and territorial residential tenancy law" />
        </div>
      </main>

      <Footer />
    </div>
    </>
  );
}
