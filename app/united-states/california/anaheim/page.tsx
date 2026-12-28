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
  title: "Anaheim Tenant Rights & Lease Review | AB 1482 Rent Cap & Just Cause | LeasePlain",
  description: "Your rights as an Anaheim renter: California's AB 1482 rent cap (5% + CPI, max 10%), statewide just-cause eviction, the one-month deposit cap, entry rules, and Orange County legal aid.",
  path: "/united-states/california/anaheim",
});

const faqItems = [
  {
    q: "Is there rent control in Anaheim?",
    a: "Anaheim has no local rent-control ordinance. California's AB 1482 still caps most covered increases at 5% plus regional CPI, never above 10%, and generally requires just cause after 12 months.",
  },
  {
    q: "Who can help with an Anaheim eviction?",
    a: "Legal Aid Society of Orange County and the Public Law Center provide free civil legal help to income-eligible tenants. The Fair Housing Council of Orange County offers counseling, and Orange County Superior Court Self-Help has response forms.",
  },
  {
    q: "How much can an Anaheim landlord charge for a deposit?",
    a: "Most deposits are capped at one month's rent under Civil Code 1950.5, as amended by AB 12. The deposit is due back within 21 days with an itemized statement.",
  },
  {
    q: "Does Anaheim require relocation assistance?",
    a: "On a covered no-fault termination under AB 1482, the landlord generally must provide relocation assistance of one month's rent, along with proper notice.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/anaheim",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/anaheim",
};

const protections = [
  "Anaheim relies on AB 1482 rather than a city rent board. Covered annual increases are limited to 5% plus regional CPI, never above 10%.",
  "Only one increase is allowed in any 12-month period on a covered Anaheim unit.",
  "Just cause is generally required to end the tenancy after the renter has lived there 12 months.",
  "Owner move-in, substantial remodel, and withdrawal from the market are no-fault grounds that require notice and one month's rent in relocation assistance.",
  "Since July 2024, Civil Code 1950.5 (AB 12) caps most security deposits at one month's rent, due back within 21 days with an itemized statement.",
  "Entry for repairs, inspections, or showings generally requires at least 24 hours' written notice (Civil Code 1954).",
  "If a landlord claims an AB 1482 exemption but never gave the written exemption notice, the cap and just-cause rules generally still apply.",
  "Lockouts and utility shutoffs are illegal self-help. The landlord must keep the unit habitable.",
];

const redFlags = [
  "An Anaheim rent increase above the AB 1482 ceiling on a covered unit.",
  "A notice ending the tenancy after 12 months that states no just cause.",
  "A no-fault move-out demand with no relocation payment of one month's rent.",
  "An exemption claim with no written exemption notice in the lease file.",
  "A deposit larger than one month's rent, or deductions for ordinary wear.",
  "A threat to change the locks or shut off utilities instead of going to court.",
];

const resources = [
  { name: "Legal Aid Society of Orange County", desc: "Free legal help for low-income Anaheim tenants facing eviction and rent disputes." },
  { name: "Public Law Center", desc: "Free civil legal services for Orange County tenants, including eviction defense." },
  { name: "Fair Housing Council of Orange County", desc: "Fair-housing counseling and discrimination-complaint help for Anaheim renters." },
  { name: "Housing Is Key (California statewide hotline)", desc: "State tenant hotline and rental-assistance information for California renters." },
  { name: "Orange County Superior Court Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Orange County." },
];

export default function AnaheimPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Anaheim", href: "https://leaseplain.com/united-states/california/anaheim" },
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
                <span>Anaheim</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Anaheim, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Anaheim Tenant Rights: AB 1482, Just Cause &amp; Deposits
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Anaheim has no local rent-control ordinance. Orange County renters rely on California's AB 1482 cap and just-cause rules, plus the statewide one-month deposit limit.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/anaheim" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Anaheim Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Anaheim has <strong>no local rent-control ordinance</strong>; statewide AB 1482 is the main cap.",
                  "Covered increases are limited to <strong>5% + regional CPI, never above 10%</strong>, once per 12 months.",
                  "Just cause is generally required after <strong>12 months</strong> of occupancy.",
                  "Legal Aid Society of Orange County and the Public Law Center help income-eligible tenants.",
                  "Orange County Superior Court Self-Help provides unlawful-detainer forms.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_anaheim_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Anaheim Renters and Statewide AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Anaheim has not adopted a city rent-control ordinance, so the statewide Tenant Protection Act (AB 1482) is the main limit on increases. Most covered units are capped at 5% plus regional CPI, never above 10%, and a landlord may raise the rent only once in a 12-month period. Confirm the current CPI-based figure, which has been running roughly 8–9%.</p>
                  <p className="text-slate-700 leading-relaxed">After 12 months, AB 1482 generally requires just cause to end an Anaheim tenancy. A no-fault termination, such as an owner move-in, substantial remodel, or withdrawal from the rental market, needs proper notice and relocation assistance of one month's rent. Orange County Superior Court Self-Help has forms for responding to an unlawful detainer.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Anaheim Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Am I Covered by AB 1482 in Anaheim?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    AB 1482 generally covers rentals that are at least 15 years old. Individually owned single-family homes and condos are often exempt, but only when the landlord gave the required written exemption notice — without it, the cap and just-cause rules generally still apply. New construction within the last 15 years and owner-occupied duplexes are typically exempt. Check your lease for an AB 1482 exemption notice, and contact the Legal Aid Society of Orange County if you're unsure.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Anaheim Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Anaheim Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Anaheim-Specific Notes: Courts and Local Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Anaheim has no local rent ordinance, so renters look to statewide AB 1482 rather than a city rent program. That is different from some nearby Orange County and Los Angeles County cities that adopted their own caps.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Orange County Superior Court Self-Help</strong> provides guidance and forms for responding to an unlawful detainer. The <strong>Legal Aid Society of Orange County</strong> and the <strong>Public Law Center</strong> help income-eligible tenants.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The <strong>Fair Housing Council of Orange County</strong> offers fair-housing counseling and discrimination complaint help.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="anaheim" />


                <ContextCta variant="lease-check" ctaId="united_states_california_anaheim_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Anaheim lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Anaheim rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Santa Ana Tenant Rights", href: "/united-states/california/santa-ana" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Anaheim?</h2>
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
