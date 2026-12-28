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
  title: "Pasadena Tenant Rights & Lease Review | Measure H Rent Control, 2026 AGA | LeasePlain",
  description: "Your rights as a Pasadena renter: Measure H (the Fair and Equitable Housing Charter Amendment), the Rental Housing Board, the 2026 Annual General Adjustment, registration, just cause, and AB 1482.",
  path: "/united-states/california/pasadena",
});

const faqItems = [
  {
    q: "What is Pasadena Measure H?",
    a: "Measure H is Pasadena's voter-approved rent-control law. It gives covered units rent control, a registry, and just-cause eviction, run by an elected Rental Housing Board.",
  },
  {
    q: "How much can rent go up in Pasadena?",
    a: "On covered units, increases are limited to a yearly Annual General Adjustment tied to local inflation.",
  },
  {
    q: "Who can help Pasadena tenants?",
    a: "The Pasadena Rental Housing Board, Housing Rights Center, LAFLA, and the Pasadena Tenants Union.",
  },
  {
    q: "What is the deposit limit?",
    a: "Most deposits are capped at one month's rent and returned within 21 days with an itemized statement.",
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
  "Measure H gives covered Pasadena units rent control.",
  "An elected Rental Housing Board administers the rules.",
  "Covered rentals are subject to a registry.",
  "Just-cause eviction applies to covered units.",
  "Increases are limited to a yearly Annual General Adjustment tied to local inflation.",
  "Most security deposits are capped at one month's rent and returned within 21 days.",
  "Entry generally requires at least 24 hours' written notice.",
  "Self-help lockouts are prohibited.",
];

const redFlags = [
  "A Pasadena increase above the Annual General Adjustment on a covered Measure H unit.",
  "A covered rental missing from the registry.",
  "An eviction without just cause.",
  "A deposit above one month's rent.",
  "A deposit not returned within 21 days with an itemized statement.",
  "A lockout or utility shutoff.",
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
                Pasadena's voter-approved Measure H gives covered units rent control, a registry, and just-cause eviction, run by an elected Rental Housing Board.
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
                  "Pasadena's <strong>Measure H</strong> was approved by voters.",
                  "An elected <strong>Rental Housing Board</strong> runs the program.",
                  "Covered units have a registry and just-cause eviction.",
                  "Increases follow a yearly Annual General Adjustment tied to local inflation.",
                  "The Pasadena Tenants Union is a local organizing resource.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_pasadena_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Pasadena Measure H and the Rental Housing Board</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Pasadena voters approved Measure H, which gives covered units rent control, a registry, and just-cause eviction. An elected Rental Housing Board runs the program.</p>
                  <p className="text-slate-700 leading-relaxed">Increases on covered units are limited to a yearly Annual General Adjustment tied to local inflation. The Pasadena Tenants Union, Housing Rights Center, and LAFLA can help renters.</p>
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

                <div data-local-notes>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Pasadena-Specific Notes: Measure H and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Pasadena's voter-approved Measure H gives covered units rent control, a registry, and just-cause eviction. An elected Rental Housing Board runs the program.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The <strong>Pasadena Rental Housing Board / Rent Stabilization Department</strong> is the local office.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Housing Rights Center</strong>, <strong>LAFLA</strong>, and the <strong>Pasadena Tenants Union</strong> help tenants.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="pasadena" />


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
