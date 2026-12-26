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
  title: "San Rafael Tenant Rights & Lease Review | AB 1482, Just Cause & Mediation | LeasePlain",
  description: "Your rights as a San Rafael renter: California's AB 1482 rent cap, the city's just-cause protections, and the Marin County mediation right for rent increases above 5% in a year.",
  path: "/united-states/california/san-rafael",
});

const faqItems = [
  {
    q: "Is there rent control in San Rafael?",
    a: "No. San Rafael has not adopted a local rent cap, so California's statewide AB 1482 sets the limit — most covered units are capped at 5% plus regional CPI, never above 10% (about 8.8% for increases effective August 1, 2026 in Marin). The city does have just-cause eviction protections, and Marin County offers a mediation right for larger increases.",
  },
  {
    q: "Can I challenge a big rent increase in San Rafael?",
    a: "Yes, through mediation. Marin County gives tenants a right to mediation for any rent increase of more than 5% in a 12-month period, and you generally must request it within 10 calendar days of receiving the notice. The mediator's recommendation is non-binding, but if the landlord acted in bad faith the increase may be deemed invalid. Legal Aid of Marin can help.",
  },
  {
    q: "Does my landlord need a reason to evict me?",
    a: "After you have lived in the unit 12 months, yes — AB 1482 and San Rafael's just-cause rules require a recognized reason. At-fault reasons (non-payment, breach) and no-fault reasons (owner move-in, withdrawal, substantial remodel) are both recognized, and no-fault terminations can trigger a relocation payment under AB 1482. A termination with no stated cause is a red flag.",
  },
  {
    q: "How much can my deposit be and when is it returned?",
    a: "California caps the security deposit at one month's rent (AB 12, effective July 2024), and the landlord must return it within 21 days of move-out with an itemized statement of any deductions. Deductions for ordinary wear and tear are not allowed. These statewide rules apply in San Rafael on top of AB 1482 and the local just-cause and mediation rules.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/san-rafael",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/san-rafael",
};

const protections = [
                      "AB 1482 caps most annual increases at 5% plus regional CPI, never above 10% (about 8.8% from August 1, 2026 in Marin), with one increase per 12-month period.",
                      "San Rafael has just-cause eviction protections for most tenancies after 12 months.",
                      "Marin County gives tenants a right to mediation for any rent increase of more than 5% in a 12-month period.",
                      "A mediation request is generally due within 10 calendar days of receiving the rent-increase notice.",
                      "The mediator's recommendation is non-binding, but a rent increase made in bad faith may be deemed invalid.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "AB 1482-exempt units require a written notice of exemption; without it, the protections generally still apply.",
];

const redFlags = [
                      "An AB 1482 increase above 5% plus CPI (never above 10%) where the unit is covered.",
                      "A rent increase above 5% with no notice of your Marin County mediation right.",
                      "A just-cause eviction notice with no stated recognized reason.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A claimed AB 1482 exemption with no written exemption notice ever provided.",
                      "A bad-faith increase pushed through despite a timely mediation request.",
];

const resources = [
  { name: "Marin County Mediation Services", desc: "Administers the mediation right for rent increases above 5% in a 12-month period for San Rafael and Marin tenants. Information at marincounty.gov." },
  { name: "Legal Aid of Marin", desc: "Free legal help for low-income San Rafael and Marin County tenants facing eviction and rent disputes." },
  { name: "Fair Housing Advocates of Northern California", desc: "Fair-housing counseling and discrimination-complaint help for Marin renters." },
  { name: "Bay Area Legal Aid", desc: "Free civil legal services for low-income tenants, including illegal-eviction and conditions cases." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Marin County." },
];

export default function SanRafaelPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "San Rafael", href: "https://leaseplain.com/united-states/california/san-rafael" },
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
                <span>San Rafael</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                San Rafael, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                San Rafael Tenant Rights: AB 1482, Just Cause &amp; Mediation
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                San Rafael has no local rent cap, so California's AB 1482 limits increases. But the city has just-cause eviction protection, and Marin County gives tenants a right to mediation for any rent increase above 5% in a year.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/san-rafael" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My San Rafael Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No local rent cap</strong> — California's <strong>AB 1482</strong> limits most increases to <strong>5% + CPI, up to 10%</strong> (about 8.8% from August 2026 in Marin).",
                  "San Rafael has <strong>just-cause eviction</strong> protections.",
                  "Marin County gives tenants a <strong>right to mediation</strong> for any rent increase above 5% in a 12-month period.",
                  "A mediation request is generally due within <strong>10 calendar days</strong> of the increase notice.",
                  "Security deposits are capped at <strong>one month's rent</strong> statewide (AB 12).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_san_rafael_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">AB 1482, Just Cause &amp; Marin Mediation</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    San Rafael does not have a local rent-control cap, so the statewide <strong>AB 1482 Tenant Protection Act</strong> is the main limit on rent increases: most covered units are capped at <strong>5% plus regional CPI, never above 10%</strong> — about <strong>8.8% for increases effective August 1, 2026</strong> in Marin (based on the April 2026 Marin CPI). Just cause is required to end most tenancies after 12 months.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    On top of AB 1482, San Rafael has its own <strong>just-cause eviction</strong> rules, and Marin County gives tenants a <strong>right to mediation</strong> for any rent increase of more than 5% in a 12-month period. A tenant generally must request mediation within <strong>10 calendar days</strong> of receiving the increase notice. The mediator's recommendation is non-binding, but if a landlord acts in bad faith the rent increase may be deemed invalid. Tenant groups have pushed for a local rent cap, but none has been adopted.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">San Rafael Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Cap — But Mediation for Big Increases</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    San Rafael does not cap rent, so California's AB 1482 sets the main limit (about 8.8% for increases effective August 1, 2026 in Marin). The city's distinctive protections are just-cause eviction and the Marin County mediation right: for any rent increase above 5% in a 12-month period, you can request mediation — generally within 10 calendar days of the notice. The recommendation is non-binding, but an increase made in bad faith can be invalidated. Don't miss the 10-day window, and contact Marin County or Legal Aid of Marin for help.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">San Rafael Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for San Rafael Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_california_san_rafael_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your San Rafael lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local San Rafael rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in San Rafael?</h2>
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
