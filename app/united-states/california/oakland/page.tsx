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
  title: "Oakland Tenant Rights & Lease Review | Rent Adjustment Program, Just Cause | LeasePlain",
  description: "Your rights as an Oakland renter: the Rent Adjustment Program (RAP) CPI cap (2.3% effective August 2026), the Just Cause for Eviction Ordinance, relocation payments, and AB 1482 for newer units.",
  path: "/united-states/california/oakland",
});

const faqItems = [
  {
    q: "How much can my Oakland rent go up in 2026?",
    a: "If your unit is under the Rent Adjustment Program (building with a certificate of occupancy before January 1, 1983), the allowable annual CPI increase effective August 1, 2026 is 2.3% — calculated as 60% of the change in CPI, or 3%, whichever is lower. No single increase may exceed three times the current CPI. Units under AB 1482 instead can rise up to 5% plus local CPI, capped at 10%. The increase can be imposed only once in a 12-month period.",
  },
  {
    q: "Does my landlord need a reason to evict me in Oakland?",
    a: "For most units, yes. Oakland's Just Cause for Eviction Ordinance requires the landlord to state one of the recognized good causes — non-payment, breach of the lease, nuisance, owner or relative move-in, Ellis Act withdrawal, substantial repairs, and so on. No-fault evictions require proper notice and relocation payments. A lease clause allowing eviction for no reason is void for covered units.",
  },
  {
    q: "What are the security-deposit rules in Oakland?",
    a: "California law caps the deposit at one month's rent (AB 12, effective July 2024) and requires the landlord to return it within 21 days of move-out with an itemized statement of any deductions. Deductions for ordinary wear and tear are not allowed. These statewide rules apply on top of Oakland's rent and eviction protections.",
  },
  {
    q: "What is banking and how does it affect my increase?",
    a: "If a landlord does not raise the rent by the full allowable CPI in a given year, the unused portion can be \"banked\" and added to a later increase. As of January 1, 2026, banked increases are limited to five years rather than ten, and the total of any increase — current plus banked — can never exceed three times the current CPI. Banked amounts must be itemized on the notice.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/oakland",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/oakland",
};

const protections = [
                      "Rent-controlled units may be raised only once in a 12-month period by the RAP's allowable CPI increase — 2.3% effective August 1, 2026; a notice above the allowable amount can be challenged at the Rent Board.",
                      "No rent increase may exceed three times (3×) the current CPI, even when banked increases are added; as of January 1, 2026, banked increases are capped at five years rather than ten.",
                      "Every rent-increase notice must include the RAP Notice, and the unit must be registered with the Rent Adjustment Program for the increase to be valid.",
                      "The Just Cause for Eviction Ordinance requires one of the enumerated good causes to end most tenancies, and bars evictions designed to dodge rent control.",
                      "No-fault evictions (owner move-in, Ellis Act withdrawal, substantial repairs, code compliance) require proper notice and relocation payments set by the City.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024) and must be returned within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Tenants can file petitions with the Rent Board over excessive increases, failure to register, decreased housing services, and failure to maintain the unit.",
];

const redFlags = [
                      "An annual increase above the RAP's allowable percentage (2.3% effective August 2026) on a covered unit, or any increase above three times CPI.",
                      "A rent-increase notice with no RAP Notice attached, or on a unit the landlord has not registered with the Rent Adjustment Program.",
                      "A \"no-fault\" eviction (owner move-in, Ellis Act) that omits the required relocation payment or correct notice.",
                      "Lease language allowing eviction for no stated reason — most Oakland units require just cause, and such clauses are void.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear on move-out.",
                      "A waiver of the implied warranty of habitability or of Rent Board petition rights — unenforceable under California and city law.",
];

const resources = [
  { name: "Oakland Rent Adjustment Program (RAP)", desc: "Administers rent control and just cause, sets the annual CPI increase, registers units, and hears tenant petitions. Information at oaklandca.gov." },
  { name: "Centro Legal de la Raza", desc: "Free tenant counseling and eviction-defense representation for Oakland renters, in English and Spanish." },
  { name: "East Bay Community Law Center (EBCLC)", desc: "Free legal help for low-income East Bay tenants facing eviction, habitability, and rent disputes." },
  { name: "Causa Justa :: Just Cause", desc: "Tenant-rights clinics and organizing in Oakland and the East Bay on rent increases, evictions, and RAP petitions." },
  { name: "Bay Area Legal Aid", desc: "Free civil legal help for low-income tenants, including illegal-eviction and conditions cases." },
];

export default function OaklandPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Oakland", href: "https://leaseplain.com/united-states/california/oakland" },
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
                <span>Oakland</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Oakland, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Oakland Tenant Rights: Rent Control, Just Cause &amp; the RAP
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Oakland has strong local rent control through the Rent Adjustment Program (RAP). Covered units can be raised only by the City's annual CPI percentage, every eviction needs just cause, and no-fault moves can trigger relocation payments — but the rules turn on when your building was built.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/oakland" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Oakland Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Oakland's <strong>Rent Adjustment Program (RAP)</strong> covers most units with a certificate of occupancy before <strong>January 1, 1983</strong>.",
                  "The annual CPI increase effective <strong>August 1, 2026 is 2.3%</strong> (60% of CPI, or 3%, whichever is lower).",
                  "No single increase may exceed <strong>three times (3×) the current CPI</strong>, and banked increases are now limited to five years.",
                  "The <strong>Just Cause for Eviction Ordinance (Measure EE)</strong> requires a legally recognized reason to evict most tenants.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) while keeping Oakland's just-cause protection.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_oakland_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Rent Adjustment Program &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Oakland runs a two-tier system. The <strong>Rent Adjustment Program (RAP)</strong> covers most units in buildings with a certificate of occupancy before <strong>January 1, 1983</strong>. Those units may be raised only once a year by the City's allowable CPI percentage — <strong>2.3% effective August 1, 2026</strong>, calculated as 60% of the change in CPI or 3%, whichever is lower — and no single increase can exceed three times the current CPI. Every rent-increase notice must include the RAP Notice, and the unit must be registered with the program.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Units outside local rent control — generally buildings newer than 1983, and Costa-Hawkins-exempt single-family homes and condos — still fall under California's <strong>AB 1482</strong>, which caps increases at 5% plus local CPI (never above 10%) and requires just cause after 12 months. Oakland's separate <strong>Just Cause for Eviction Ordinance</strong> protects most tenants regardless of building age, so very few Oakland renters can be evicted without a recognized reason.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Oakland Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Oakland Unit Rent-Controlled?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    The key date is the building's certificate of occupancy. If it was issued <strong>before January 1, 1983</strong>, your unit is very likely under the Rent Adjustment Program's price cap. Newer buildings, and single-family homes or condos exempted by the state Costa-Hawkins Act, are usually outside the local cap — but AB 1482's statewide limit and Oakland's Just Cause for Eviction Ordinance still apply to most of them. The City's Rent Adjustment Program (oaklandca.gov) can confirm your unit's status and publishes the current allowable increase.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Oakland Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Oakland Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="oakland" />


                <ContextCta variant="lease-check" ctaId="united_states_california_oakland_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Oakland lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Oakland rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "San Francisco Tenant Rights", href: "/united-states/california/san-francisco" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Oakland?</h2>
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
