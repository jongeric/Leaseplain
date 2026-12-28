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
  title: "Hayward Tenant Rights & Lease Review | Rent Stabilization, 5% Cap | LeasePlain",
  description: "Your rights as a Hayward renter: the Residential Rent Stabilization Ordinance's 5% annual cap, the 10% banking ceiling, just-cause eviction, registration, and AB 1482 for newer units.",
  path: "/united-states/california/hayward",
});

const faqItems = [
  {
    q: "How much can rent go up in Hayward?",
    a: "Hayward's Residential Rent Stabilization Ordinance caps covered increases at a flat 5% a year. Banked increases can raise the ceiling, but never above 10% in a year.",
  },
  {
    q: "Is Hayward's cap tied to CPI?",
    a: "No. Hayward uses a flat 5% cap, not a CPI figure.",
  },
  {
    q: "Who can help Hayward tenants?",
    a: "The City of Hayward Rent Stabilization Program, ECHO Housing, Centro Legal de la Raza, Bay Area Legal Aid, and the Eviction Defense Center.",
  },
  {
    q: "What is the deposit limit?",
    a: "Most deposits are capped at one month's rent and returned within 21 days with an itemized statement.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/hayward",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/hayward",
};

const protections = [
  "Hayward's Residential Rent Stabilization Ordinance caps covered increases at a flat 5% a year.",
  "The cap is a flat percentage, not a CPI adjustment.",
  "Banked increases can raise the ceiling, but never above 10% in a year.",
  "Just-cause eviction protection applies to covered units.",
  "The City of Hayward Rent Stabilization Program administers the ordinance.",
  "Most security deposits are capped at one month's rent and returned within 21 days.",
  "Entry generally requires at least 24 hours' written notice.",
  "Self-help lockouts are prohibited.",
];

const redFlags = [
  "A Hayward increase above the flat 5% cap on a covered unit, unless a banked increase applies.",
  "A banked increase that pushes the total above 10% in a year.",
  "An eviction without just cause.",
  "A deposit above one month's rent.",
  "A deposit not returned within 21 days with an itemized statement.",
  "A lockout or utility shutoff.",
];

const resources = [
  { name: "City of Hayward Rent Stabilization Program", desc: "Administers the Residential Rent Stabilization Ordinance, registers units, and handles tenant petitions. Information at hayward-ca.gov." },
  { name: "ECHO Housing", desc: "Free rent-review, mediation, and fair-housing counseling for Hayward and Alameda County tenants." },
  { name: "Centro Legal de la Raza", desc: "Free legal help for low-income East Bay tenants facing eviction and rent disputes." },
  { name: "Bay Area Legal Aid", desc: "Free civil legal services for low-income tenants, including illegal-eviction and conditions cases." },
  { name: "Eviction Defense Center (East Bay)", desc: "Representation for East Bay tenants served with eviction papers." },
];

export default function HaywardPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Hayward", href: "https://leaseplain.com/united-states/california/hayward" },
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
                <span>Hayward</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Hayward, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Hayward Tenant Rights: Rent Stabilization &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Hayward's Residential Rent Stabilization Ordinance caps covered increases at a flat 5% a year, not a CPI figure. Banked increases can raise the ceiling, but never above 10% in a year.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/hayward" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Hayward Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Hayward caps covered increases at a <strong>flat 5% a year</strong>.",
                  "The Hayward cap is <strong>not a CPI figure</strong>.",
                  "Banked increases can raise the ceiling, but never above <strong>10%</strong> in a year.",
                  "Just-cause eviction protection applies.",
                  "The City of Hayward Rent Stabilization Program is the local office.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_hayward_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Hayward's Flat 5% Rent Cap</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Hayward's Residential Rent Stabilization Ordinance caps rent increases on covered units at a flat 5% a year. Unlike many Bay Area cities, that cap is not a CPI figure.</p>
                  <p className="text-slate-700 leading-relaxed">Banked increases can raise the ceiling, but never above 10% in a year. Just-cause eviction protection also applies. The City of Hayward Rent Stabilization Program, ECHO Housing, and Centro Legal de la Raza can help.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Hayward Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Hayward Unit Rent-Stabilized?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Hayward's RRSO generally covers most older multi-unit rentals, while single-family homes, condos, and newer construction are usually outside the local cap — though AB 1482's statewide limit and Hayward's just-cause rules still apply to most of them. Because coverage turns on the building's age and type, the City of Hayward's Rent Stabilization Program is the place to confirm your unit's status before relying on the 5% cap.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Hayward Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Hayward Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Hayward-Specific Notes: Flat Cap and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Hayward's Residential Rent Stabilization Ordinance caps covered increases at a flat 5% a year, not a CPI figure. Banked increases can raise the ceiling, but never above 10% in a year, and just-cause eviction protection applies.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The <strong>City of Hayward Rent Stabilization Program</strong> is the local office.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>ECHO Housing</strong>, <strong>Centro Legal de la Raza</strong>, and <strong>Bay Area Legal Aid</strong> help tenants.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="hayward" />


                <ContextCta variant="lease-check" ctaId="united_states_california_hayward_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Hayward lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Hayward rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Oakland Tenant Rights", href: "/united-states/california/oakland" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Hayward?</h2>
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
