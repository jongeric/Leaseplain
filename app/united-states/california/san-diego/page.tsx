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
  title: "San Diego Tenant Rights & Lease Review | Tenant Protection Ordinance | LeasePlain",
  description: "Your rights as a San Diego renter: the Residential Tenant Protection Ordinance (just cause from day one, 2–3 months' relocation), AB 1482's rent cap, and the AB 12 deposit limit.",
  path: "/united-states/california/san-diego",
});

const faqItems = [
  {
    q: "Does San Diego have rent control?",
    a: "There is no local price cap beyond the state's AB 1482, which limits most annual increases to 5% plus local CPI, capped at 10%. What San Diego adds through its Residential Tenant Protection Ordinance is stronger just-cause and relocation protection — not a lower rent ceiling. So the amount a landlord can raise the rent is governed by AB 1482, while the reasons they can evict you are governed by the stricter City ordinance.",
  },
  {
    q: "How much relocation money do I get for a no-fault eviction in San Diego?",
    a: "The City's Tenant Protection Ordinance requires relocation assistance of two months' rent for a no-fault eviction — for example, an owner move-in or a substantial remodel — and three months' rent if you are a senior or a person with a disability. That is more than AB 1482's one-month requirement. The landlord must also notify the San Diego Housing Commission when they serve the notice.",
  },
  {
    q: "When does just-cause protection start in San Diego?",
    a: "From the first day of your tenancy under the City ordinance — unlike AB 1482, which only requires just cause after you've lived in the unit for 12 months. That means even a brand-new tenant in San Diego generally cannot be evicted without a legally recognized reason.",
  },
  {
    q: "What is the security-deposit limit in San Diego?",
    a: "One month's rent, under California Civil Code 1950.5 as amended by AB 12 (effective July 2024), whether the unit is furnished or not. A narrow exception lets a small landlord (owning no more than two properties with four or fewer units total) collect up to two months. The deposit must be returned within 21 days of move-out with an itemized list of deductions.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/san-diego",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/san-diego",
};

const protections = [
                      "Just-cause eviction protection applies from the first day of tenancy under the City's Tenant Protection Ordinance — broader than AB 1482's 12-month waiting period.",
                      "No-fault evictions (owner move-in, substantial remodel, withdrawal from the market) require relocation assistance of two months' rent, or three months for senior and disabled tenants.",
                      "Landlords must register no-fault terminations with the San Diego Housing Commission shortly after serving notice, creating a record tenants can check.",
                      "AB 1482 caps annual rent increases at 5% plus the local CPI, with a hard maximum of 10%, for most units more than 15 years old.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024); a limited small-landlord exception allows up to two months.",
                      "Deposits must be returned within 21 days of move-out with an itemized statement; no deductions for ordinary wear and tear.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "The ordinance extends coverage to many single-family homes and other units that AB 1482 would otherwise exempt.",
];

const redFlags = [
                      "A no-fault eviction notice that omits the two- (or three-) months' relocation payment the City requires.",
                      "A \"no reason needed\" termination in the first year — San Diego requires just cause from day one, so the notice is likely invalid.",
                      "An annual rent increase above AB 1482's 5%-plus-CPI cap (max 10%) on a covered unit.",
                      "A deposit above one month's rent from a landlord who doesn't qualify for the small-landlord exception.",
                      "No itemized statement or refund within 21 days of move-out, or deductions for ordinary wear and tear.",
                      "A lease clause waiving just-cause protection or the warranty of habitability — void under California and City law.",
];

const resources = [
  { name: "San Diego Housing Commission", desc: "Receives no-fault termination notices and publishes tenant-protection information and current relocation amounts." },
  { name: "Legal Aid Society of San Diego", desc: "Free civil legal help for low-income renters, including eviction defense and habitability cases; runs a tenant hotline." },
  { name: "Tenants Legal Center", desc: "San Diego firm focused on tenant-side disputes — deposits, repairs, and illegal evictions." },
  { name: "San Diego County Bar Lawyer Referral", desc: "Connects tenants with landlord-tenant attorneys for low-cost consultations." },
  { name: "City of San Diego – Tenant Protections", desc: "Official page on the Residential Tenant Protection Ordinance, just cause, and relocation rules." },
];

export default function SanDiegoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "San Diego", href: "https://leaseplain.com/united-states/california/san-diego" },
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
                <span>San Diego</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                San Diego, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                San Diego Tenant Rights: Just Cause, Relocation &amp; AB 1482
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                San Diego's Residential Tenant Protection Ordinance goes further than California's statewide law — just-cause protection starts on day one, no-fault moves require two to three months' relocation pay, and more units are covered. On top of it, AB 1482 caps most rent increases.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/san-diego" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My San Diego Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "San Diego's <strong>Tenant Protection Ordinance (2023)</strong> requires <strong>just cause from day one</strong> — not after 12 months.",
                  "<strong>No-fault evictions</strong> require relocation of <strong>2 months' rent</strong> (3 months for seniors or people with disabilities).",
                  "California's <strong>AB 1482</strong> still caps most increases at <strong>5% + CPI, max 10%</strong>.",
                  "Security deposits are capped at <strong>1 month's rent</strong> under AB 12 (effective July 2024).",
                  "The ordinance covers some units <strong>AB 1482 exempts</strong>, including many single-family rentals.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_san_diego_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Tenant Protection Ordinance &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    San Diego renters are protected by two overlapping laws. California's <strong>AB 1482</strong> caps annual rent increases at 5% plus local CPI (never above 10%) and requires just cause after 12 months. The City's own <strong>Residential Tenant Protection Ordinance</strong>, in effect since 2023, is stronger: it applies just-cause protection from the first day of tenancy and reaches some units AB 1482 leaves out.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The biggest practical difference is money. Where AB 1482 requires only one month's rent in relocation for a no-fault eviction, San Diego requires <strong>two months' rent — or three months for seniors and people with disabilities</strong> — and the landlord must notify the San Diego Housing Commission when they serve a no-fault notice. San Diego has no local price cap beyond AB 1482, so the rent-increase ceiling is the statewide 5%-plus-CPI figure.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">San Diego Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Which Rules Cover My San Diego Rental?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Start with the City's Tenant Protection Ordinance: it applies just-cause protection to most San Diego rentals from day one, including many single-family homes that AB 1482 exempts. For the rent-increase cap, look to AB 1482 — 5% plus local CPI, capped at 10%, on units more than 15 years old. Brand-new construction (under 15 years) is generally exempt from the AB 1482 price cap, but the City's just-cause and relocation rules can still apply. The San Diego Housing Commission can confirm coverage and the current relocation figures.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">San Diego Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for San Diego Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="san-diego" />


                <ContextCta variant="lease-check" ctaId="united_states_california_san_diego_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your San Diego lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local San Diego rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "San Francisco Tenant Rights", href: "/united-states/california/san-francisco" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in San Diego?</h2>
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
