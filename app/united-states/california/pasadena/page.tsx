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
  title: "Pasadena Tenant Rights & Lease Review | Measure H Rent Control, 2026 AGA | LeasePlain",
  description: "Your rights as a Pasadena renter: Measure H (the Fair and Equitable Housing Charter Amendment), the Rental Housing Board, the 2026 Annual General Adjustment, registration, just cause, and AB 1482.",
  path: "/united-states/california/pasadena",
});

const faqItems = [
  {
    q: "How much can my Pasadena rent go up in 2026?",
    a: "If your unit is covered by Measure H, the landlord may raise the rent only by the Annual General Adjustment, set at 75% of the change in the local CPI — about 2.5% for October 1, 2026 through September 30, 2027 (confirm the exact figure with the Rental Housing Board). Units under AB 1482 can instead rise up to 5% plus local CPI, capped at 10%.",
  },
  {
    q: "What is Measure H?",
    a: "Measure H is Pasadena's voter-approved Fair and Equitable Housing Charter Amendment. It created an elected Rental Housing Board, caps annual rent increases on covered units, requires covered units to be registered, and requires just cause to evict. A December 2025 court decision struck some provisions, but the core rent cap, registry, and just-cause protections remain in place.",
  },
  {
    q: "Is my unit covered by Measure H?",
    a: "Measure H generally covers multi-unit residential property built on or before February 1, 1995. Single-family homes and newer buildings are usually outside the rent cap, but AB 1482 and Measure H's just-cause rules still apply to most of them. The Pasadena Rental Housing Board or Rent Stabilization Department can confirm your unit's status.",
  },
  {
    q: "Can I be evicted without a reason in Pasadena?",
    a: "Not from a covered unit. Measure H requires just cause to evict and lists the allowed grounds. No-fault evictions, such as an owner move-in or withdrawal of the unit, require proper notice and, where applicable, relocation assistance. An eviction notice stating no just cause on a covered unit is defective.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/pasadena",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/pasadena",
};

const protections = [
                      "Covered units may be raised only by the Annual General Adjustment — about 2.5% for 2026–27, set at 75% of local CPI — with proper written notice.",
                      "Covered units must be registered with the Rental Housing Board.",
                      "Just cause is required to evict a tenant from a covered unit, and Measure H lists the allowed grounds.",
                      "Landlords can petition the Board for an individual rent adjustment if the AGA does not allow a fair return.",
                      "No-fault evictions (owner move-in, withdrawal, demolition) require proper notice and, where applicable, relocation assistance.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Tenants can petition the Rental Housing Board over unlawful increases and decreased housing services.",
];

const redFlags = [
                      "An annual increase above the AGA (about 2.5% for 2026–27) on a covered unit, with no Board authorization.",
                      "A rent increase on a covered unit the landlord has not registered.",
                      "An eviction notice that states no just cause on a covered unit.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A no-fault eviction missing required notice or, where applicable, relocation assistance.",
                      "A claimed AB 1482 exemption on a newer unit with no written exemption notice.",
];

const resources = [
  { name: "Pasadena Rental Housing Board / Rent Stabilization Department", desc: "Administers Measure H, sets the Annual General Adjustment, registers units, and hears petitions. Information at cityofpasadena.net." },
  { name: "Housing Rights Center", desc: "Free fair-housing and landlord-tenant counseling for Pasadena and LA-area tenants." },
  { name: "Legal Aid Foundation of Los Angeles (LAFLA)", desc: "Free legal help for low-income Pasadena-area tenants facing eviction and rent disputes." },
  { name: "Pasadena Tenants Union", desc: "Tenant organizing and know-your-rights support under Measure H." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Los Angeles County." },
];

export default function PasadenaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Pasadena", href: "https://leaseplain.com/united-states/california/pasadena" },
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
                <span>Pasadena</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Pasadena, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Pasadena Tenant Rights: Measure H Rent Control &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Pasadena's voter-approved Measure H gives covered units rent control, a registry, and just-cause eviction, run by an elected Rental Housing Board. Increases are limited to a yearly Annual General Adjustment tied to local inflation.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/pasadena" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Pasadena Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>Measure H</strong> (the Fair and Equitable Housing Charter Amendment) caps increases on covered units and created an elected <strong>Rental Housing Board</strong>.",
                  "The annual cap is <strong>75% of the local CPI</strong>; the 2026–27 Annual General Adjustment is about <strong>2.5%</strong>, effective October 1, 2026.",
                  "Covered units must be <strong>registered</strong>, and <strong>just cause</strong> is required to evict.",
                  "Landlords can petition the Board for an <strong>individual rent adjustment</strong> if the AGA does not allow a fair return.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) while keeping just-cause protection.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_pasadena_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Measure H &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Pasadena's <strong>Measure H</strong>, the voter-approved Fair and Equitable Housing Charter Amendment, created an elected <strong>Rental Housing Board</strong> and caps rent increases on covered units at <strong>75% of the change in the local Consumer Price Index</strong> (Los Angeles–Long Beach–Anaheim region). For <strong>October 1, 2026 through September 30, 2027 the Annual General Adjustment is about 2.5%</strong> (confirm the exact figure with the Board). Measure H generally covers multi-unit residential property built on or before February 1, 1995.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Covered units must be <strong>registered</strong>, and <strong>just cause</strong> is required to evict. If the AGA does not allow a fair return, a landlord can petition the Board for an individual rent adjustment. A December 2025 court decision struck down some provisions of Measure H, but the core rent cap, the registry, and the just-cause rules remain in place. Single-family homes, condos, and newer buildings fall instead under California's <strong>AB 1482</strong> (5% plus local CPI, capped at 10%), while Pasadena's just-cause rules still protect most tenants.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Pasadena Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Pasadena Unit Covered by Measure H?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Measure H generally covers multi-unit residential property built on or before February 1, 1995. Single-family homes and newer construction are usually outside the rent cap — but AB 1482's statewide limit and Measure H's just-cause rules still apply to most of them. A December 2025 court ruling struck some provisions, but the core cap, registry, and just-cause rules stand. The Pasadena Rental Housing Board or the city's Rent Stabilization Department can confirm your unit's status and the current AGA.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Pasadena Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Pasadena Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_california_pasadena_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Pasadena lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Pasadena rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Pasadena?</h2>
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
