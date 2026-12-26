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
  title: "Hayward Tenant Rights & Lease Review | Rent Stabilization, 5% Cap | LeasePlain",
  description: "Your rights as a Hayward renter: the Residential Rent Stabilization Ordinance's 5% annual cap, the 10% banking ceiling, just-cause eviction, registration, and AB 1482 for newer units.",
  path: "/united-states/california/hayward",
});

const faqItems = [
  {
    q: "How much can my Hayward rent go up in 2026?",
    a: "If your unit is covered by Hayward's Residential Rent Stabilization Ordinance, the landlord may raise the rent by no more than a flat 5% per 12-month period. Unlike most Bay Area cities, Hayward's cap is a fixed percentage, not a CPI figure. Even using banked increases and capital-improvement pass-throughs, the total cannot exceed 10% in a single year. Units under AB 1482 can instead rise up to 5% plus local CPI, capped at 10%.",
  },
  {
    q: "Why is Hayward's cap different from other Bay Area cities?",
    a: "Most Bay Area rent-control cities tie their annual increase to a share of the Consumer Price Index, so the number changes each year. Hayward instead sets a fixed 5% cap on the current rent. The 10% ceiling with banking and pass-throughs is similar to Oakland and East Palo Alto, but the base 5% figure does not move with inflation.",
  },
  {
    q: "Is my unit rent-stabilized in Hayward?",
    a: "Hayward's ordinance generally covers most older multi-unit rentals. Single-family homes, condos, and newer construction are usually outside the local cap, but AB 1482 and Hayward's just-cause eviction rules still apply to most of them. Because coverage depends on the building's age and type, confirm your unit's status with the City of Hayward Rent Stabilization Program.",
  },
  {
    q: "Can I be evicted without a reason in Hayward?",
    a: "Not from a covered unit. The RRSO requires just cause to evict and lists the allowed grounds. No-fault evictions, such as an owner move-in or withdrawal of the unit, require proper notice and relocation assistance. Self-help evictions — lockouts or utility shutoffs — are illegal, and only a court can carry out an eviction.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/hayward",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/hayward",
};

const protections = [
                      "Covered units may be raised only once per 12-month period, and the annual increase is capped at a flat 5%.",
                      "Even with banked increases and capital-improvement pass-throughs, the total cannot exceed 10% in a single year.",
                      "Just cause is required to evict a tenant from a covered unit, and the RRSO lists the allowed grounds.",
                      "No-fault evictions (owner move-in, withdrawal, substantial repairs) require proper notice and relocation assistance.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Tenants can petition the city over unlawful increases and decreased housing services.",
                      "Retaliation and self-help evictions (lockouts, utility shutoffs) are prohibited.",
];

const redFlags = [
                      "An annual increase above the flat 5% cap on a covered unit.",
                      "A total increase above 10% in one year, even counting banked increases and pass-throughs.",
                      "More than one rent increase in a 12-month period.",
                      "An eviction notice that states no just cause on a covered unit.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "Threats of lockout or utility shutoff — illegal self-help eviction.",
];

const resources = [
  { name: "City of Hayward Rent Stabilization Program", desc: "Administers the Residential Rent Stabilization Ordinance, registers units, and handles tenant petitions. Information at hayward-ca.gov." },
  { name: "ECHO Housing", desc: "Free rent-review, mediation, and fair-housing counseling for Hayward and Alameda County tenants." },
  { name: "Centro Legal de la Raza", desc: "Free legal help for low-income East Bay tenants facing eviction and rent disputes." },
  { name: "Bay Area Legal Aid", desc: "Free civil legal services for low-income tenants, including illegal-eviction and conditions cases." },
  { name: "Eviction Defense Center (East Bay)", desc: "Representation for East Bay tenants served with eviction papers." },
];

export default function HaywardPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Hayward", href: "https://leaseplain.com/united-states/california/hayward" },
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
                <span>Hayward</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Hayward, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Hayward Tenant Rights: Rent Stabilization &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Hayward's Residential Rent Stabilization Ordinance caps rent increases on covered units at a flat 5% a year — not a CPI figure — with just-cause eviction protection. Banked increases can raise the ceiling, but never above 10% in a year.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/hayward" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Hayward Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Hayward's <strong>Residential Rent Stabilization Ordinance (RRSO)</strong> caps annual increases on covered units at a flat <strong>5%</strong>.",
                  "Unlike most Bay Area cities, the cap is a <strong>fixed 5%</strong>, not a CPI-based figure.",
                  "With banked increases, the total <strong>cannot exceed 10%</strong> in any single year.",
                  "<strong>Just cause</strong> is required to evict a tenant from a covered unit.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) while keeping just-cause protection.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_hayward_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Residential Rent Stabilization Ordinance &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Hayward's <strong>Residential Rent Stabilization Ordinance (RRSO)</strong>, in Hayward Municipal Code Chapter 12, caps annual rent increases on covered units at a flat <strong>5%</strong>. Hayward is unusual among Bay Area cities: its allowable increase is a fixed percentage of the current rent rather than a figure tied to the Consumer Price Index. A landlord may take only one increase per 12-month period, with proper written notice.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Unused increases can be banked and carried forward, and capital-improvement pass-throughs are allowed, but the <strong>combined total cannot exceed 10%</strong> of the tenant's current rent in any single year. Newer construction and units exempt under the state Costa-Hawkins Act fall instead under California's <strong>AB 1482</strong> (5% plus local CPI, capped at 10%), while Hayward's just-cause eviction rules still protect most covered tenants.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Hayward Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Hayward Unit Rent-Stabilized?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Hayward's RRSO generally covers most older multi-unit rentals, while single-family homes, condos, and newer construction are usually outside the local cap — though AB 1482's statewide limit and Hayward's just-cause rules still apply to most of them. Because coverage turns on the building's age and type, the City of Hayward's Rent Stabilization Program is the place to confirm your unit's status before relying on the 5% cap.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Hayward Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Hayward Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_california_hayward_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Hayward lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Hayward rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Oakland Tenant Rights", href: "/united-states/california/oakland" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Hayward?</h2>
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
