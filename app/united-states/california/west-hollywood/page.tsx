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
  title: "West Hollywood Tenant Rights & Lease Review | Rent Stabilization, 2026 AGA | LeasePlain",
  description: "Your rights as a West Hollywood renter: the Rent Stabilization Ordinance, the 2026 Annual General Adjustment (75% of CPI), registration, strong just-cause eviction and relocation, and AB 1482.",
  path: "/united-states/california/west-hollywood",
});

const faqItems = [
  {
    q: "How much can my West Hollywood rent go up in 2026?",
    a: "If your unit is covered by the Rent Stabilization Ordinance, the landlord may raise the rent only by the Annual General Adjustment, set at 75% of the change in the local CPI — reported at about 2.75% for September 1, 2026 through August 31, 2027 (confirm the exact figure with the city's Rent Stabilization Division). Units under AB 1482 can instead rise up to 5% plus local CPI, capped at 10%.",
  },
  {
    q: "Is my unit rent-stabilized in West Hollywood?",
    a: "West Hollywood's ordinance generally covers most multi-unit buildings built before July 1979. Newer construction and single-family homes exempt under the state Costa-Hawkins Act are usually outside the local cap, but AB 1482 and the city's just-cause rules still apply to most of them. The Rent Stabilization Division can confirm your unit's status.",
  },
  {
    q: "Do I get relocation money if I'm evicted for no fault?",
    a: "Often yes. West Hollywood's ordinance provides significant relocation protections for no-fault evictions, such as an owner move-in, withdrawal of the unit, or demolition. The amount and conditions are set by the ordinance and depend on the circumstances, so check with the Rent Stabilization Division when you receive a no-fault notice.",
  },
  {
    q: "Can I be evicted without a reason in West Hollywood?",
    a: "Not from a covered unit. The ordinance requires just cause to evict and lists the allowed grounds. No-fault evictions require proper notice and relocation payments. Self-help evictions — lockouts or utility shutoffs — are illegal, and only a court can carry out an eviction. An eviction notice stating no just cause on a covered unit is defective.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/west-hollywood",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/west-hollywood",
};

const protections = [
                      "Covered units may be raised only once a year by the Annual General Adjustment, set at 75% of local CPI (about 2.75% for 2026–27), with proper written notice.",
                      "Covered units must be registered with the Rent Stabilization Division.",
                      "Just cause is required to evict a covered tenant, and the ordinance lists the allowed grounds.",
                      "No-fault evictions (owner move-in, withdrawal, demolition) require proper notice and significant relocation payments.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Tenants can petition the Rent Stabilization Commission over unlawful increases and decreased housing services.",
                      "Retaliation and self-help evictions (lockouts, utility shutoffs) are prohibited.",
];

const redFlags = [
                      "An annual increase above the AGA (about 2.75% for 2026–27) on a covered unit.",
                      "A rent increase on a covered unit the landlord has not registered.",
                      "An eviction notice that states no just cause on a covered unit.",
                      "A no-fault eviction missing the required notice or relocation payment.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "Threats of lockout or utility shutoff — illegal self-help eviction.",
];

const resources = [
  { name: "West Hollywood Rent Stabilization Division", desc: "Administers the Rent Stabilization Ordinance, sets the Annual General Adjustment, registers units, and handles petitions. Information at weho.org." },
  { name: "West Hollywood Rent Stabilization Commission", desc: "Sets the AGA and hears policy and petition matters for covered units." },
  { name: "Legal Aid Foundation of Los Angeles (LAFLA)", desc: "Free legal help for low-income West Hollywood-area tenants facing eviction and rent disputes." },
  { name: "Housing Rights Center", desc: "Free fair-housing and landlord-tenant counseling for the LA area." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Los Angeles County." },
];

export default function WestHollywoodPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "West Hollywood", href: "https://leaseplain.com/united-states/california/west-hollywood" },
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
                <span>West Hollywood</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                West Hollywood, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                West Hollywood Tenant Rights: Rent Stabilization &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                West Hollywood has one of California's strongest and oldest rent-stabilization systems, run by a Rent Stabilization Commission. Covered units have a yearly Annual General Adjustment tied to local inflation, mandatory registration, and strong just-cause and relocation protections.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/west-hollywood" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My West Hollywood Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "West Hollywood's <strong>Rent Stabilization Ordinance</strong> caps increases on covered units through a yearly <strong>Annual General Adjustment (AGA)</strong>.",
                  "The AGA is set at <strong>75% of the local CPI</strong>; the 2026–27 figure is reported at about <strong>2.75%</strong>, effective September 1, 2026 (confirm with the city).",
                  "Covered units must be <strong>registered</strong>, and <strong>just cause</strong> is required to evict.",
                  "No-fault evictions trigger strong <strong>relocation</strong> protections under the ordinance.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) while keeping just-cause protection.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_west_hollywood_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Rent Stabilization Ordinance &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    West Hollywood's <strong>Rent Stabilization Ordinance</strong>, enforced by a Rent Stabilization Commission, is one of California's oldest and strongest. Covered units — generally most multi-unit buildings built before July 1979 — can be raised only once a year by the <strong>Annual General Adjustment (AGA)</strong>, set at <strong>75% of the change in the local Consumer Price Index</strong>. The Commission sets the AGA on or before June 30 each year; the figure for <strong>September 1, 2026 is reported at about 2.75%</strong> (confirm the exact number with the city's Rent Stabilization Division).
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Covered units must be <strong>registered</strong>, and the city has strong <strong>just-cause eviction</strong> rules with significant <strong>relocation</strong> protections for no-fault moves. Newer construction and units exempt under the state Costa-Hawkins Act fall instead under California's <strong>AB 1482</strong> (5% plus local CPI, capped at 10%), while West Hollywood's just-cause rules still protect most tenants.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">West Hollywood Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My West Hollywood Unit Rent-Stabilized?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    West Hollywood's ordinance generally covers most multi-unit buildings built before July 1979. Newer construction and single-family homes exempt under the state Costa-Hawkins Act are usually outside the local cap — but AB 1482's statewide limit and the city's just-cause rules still apply to most of them. Because the AGA is republished each year and coverage turns on the building's age, the city's Rent Stabilization Division is the place to confirm your unit's status and the current AGA.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">West Hollywood Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for West Hollywood Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_california_west_hollywood_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your West Hollywood lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local West Hollywood rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in West Hollywood?</h2>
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
