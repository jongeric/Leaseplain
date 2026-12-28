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
  title: "Berkeley Tenant Rights & Lease Review | Rent Stabilization Board, AGA | LeasePlain",
  description: "Your rights as a Berkeley renter: the Rent Stabilization Board, the 2026 Annual General Adjustment (1.0%), unit registration, just-cause eviction, deposit interest, and AB 1482 for newer units.",
  path: "/united-states/california/berkeley",
});

const faqItems = [
  {
    q: "How much can my Berkeley rent go up in 2026?",
    a: "If your unit is covered by the Rent Stabilization Ordinance, the landlord may raise the rent only by the 2026 Annual General Adjustment of 1.0% — calculated as 65% of the change in the regional CPI — once per year, with proper written notice, for tenancies that began before January 1, 2025. Units under AB 1482 instead can rise up to 5% plus local CPI, capped at 10%.",
  },
  {
    q: "Does my landlord have to register my unit?",
    a: "For covered units, yes. Berkeley landlords must register rental units with the Rent Stabilization Board and keep registration current, and an unregistered unit generally cannot lawfully take a rent increase. You can check a unit's registration status and registered rent ceiling with the Rent Board.",
  },
  {
    q: "Do I get interest on my security deposit?",
    a: "Yes. Berkeley requires landlords to pay tenants annual interest on security deposits. The deposit itself is capped at one month's rent under California law (AB 12, effective July 2024) and must be returned within 21 days of move-out with an itemized statement of any deductions. Deductions for ordinary wear and tear are not allowed.",
  },
  {
    q: "Can I be evicted without a reason in Berkeley?",
    a: "Not from a covered unit. Berkeley's ordinance requires good cause for eviction, and lists the allowed grounds — such as non-payment, breach, owner move-in, or Ellis Act withdrawal. No-fault evictions require proper notice and, where applicable, relocation payments. An eviction notice stating no good cause on a covered unit is defective.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/berkeley",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/berkeley",
};

const protections = [
                      "Covered units may be raised only once a year by the Annual General Adjustment — 1.0% for 2026 — with proper written notice; a larger increase on a covered unit can be challenged at the Rent Board.",
                      "Landlords must register covered units and keep registration current; an unregistered unit generally cannot take a rent increase.",
                      "Good cause is required to evict a tenant from a covered unit, and the ordinance lists the allowed grounds.",
                      "Landlords must pay tenants annual interest on security deposits under Berkeley's ordinance.",
                      "No-fault evictions (owner move-in, Ellis Act withdrawal) require proper notice and, where applicable, relocation payments.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024) and must be returned within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Tenants can file petitions with the Rent Board over unlawful increases, failure to register, and decreased housing services.",
];

const redFlags = [
                      "An annual increase above the AGA (1.0% for 2026) on a covered unit, with no Rent Board authorization.",
                      "A rent increase on a unit the landlord has not registered with the Rent Stabilization Board.",
                      "An eviction notice that states no good cause on a covered unit — such notices are defective.",
                      "A deposit above one month's rent, or a lease that lets the landlord keep the annual deposit interest Berkeley requires be paid to you.",
                      "A no-fault eviction (owner move-in, Ellis Act) missing the required notice or relocation payment.",
                      "A waiver of the implied warranty of habitability or of Rent Board petition rights — unenforceable.",
];

const resources = [
  { name: "Berkeley Rent Stabilization Board", desc: "Enforces the Rent Stabilization Ordinance, sets the Annual General Adjustment, registers units, and hears tenant petitions. Information at rentboard.berkeleyca.gov." },
  { name: "East Bay Community Law Center (EBCLC)", desc: "Free legal help for low-income Berkeley and East Bay tenants facing eviction, habitability, and rent disputes." },
  { name: "Eviction Defense Center / East Bay tenant clinics", desc: "Representation and advice for East Bay tenants served with eviction papers." },
  { name: "Bay Area Legal Aid", desc: "Free civil legal services for low-income tenants, including illegal-eviction and conditions cases." },
  { name: "Berkeley Rent Board Housing Counselors", desc: "Free counseling on registration, allowable increases, deposits, and the petition process." },
];

export default function BerkeleyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Berkeley", href: "https://leaseplain.com/united-states/california/berkeley" },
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
                <span>Berkeley</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Berkeley, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Berkeley Tenant Rights: Rent Control, the AGA &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Berkeley has one of California's strongest rent-control systems, run by an elected Rent Stabilization Board. Covered units can be raised only by the yearly Annual General Adjustment, every eviction needs just cause, and landlords must register units and pay deposit interest.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/berkeley" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Berkeley Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Berkeley's <strong>Rent Stabilization Board</strong> caps increases on most older units through the <strong>Annual General Adjustment (AGA)</strong>.",
                  "The <strong>2026 AGA is 1.0%</strong> (65% of the regional CPI change), effective January 1, 2026 with proper written notice.",
                  "Landlords must <strong>register covered units</strong> and pay registration fees before taking a rent increase.",
                  "<strong>Just cause</strong> is required for eviction of covered units, and deposit interest must be paid yearly.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) while keeping Berkeley's just-cause protection.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_berkeley_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Rent Stabilization Ordinance &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Berkeley's <strong>Rent Stabilization and Eviction for Good Cause Ordinance</strong>, enforced by an elected Rent Stabilization Board, covers most older rental units in the city. Covered units can be raised only once a year by the <strong>Annual General Adjustment (AGA)</strong> — <strong>1.0% for 2026</strong>, calculated as 65% of the change in the San Francisco–Oakland–San Jose CPI. The increase takes effect January 1 with proper written notice (30 days for increases of 10% or less), and applies to tenancies that began before January 1, 2025.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Landlords must <strong>register covered units</strong> with the Rent Board and keep registration current before they can lawfully raise the rent. Newer construction and units exempt under the state Costa-Hawkins Act fall instead under California's <strong>AB 1482</strong>, which caps increases at 5% plus local CPI (never above 10%) and requires just cause after 12 months. Either way, Berkeley's <strong>good-cause eviction</strong> rules and its requirement to pay annual interest on security deposits protect most tenants in the city.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Berkeley Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Berkeley Unit Rent-Controlled?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Most older Berkeley rentals are covered by the Rent Stabilization Ordinance. New construction and single-family homes or condos exempt under the state Costa-Hawkins Act are usually outside the local rent cap — but AB 1482's statewide limit and Berkeley's good-cause eviction rules still apply to most of them. The Rent Stabilization Board (rentboard.berkeleyca.gov) can confirm your unit's status, the current registered rent ceiling, and the AGA for the year.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Berkeley Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Berkeley Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="berkeley" />


                <ContextCta variant="lease-check" ctaId="united_states_california_berkeley_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Berkeley lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Berkeley rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Berkeley?</h2>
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
