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
import ReviewedByline from "@/components/ReviewedByline";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Glendale CA Tenant Rights & Lease Review | Just Cause, Relocation & AB 1482 | LeasePlain",
  description: "Your rights as a Glendale renter: California's AB 1482 rent cap, the city's Rental Rights Program (just cause, right to lease), and relocation payments triggered by rent increases above 7%.",
  path: "/united-states/california/glendale",
});

const faqItems = [
  {
    q: "Is there rent control in Glendale?",
    a: "No. Glendale has not adopted local rent control, so California's statewide AB 1482 sets the main cap — most covered units are limited to 5% plus regional CPI, never above 10%. Glendale's Rental Rights Program adds local just-cause eviction, a right to lease, and relocation rules on top, including a relocation payment when a rent increase tops 7%.",
  },
  {
    q: "What is Glendale's 7% relocation trigger?",
    a: "Under Glendale's Rental Rights Program, if a landlord raises the rent above 7% on a covered unit (a parcel with three or more units), the tenant can treat the increase as a rent-based termination and claim relocation assistance instead of paying it. You generally must request relocation within 14 days for a month-to-month tenancy or 30 days for a one-year lease, so respond quickly.",
  },
  {
    q: "Does the Rental Rights Program cover my unit?",
    a: "The local program generally applies to parcels with three or more rental units. Single-family homes, duplexes, townhomes, condos, and ADUs are generally exempt from the local program, though California's AB 1482 may still cap their increases and require just cause. Confirm your unit's status with the city's Housing Division.",
  },
  {
    q: "How much can my deposit be and when is it returned?",
    a: "California caps the security deposit at one month's rent (AB 12, effective July 2024), and the landlord must return it within 21 days of move-out with an itemized statement of any deductions. Deductions for ordinary wear and tear are not allowed. These statewide rules apply in Glendale on top of AB 1482 and the local program.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/glendale",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/glendale",
};

const protections = [
                      "AB 1482 caps most annual increases at 5% plus regional CPI, never above 10%, with one increase per 12-month period.",
                      "Glendale's Rental Rights Program (Municipal Code 9.30) adds just-cause eviction protection for parcels with three or more units.",
                      "A rent increase above 7% can be treated as a rent-based termination that entitles the tenant to relocation assistance.",
                      "Tenants must request relocation within 14 days (month-to-month) or 30 days (one-year lease) of the notice.",
                      "The program also provides a right-to-lease offer and protection against intentional disrepair.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "AB 1482-exempt units require a written notice of exemption; without it, the protections generally still apply.",
];

const redFlags = [
                      "An AB 1482 increase above 5% plus CPI (never above 10%) where the unit is covered.",
                      "A rent increase above 7% on a covered parcel with no offer of relocation assistance.",
                      "A refusal to offer a one-year lease where the Rental Rights Program requires it.",
                      "A just-cause eviction notice with no stated recognized reason on a covered unit.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A claimed AB 1482 exemption with no written exemption notice ever provided.",
];

const resources = [
  { name: "City of Glendale Housing Division / Rental Rights Program", desc: "Administers the Rental Rights Program (just cause, right to lease, relocation). Information at glendaleca.gov." },
  { name: "Glendale Tenant / Rental Rights help line", desc: "City-supported counseling on just cause, the right to lease, and the 7% relocation trigger (glendalerentalrights.com)." },
  { name: "Legal Aid Foundation of Los Angeles (LAFLA)", desc: "Free legal help for low-income Glendale-area tenants facing eviction and rent disputes." },
  { name: "Housing Rights Center", desc: "Free fair-housing and landlord-tenant counseling for the LA area." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Los Angeles County." },
];

export default function GlendalePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Glendale", href: "https://leaseplain.com/united-states/california/glendale" },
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
                <Link href="/united-states/california" className="hover:underline">California</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Glendale</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Glendale, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Glendale Tenant Rights: AB 1482, Just Cause &amp; Relocation
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Glendale has no local rent cap, so California's AB 1482 limits increases. But the city's Rental Rights Program adds just-cause eviction, a right to lease, and relocation payments when a rent increase tops 7%.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/glendale" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Glendale Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No local rent cap</strong> — California's <strong>AB 1482</strong> limits most increases to <strong>5% + CPI, up to 10%</strong>.",
                  "Glendale's <strong>Rental Rights Program</strong> (Municipal Code 9.30) adds just cause, a right to lease, and relocation rules.",
                  "A rent increase above <strong>7%</strong> can entitle the tenant to <strong>relocation assistance</strong> (a rent-based termination trigger).",
                  "The local program applies to parcels with <strong>three or more</strong> rental units.",
                  "Tenants must request relocation within <strong>14 days</strong> (month-to-month) or <strong>30 days</strong> (lease) of the notice.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_glendale_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">AB 1482 &amp; Glendale's Rental Rights Program</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Glendale has not adopted local rent control, so the statewide <strong>AB 1482 Tenant Protection Act</strong> is the main limit on rent increases: most covered units are capped at <strong>5% plus regional CPI, never above 10%</strong>, with just cause required after 12 months. On top of that, Glendale's <strong>Rental Rights Program</strong> (Glendale Municipal Code Chapter 9.30) adds local just-cause eviction, a right to a one-year lease offer, and relocation rules. The local program applies to parcels with <strong>three or more rental units</strong>.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Glendale's signature protection is its <strong>7% relocation trigger</strong>: when a landlord raises the rent above 7%, the tenant can treat it as a rent-based termination and claim <strong>relocation assistance</strong> instead of paying the increase. Tenants generally must request relocation within <strong>14 days</strong> for a month-to-month tenancy or <strong>30 days</strong> for a one-year lease. Single-family homes, duplexes, townhomes, condos, and ADUs are generally exempt from the local program, though AB 1482 may still apply.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Glendale Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">The 7% Relocation Trigger in Glendale</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Glendale does not cap rent, but its Rental Rights Program gives tenants a powerful tool: if a landlord raises the rent above 7% on a covered unit (a parcel with three or more units), the tenant can treat it as a rent-based termination and claim relocation assistance instead of paying the increase. You generally have to request relocation within 14 days (month-to-month) or 30 days (one-year lease) of the notice, so act fast. Single-family homes, duplexes, condos, and ADUs are generally exempt from the local program, though AB 1482 may still cap their increases. Confirm current amounts with the city's Housing Division.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Glendale Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Glendale Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_california_glendale_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Glendale lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Glendale rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "California Tenant Rights", href: "/united-states/california" },
                      { label: "Los Angeles Tenant Rights", href: "/united-states/california/los-angeles" },
                      { label: "Rent Control by State", href: "/united-states/rent-control-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Glendale?</h2>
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
                <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="U.S. state and local landlord-tenant law" />
        </div>
      </main>
        <Footer />
      </div>
    </>
  );
}
