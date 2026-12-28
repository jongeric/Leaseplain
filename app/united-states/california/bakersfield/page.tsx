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
  title: "Bakersfield Tenant Rights & Lease Review | AB 1482 Rent Cap & Just Cause | LeasePlain",
  description: "Your rights as a Bakersfield renter: California's AB 1482 rent cap (5% + CPI, max 10%), statewide just-cause eviction, the one-month deposit cap, entry rules, and Kern County legal aid.",
  path: "/united-states/california/bakersfield",
});

const faqItems = [
  {
    q: "Is there rent control in Bakersfield?",
    a: "No. Bakersfield has no local rent-control ordinance. California AB 1482 still caps most covered increases at 5% plus regional CPI, never above 10%, and generally requires just cause after 12 months.",
  },
  {
    q: "Where can Bakersfield tenants get legal help?",
    a: "Greater Bakersfield Legal Assistance (GBLA) and California Rural Legal Assistance (CRLA) help income-eligible Kern County tenants. Kern County Superior Court Self-Help has forms for responding to an eviction.",
  },
  {
    q: "How much can a Bakersfield landlord charge for a deposit?",
    a: "Most deposits are capped at one month's rent under Civil Code 1950.5. The landlord must return the deposit within 21 days with an itemized statement.",
  },
  {
    q: "Does AB 1482 cover newer Bakersfield rentals?",
    a: "AB 1482 generally covers rentals at least 15 years old. Many newer units and individually owned single-family homes are exempt, but only if the landlord gave the required written exemption notice.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/bakersfield",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/bakersfield",
};

const protections = [
  "Because Bakersfield has no local rent cap, AB 1482 is the main statewide limit: 5% plus regional CPI, never above 10%, on covered units.",
  "A covered Bakersfield landlord may raise rent only once in a 12-month period.",
  "After 12 months, ending most covered tenancies requires a just cause.",
  "No-fault grounds such as owner move-in, substantial remodel, or withdrawal require notice and relocation assistance equal to one month's rent.",
  "Most security deposits cannot exceed one month's rent under Civil Code 1950.5, and must be returned within 21 days with an itemized statement.",
  "A landlord generally must give at least 24 hours' written notice before entering.",
  "A claimed exemption from AB 1482 generally fails if the required written exemption notice was never given.",
  "The implied warranty of habitability requires the landlord to maintain the unit. Self-help lockouts are prohibited.",
];

const redFlags = [
  "A Bakersfield increase above the statewide AB 1482 cap on a covered rental.",
  "A termination after 12 months with no stated just cause.",
  "A no-fault notice that does not include one month's rent in relocation assistance.",
  "An exemption claimed without the written notice AB 1482 requires.",
  "A deposit above one month's rent, or a deduction for ordinary wear and tear.",
  "A lockout or utility shutoff used instead of a court eviction.",
];

const resources = [
  { name: "Greater Bakersfield Legal Assistance (GBLA)", desc: "Free civil legal aid for income-eligible Kern County tenants, including eviction defense and AB 1482 issues." },
  { name: "California Rural Legal Assistance (CRLA)", desc: "Free legal help for low-income renters in Kern County and the Central Valley." },
  { name: "Housing Is Key (California statewide hotline)", desc: "State tenant hotline and rental-assistance information for California renters." },
  { name: "Kern County Superior Court Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Kern County." },
  { name: "Fair Housing / tenant counseling (Kern County)", desc: "Fair-housing counseling and discrimination-complaint help for Bakersfield renters." },
];

export default function BakersfieldPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Bakersfield", href: "https://leaseplain.com/united-states/california/bakersfield" },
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
                <span>Bakersfield</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Bakersfield, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Bakersfield Tenant Rights: AB 1482, Just Cause &amp; Deposits
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Bakersfield has no local rent ordinance. Kern County renters are covered mainly by California AB 1482, and Greater Bakersfield Legal Assistance is a local source of help.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/bakersfield" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Bakersfield Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Bakersfield has <strong>no city rent-control ordinance</strong>.",
                  "Statewide <strong>AB 1482</strong> caps most covered increases at 5% + CPI, up to 10%.",
                  "<strong>Greater Bakersfield Legal Assistance (GBLA)</strong> and California Rural Legal Assistance serve Kern County tenants.",
                  "Kern County Superior Court Self-Help has eviction response forms.",
                  "Deposits are generally capped at <strong>one month's rent</strong> and returned within 21 days.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_bakersfield_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bakersfield and Kern County: No City Rent Cap</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Bakersfield has no local rent-control ordinance. For most older rentals, California's AB 1482 limits annual increases to 5% plus regional CPI, never above 10%, and allows only one increase in a 12-month period. Many newer buildings and individually owned single-family homes are exempt if the landlord gave the required written notice.</p>
                  <p className="text-slate-700 leading-relaxed">Just cause is generally required to end a covered Bakersfield tenancy after 12 months. No-fault endings require notice and relocation assistance of one month's rent. Kern County Superior Court Self-Help is the local court resource for unlawful-detainer responses.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bakersfield Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Am I Covered by AB 1482 in Bakersfield?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    AB 1482 generally covers rentals that are at least 15 years old. Individually owned single-family homes and condos are often exempt, but only when the landlord gave the required written exemption notice — without it, the cap and just-cause rules generally still apply. New construction within the last 15 years and owner-occupied duplexes are typically exempt. Check your lease for an AB 1482 exemption notice, and contact Greater Bakersfield Legal Assistance if you're unsure.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bakersfield Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Bakersfield Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bakersfield-Specific Notes: Courts and Local Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Bakersfield has no local rent ordinance, so the statewide AB 1482 rules are the main limit on increases and no-cause terminations.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Greater Bakersfield Legal Assistance (GBLA)</strong> and <strong>California Rural Legal Assistance (CRLA)</strong> provide help to income-eligible tenants. <strong>Kern County Superior Court Self-Help</strong> has guidance and forms for unlawful-detainer cases.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Fair housing and tenant counseling resources in Kern County can also help with discrimination complaints.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="bakersfield" />


                <ContextCta variant="lease-check" ctaId="united_states_california_bakersfield_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Bakersfield lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Bakersfield rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Bakersfield?</h2>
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
