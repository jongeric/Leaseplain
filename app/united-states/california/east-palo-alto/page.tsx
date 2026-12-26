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
  title: "East Palo Alto Tenant Rights & Lease Review | Rent Stabilization, 2026 AGA | LeasePlain",
  description: "Your rights as an East Palo Alto renter: the Rent Stabilization and Just Cause for Eviction Ordinance, the 2026-27 Annual General Adjustment (2.0%), the 10% ceiling, banking, and AB 1482.",
  path: "/united-states/california/east-palo-alto",
});

const faqItems = [
  {
    q: "How much can my East Palo Alto rent go up in 2026?",
    a: "If your unit is covered, the landlord may raise the rent only by the Annual General Adjustment of 2.0% for July 1, 2026 through June 30, 2027, once per 12-month period. No increase in any 12-month period may exceed the 10% ceiling, even if the landlord is applying banked adjustments. Units under AB 1482 can instead rise up to 5% plus local CPI, capped at 10%.",
  },
  {
    q: "What are banked rent increases in East Palo Alto?",
    a: "If a landlord does not take the full Annual General Adjustment in a year, the unused amount can be banked. East Palo Alto lets landlords carry forward up to three unused AGAs and apply them later — but any increase in a 12-month period, banked amounts included, still cannot exceed the 10% ceiling.",
  },
  {
    q: "Is my unit rent-controlled in East Palo Alto?",
    a: "The ordinance generally covers units that received a certificate of occupancy before January 1, 1988. Newer buildings and single-family homes or condos exempt under Costa-Hawkins are usually outside the local cap, but AB 1482 and the city's just-cause rules still apply to most of them. The Rent Stabilization Board can confirm your unit's status.",
  },
  {
    q: "Can I be evicted without a reason in East Palo Alto?",
    a: "Not from a covered unit. The ordinance requires just cause to evict and lists the allowed grounds. No-fault evictions, such as an owner move-in or withdrawal of the unit, require proper notice and relocation assistance. An eviction notice stating no just cause on a covered unit is defective, and you can raise it with the Rent Stabilization Board.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/east-palo-alto",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/east-palo-alto",
};

const protections = [
                      "Covered units may be raised only by the Annual General Adjustment — 2.0% for July 1, 2026 through June 30, 2027 — once per 12-month period.",
                      "No increase in any 12-month period may exceed the 10% ceiling, even using banked adjustments.",
                      "Landlords can bank up to three unused AGAs and apply them later, subject to the 10% ceiling.",
                      "Just cause is required to evict a tenant from a covered unit, and the ordinance lists the allowed grounds.",
                      "No-fault evictions (owner move-in, withdrawal, demolition) require proper notice and relocation assistance.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Tenants can petition the Rent Stabilization Board over unlawful increases and decreased housing services.",
];

const redFlags = [
                      "An annual increase above the AGA (2.0% for 2026–27) on a covered unit, with no Board authorization.",
                      "A total increase above the 10% ceiling in any 12-month period, even counting banked adjustments.",
                      "More than one rent increase in a 12-month period.",
                      "An eviction notice that states no just cause on a covered unit.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A no-fault eviction missing required notice or relocation assistance.",
];

const resources = [
  { name: "East Palo Alto Rent Stabilization Board", desc: "Administers the Rent Stabilization and Just Cause ordinance, sets the Annual General Adjustment, and hears petitions. Information at ci.east-palo-alto.ca.us." },
  { name: "Community Legal Services in East Palo Alto (CLSEPA)", desc: "Free legal help for East Palo Alto tenants facing eviction and rent disputes." },
  { name: "Bay Area Legal Aid", desc: "Free civil legal services for low-income Peninsula tenants, including illegal-eviction and conditions cases." },
  { name: "Project Sentinel", desc: "Rent-stabilization counseling and dispute resolution for San Mateo County tenants." },
  { name: "Rent Stabilization Program Counselors", desc: "Free counseling on allowable increases, banking, and the petition process." },
];

export default function EastPaloAltoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "East Palo Alto", href: "https://leaseplain.com/united-states/california/east-palo-alto" },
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
                <span>East Palo Alto</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                East Palo Alto, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                East Palo Alto Tenant Rights: Rent Stabilization &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                East Palo Alto has one of the Peninsula's strongest rent-control systems, run by an elected Rent Stabilization Board. Covered units have a low yearly Annual General Adjustment, a hard 10% ceiling, and just-cause eviction protection.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/east-palo-alto" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My East Palo Alto Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "East Palo Alto's <strong>Rent Stabilization Board</strong> caps increases on covered units through a yearly <strong>Annual General Adjustment (AGA)</strong>.",
                  "The <strong>2026–27 AGA is 2.0%</strong>, effective July 1, 2026 through June 30, 2027.",
                  "No increase in any 12-month period may exceed a <strong>10% ceiling</strong>.",
                  "Landlords can bank up to <strong>three</strong> unused AGAs and apply them later, subject to the 10% ceiling.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) while keeping just-cause protection.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_east_palo_alto_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Rent Stabilization &amp; Just Cause Ordinance</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    East Palo Alto's <strong>Rent Stabilization and Just Cause for Eviction Ordinance</strong>, enforced by an elected Rent Stabilization Board, caps rent increases on covered units. The Board sets a yearly <strong>Annual General Adjustment (AGA)</strong>: for <strong>July 1, 2026 through June 30, 2027 it is 2.0%</strong> (following 2.2% the prior year). The ordinance generally covers units that received a certificate of occupancy before January 1, 1988.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    No rent increase in any 12-month period may exceed a hard <strong>10% ceiling</strong>, and landlords can bank up to <strong>three</strong> unused AGAs to apply later, still subject to that ceiling. Newer units and those exempt under the state Costa-Hawkins Act fall instead under California's <strong>AB 1482</strong> (5% plus local CPI, capped at 10%), while East Palo Alto's just-cause eviction rules still protect most tenants.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">East Palo Alto Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My East Palo Alto Unit Rent-Controlled?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    East Palo Alto's ordinance generally covers units that received a certificate of occupancy before January 1, 1988. Newer construction, and single-family homes or condos exempt under the state Costa-Hawkins Act, are usually outside the local cap — but AB 1482's statewide limit and the city's just-cause rules still apply to most of them. The Rent Stabilization Board (ci.east-palo-alto.ca.us) can confirm your unit's status, the registered rent, and the current AGA.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">East Palo Alto Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for East Palo Alto Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_california_east_palo_alto_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your East Palo Alto lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local East Palo Alto rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "San Jose Tenant Rights", href: "/united-states/california/san-jose" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in East Palo Alto?</h2>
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
