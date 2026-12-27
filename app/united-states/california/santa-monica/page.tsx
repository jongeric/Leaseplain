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
  title: "Santa Monica Tenant Rights & Lease Review | Rent Control Board, MAR | LeasePlain",
  description: "Your rights as a Santa Monica renter: the Rent Control Board, the 2026–27 General Adjustment (2.6%, capped at $70), Maximum Allowable Rent, registration, just cause, and AB 1482 for newer units.",
  path: "/united-states/california/santa-monica",
});

const faqItems = [
  {
    q: "How much can my Santa Monica rent go up in 2026?",
    a: "If your unit is covered by Santa Monica rent control, the General Adjustment for September 1, 2026 through August 31, 2027 is 2.6%, capped at $70 per month — the 2.6% applies in full when the Maximum Allowable Rent is below $2,674, and the $70 ceiling applies at or above that. The landlord must give at least 30 days' written notice. Units under AB 1482 instead can rise up to 5% plus local CPI, capped at 10%.",
  },
  {
    q: "What is the Maximum Allowable Rent?",
    a: "Each rent-controlled Santa Monica unit has a registered Maximum Allowable Rent (MAR) on file with the Rent Control Board. The landlord cannot lawfully charge above the MAR without Board authorization, and the yearly General Adjustment is applied to it. You can look up your unit's MAR with the Board.",
  },
  {
    q: "Does my landlord have to register my unit?",
    a: "For covered units, yes. Santa Monica landlords must register rent-controlled units with the Rent Control Board and pay the registration fee, and an unregistered unit generally cannot lawfully take a rent increase. Registration also establishes the Maximum Allowable Rent used to calculate increases.",
  },
  {
    q: "Can I be evicted without a reason in Santa Monica?",
    a: "Not from a covered unit. The city charter requires just cause to evict a rent-controlled tenant and defines the allowed grounds. No-fault evictions, such as an owner move-in or an Ellis Act withdrawal, require proper notice and relocation assistance. An eviction notice stating no just cause on a covered unit is defective.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/santa-monica",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/santa-monica",
};

const protections = [
                      "Covered units may be raised only by the Board's yearly General Adjustment — 2.6% for 2026–27, capped at $70 per month — with at least 30 days' written notice.",
                      "Each covered unit has a registered Maximum Allowable Rent; a landlord cannot lawfully charge above it without Board authorization.",
                      "Landlords must register covered units and pay the registration fee; an unregistered unit generally cannot take an increase.",
                      "The city charter requires just cause to evict a covered tenant and defines the allowed grounds.",
                      "No-fault evictions (owner move-in, Ellis Act withdrawal) require proper notice and relocation assistance under the charter.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Tenants can file petitions with the Rent Control Board over unlawful rent, failure to register, and decreased housing services.",
];

const redFlags = [
                      "An increase above the General Adjustment (2.6% for 2026–27, capped at $70/month) on a covered unit.",
                      "A rent above the registered Maximum Allowable Rent without Board authorization.",
                      "A rent increase on a unit the landlord has not registered with the Rent Control Board.",
                      "An eviction notice that states no just cause on a covered unit.",
                      "A no-fault eviction (owner move-in, Ellis Act) missing required notice or relocation assistance.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
];

const resources = [
  { name: "Santa Monica Rent Control Board", desc: "Enforces the rent-control charter amendment, sets the General Adjustment, registers units and the Maximum Allowable Rent, and hears petitions. Information at santamonica.gov." },
  { name: "Legal Aid Foundation of Los Angeles (LAFLA)", desc: "Free legal help for low-income Westside and LA-area tenants facing eviction and rent disputes." },
  { name: "Santa Monica City Attorney — Consumer Protection", desc: "Enforces tenant-harassment and consumer-protection laws affecting Santa Monica renters." },
  { name: "Legal Aid Foundation / Eviction Defense Network", desc: "Representation for tenants served with eviction papers in the Santa Monica and LA area." },
  { name: "Rent Control Board Public Information", desc: "Free counseling on registration, the Maximum Allowable Rent, the General Adjustment, and petitions." },
];

export default function SantaMonicaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Santa Monica", href: "https://leaseplain.com/united-states/california/santa-monica" },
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
                <span>Santa Monica</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Santa Monica, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Santa Monica Tenant Rights: Rent Control &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Santa Monica has one of California's oldest rent-control systems, run by an elected Rent Control Board. Covered units have a Maximum Allowable Rent, a capped yearly increase, mandatory registration, and strong just-cause eviction protection.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/santa-monica" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Santa Monica Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Santa Monica's <strong>Rent Control Board</strong> sets a <strong>Maximum Allowable Rent (MAR)</strong> for covered units.",
                  "The <strong>2026–27 General Adjustment is 2.6%</strong>, capped at <strong>$70 per month</strong> (the $70 ceiling applies at a MAR of $2,674 or more).",
                  "Landlords must <strong>register</strong> covered units — an unregistered unit generally cannot take an increase.",
                  "<strong>Just cause</strong> is required to evict, and the charter defines the allowed grounds and relocation rules.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) while keeping just-cause protection.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_santa_monica_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Rent Control Charter Amendment &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Santa Monica's rent control comes from a voter-approved <strong>Charter Amendment</strong>, enforced by an elected Rent Control Board. Covered units — generally those built before April 1979 — have a registered <strong>Maximum Allowable Rent (MAR)</strong>, and the Board sets a yearly <strong>General Adjustment</strong>: for September 1, 2026 through August 31, 2027 it is <strong>2.6%</strong>, with a cap of <strong>$70 per month</strong> (the 2.6% applies in full below a MAR of $2,674; the $70 ceiling applies at or above it). Landlords must give at least 30 days' written notice.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Landlords must <strong>register</strong> covered units with the Rent Control Board and pay the registration fee; an unregistered unit generally cannot lawfully raise the rent. Units built after April 1979, and those exempt under the state Costa-Hawkins Act, fall instead under California's <strong>AB 1482</strong>, which caps increases at 5% plus local CPI (never above 10%) and requires just cause after 12 months. The city charter also defines just-cause eviction requirements and relocation rules for covered tenancies.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Santa Monica Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Santa Monica Unit Rent-Controlled?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Most units built before April 1979 are covered by Santa Monica's rent control and have a registered Maximum Allowable Rent. Newer construction, and single-family homes or condos exempt under the state Costa-Hawkins Act, are usually outside the local rent cap — but AB 1482's statewide limit and the charter's just-cause rules still apply to most of them. The Santa Monica Rent Control Board (santamonica.gov) can confirm your unit's status and its current Maximum Allowable Rent.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Santa Monica Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Santa Monica Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="santa-monica" />


                <ContextCta variant="lease-check" ctaId="united_states_california_santa_monica_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Santa Monica lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Santa Monica rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Santa Monica?</h2>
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
