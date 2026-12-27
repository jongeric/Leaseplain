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
  title: "Antioch CA Tenant Rights & Lease Review | Rent Stabilization, 2026 Cap | LeasePlain",
  description: "Your rights as an Antioch renter: the 2022 Rent Stabilization Ordinance (3% or 60% of CPI, whichever is less), just-cause eviction, the 12-month rule, and AB 1482 for newer units.",
  path: "/united-states/california/antioch",
});

const faqItems = [
  {
    q: "How much can rent go up in Antioch?",
    a: "Under Antioch's 2022 Rent Stabilization Ordinance, covered increases are capped at the lower of 3% or 60% of CPI.",
  },
  {
    q: "Does Antioch require just cause?",
    a: "Yes. The ordinance includes just-cause eviction protection.",
  },
  {
    q: "Who can help Antioch tenants?",
    a: "The City of Antioch Rent Program, Bay Area Legal Aid, ECHO Housing, and the Eviction Defense Center.",
  },
  {
    q: "What is the deposit limit?",
    a: "Most deposits are capped at one month's rent and returned within 21 days with an itemized statement.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/antioch",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/antioch",
};

const protections = [
  "Antioch's 2022 Rent Stabilization Ordinance caps covered increases at the lower of 3% or 60% of CPI.",
  "That formula is one of the tighter caps in the Bay Area.",
  "Just-cause eviction protection applies to covered units.",
  "The City of Antioch Rent Program administers the local rules.",
  "Most security deposits are capped at one month's rent and returned within 21 days.",
  "Entry generally requires at least 24 hours' written notice.",
  "Units outside local coverage may still fall under AB 1482.",
  "Self-help lockouts are prohibited.",
];

const redFlags = [
  "An Antioch increase above the lower of 3% or 60% of CPI on a covered unit.",
  "An eviction without just cause.",
  "A deposit above one month's rent.",
  "A deposit not returned within 21 days with an itemized statement.",
  "A termination notice that ignores the local just-cause rule.",
  "A lockout or utility shutoff.",
];

const resources = [
  { name: "City of Antioch Rent Program", desc: "Administers the Rent Stabilization Ordinance, publishes the CPI adjustment, and handles tenant questions. Information at antiochca.gov." },
  { name: "Bay Area Legal Aid", desc: "Free civil legal services for low-income Antioch and Contra Costa tenants facing eviction and conditions problems." },
  { name: "ECHO Housing", desc: "Rent-review, mediation, and fair-housing counseling for Contra Costa County tenants." },
  { name: "Eviction Defense Center (East Bay)", desc: "Representation and advice for East Bay tenants served with eviction papers." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Contra Costa County." },
];

export default function AntiochPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Antioch", href: "https://leaseplain.com/united-states/california/antioch" },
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
                <span>Antioch</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Antioch, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Antioch Tenant Rights: Rent Stabilization &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Antioch adopted a Rent Stabilization Ordinance in 2022. Covered increases are capped at the lower of 3% or 60% of CPI, with just-cause eviction protection.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/antioch" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Antioch Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Antioch adopted rent stabilization in <strong>2022</strong>.",
                  "Covered increases are capped at the <strong>lower of 3% or 60% of CPI</strong>.",
                  "Just-cause eviction protection applies.",
                  "The City of Antioch Rent Program is the local office.",
                  "ECHO Housing helps East Bay tenants.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_antioch_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Antioch's 2022 Rent Stabilization Ordinance</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Antioch adopted a Rent Stabilization Ordinance in 2022. On covered units, increases are capped at the lower of 3% or 60% of CPI, one of the tighter caps in the Bay Area.</p>
                  <p className="text-slate-700 leading-relaxed">The ordinance also requires just cause to evict. The City of Antioch Rent Program, Bay Area Legal Aid, ECHO Housing, and the Eviction Defense Center can help.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Antioch Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Antioch Unit Rent-Stabilized?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Antioch's ordinance generally covers units built before February 1, 1995, and excludes single-family homes, condos, government-owned and below-market units, dorms, and care facilities. Because the cap is the lower of 3% or 60% of CPI and the CPI figure is republished periodically, the City of Antioch's Rent Program is the place to confirm your unit's status and the current allowable increase. Units outside the local cap are still limited by AB 1482.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Antioch Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Antioch Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Antioch-Specific Notes: Rent Program and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Antioch adopted a Rent Stabilization Ordinance in 2022 that caps covered increases at the lower of 3% or 60% of CPI, with just-cause eviction protection.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The <strong>City of Antioch Rent Program</strong> is the local office.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Bay Area Legal Aid</strong>, <strong>ECHO Housing</strong>, and the <strong>Eviction Defense Center</strong> help tenants.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="antioch" />


                <ContextCta variant="lease-check" ctaId="united_states_california_antioch_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Antioch lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Antioch rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Antioch?</h2>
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
