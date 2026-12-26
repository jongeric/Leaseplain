import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Globe, ChevronRight, Upload, CheckCircle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import ReviewedByline from "@/components/ReviewedByline";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import KeyTakeaways from "@/components/KeyTakeaways";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";
import { UsStateQuickLinks } from "@/components/UsQuickLinks";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "New York Tenant Rights 2026: Rent Stabilization, Deposits & Eviction | LeasePlain",
  description: "Learn about New York tenant rights under the Housing Stability & Tenant Protection Act, rent stabilization, and DHCR oversight. Plus deposit limits, eviction notice periods, and a New York City guide.",
  path: "/united-states/new-york",
});

const nyProtections = [
  "The Housing Stability and Tenant Protection Act of 2019 (HSTPA) strengthened rent stabilization protections for over one million New York City apartments.",
  "Rent-stabilized tenants are entitled to lease renewals — landlords cannot refuse without legal cause.",
  "Security deposits in New York are capped at one month's rent for most residential tenancies.",
  "Landlords must return security deposits within 14 days of tenancy end with an itemized statement of deductions.",
  "The Division of Housing and Community Renewal (DHCR) oversees rent stabilization and handles tenant complaints.",
  "Landlords are prohibited from harassing tenants in rent-stabilized buildings to force them out (tenant harassment is a violation under state law).",
  "Free right to counsel in eviction proceedings is available in New York City for qualifying low-income tenants.",
];

const cities = [
  { name: "New York City", href: "/united-states/new-york/new-york-city", desc: "Rent stabilization, DHCR, free right to counsel in evictions" },
  { name: "Buffalo", href: "/united-states/new-york/buffalo", desc: "Statewide HSTPA protections; Good Cause not yet adopted locally" },
  { name: "Rochester", href: "/united-states/new-york/rochester", desc: "Opted into Good Cause Eviction; statewide HSTPA deposit and notice rules" },
  { name: "Albany", href: "/united-states/new-york/albany", desc: "First city outside NYC to opt into Good Cause Eviction; HSTPA rules" },
  { name: "Yonkers", href: "/united-states/new-york/yonkers", desc: "ETPA rent stabilization; increases set by the Westchester Rent Guidelines Board" },
  { name: "Kingston", href: "/united-states/new-york/kingston", desc: "First upstate city to adopt ETPA rent stabilization; recent rent freezes" },
  { name: "Ithaca", href: "/united-states/new-york/ithaca", desc: "Opted into Good Cause Eviction; statewide HSTPA deposit and notice rules" },
  { name: "New Rochelle", href: "/united-states/new-york/new-rochelle", desc: "ETPA rent stabilization plus Good Cause Eviction (adopted 2025)" },
  { name: "Poughkeepsie", href: "/united-states/new-york/poughkeepsie", desc: "City and town opted into Good Cause Eviction; statewide HSTPA rules" },
  { name: "Beacon", href: "/united-states/new-york/beacon", desc: "Opted into Good Cause Eviction; statewide HSTPA deposit and notice rules" },
  { name: "Newburgh", href: "/united-states/new-york/newburgh", desc: "Opted into Good Cause Eviction in 2024; statewide HSTPA rules" },
];

const faqItems = [
                  { q: "Does New York have rent control?", a: "Yes. New York has one of the most extensive rent regulation systems in the US. New York City has rent-stabilized and rent-controlled apartments. The 2019 Housing Stability and Tenant Protection Act strengthened these protections significantly." },
                  { q: "What is the security deposit limit in New York?", a: "New York caps security deposits at one month's rent for most residential tenancies under the 2019 tenant protection law. This applies statewide for most leases." },
                  { q: "How does rent stabilization work in New York?", a: "Rent-stabilized apartments in New York City have regulated rents that can only increase by amounts set annually by the Rent Guidelines Board. Tenants have the right to lease renewals, and landlords cannot refuse to renew without legal cause." },
                  { q: "What notice is required for eviction in New York?", a: "New York landlords must give proper written notice before starting eviction proceedings. For non-payment, a 14-day notice. For month-to-month tenancies, notice scales with tenancy length: 30 days (under 1 year), 60 days (1–2 years), or 90 days (2+ years)." },
                  { q: "What are tenant rights in New York regarding repairs?", a: "New York landlords must maintain apartments in a habitable condition. Tenants can file a complaint with the city's Department of Housing Preservation and Development (HPD) for serious violations. Serious code violations can result in civil penalties for landlords." }
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/new-york",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/new-york",
};

