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
  title: "Bell Gardens Tenant Rights & Lease Review | Rent Stabilization, 2026 Cap | LeasePlain",
  description: "Your rights as a Bell Gardens renter: the 2022 Rent Stabilization Ordinance (lower of 50% of CPI or 4%, 1.5% for 2025-26), registration, just-cause eviction, and AB 1482 for newer units.",
  path: "/united-states/california/bell-gardens",
});

const faqItems = [
  {
    q: "How much can my Bell Gardens rent go up in 2026?",
    a: "If your unit is covered by Bell Gardens' Rent Stabilization Ordinance, the landlord may raise the rent only by the lower of 50% of the CPI change or 4% — which is 1.5% for November 1, 2025 through October 31, 2026. The unit must also be registered and fees paid before an increase can take effect. Units under AB 1482 can instead rise up to 5% plus local CPI, capped at 10%.",
  },
  {
    q: "Does my landlord have to register my unit?",
    a: "Yes, for covered units. A Bell Gardens landlord may impose a rent increase only after registering the unit with the city and paying the required fees. A rent increase on an unregistered unit is a red flag you can raise with the city's housing office.",
  },
  {
    q: "Is my unit rent-stabilized in Bell Gardens?",
    a: "The ordinance generally covers units with a certificate of occupancy issued before February 1, 1995. Single-family homes, condos, and newer buildings are usually outside the local cap, but AB 1482 and the city's just-cause rules still apply to most of them. The city's housing office can confirm your unit's status.",
  },
  {
    q: "Can I be evicted without a reason in Bell Gardens?",
    a: "Not from a covered unit. The ordinance requires just cause to evict, and a notice without a valid ground does not hold up. No-fault evictions require proper notice and, where applicable, relocation assistance. Self-help evictions — lockouts or utility shutoffs — are illegal, and only a court can carry out an eviction.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/bell-gardens",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/bell-gardens",
};

const protections = [
                      "Covered units may be raised only by the lower of 50% of CPI or 4% — 1.5% for November 1, 2025 through October 31, 2026.",
                      "A landlord may raise the rent only after registering the unit with the city and paying the required fees.",
                      "Just cause is required to end a covered tenancy, and a notice without a valid ground does not hold up.",
                      "No-fault evictions require proper notice and, where applicable, relocation assistance.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Units the local ordinance does not cover are still limited by AB 1482 (5% plus local CPI, capped at 10%).",
                      "Retaliation and self-help evictions (lockouts, utility shutoffs) are prohibited.",
];

const redFlags = [
                      "An annual increase above the current cap (1.5% for November 2025–October 2026) on a covered unit.",
                      "A rent increase on a unit the landlord has not registered with the city.",
                      "An eviction notice that states no just cause on a covered unit.",
                      "A no-fault eviction missing required notice or, where applicable, relocation assistance.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A claimed AB 1482 exemption on a newer unit with no written exemption notice.",
];

const resources = [
  { name: "City of Bell Gardens Housing / Rent Stabilization", desc: "Administers the Rent Stabilization Ordinance, registration, and the annual cap. Information at bellgardens.org." },
  { name: "Housing Rights Center", desc: "Free fair-housing and landlord-tenant counseling for Bell Gardens and LA-area tenants." },
  { name: "Legal Aid Foundation of Los Angeles (LAFLA)", desc: "Free legal help for low-income southeast LA County tenants facing eviction and rent disputes." },
  { name: "Neighborhood Legal Services of LA County (NLSLA)", desc: "Free civil legal help for southeast LA County tenants, including eviction defense." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Los Angeles County." },
];

export default function BellGardensPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Bell Gardens", href: "https://leaseplain.com/united-states/california/bell-gardens" },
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
                <span>Bell Gardens</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Bell Gardens, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Bell Gardens Tenant Rights: Rent Stabilization &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Bell Gardens adopted a Rent Stabilization Ordinance in 2022 that caps increases on covered units at the lower of 50% of CPI or 4% — one of the tightest caps in LA County — with registration and just-cause eviction.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/bell-gardens" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Bell Gardens Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Bell Gardens' <strong>Rent Stabilization Ordinance</strong> (Ordinance 925, 2022) caps increases on covered units at the <strong>lower of 50% of CPI or 4%</strong>.",
                  "The cap for <strong>November 1, 2025 through October 31, 2026 is 1.5%</strong>.",
                  "A landlord may raise rent only after <strong>registering</strong> the unit and paying the required fees.",
                  "<strong>Just cause</strong> is required to end a covered tenancy.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) while keeping just-cause protection.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_bell_gardens_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Rent Stabilization Ordinance &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Bell Gardens adopted its <strong>Rent Stabilization Ordinance (Ordinance No. 925)</strong> in 2022, effective October 12, 2022. It caps annual rent increases on covered units at the <strong>lower of 50% of the CPI change or 4%</strong> — one of the tightest caps in Los Angeles County. For <strong>November 1, 2025 through October 31, 2026 the cap is 1.5%</strong>, the CPI-based result for the current year.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    A landlord may impose an increase <strong>only after registering the unit</strong> with the city and paying the required fees. The ordinance also requires <strong>just cause</strong> to end a covered tenancy. Coverage generally runs to units with a certificate of occupancy issued before February 1, 1995; newer buildings and those exempt under the state Costa-Hawkins Act fall under California's <strong>AB 1482</strong> (5% plus local CPI, capped at 10%), while Bell Gardens' just-cause rules still protect most tenants.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bell Gardens Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Bell Gardens Unit Rent-Stabilized?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Bell Gardens' ordinance generally covers units with a certificate of occupancy issued before February 1, 1995. Single-family homes, condos, and newer construction are usually outside the local cap — but AB 1482's statewide limit and the city's just-cause rules still apply to most of them. Because the cap is the lower of 50% of CPI or 4% and the unit must be registered before an increase, the city's housing office is the place to confirm your unit's status and the current allowable increase.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bell Gardens Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Bell Gardens Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_california_bell_gardens_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Bell Gardens lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Bell Gardens rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Bell Gardens?</h2>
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
