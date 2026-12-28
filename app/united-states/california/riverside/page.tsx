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
  title: "Riverside CA Tenant Rights & Lease Review | AB 1482 Rent Cap & Just Cause | LeasePlain",
  description: "Your rights as a Riverside renter: California's AB 1482 rent cap (5% + CPI, max 10%), statewide just-cause eviction, the one-month deposit cap, entry rules, and Inland Empire legal aid.",
  path: "/united-states/california/riverside",
});

const faqItems = [
  {
    q: "Is there rent control in Riverside?",
    a: "Riverside has no local rent-control ordinance. Statewide AB 1482 caps most covered increases at 5% plus regional CPI, never above 10%, and generally requires just cause after 12 months.",
  },
  {
    q: "Who helps Riverside tenants facing eviction?",
    a: "Inland Counties Legal Services (ICLS) and California Rural Legal Assistance help income-eligible tenants. The Fair Housing Council of Riverside County offers counseling, and Riverside Superior Court Self-Help has response forms.",
  },
  {
    q: "How much can a Riverside landlord charge for a deposit?",
    a: "Most deposits are capped at one month's rent under Civil Code 1950.5 and must be returned within 21 days with an itemized statement.",
  },
  {
    q: "When does just cause apply in Riverside?",
    a: "Under AB 1482, just cause is generally required to end a covered tenancy after the tenant has lived in the unit 12 months.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/riverside",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/riverside",
};

const protections = [
  "Riverside renters do not have a city rent board. On covered units, AB 1482 limits the annual increase to 5% plus regional CPI, never above 10%.",
  "Only one increase is permitted in a 12-month period when AB 1482 applies.",
  "Just cause is generally required to end a covered tenancy after 12 months.",
  "A no-fault termination for owner move-in, substantial remodel, or withdrawal from the market requires notice and one month's rent as relocation assistance.",
  "Security deposits are generally capped at one month's rent and returned within 21 days with an itemized statement.",
  "Written notice of at least 24 hours is generally required before the landlord enters.",
  "Without the written exemption notice, a claimed AB 1482 exemption generally does not remove the cap or just-cause rules.",
  "Retaliation and self-help evictions, including lockouts and utility shutoffs, are prohibited.",
];

const redFlags = [
  "A Riverside increase above the AB 1482 cap where the unit is covered.",
  "An end-of-tenancy notice after 12 months that gives no just cause.",
  "A no-fault termination that omits relocation assistance of one month's rent.",
  "An exemption claim with no written exemption notice.",
  "A deposit above one month's rent, or deductions for ordinary wear.",
  "Threats to lock a tenant out or shut off utilities.",
];

const resources = [
  { name: "Inland Counties Legal Services (ICLS)", desc: "Free civil legal aid for income-eligible Riverside County tenants, including eviction defense and AB 1482 issues." },
  { name: "Fair Housing Council of Riverside County", desc: "Fair-housing counseling, mediation, and discrimination-complaint help for Riverside renters." },
  { name: "Housing Is Key (California statewide hotline)", desc: "State tenant hotline and rental-assistance information for California renters." },
  { name: "Riverside Superior Court Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Riverside County." },
  { name: "California Rural Legal Assistance (CRLA)", desc: "Free legal help for low-income renters in the Inland Empire region." },
];

export default function RiversidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Riverside", href: "https://leaseplain.com/united-states/california/riverside" },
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
                <span>Riverside</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Riverside, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Riverside Tenant Rights: AB 1482, Just Cause &amp; Deposits
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Riverside has no local rent ordinance. Inland Empire renters rely on California AB 1482, and Inland Counties Legal Services is a local source of eviction help.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/riverside" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Riverside Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Riverside has <strong>no local rent ordinance</strong>.",
                  "AB 1482 caps most covered increases at <strong>5% + CPI, up to 10%</strong>.",
                  "<strong>Inland Counties Legal Services</strong> helps income-eligible Riverside County tenants.",
                  "The Fair Housing Council of Riverside County offers counseling.",
                  "Riverside Superior Court Self-Help has unlawful-detainer forms.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_riverside_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Riverside Renters Under Statewide Law</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Riverside has not adopted a local rent-control ordinance. California's AB 1482 is therefore the main cap: most covered units are limited to 5% plus regional CPI, never above 10%, with one increase per 12-month period.</p>
                  <p className="text-slate-700 leading-relaxed">After a tenant has lived in a covered Riverside unit for 12 months, just cause is generally required to end the tenancy. No-fault terminations require proper notice and relocation assistance of one month's rent. Riverside Superior Court Self-Help has forms for responding to an unlawful detainer.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Riverside Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Am I Covered by AB 1482 in Riverside?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    AB 1482 generally covers rentals that are at least 15 years old. Individually owned single-family homes and condos are often exempt, but only when the landlord gave the required written exemption notice — without it, the cap and just-cause rules generally still apply. New construction within the last 15 years and owner-occupied duplexes are typically exempt. Check your lease for an AB 1482 exemption notice, and contact Inland Counties Legal Services if you're unsure.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Riverside Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Riverside Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Riverside-Specific Notes: Courts and Local Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Riverside has no local rent ordinance, so statewide AB 1482 is the main limit on rent increases and no-cause terminations.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Inland Counties Legal Services (ICLS)</strong> and <strong>California Rural Legal Assistance</strong> provide free civil legal aid for income-eligible tenants. The <strong>Fair Housing Council of Riverside County</strong> offers counseling and discrimination complaint help.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Riverside Superior Court Self-Help</strong> provides guidance and forms for responding to an unlawful detainer.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="riverside" />


                <ContextCta variant="lease-check" ctaId="united_states_california_riverside_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Riverside lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Riverside rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Riverside?</h2>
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
