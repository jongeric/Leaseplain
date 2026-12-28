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
  title: "Sacramento Tenant Rights & Lease Review | Tenant Protection & Relief Act | LeasePlain",
  description: "Your rights as a Sacramento renter: the Tenant Protection and Relief Act rent cap (8.6% for 2026), just-cause eviction, relocation assistance, and AB 1482 for units outside the local program.",
  path: "/united-states/california/sacramento",
});

const faqItems = [
  {
    q: "How much can my Sacramento rent go up in 2026?",
    a: "If your unit is covered by the city's Tenant Protection and Relief Act, the landlord may raise the rent by no more than 5% plus CPI, capped at 10% — the City reports this as about 8.6% for 2026. The increase can be imposed only once in a 12-month period. Units outside the city program may fall under California's AB 1482, which uses the same 5% + CPI, 10%-maximum formula.",
  },
  {
    q: "Does my landlord need a reason to evict me?",
    a: "If you have lived in a covered unit for more than 12 months, yes — the landlord must state a recognized just cause. No-fault reasons (owner move-in, substantial remodel, taking the unit off the market) require proper notice, and relocation assistance applies to AB 1482-covered units. Because the ordinance carries steep penalties, landlords who ignore the just-cause rules face real exposure.",
  },
  {
    q: "Is my single-family home covered by Sacramento's rent cap?",
    a: "Usually not the city cap — single-family homes are generally exempt from the Tenant Protection and Relief Act. However, California's statewide AB 1482 often still applies, capping increases at 5% plus CPI (up to 10%) and requiring just cause after 12 months, unless the home is exempt and the landlord gave the required written exemption notice. Check your lease and any notices from your landlord.",
  },
  {
    q: "How long does my landlord have to return my deposit?",
    a: "21 days after move-out, with an itemized statement of deductions, under California Civil Code 1950.5. The deposit is capped at one month's rent (AB 12, effective July 2024), and deductions for ordinary wear and tear are not allowed. These statewide rules apply on top of Sacramento's local protections.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/sacramento",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/sacramento",
};

const protections = [
                      "Covered units may be raised by no more than 5% plus CPI, capped at 10% — about 8.6% for 2026 — and only once in a 12-month period.",
                      "Tenants in a covered unit for more than 12 months can be evicted only for a recognized just cause under the ordinance.",
                      "No-fault terminations (owner move-in, substantial remodel, removal from the market) require proper notice; AB 1482-covered units carry a relocation payment of one month's rent (or a waiver of the final month).",
                      "The Tenant Protection and Relief Act carries steep penalties — reported up to $25,000 — for landlords who violate the rent-cap or just-cause rules.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Landlords must register covered units and provide required notices of the ordinance to tenants.",
                      "Retaliation and self-help evictions (lockouts, utility shutoffs) are prohibited.",
];

const redFlags = [
                      "An annual increase above the city cap (about 8.6% for 2026) on a covered unit, or more than one increase in 12 months.",
                      "A termination notice stating no reason for a tenant who has lived in a covered unit more than 12 months.",
                      "A no-fault eviction that omits required relocation assistance where it applies.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A lease that waives the Tenant Protection and Relief Act or AB 1482 protections — unenforceable.",
                      "Threats of lockout, utility shutoff, or removal of belongings — illegal self-help eviction.",
];

const resources = [
  { name: "Sacramento Tenant Protection Program", desc: "City program that administers the Tenant Protection and Relief Act, handles complaints, and publishes the current rent cap." },
  { name: "Sacramento Housing and Redevelopment Agency (SHRA)", desc: "Administers affordable-housing and rental-assistance programs and provides tenant resources." },
  { name: "Legal Services of Northern California", desc: "Free civil legal help for low-income Sacramento-area tenants facing eviction, habitability, and rent problems." },
  { name: "Sacramento Tenants Union", desc: "Tenant organizing and know-your-rights support on rent increases, evictions, and the city ordinance." },
  { name: "California Courts Self-Help / Sacramento Superior Court", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Sacramento County." },
];

export default function SacramentoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Sacramento", href: "https://leaseplain.com/united-states/california/sacramento" },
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
                <span>Sacramento</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Sacramento, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Sacramento Tenant Rights: Rent Cap, Just Cause &amp; Relocation
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Sacramento's Tenant Protection and Relief Act caps annual rent increases, requires a just cause to evict most tenants, and backs the rules with steep penalties. Newer units and single-family homes may instead fall under California's statewide AB 1482.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/sacramento" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Sacramento Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Sacramento's <strong>Tenant Protection and Relief Act</strong> caps increases at <strong>5% + CPI, up to 10%</strong> — about <strong>8.6% for 2026</strong>.",
                  "Rent may be raised <strong>only once in a 12-month period</strong>.",
                  "Covered tenants past <strong>12 months</strong> can be evicted only for a recognized <strong>just cause</strong>.",
                  "The local program generally covers multi-unit buildings built before <strong>February 1, 1995</strong>.",
                  "Units outside the local program still fall under California's <strong>AB 1482</strong> rent cap and just-cause rules.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_sacramento_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Tenant Protection and Relief Act &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Sacramento's <strong>Tenant Protection and Relief Act</strong> (City Code Chapter 5.156) caps annual rent increases at <strong>5% plus the change in CPI, never above 10%</strong> — a figure the City reports as about <strong>8.6% for 2026</strong>. Rent may be raised only once in any 12-month period. The program generally covers multi-unit buildings constructed before <strong>February 1, 1995</strong>, and backs its rules with significant penalties for violations.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Tenants who have lived in a covered unit more than 12 months can be evicted only for a recognized <strong>just cause</strong>. Units outside the local program — including many single-family homes, which are usually exempt from the city rules — still fall under California's statewide <strong>AB 1482</strong>, which caps increases at 5% plus regional CPI (up to 10%) and requires just cause after a year. Relocation assistance can apply to no-fault moves; the amount and trigger depend on whether the unit is under the city program or AB 1482.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Sacramento Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Sacramento Unit Covered?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    The city's Tenant Protection and Relief Act generally covers <strong>multi-unit buildings built before February 1, 1995</strong>. Single-family homes are usually exempt from the city rules but still fall under California's AB 1482. If your unit is outside both, check carefully — new construction (within the last 15 years) can be exempt from AB 1482 as well. The City's Tenant Protection Program and the Sacramento Housing and Redevelopment Agency (SHRA) can confirm your unit's status and the current cap.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Sacramento Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Sacramento Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="sacramento" />


                <ContextCta variant="lease-check" ctaId="united_states_california_sacramento_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Sacramento lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Sacramento rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Sacramento?</h2>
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
