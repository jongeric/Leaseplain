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
  title: "Antioch CA Tenant Rights & Lease Review | Rent Stabilization, 2026 Cap | LeasePlain",
  description: "Your rights as an Antioch renter: the 2022 Rent Stabilization Ordinance (3% or 60% of CPI, whichever is less), just-cause eviction, the 12-month rule, and AB 1482 for newer units.",
  path: "/united-states/california/antioch",
});

const faqItems = [
  {
    q: "How much can my Antioch rent go up in 2026?",
    a: "If your unit is covered by Antioch's Rent Stabilization Ordinance, the landlord may raise the rent only by the lower of 3% or 60% of the regional CPI change, once per 12-month period. Recent CPI-based caps have landed around 2%, but the city republishes the figure periodically, so confirm the current number with the Rent Program. Units under AB 1482 can instead rise up to 5% plus local CPI, capped at 10%.",
  },
  {
    q: "Is my unit rent-stabilized in Antioch?",
    a: "Antioch's ordinance generally covers units built before February 1, 1995, and excludes single-family homes, condos, government-owned and below-market units, dorms, and care facilities. Units outside the local cap are still limited by California's AB 1482. The City of Antioch Rent Program can confirm your unit's status.",
  },
  {
    q: "How often can my landlord raise the rent?",
    a: "Once per 12-month period for covered units. Antioch's ordinance requires at least 12 months between increases, and each increase is capped at the lower of 3% or 60% of CPI. A second increase within the same 12 months, or an increase above the cap, is a red flag you can raise with the Rent Program.",
  },
  {
    q: "Can I be evicted without a reason in Antioch?",
    a: "Not from a covered unit. The ordinance requires just cause to evict. No-fault evictions, such as an owner move-in or withdrawal of the unit, require proper notice and relocation assistance. Self-help evictions — lockouts or utility shutoffs — are illegal, and only a court can carry out an eviction.",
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
                      "Covered units may be raised only by the lower of 3% or 60% of CPI — recently around 2% — once per 12-month period.",
                      "The ordinance requires at least 12 months between rent increases.",
                      "Just cause is required to evict a tenant from a covered unit.",
                      "No-fault evictions (owner move-in, withdrawal, substantial repairs) require proper notice and relocation assistance.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Units the local ordinance does not cover are still limited by AB 1482 (5% plus local CPI, capped at 10%).",
                      "Retaliation and self-help evictions (lockouts, utility shutoffs) are prohibited.",
];

const redFlags = [
                      "An annual increase above the current cap (the lower of 3% or 60% of CPI — recently around 2%) on a covered unit.",
                      "More than one rent increase in a 12-month period.",
                      "An eviction notice that states no just cause on a covered unit.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A no-fault eviction missing required notice or relocation assistance.",
                      "Threats of lockout or utility shutoff — illegal self-help eviction.",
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
                Antioch adopted a Rent Stabilization Ordinance in 2022 that caps increases on covered units at the lower of 3% or 60% of CPI — one of the tighter caps in the Bay Area — with just-cause eviction protection.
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
                  "Antioch's <strong>Rent Stabilization Ordinance</strong> (effective November 2022) caps increases on covered units at the <strong>lower of 3% or 60% of CPI</strong>.",
                  "Recent CPI-based caps have landed around <strong>2%</strong> — the city republishes the figure periodically.",
                  "Landlords may raise rent only once per <strong>12 months</strong>.",
                  "<strong>Just cause</strong> is required to evict from covered units.",
                  "Newer or exempt units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_antioch_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Rent Stabilization Ordinance &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Antioch adopted a <strong>Rent Stabilization Ordinance</strong>, effective November 2022, that caps annual rent increases on covered units at the <strong>lower of 3% or 60% of the change in the San Francisco–Oakland–Hayward CPI</strong>. Because the CPI-based figure has been low, recent caps have landed around <strong>2%</strong> — the city republishes the exact figure periodically, so confirm the current number with the Rent Program. The ordinance requires at least 12 months between increases.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The ordinance generally covers units built before February 1, 1995, and excludes single-family homes, condominiums, government-owned and below-market units, dorms, and care facilities. It also provides <strong>just cause</strong> for eviction on covered units. Units the local ordinance does not cover fall under California's <strong>AB 1482</strong> (5% plus local CPI, capped at 10%), while Antioch's just-cause rules still protect most tenants.
                  </p>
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
