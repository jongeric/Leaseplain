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
  title: "San Rafael Tenant Rights & Lease Review | AB 1482, Just Cause & Mediation | LeasePlain",
  description: "Your rights as a San Rafael renter: California's AB 1482 rent cap, the city's just-cause protections, and the Marin County mediation right for rent increases above 5% in a year.",
  path: "/united-states/california/san-rafael",
});

const faqItems = [
  {
    q: "Is there rent control in San Rafael?",
    a: "San Rafael has no local rent cap, so AB 1482 limits increases. The city has just-cause eviction protection.",
  },
  {
    q: "Can I mediate a rent increase in San Rafael?",
    a: "Marin County gives tenants a right to mediation for any rent increase above 5% in a year. Marin County Mediation Services is the local resource.",
  },
  {
    q: "Who can help San Rafael tenants?",
    a: "Marin County Mediation Services, Legal Aid of Marin, Fair Housing Advocates of Northern California, and Bay Area Legal Aid.",
  },
  {
    q: "What is the deposit limit?",
    a: "Most deposits are capped at one month's rent and returned within 21 days with an itemized statement.",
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
  "San Rafael has no local rent cap, so AB 1482 limits most covered increases.",
  "The city has just-cause eviction protection.",
  "Marin County gives tenants a right to mediation for any rent increase above 5% in a year.",
  "Marin County Mediation Services handles that mediation.",
  "Most security deposits are capped at one month's rent and returned within 21 days.",
  "Entry generally requires at least 24 hours' written notice.",
  "A claimed AB 1482 exemption generally needs the required written notice.",
  "Self-help lockouts are prohibited.",
];

const redFlags = [
  "A San Rafael increase above the AB 1482 cap on a covered unit.",
  "An increase above 5% in a year where the tenant is denied Marin County mediation.",
  "An eviction without just cause.",
  "A deposit above one month's rent.",
  "A deposit not returned within 21 days with an itemized statement.",
  "A lockout or utility shutoff.",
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
                San Rafael has no local rent cap, so AB 1482 limits increases. The city has just-cause eviction protection, and Marin County gives tenants a right to mediation for a rent increase above 5% in a year.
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
                  "San Rafael has <strong>no local rent cap</strong>; AB 1482 limits increases.",
                  "San Rafael has <strong>just-cause eviction</strong> protection.",
                  "Marin County gives a right to <strong>mediation</strong> for an increase above 5% in a year.",
                  "Marin County Mediation Services is a local resource.",
                  "Legal Aid of Marin helps tenants.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_san_rafael_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">San Rafael Just Cause and Marin Mediation</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">San Rafael has no local rent cap, so California's AB 1482 limits increases. The city does have just-cause eviction protection.</p>
                  <p className="text-slate-700 leading-relaxed">Marin County gives tenants a right to mediation for any rent increase above 5% in a year. Marin County Mediation Services, Legal Aid of Marin, and Fair Housing Advocates of Northern California can help.</p>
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

                <div data-local-notes>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">San Rafael-Specific Notes: Just Cause and Mediation</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    San Rafael has no local rent cap, so AB 1482 limits increases. The city has just-cause eviction protection, and Marin County gives tenants a right to mediation for any rent increase above 5% in a year.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Marin County Mediation Services</strong> and <strong>Legal Aid of Marin</strong> help tenants.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Fair Housing Advocates of Northern California</strong> and <strong>Bay Area Legal Aid</strong> also assist renters.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="san-rafael" />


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
