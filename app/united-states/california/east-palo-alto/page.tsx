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
  title: "East Palo Alto Tenant Rights & Lease Review | Rent Stabilization, 2026 AGA | LeasePlain",
  description: "Your rights as an East Palo Alto renter: the Rent Stabilization and Just Cause for Eviction Ordinance, the 2026-27 Annual General Adjustment (2.0%), the 10% ceiling, banking, and AB 1482.",
  path: "/united-states/california/east-palo-alto",
});

const faqItems = [
  {
    q: "How much can rent go up in East Palo Alto?",
    a: "Covered units have a low yearly Annual General Adjustment and a hard 10% ceiling, administered by the elected Rent Stabilization Board.",
  },
  {
    q: "Does East Palo Alto require just cause?",
    a: "Yes. Covered units have just-cause eviction protection.",
  },
  {
    q: "Who can help East Palo Alto tenants?",
    a: "The Rent Stabilization Board, Community Legal Services in East Palo Alto, Bay Area Legal Aid, and Project Sentinel.",
  },
  {
    q: "What is the deposit limit?",
    a: "Most deposits are capped at one month's rent and returned within 21 days with an itemized statement.",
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
  "East Palo Alto's elected Rent Stabilization Board administers local rent control.",
  "Covered units are limited to a low yearly Annual General Adjustment.",
  "A hard 10% ceiling applies.",
  "Just-cause eviction protection applies to covered units.",
  "Rent Stabilization Program counselors can help tenants.",
  "Most security deposits are capped at one month's rent and returned within 21 days.",
  "Landlords generally must give at least 24 hours' written notice before entering.",
  "Self-help lockouts are prohibited.",
];

const redFlags = [
  "An East Palo Alto increase above the Annual General Adjustment on a covered unit.",
  "An increase above the hard 10% ceiling.",
  "An eviction without just cause.",
  "A deposit above one month's rent.",
  "A deposit withheld past 21 days without an itemized statement.",
  "A lockout or utility shutoff instead of court.",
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
                East Palo Alto's elected Rent Stabilization Board runs one of the Peninsula's stronger rent-control systems. Covered units have a low yearly Annual General Adjustment, a hard 10% ceiling, and just-cause eviction protection.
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
                  "An elected <strong>Rent Stabilization Board</strong> runs East Palo Alto's program.",
                  "Covered units have a low yearly <strong>Annual General Adjustment</strong>.",
                  "There is a hard <strong>10% ceiling</strong>.",
                  "Just-cause eviction protection applies.",
                  "CLSEPA is a local legal-aid source.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_east_palo_alto_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">East Palo Alto Rent Stabilization Board</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">East Palo Alto has a local rent-control system run by an elected Rent Stabilization Board. Covered units have a low yearly Annual General Adjustment and a hard 10% ceiling.</p>
                  <p className="text-slate-700 leading-relaxed">Just-cause eviction protection applies to covered units. Community Legal Services in East Palo Alto, Bay Area Legal Aid, Project Sentinel, and Rent Stabilization Program counselors can help.</p>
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

                <div data-local-notes>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">East Palo Alto-Specific Notes: Rent Board and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    East Palo Alto's elected Rent Stabilization Board runs the local program. Covered units have a low yearly Annual General Adjustment, a hard 10% ceiling, and just-cause eviction protection.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Community Legal Services in East Palo Alto (CLSEPA)</strong> provides legal help to tenants.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Project Sentinel</strong> and <strong>Bay Area Legal Aid</strong> also assist renters.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="east-palo-alto" />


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
