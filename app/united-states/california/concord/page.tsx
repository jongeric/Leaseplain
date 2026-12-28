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
  title: "Concord CA Tenant Rights & Lease Review | Rent Stabilization, 5% Cap | LeasePlain",
  description: "Your rights as a Concord renter: the Residential Tenant Protection Program's 5% rent cap, just-cause eviction, no-fault relocation, the rent registry, and AB 1482 for exempt units.",
  path: "/united-states/california/concord",
});

const faqItems = [
  {
    q: "How much can my Concord rent go up in 2026?",
    a: "If your unit is covered by Concord's Residential Tenant Protection Program, the landlord may raise the rent by no more than a flat 5% per year. Single-family homes and condos are generally exempt from the local cap but may still be limited by California's AB 1482 (5% plus local CPI, capped at 10%). Because the ordinance was amended in 2025, confirm the current terms with the city's Rent Program.",
  },
  {
    q: "Does my landlord need a reason to evict me in Concord?",
    a: "Generally yes, if the landlord owns three or more units — the program requires just cause, with owners of two or fewer single-family homes or condos exempt from that requirement. At-fault grounds include non-payment, breach, criminal activity, or nuisance. No-fault terminations require relocation assistance and must be filed with the city's rent registry.",
  },
  {
    q: "Do I get relocation money if I'm evicted for no fault?",
    a: "Often yes. For a no-fault termination, Concord generally requires the landlord to pay relocation assistance tied to HUD Fair Market Rent plus an additional moving allowance. The exact amounts can change, so confirm the current figures with the city's Rent Program when you receive a no-fault notice.",
  },
  {
    q: "How much can my deposit be and when is it returned?",
    a: "California caps the security deposit at one month's rent (AB 12, effective July 2024), and the landlord must return it within 21 days of move-out with an itemized statement of any deductions. Deductions for ordinary wear and tear are not allowed. These statewide rules apply in Concord on top of the local program.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/concord",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/concord",
};

const protections = [
                      "Covered units may be raised by no more than a flat 5% per year under the Residential Tenant Protection Program.",
                      "Just cause is required to evict, generally for landlords who own three or more units.",
                      "At-fault grounds include non-payment, breach of a material lease term, criminal activity, and nuisance.",
                      "No-fault terminations require relocation assistance tied to HUD Fair Market Rent plus a moving allowance.",
                      "Landlords must file termination notices with the city's rent registry within 7 days of serving them.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Single-family homes and condos exempt from the local cap may still be protected under AB 1482.",
];

const redFlags = [
                      "An annual increase above the flat 5% cap on a covered unit.",
                      "A no-cause eviction by a landlord subject to the just-cause requirement.",
                      "A no-fault termination with no relocation assistance tied to HUD Fair Market Rent plus a moving allowance.",
                      "A termination notice the landlord never filed with the city's rent registry within 7 days.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A claimed AB 1482 exemption on a newer unit with no written exemption notice.",
];

const resources = [
  { name: "City of Concord Rent Program", desc: "Administers the Residential Tenant Protection Program, the rent registry, and relocation rules. Information at cityofconcord.org." },
  { name: "Bay Area Legal Aid", desc: "Free civil legal services for low-income Concord and Contra Costa tenants facing eviction and conditions problems." },
  { name: "ECHO Housing", desc: "Rent-review, mediation, and fair-housing counseling for Contra Costa County tenants." },
  { name: "Eviction Defense Center (East Bay)", desc: "Representation and advice for East Bay tenants served with eviction papers." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Contra Costa County." },
];

export default function ConcordPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Concord", href: "https://leaseplain.com/united-states/california/concord" },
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
                <span>Concord</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Concord, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Concord Tenant Rights: Rent Stabilization &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Concord's Residential Tenant Protection Program caps rent increases on covered units at a flat 5% a year, requires just cause to evict, pays relocation for no-fault moves, and runs a rent registry. The rules were updated in 2025.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/concord" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Concord Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Concord's <strong>Residential Tenant Protection Program</strong> (Municipal Code Chapter 19.40) caps annual increases on covered units at a flat <strong>5%</strong>.",
                  "<strong>Just cause</strong> is required to evict, generally for landlords who own <strong>three or more</strong> units.",
                  "No-fault evictions require <strong>relocation assistance</strong> tied to HUD Fair Market Rent plus a moving allowance.",
                  "Landlords must <strong>file termination notices</strong> with the city's rent registry within 7 days of serving them.",
                  "Newer or exempt units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_concord_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Residential Tenant Protection Program &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Concord's <strong>Residential Tenant Protection Program</strong> (Concord Municipal Code Chapter 19.40) caps annual rent increases on covered units at a flat <strong>5%</strong>. The program generally covers qualifying multifamily rental units built before February 1, 1995; single-family homes and condos are generally exempt from the local rent cap, though they may still be protected under California's statewide <strong>AB 1482</strong>. The rules were amended in 2025, so confirm the current terms with the city.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The program also requires <strong>just cause</strong> to evict — generally for landlords who own three or more units, with owners of two or fewer single-family homes or condos exempt from that requirement. At-fault grounds include non-payment, breach, criminal activity, or nuisance. For <strong>no-fault</strong> terminations, the landlord generally must pay <strong>relocation assistance</strong> tied to HUD Fair Market Rent plus a moving allowance, and must <strong>file termination notices</strong> with the city's rent registry within 7 days of serving them.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Concord Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Concord Unit Covered?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Concord's Residential Tenant Protection Program generally covers qualifying multifamily units built before February 1, 1995. Single-family homes and condos are generally exempt from the local 5% cap, but may still be protected under California's AB 1482 (5% plus local CPI, capped at 10%). The just-cause requirement generally applies to landlords who own three or more units. Because the ordinance was amended in 2025, confirm the current cap, exemptions, and relocation amounts with the city's Rent Stabilization program (cityofconcord.org).
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Concord Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Concord Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="concord" />


                <ContextCta variant="lease-check" ctaId="united_states_california_concord_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Concord lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Concord rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Concord?</h2>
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
