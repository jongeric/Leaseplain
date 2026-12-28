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
  title: "Santa Ana Tenant Rights & Lease Review | Rent Stabilization, 2026 Cap | LeasePlain",
  description: "Your rights as a Santa Ana renter: the Rent Stabilization and Just Cause Eviction Ordinance, the 2026-27 cap (2.87%), the rental registry, just-cause eviction, and AB 1482 for newer units.",
  path: "/united-states/california/santa-ana",
});

const faqItems = [
  {
    q: "How much can my Santa Ana rent go up in 2026?",
    a: "If your unit is covered by Santa Ana's Rent Stabilization and Just Cause Eviction Ordinance, the landlord may raise the rent only by the lower of 3% or 80% of the recent CPI change — which comes to 2.87% for September 1, 2026 through August 31, 2027. The increase is allowed only once per 12-month period and only after the unit is registered. Units under AB 1482 can instead rise up to 5% plus local CPI, capped at 10%.",
  },
  {
    q: "Does my landlord have to register my unit?",
    a: "Yes, for covered units. A Santa Ana landlord must register the unit on the city's Rental Registry and comply with the ordinance's notice requirements before a rent increase can lawfully take effect. A rent increase on an unregistered unit is a red flag you can raise with the city's Rent Stabilization program.",
  },
  {
    q: "When do I get just-cause protection in Santa Ana?",
    a: "The ordinance provides just-cause eviction protection for most tenants who have occupied a residential unit or mobile home for 30 days. After that, a landlord generally needs a recognized reason — at-fault, such as non-payment, or no-fault, such as an owner move-in — to end the tenancy, and no-fault removals can require relocation assistance.",
  },
  {
    q: "How much can my deposit be and when is it returned?",
    a: "California caps the security deposit at one month's rent (AB 12, effective July 2024), and the landlord must return it within 21 days of move-out with an itemized statement of any deductions. Deductions for ordinary wear and tear are not allowed. These statewide rules apply in Santa Ana on top of the local rent-stabilization ordinance.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/santa-ana",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/santa-ana",
};

const protections = [
                      "Covered units may be raised only by the lower of 3% or 80% of CPI — 2.87% for September 1, 2026 through August 31, 2027.",
                      "A landlord may raise the rent only once in any 12-month period.",
                      "The landlord must register the unit on the city's Rental Registry and give proper notice before an increase can take effect.",
                      "Just cause is required to evict most tenants who have occupied a unit or mobile home for 30 days.",
                      "No-fault evictions (owner move-in, withdrawal, substantial remodel) require proper notice and, where applicable, relocation assistance.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Tenants can file complaints with the city over unlawful increases, failure to register, and decreased housing services.",
];

const redFlags = [
                      "An annual increase above the current cap (2.87% for 2026–27) on a covered unit.",
                      "More than one rent increase in a 12-month period.",
                      "A rent increase on a unit the landlord has not registered on the Rental Registry.",
                      "A no-cause eviction of a tenant who has occupied the unit for 30 days, where just cause is required.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A no-fault eviction missing required notice or, where applicable, relocation assistance.",
];

const resources = [
  { name: "City of Santa Ana Rent Stabilization Program", desc: "Administers the Rent Stabilization and Just Cause Eviction Ordinance, the Rental Registry, and the allowable annual increase. Information at santa-ana.gov." },
  { name: "Legal Aid Society of Orange County", desc: "Free legal help for low-income Santa Ana tenants facing eviction and rent disputes." },
  { name: "Public Law Center", desc: "Free civil legal services for Orange County tenants, including eviction defense." },
  { name: "Fair Housing Council of Orange County", desc: "Fair-housing counseling and discrimination-complaint help for Santa Ana renters." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Orange County." },
];

export default function SantaAnaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Santa Ana", href: "https://leaseplain.com/united-states/california/santa-ana" },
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
                <span>Santa Ana</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Santa Ana, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Santa Ana Tenant Rights: Rent Stabilization &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Santa Ana's Rent Stabilization and Just Cause Eviction Ordinance caps rent increases on covered units at the lower of 3% or 80% of CPI, requires a rental registry, and protects most tenants from no-cause eviction after 30 days.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/santa-ana" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Santa Ana Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Santa Ana's <strong>Rent Stabilization and Just Cause Eviction Ordinance</strong> caps increases on covered units at the <strong>lower of 3% or 80% of CPI</strong>.",
                  "The cap for <strong>September 1, 2026 through August 31, 2027 is 2.87%</strong>.",
                  "Landlords may raise rent only <strong>once per 12 months</strong>, and must be registered on the Rental Registry first.",
                  "<strong>Just cause</strong> is required to evict most tenants who have occupied a unit for 30 days.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) while keeping just-cause protection.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_santa_ana_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Rent Stabilization &amp; Just Cause Eviction Ordinance</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Santa Ana's <strong>Rent Stabilization and Just Cause Eviction Ordinance</strong> caps annual rent increases on covered units at the <strong>lower of 3% or 80% of the change in CPI</strong> over the most recent 12 months. Because 80% of the recent CPI change came to less than 3%, the allowable increase for <strong>September 1, 2026 through August 31, 2027 is 2.87%</strong> (the 2025–26 figure was 2.42%). A landlord may raise the rent only once in any 12-month period.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Before a rent increase can take effect, the landlord must comply with all ordinance requirements, including <strong>Rental Registry registration</strong> and proper notice. The ordinance also provides <strong>just-cause eviction</strong> protection for most tenants who have occupied a residential unit or mobile home for 30 days. Newer construction and units exempt under the state Costa-Hawkins Act fall instead under California's <strong>AB 1482</strong> (5% plus local CPI, capped at 10%), while Santa Ana's just-cause rules still protect most tenants.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Santa Ana Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Santa Ana Unit Rent-Stabilized?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Santa Ana's ordinance covers most residential rental units and mobile homes, but single-family homes, condos, and newer construction exempt under the state Costa-Hawkins Act are generally outside the local rent cap — though AB 1482 and the city's just-cause rules still apply to most of them. Because coverage and the current cap depend on the ordinance and the latest CPI figure, the city's Rent Stabilization program (santa-ana.gov) is the place to confirm your unit's status and the allowable increase.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Santa Ana Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Santa Ana Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="santa-ana" />


                <ContextCta variant="lease-check" ctaId="united_states_california_santa_ana_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Santa Ana lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Santa Ana rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Santa Ana?</h2>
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