export default function NewYorkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "United States", href: "https://leaseplain.com/united-states" },
        { name: "New York", href: "https://leaseplain.com/united-states/new-york" },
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
              <span>New York</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              Plain-English State Guide
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              New York Tenant Rights 2026: Rent Stabilization, Deposits &amp; Eviction
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              New York has some of the strongest tenant protections in the United States, anchored by
              the 2019 Housing Stability and Tenant Protection Act and New York City's rent stabilization
              system. Here&apos;s what New York tenants need to know about deposits, rent increases, repairs,
              and eviction.
            </p>
            <UsStateQuickLinks cities={[
              { label: "New York City tenant rights", href: "/united-states/new-york/new-york-city" },
              { label: "Buffalo tenant rights", href: "/united-states/new-york/buffalo" },
              { label: "Rochester tenant rights", href: "/united-states/new-york/rochester" },
              { label: "Albany tenant rights", href: "/united-states/new-york/albany" },
              { label: "Yonkers tenant rights", href: "/united-states/new-york/yonkers" },
              { label: "Kingston tenant rights", href: "/united-states/new-york/kingston" },
              { label: "Ithaca tenant rights", href: "/united-states/new-york/ithaca" },
              { label: "New Rochelle tenant rights", href: "/united-states/new-york/new-rochelle" },
              { label: "Poughkeepsie tenant rights", href: "/united-states/new-york/poughkeepsie" },
              { label: "Beacon tenant rights", href: "/united-states/new-york/beacon" },
              { label: "Newburgh tenant rights", href: "/united-states/new-york/newburgh" },
            ]} />
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <KeyTakeaways items={[
                "New York has one of the strongest <strong>rent-regulation</strong> systems; NYC has rent-stabilized and rent-controlled units.",
                "Security deposits are capped at <strong>one month's rent</strong> statewide (2019 HSTPA).",
                "<strong>Rent-stabilized</strong> tenants get guaranteed renewals; increases are set by the Rent Guidelines Board.",
                "Eviction notice scales with tenancy: <strong>14 days for non-payment</strong>; 30 / 60 / 90 days for month-to-month by length.",
                "Landlords must keep units <strong>habitable</strong> — report serious violations to NYC HPD.",
              ]} />
              <ContextCta variant="lease-check" ctaId="united_states_new_york_after_takeaways" />
              <ReviewedByline updated="October 2026" jurisdiction="New York Real Property Law & HSTPA" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">New York Tenancy Law Overview</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  New York tenancy law operates at two levels: New York State sets baseline protections
                  for all renters, and New York City adds an additional layer through its rent
                  stabilization and rent control systems. The 2019 HSTPA significantly strengthened
                  both layers — closing loopholes that had allowed landlords to deregulate apartments,
                  capping security deposits, and expanding protections against harassment and
                  retaliatory eviction.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Outside of New York City, most New York State renters are market-rate tenants
                  without rent stabilization protections. They are covered by the Real Property Law
                  and a series of state-level tenant protections enacted through the HSTPA, including
                  the security deposit cap, notice requirements, and anti-harassment provisions.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Key New York Tenant Protections</h2>
                <ul className="flex flex-col gap-3">
                  {nyProtections.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <h3 className="font-semibold text-blue-900 mb-3">The HSTPA: A Landmark 2019 Reform</h3>
                <p className="text-sm text-blue-800 leading-relaxed">
                  The Housing Stability and Tenant Protection Act of 2019 was the most significant
                  expansion of tenant rights in New York in decades. Key changes included: eliminating
                  "vacancy bonuses" that landlords used to rapidly increase stabilized rents between
                  tenancies; capping security deposits at one month's rent statewide; requiring
                  longer notice periods for large rent increases and lease non-renewals; and
                  strengthening protections against tenant harassment in stabilized buildings.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">New York Cities</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {cities.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      className="block bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                          {c.name}
                        </h3>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors mt-0.5" aria-hidden="true" />
                      </div>
                      <p className="text-sm text-slate-600">{c.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>

              <ContextCta variant="lease-check" ctaId="united_states_new_york_before_faq" />
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Upload your New York lease for a free plain-English review of its key terms and red flags.
                </p>
                <Link
                  href="/upload"
                  className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Lease
                </Link>
                <p className="text-xs text-blue-200 mt-3 text-center">Not legal advice</p>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Pages</h3>
                <ul className="flex flex-col gap-2">
                  {[
                    { label: "New York City Lease Help", href: "/united-states/new-york/new-york-city" },
                    { label: "United States Overview", href: "/united-states" },
                      { label: "How much can my landlord raise rent in New York?", href: "/answers/how-much-can-my-landlord-raise-rent-in-new-york" },
                      { label: "What is the security deposit limit in New York?", href: "/answers/what-is-the-security-deposit-limit-in-new-york" },
                      { label: "Can my landlord enter without notice in New York?", href: "/answers/can-my-landlord-enter-without-notice-in-new-york" },
                      { label: "How much notice to evict in New York?", href: "/answers/how-much-notice-to-evict-in-new-york" },
                    { label: "California Tenant Rights", href: "/united-states/california" },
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
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800">
                <strong>General information, not legal advice.</strong> Confirm with New York's Real Property Law, the HSTPA, or a New York attorney.
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
    </>
  );
}
