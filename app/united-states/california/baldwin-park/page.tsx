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
  title: "Baldwin Park Tenant Rights & Lease Review | Rent Stabilization, 2026 Cap | LeasePlain",
  description: "Your rights as a Baldwin Park renter: the Rent Stabilization Ordinance (lesser of 5% or CPI, 3.7% for 2026), just-cause eviction, relocation, registration, and AB 1482 for newer units.",
  path: "/united-states/california/baldwin-park",
});

const faqItems = [
  {
    q: "How much can my Baldwin Park rent go up in 2026?",
    a: "If your unit is covered by Baldwin Park's Rent Stabilization Ordinance, the landlord may raise the rent only by the lower of 5% or the April-to-April CPI change — which is 3.7% for increases effective August 1, 2026 — with a 1% floor. Units under AB 1482 can instead rise up to 5% plus local CPI, capped at 10%.",
  },
  {
    q: "When does the cap change?",
    a: "Baldwin Park's cap resets each August, based on the April-to-April change in the Los Angeles–Long Beach–Anaheim CPI. For August 1, 2026 the cap is 3.7%. Landlords may take only one increase per 12-month period, and may always raise at least 1% even when CPI is lower.",
  },
  {
    q: "Is my unit rent-stabilized in Baldwin Park?",
    a: "The ordinance generally covers units built before January 1, 1995. Single-family homes, condos, and newer buildings are usually outside the local cap, but AB 1482 and the city's just-cause rules still apply to most of them. The City of Baldwin Park's Rent Stabilization program can confirm your unit's status.",
  },
  {
    q: "Can I be evicted without a reason in Baldwin Park?",
    a: "Not from a covered unit. The ordinance requires just cause to evict and lists the allowed grounds, and a hearing officer decides just-cause petitions. No-fault evictions require proper notice and relocation assistance. Self-help evictions — lockouts or utility shutoffs — are illegal, and only a court can carry out an eviction.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/baldwin-park",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/baldwin-park",
};

const protections = [
                      "Covered units may be raised only by the lower of 5% or CPI — 3.7% for increases effective August 1, 2026 — with a 1% floor.",
                      "The cap resets each August based on the April-to-April CPI change.",
                      "Just cause is required to evict a tenant from a covered unit, and the ordinance lists the allowed grounds.",
                      "No-fault evictions require proper notice and relocation assistance; a hearing officer decides just-cause petitions.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Units the local ordinance does not cover are still limited by AB 1482 (5% plus local CPI, capped at 10%).",
                      "Retaliation and self-help evictions (lockouts, utility shutoffs) are prohibited.",
];

const redFlags = [
                      "An annual increase above the current cap (3.7% for August 2026) on a covered unit.",
                      "More than one rent increase in a 12-month period.",
                      "An eviction notice that states no just cause on a covered unit.",
                      "A no-fault eviction missing required notice or relocation assistance.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A claimed AB 1482 exemption on a newer unit with no written exemption notice.",
];

const resources = [
  { name: "City of Baldwin Park Rent Stabilization Program", desc: "Administers the Rent Stabilization Ordinance, publishes the annual cap, and handles just-cause petitions. Information at baldwinpark.com." },
  { name: "Housing Rights Center", desc: "Free fair-housing and landlord-tenant counseling for Baldwin Park and LA-area tenants." },
  { name: "Legal Aid Foundation of Los Angeles (LAFLA)", desc: "Free legal help for low-income San Gabriel Valley tenants facing eviction and rent disputes." },
  { name: "Neighborhood Legal Services of LA County (NLSLA)", desc: "Free civil legal help for San Gabriel Valley tenants, including eviction defense." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Los Angeles County." },
];

export default function BaldwinParkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Baldwin Park", href: "https://leaseplain.com/united-states/california/baldwin-park" },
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
                <span>Baldwin Park</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Baldwin Park, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Baldwin Park Tenant Rights: Rent Stabilization &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Baldwin Park's Rent Stabilization Ordinance caps increases on covered units at the lower of 5% or CPI, with just-cause eviction and relocation protections decided by a hearing officer. The cap resets each August.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/baldwin-park" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Baldwin Park Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Baldwin Park's <strong>Rent Stabilization Ordinance</strong> (Municipal Code Chapter 117) caps increases on covered units at the <strong>lower of 5% or CPI</strong>.",
                  "The <strong>2026 cap is 3.7%</strong>, effective August 1, 2026; landlords may always raise at least 1%.",
                  "The cap resets each <strong>August</strong>, based on the April-to-April CPI change.",
                  "<strong>Just cause</strong> is required to evict, with relocation for no-fault moves and a hearing officer deciding petitions.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) while keeping just-cause protection.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_baldwin_park_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Rent Stabilization Ordinance &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Baldwin Park's <strong>Rent Stabilization Ordinance</strong> (Baldwin Park Municipal Code Chapter 117) caps annual rent increases on covered units at the <strong>lesser of 5% or the April-to-April change in the Los Angeles–Long Beach–Anaheim CPI</strong>. For increases effective <strong>August 1, 2026 the cap is 3.7%</strong>, and the cap resets each August. Landlords may always raise the rent by at least 1%, even when CPI is lower.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The ordinance requires <strong>just cause</strong> to end a tenancy, pays <strong>relocation assistance</strong> for no-fault moves, and routes just-cause petitions to a third-party hearing officer. Coverage generally runs to units built before January 1, 1995; newer buildings and those exempt under the state Costa-Hawkins Act fall under California's <strong>AB 1482</strong> (5% plus local CPI, capped at 10%), while Baldwin Park's just-cause rules still protect most tenants.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Baldwin Park Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Baldwin Park Unit Rent-Stabilized?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Baldwin Park's ordinance generally covers units built before January 1, 1995. Single-family homes, condos, and newer construction are usually outside the local cap — but AB 1482's statewide limit and the city's just-cause rules still apply to most of them. Because the cap is the lower of 5% or CPI and resets each August, the City of Baldwin Park's Rent Stabilization program is the place to confirm your unit's status and the current allowable increase.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Baldwin Park Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Baldwin Park Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_california_baldwin_park_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Baldwin Park lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Baldwin Park rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Baldwin Park?</h2>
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
