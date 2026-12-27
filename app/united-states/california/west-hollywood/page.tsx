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
  title: "West Hollywood Tenant Rights & Lease Review | Rent Stabilization, 2026 AGA | LeasePlain",
  description: "Your rights as a West Hollywood renter: the Rent Stabilization Ordinance, the 2026 Annual General Adjustment (75% of CPI), registration, strong just-cause eviction and relocation, and AB 1482.",
  path: "/united-states/california/west-hollywood",
});

const faqItems = [
  {
    q: "How much can rent go up in West Hollywood?",
    a: "Covered units have a yearly Annual General Adjustment tied to local inflation, under the system run by the Rent Stabilization Commission.",
  },
  {
    q: "Does West Hollywood require registration?",
    a: "Yes. Mandatory registration applies to covered units.",
  },
  {
    q: "Who can help West Hollywood tenants?",
    a: "The West Hollywood Rent Stabilization Division, the Rent Stabilization Commission, LAFLA, and Housing Rights Center.",
  },
  {
    q: "What is the deposit limit?",
    a: "Most deposits are capped at one month's rent and returned within 21 days with an itemized statement.",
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
  "West Hollywood's Rent Stabilization Commission oversees the local system.",
  "Covered units have a yearly Annual General Adjustment tied to local inflation.",
  "Registration is mandatory for covered units.",
  "Just-cause protections apply.",
  "Relocation protections apply in covered no-fault situations.",
  "Most security deposits are capped at one month's rent and returned within 21 days.",
  "Entry generally requires at least 24 hours' written notice.",
  "Self-help lockouts are prohibited.",
];

const redFlags = [
  "A West Hollywood increase above the Annual General Adjustment on a covered unit.",
  "A covered unit that is not registered.",
  "An eviction without just cause.",
  "A no-fault termination missing required relocation protections.",
  "A deposit above one month's rent.",
  "A lockout or utility shutoff.",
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
                West Hollywood's rent stabilization is run by a Rent Stabilization Commission. Covered units have a yearly Annual General Adjustment, mandatory registration, and just-cause and relocation protections.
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
                  "A <strong>Rent Stabilization Commission</strong> runs West Hollywood's system.",
                  "Covered increases follow a yearly Annual General Adjustment tied to local inflation.",
                  "Registration is <strong>mandatory</strong> for covered units.",
                  "Just-cause and relocation protections apply.",
                  "The Rent Stabilization Division is the local office.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_west_hollywood_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">West Hollywood Rent Stabilization Commission</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">West Hollywood has a long-standing rent-stabilization system run by a Rent Stabilization Commission. Covered units have a yearly Annual General Adjustment tied to local inflation.</p>
                  <p className="text-slate-700 leading-relaxed">Mandatory registration, just-cause protections, and relocation protections are part of the local system. The West Hollywood Rent Stabilization Division, LAFLA, and Housing Rights Center can help.</p>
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

                <div data-local-notes>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">West Hollywood-Specific Notes: Rent Stabilization and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    West Hollywood's Rent Stabilization Commission runs the local system. Covered units have a yearly Annual General Adjustment, mandatory registration, and just-cause and relocation protections.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The <strong>West Hollywood Rent Stabilization Division</strong> is the local office.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>LAFLA</strong> and <strong>Housing Rights Center</strong> help tenants.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="west-hollywood" />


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
