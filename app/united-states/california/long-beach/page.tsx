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
  title: "Long Beach Tenant Rights & Lease Review | AB 1482, Just Cause & Relocation | LeasePlain",
  description: "Your rights as a Long Beach renter: California's AB 1482 rent cap, the city's just-cause ordinance (Chapter 8.99), no-fault relocation of the greater of $4,500 or two months' rent, and where to get help.",
  path: "/united-states/california/long-beach",
});

const faqItems = [
  {
    q: "Is there rent control in Long Beach?",
    a: "Long Beach has no local rent cap, so AB 1482 limits increases. The city's just-cause ordinance adds relocation payments for no-fault moves that go beyond state law.",
  },
  {
    q: "Does Long Beach require relocation for a no-fault move?",
    a: "The city's just-cause ordinance adds relocation payments for no-fault moves that go beyond state law.",
  },
  {
    q: "Who can help Long Beach tenants?",
    a: "Legal Aid Foundation of Los Angeles, Long Beach Development Services — Housing, Housing Long Beach, and the Fair Housing Foundation.",
  },
  {
    q: "What is the deposit limit?",
    a: "Most deposits are capped at one month's rent and returned within 21 days with an itemized statement.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/long-beach",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/long-beach",
};

const protections = [
  "Long Beach has no local rent cap, so AB 1482 limits most covered increases.",
  "The city's just-cause ordinance adds local protection against no-cause eviction.",
  "Relocation payments for no-fault moves can go beyond state law.",
  "Long Beach Development Services — Housing is a city contact.",
  "Most security deposits are capped at one month's rent and returned within 21 days.",
  "Entry generally requires at least 24 hours' written notice.",
  "Just cause under state law generally applies after 12 months on a covered AB 1482 unit.",
  "Self-help lockouts are prohibited.",
];

const redFlags = [
  "A Long Beach increase above the AB 1482 cap on a covered unit.",
  "An eviction without just cause where the city ordinance requires it.",
  "A no-fault move that omits relocation required by the city ordinance.",
  "A deposit above one month's rent.",
  "A deposit not returned within 21 days with an itemized statement.",
  "A lockout or utility shutoff.",
];

const resources = [
  { name: "Legal Aid Foundation of Los Angeles (LAFLA)", desc: "Free legal help for low-income Long Beach and LA-area tenants facing eviction and rent disputes." },
  { name: "Long Beach Development Services — Housing", desc: "City housing programs and tenant information, including just-cause and relocation rules." },
  { name: "Housing Long Beach", desc: "Tenant organizing and know-your-rights advocacy for Long Beach renters." },
  { name: "Fair Housing Foundation", desc: "Fair-housing counseling and discrimination-complaint help serving Long Beach." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Los Angeles County." },
];

export default function LongBeachPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Long Beach", href: "https://leaseplain.com/united-states/california/long-beach" },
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
                <span>Long Beach</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Long Beach, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Long Beach Tenant Rights: AB 1482, Just Cause &amp; Relocation
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Long Beach has no local rent cap, so AB 1482 limits increases. The city's own just-cause ordinance adds relocation payments for no-fault moves that go beyond state law.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/long-beach" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Long Beach Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Long Beach has <strong>no local rent cap</strong>; AB 1482 limits increases.",
                  "The city's <strong>just-cause ordinance</strong> adds local eviction protection.",
                  "Relocation payments for no-fault moves can go <strong>beyond state law</strong>.",
                  "Housing Long Beach is a local tenant resource.",
                  "Long Beach Development Services — Housing is a city contact.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_long_beach_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Long Beach Just-Cause Ordinance</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Long Beach has no local rent cap, so California's statewide AB 1482 limits increases. The city does have its own just-cause ordinance.</p>
                  <p className="text-slate-700 leading-relaxed">That ordinance adds relocation payments for no-fault moves that go beyond state law. Long Beach Development Services — Housing, Housing Long Beach, LAFLA, and the Fair Housing Foundation can help.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Long Beach Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Am I Covered by AB 1482 in Long Beach?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    AB 1482 generally covers rentals that are at least 15 years old. Single-family homes and condos owned by individuals (not corporations or REITs) are often exempt, but only if the landlord gave you the required written exemption notice — without it, the cap and just-cause rules generally still apply. New construction within the last 15 years and owner-occupied duplexes are typically exempt. If you're unsure, check your lease for an AB 1482 exemption notice and contact a Long Beach tenant resource.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Long Beach Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Long Beach Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Long Beach-Specific Notes: Just Cause and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Long Beach has no local rent cap, so AB 1482 limits increases. The city's own just-cause ordinance adds relocation payments for no-fault moves that go beyond state law.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Long Beach Development Services — Housing</strong> and <strong>Housing Long Beach</strong> are local resources.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>LAFLA</strong> and the <strong>Fair Housing Foundation</strong> also help tenants.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="long-beach" />


                <ContextCta variant="lease-check" ctaId="united_states_california_long_beach_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Long Beach lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Long Beach rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Long Beach?</h2>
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
