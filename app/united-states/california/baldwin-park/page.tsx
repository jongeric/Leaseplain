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
  title: "Baldwin Park Tenant Rights & Lease Review | Rent Stabilization, 2026 Cap | LeasePlain",
  description: "Your rights as a Baldwin Park renter: the Rent Stabilization Ordinance (lesser of 5% or CPI, 3.7% for 2026), just-cause eviction, relocation, registration, and AB 1482 for newer units.",
  path: "/united-states/california/baldwin-park",
});

const faqItems = [
  {
    q: "How much can rent go up in Baldwin Park?",
    a: "On units covered by Baldwin Park's Rent Stabilization Ordinance, the cap is the lower of 5% or CPI, and it resets each August.",
  },
  {
    q: "Who decides Baldwin Park relocation disputes?",
    a: "Just-cause eviction and relocation protections under the ordinance are decided by a hearing officer. The City of Baldwin Park Rent Stabilization Program can explain the process.",
  },
  {
    q: "Where can Baldwin Park tenants get help?",
    a: "Housing Rights Center, the Legal Aid Foundation of Los Angeles, and Neighborhood Legal Services of LA County help tenants. California Courts Self-Help has eviction response forms.",
  },
  {
    q: "Does statewide law still matter in Baldwin Park?",
    a: "Yes. Units not covered by the local ordinance may still be covered by AB 1482, and statewide deposit and entry rules apply.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/baldwin-park",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/baldwin-park",
};

const protections = [
  "Baldwin Park's Rent Stabilization Ordinance limits covered increases to the lower of 5% or CPI.",
  "The allowable increase resets each August.",
  "Just-cause eviction protections apply to covered units.",
  "Relocation protections under the ordinance are decided by a hearing officer.",
  "The City of Baldwin Park Rent Stabilization Program is the local contact for ordinance questions.",
  "Most security deposits are capped at one month's rent statewide and returned within 21 days.",
  "Landlords generally must give at least 24 hours' written notice before entering.",
  "Lockouts and utility shutoffs are illegal self-help.",
];

const redFlags = [
  "A Baldwin Park increase above the lower of 5% or CPI on a covered unit.",
  "An increase imposed on the wrong side of the August reset.",
  "A termination without just cause on a covered unit.",
  "A relocation dispute the landlord refuses to take to the hearing officer.",
  "A deposit above one month's rent.",
  "A lockout or utility shutoff instead of a court process.",
];

const resources = [
  { name: "City of Baldwin Park Rent Stabilization Program", desc: "Administers the Rent Stabilization Ordinance, publishes the annual cap, and handles just-cause petitions. Information at baldwinpark.com." },
  { name: "Housing Rights Center", desc: "Free fair-housing and landlord-tenant counseling for Baldwin Park and LA-area tenants." },
  { name: "Legal Aid Foundation of Los Angeles (LAFLA)", desc: "Free legal help for low-income San Gabriel Valley tenants facing eviction and rent disputes." },
  { name: "Neighborhood Legal Services of LA County (NLSLA)", desc: "Free civil legal help for San Gabriel Valley tenants, including eviction defense." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Los Angeles County." },
];

export default function BaldwinParkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Baldwin Park", href: "https://leaseplain.com/united-states/california/baldwin-park" },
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
                <span>Baldwin Park</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Baldwin Park, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Baldwin Park Tenant Rights: Rent Stabilization &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Baldwin Park's Rent Stabilization Ordinance caps increases on covered units at the lower of 5% or CPI. A hearing officer decides just-cause and relocation disputes, and the cap resets each August.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/baldwin-park" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Baldwin Park Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Baldwin Park caps covered increases at the <strong>lower of 5% or CPI</strong>.",
                  "The local cap <strong>resets each August</strong>.",
                  "Just-cause and relocation disputes are decided by a <strong>hearing officer</strong>.",
                  "The City of Baldwin Park Rent Stabilization Program administers the ordinance.",
                  "Statewide deposit rules still cap most deposits at one month's rent.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_baldwin_park_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Baldwin Park's Rent Stabilization Ordinance</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Baldwin Park adopted a local Rent Stabilization Ordinance. On covered units, the allowable increase is the lower of 5% or CPI, and that cap resets each August. Just-cause eviction and relocation protections are decided by a hearing officer.</p>
                  <p className="text-slate-700 leading-relaxed">The City of Baldwin Park Rent Stabilization Program is the local office for questions about the ordinance. Housing Rights Center, LAFLA, and Neighborhood Legal Services of LA County also help tenants. Units not covered by the local ordinance may still fall under statewide AB 1482.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Baldwin Park Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Baldwin Park Unit Rent-Stabilized?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Baldwin Park's ordinance generally covers units built before January 1, 1995. Single-family homes, condos, and newer construction are usually outside the local cap — but AB 1482's statewide limit and the city's just-cause rules still apply to most of them. Because the cap is the lower of 5% or CPI and resets each August, the City of Baldwin Park's Rent Stabilization program is the place to confirm your unit's status and the current allowable increase.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Baldwin Park Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Baldwin Park Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Baldwin Park-Specific Notes: Rent Program and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Baldwin Park's Rent Stabilization Ordinance caps covered increases at the lower of 5% or CPI, with the cap resetting each August. A hearing officer decides just-cause and relocation protections.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The <strong>City of Baldwin Park Rent Stabilization Program</strong> is the local office for the ordinance.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Housing Rights Center</strong>, the <strong>Legal Aid Foundation of Los Angeles</strong>, and <strong>Neighborhood Legal Services of LA County</strong> help tenants.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="baldwin-park" />


                <ContextCta variant="lease-check" ctaId="united_states_california_baldwin_park_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Baldwin Park lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Baldwin Park rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Baldwin Park?</h2>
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
