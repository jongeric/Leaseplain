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
import UsCityNearbyLinks from "@/components/UsCityNearbyLinks";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Culver City Tenant Rights & Lease Review | Rent Stabilization, 2026 Cap | LeasePlain",
  description: "Your rights as a Culver City renter: the permanent Rent Stabilization Ordinance, the 2026-27 cap (3.25%), the CPI formula with a 2% floor and 5% ceiling, registration, relocation, and AB 1482.",
  path: "/united-states/california/culver-city",
});

const faqItems = [
  {
    q: "How much can my Culver City rent go up in 2026?",
    a: "If your unit is covered by the Rent Stabilization Ordinance, the landlord may raise the rent only by the CPI-based cap, which has a 2% floor and a 5% ceiling — 3.25% for June 1, 2026 through June 30, 2027. Only one increase is allowed per 12 months, and the city does not allow banking of unused increases. Units under AB 1482 can instead rise up to 5% plus local CPI, capped at 10%.",
  },
  {
    q: "Can my landlord bank unused rent increases in Culver City?",
    a: "No. Unlike some California cities, Culver City does not allow banking. A landlord who skips an increase in one year cannot 'catch up' by applying two years' worth later. Each 12-month period allows a single increase up to that period's cap.",
  },
  {
    q: "Is my unit rent-stabilized in Culver City?",
    a: "The rent cap covers multifamily rental units with a certificate of occupancy on or before February 1, 1995. Single-family homes, townhomes, and condos are exempt from the rent cap, though the city's tenant-protections ordinance still covers many of them, and newer buildings follow AB 1482. Confirm your unit's status with the city's Rent Stabilization program.",
  },
  {
    q: "How much can my deposit be and when is it returned?",
    a: "California caps the security deposit at one month's rent (AB 12, effective July 2024), and the landlord must return it within 21 days of move-out with an itemized statement of any deductions. Deductions for ordinary wear and tear are not allowed. These statewide rules apply in Culver City on top of the local ordinance.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/culver-city",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/culver-city",
};

const protections = [
                      "Covered units may be raised only by the CPI-based cap with a 2% floor and 5% ceiling — 3.25% for June 1, 2026 through June 30, 2027.",
                      "Only one rent increase is allowed per 12-month period.",
                      "Culver City does not allow banking of unused annual increases.",
                      "Covered units must be registered with the city.",
                      "The ordinance has its own relocation requirements for certain no-fault terminations.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "The tenant-protection ordinance covers many units beyond the rent cap, including some single-family homes and condos.",
];

const redFlags = [
                      "An annual increase above the current cap (3.25% for June 2026–June 2027) on a covered unit.",
                      "More than one rent increase in a 12-month period.",
                      "A landlord trying to 'catch up' by banking unused increases — not allowed in Culver City.",
                      "A rent increase on a covered unit the landlord has not registered.",
                      "A no-fault termination missing the ordinance's relocation requirements.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
];

const resources = [
  { name: "Culver City Housing Division / Rent Stabilization", desc: "Administers the permanent Rent Stabilization and Tenant Protection ordinances, the registry, and the allowable increase. Information at culvercity.gov." },
  { name: "Legal Aid Foundation of Los Angeles (LAFLA)", desc: "Free legal help for low-income Culver City-area tenants facing eviction and rent disputes." },
  { name: "Housing Rights Center", desc: "Free fair-housing and landlord-tenant counseling for the LA area." },
  { name: "Inner City Law Center", desc: "Legal help for LA-area tenants facing eviction and substandard conditions." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Los Angeles County." },
];

export default function CulverCityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Culver City", href: "https://leaseplain.com/united-states/california/culver-city" },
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
                <Link href="/united-states/california" className="hover:underline">California</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Culver City</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Culver City, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Culver City Tenant Rights: Rent Stabilization &amp; Tenant Protections
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Culver City's permanent Rent Stabilization Ordinance caps rent increases on covered units using a CPI formula with a 2% floor and 5% ceiling, with its own registry and relocation rules. It took effect in 2020 and was updated in early 2026.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/culver-city" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Culver City Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Culver City's <strong>permanent Rent Stabilization Ordinance</strong> caps increases on covered units using a CPI formula with a <strong>2% floor and 5% ceiling</strong>.",
                  "The cap for <strong>June 1, 2026 through June 30, 2027 is 3.25%</strong>.",
                  "Only <strong>one increase</strong> is allowed per 12 months, and the city does <strong>not allow banking</strong> of unused increases.",
                  "Covered units must be <strong>registered</strong>, and the ordinance has its own <strong>relocation</strong> rules.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) with tenant protections still applying.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_culver_city_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Permanent Rent Stabilization Ordinance &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Culver City's <strong>permanent Rent Stabilization Ordinance</strong>, in effect since October 2020 and renamed with clarifying amendments in early 2026, caps rent increases on covered units. The cap is tied to the change in CPI, with a <strong>2% floor and a 5% ceiling</strong>; for <strong>June 1, 2026 through June 30, 2027 it is 3.25%</strong>. The rent cap covers multifamily rental units with a certificate of occupancy on or before February 1, 1995.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Only <strong>one increase</strong> is allowed per 12-month period, and Culver City <strong>does not allow banking</strong> of unused increases. Covered units must be <strong>registered</strong> with the city, and the ordinance has its own <strong>relocation</strong> requirements for certain no-fault terminations. Single-family homes, townhomes, and condos are exempt from the rent cap but remain covered by the city's tenant-protection rules, and newer buildings fall under California's <strong>AB 1482</strong> (5% plus local CPI, capped at 10%).
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Culver City Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Culver City Unit Rent-Stabilized?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Culver City's rent cap covers multifamily rental units with a certificate of occupancy on or before February 1, 1995. Single-family homes, townhomes, and condos are exempt from the rent cap, though the city's separate tenant-protections ordinance still covers many of them, and newer buildings follow AB 1482 instead. Because the cap is recalculated each period and the ordinance was amended in early 2026, confirm your unit's status and the current cap with the city's Rent Stabilization program (culvercity.gov).
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Culver City Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Culver City Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="culver-city" />


                <ContextCta variant="lease-check" ctaId="united_states_california_culver_city_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Culver City lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Culver City rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Culver City?</h2>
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
