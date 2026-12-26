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
  title: "Fresno Tenant Rights & Lease Review | AB 1482, Eviction Protection | LeasePlain",
  description: "Your rights as a Fresno renter: California's AB 1482 rent cap and just-cause rules, the city's Eviction Protection Program (free attorney), deposit rules, and Central California legal aid.",
  path: "/united-states/california/fresno",
});

const faqItems = [
  {
    q: "Is there rent control in Fresno?",
    a: "There is no local rent-control cap in Fresno, but California's statewide AB 1482 applies to most units. It caps annual increases at 5% plus regional CPI, never above 10%, allows only one increase per 12-month period, and requires just cause to end a tenancy after 12 months. Many newer buildings and individually owned single-family homes are exempt if the landlord gave the required exemption notice.",
  },
  {
    q: "Can I get a free lawyer if I'm being evicted?",
    a: "Possibly. The City of Fresno Eviction Protection Program screens cases and can appoint a free attorney for city residents facing an unlawful eviction, and it is generally open regardless of income or immigration status. Central California Legal Services also provides free eviction defense for income-eligible Fresno County tenants. Contact them as early as possible after receiving an eviction notice.",
  },
  {
    q: "Does my landlord need a reason to evict me?",
    a: "After you have lived in the unit 12 months, yes — AB 1482 requires just cause. At-fault reasons (non-payment, breach) and no-fault reasons (owner move-in, substantial remodel, withdrawal from the market) are recognized, and no-fault terminations require a relocation payment of one month's rent. A termination with no stated cause on a covered unit is a red flag.",
  },
  {
    q: "How much can my deposit be and when is it returned?",
    a: "California caps the security deposit at one month's rent (AB 12, effective July 2024), and the landlord must return it within 21 days of move-out with an itemized statement of any deductions. Deductions for ordinary wear and tear are not allowed. These statewide rules apply in Fresno on top of AB 1482.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/fresno",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/fresno",
};

const protections = [
                      "AB 1482 caps annual increases at 5% plus regional CPI, never above 10%, with only one increase per 12-month period.",
                      "Just cause is required to end a tenancy after the tenant has lived in the unit 12 months.",
                      "No-fault terminations (owner move-in, substantial remodel, withdrawal from the market) require proper notice and relocation assistance of one month's rent.",
                      "The City of Fresno Eviction Protection Program can appoint a free attorney for city residents facing an unlawful eviction.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "AB 1482-exempt units require a written notice of exemption; without it, the protections generally still apply.",
                      "Retaliation and self-help evictions (lockouts, utility shutoffs) are prohibited.",
];

const redFlags = [
                      "An annual increase above the AB 1482 cap (5% + CPI, max 10%) where the unit is covered.",
                      "A termination with no stated cause after 12 months, where just cause is required.",
                      "A no-fault termination missing the required relocation payment of one month's rent.",
                      "A claimed AB 1482 exemption with no written exemption notice ever provided.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "Threats of lockout or utility shutoff — illegal self-help eviction.",
];

const resources = [
  { name: "Central California Legal Services (CCLS)", desc: "Free civil legal aid for income-eligible Fresno County tenants, including eviction defense and AB 1482 issues." },
  { name: "City of Fresno Eviction Protection Program", desc: "Screens cases and can appoint a free attorney for city residents facing an unlawful eviction, regardless of income or status." },
  { name: "Housing Is Key (California statewide hotline)", desc: "State tenant hotline and rental-assistance information for California renters." },
  { name: "Fresno County Bar Association Lawyer Referral", desc: "Referrals to local attorneys for landlord-tenant matters." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Fresno County." },
];

export default function FresnoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Fresno", href: "https://leaseplain.com/united-states/california/fresno" },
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
                <span>Fresno</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Fresno, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Fresno Tenant Rights: AB 1482 &amp; Eviction Protection
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Fresno has no local rent-control cap, so California's statewide AB 1482 limits increases and requires just cause for most tenancies. The city also runs an Eviction Protection Program that can appoint a free attorney for renters facing an unlawful eviction.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/fresno" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Fresno Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No local rent cap</strong> — California's <strong>AB 1482</strong> limits increases to <strong>5% + CPI, up to 10%</strong>.",
                  "<strong>Just cause</strong> is required to end most tenancies after 12 months.",
                  "AB 1482 covers most rentals at least <strong>15 years old</strong>; many newer units and single-family homes are exempt.",
                  "Fresno runs an <strong>Eviction Protection Program</strong> that can appoint a free attorney for city residents.",
                  "Security deposits are capped at <strong>one month's rent</strong> statewide (AB 12), returnable in 21 days.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_fresno_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">AB 1482 &amp; Fresno's Eviction Protection Program</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Fresno does not have a local rent-control cap, so the statewide <strong>AB 1482 Tenant Protection Act</strong> is the main limit on rent increases. It caps annual increases at <strong>5% plus regional CPI, never above 10%</strong>, allows only one increase per 12-month period, and requires <strong>just cause</strong> to end a tenancy after 12 months. AB 1482 covers most rentals at least 15 years old; many newer buildings and individually owned single-family homes are exempt, provided the landlord gives the required written exemption notice.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    For renters facing an unlawful eviction, the <strong>City of Fresno Eviction Protection Program</strong> can screen cases and appoint a free attorney, and it is generally open regardless of income or immigration status. No-fault terminations under AB 1482 (owner move-in, substantial remodel, withdrawal from the market) require proper notice and a relocation payment of one month's rent. California's statewide deposit and entry rules apply on top.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Fresno Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Am I Covered by AB 1482 in Fresno?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    AB 1482 generally covers rentals that are at least 15 years old. Individually owned single-family homes and condos are often exempt, but only when the landlord gave the required written exemption notice — without it, the cap and just-cause rules generally still apply. New construction within the last 15 years and owner-occupied duplexes are typically exempt. Check your lease for an AB 1482 exemption notice, and contact Central California Legal Services or the city's Eviction Protection Program if you're unsure.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Fresno Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Fresno Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_california_fresno_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Fresno lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Fresno rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Sacramento Tenant Rights", href: "/united-states/california/sacramento" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Fresno?</h2>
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
