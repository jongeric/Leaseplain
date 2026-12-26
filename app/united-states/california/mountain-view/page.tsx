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
  title: "Mountain View Tenant Rights & Lease Review | CSFRA Rent Control, 2026 AGA | LeasePlain",
  description: "Your rights as a Mountain View renter: the CSFRA rent-stabilization law, the 2026 Annual General Adjustment (2.5%), the 10% banking cap, just-cause eviction, registration, and AB 1482 for newer units.",
  path: "/united-states/california/mountain-view",
});

const faqItems = [
  {
    q: "How much can my Mountain View rent go up in 2026?",
    a: "If your apartment is covered by the CSFRA, the landlord may raise the rent only by the Annual General Adjustment of 2.5% for September 1, 2026 through August 31, 2027, once per year, and only if 12 months have passed since the last increase and the owner is compliant and current on fees. Even with banked increases, the total cannot exceed 10% in a year. Units under AB 1482 instead can rise up to 5% plus local CPI, capped at 10%.",
  },
  {
    q: "Is my apartment covered by the CSFRA?",
    a: "The CSFRA generally covers apartments in buildings with three or more units built before February 1, 1995. Single-family homes, condos, and newer buildings are usually outside the rent cap, but AB 1482 and the CSFRA's just-cause protections still apply to most of them. The city's Rent Stabilization program can confirm your unit's status.",
  },
  {
    q: "What are banked rent increases?",
    a: "If a landlord does not take the full Annual General Adjustment in a year, the unused portion can be banked and added to a later increase. In Mountain View, however, any general increase including banked amounts cannot push the total above 10% in a single year. So banking cannot be used to impose a very large one-time jump.",
  },
  {
    q: "Can I be evicted without a reason in Mountain View?",
    a: "Not from a covered unit. The CSFRA requires just cause to evict and lists the allowed grounds. No-fault evictions, such as an owner move-in or withdrawal of the unit, require proper notice and relocation assistance. An eviction notice stating no just cause on a covered unit is defective, and you can raise it with the Rental Housing Committee.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/mountain-view",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/mountain-view",
};

const protections = [
                      "Covered apartments may be raised only once a year by the Annual General Adjustment — 2.5% for 2026–27 — with proper written notice.",
                      "Any general increase, including banked increases, cannot exceed 10% in a single year.",
                      "A landlord may apply the AGA only after 12 months since the last increase, with Rental Housing Fees paid and full CSFRA compliance.",
                      "Just cause is required to evict a tenant from a covered unit, and the CSFRA lists the allowed grounds.",
                      "No-fault evictions (owner move-in, withdrawal, demolition) require proper notice and relocation assistance under the CSFRA.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Tenants can petition the Rental Housing Committee over unlawful increases, non-compliance, and decreased housing services.",
];

const redFlags = [
                      "An annual increase above the AGA (2.5% for 2026–27) on a covered unit, with no Rental Housing Committee authorization.",
                      "A total increase above 10% in one year, even counting banked increases.",
                      "An increase applied before 12 months have passed since the last one, or while the landlord is out of compliance or behind on fees.",
                      "An eviction notice that states no just cause on a covered unit.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A no-fault eviction (owner move-in, withdrawal) missing required notice or relocation assistance.",
];

const resources = [
  { name: "Mountain View Rental Housing Committee / Rent Stabilization", desc: "Administers the CSFRA, sets the Annual General Adjustment, registers units, and hears tenant petitions. Information at mountainview.gov." },
  { name: "Project Sentinel", desc: "Free rent-stabilization counseling and dispute-resolution services for Mountain View tenants." },
  { name: "Law Foundation of Silicon Valley", desc: "Free legal help for low-income Santa Clara County tenants facing eviction and rent disputes." },
  { name: "Bay Area Legal Aid", desc: "Free civil legal services for low-income tenants, including illegal-eviction and conditions cases." },
  { name: "Community Legal Services in East Palo Alto (CLSEPA)", desc: "Tenant representation and advice for the Peninsula and South Bay." },
];

export default function MountainViewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Mountain View", href: "https://leaseplain.com/united-states/california/mountain-view" },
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
                <span>Mountain View</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Mountain View, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Mountain View Tenant Rights: CSFRA Rent Control &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Mountain View's voter-approved CSFRA gives covered apartments real rent control, run by a Rental Housing Committee. Increases are limited to a yearly Annual General Adjustment, every eviction needs just cause, and landlords must register and stay in compliance.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/mountain-view" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Mountain View Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "The <strong>Community Stabilization and Fair Rent Act (CSFRA)</strong> caps increases on covered apartments through a yearly <strong>Annual General Adjustment (AGA)</strong>.",
                  "The <strong>2026 AGA is 2.5%</strong>, effective September 1, 2026 through August 31, 2027.",
                  "An increase (including any banked increases) <strong>cannot exceed 10%</strong> in a single year.",
                  "Landlords may apply the AGA only if <strong>12 months</strong> have passed since the last increase and fees are paid and they are in compliance.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) while keeping just-cause protection.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_mountain_view_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The CSFRA &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Mountain View's <strong>Community Stabilization and Fair Rent Act (CSFRA)</strong>, enforced by an elected Rental Housing Committee, provides rent stabilization for most apartment buildings with <strong>three or more units built before February 1, 1995</strong>. Covered units can be raised only once a year by the <strong>Annual General Adjustment (AGA)</strong> — <strong>2.5% for September 1, 2026 through August 31, 2027</strong>. A landlord may apply the AGA only if at least 12 months have passed since the last increase, the annual Rental Housing Fees are paid, and the owner is otherwise in compliance with the CSFRA.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Unused increases can be banked and carried forward, but any general increase — banked amounts included — <strong>cannot exceed 10% in any single year</strong>. Newer construction and units exempt under the state Costa-Hawkins Act fall instead under California's <strong>AB 1482</strong>, which caps increases at 5% plus local CPI (never above 10%) and requires just cause after 12 months. Either way, the CSFRA's <strong>just-cause eviction</strong> rules protect most covered tenants.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Mountain View Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Mountain View Unit Covered by the CSFRA?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    The CSFRA generally covers apartments in buildings with three or more units built before February 1, 1995. Single-family homes, condos, and newer construction are usually outside the rent cap — but AB 1482's statewide limit and the CSFRA's just-cause rules still apply to most of them. The city's Rent Stabilization program (mountainview.gov) can confirm your unit's coverage, the registered rent, and the current AGA.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Mountain View Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Mountain View Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_california_mountain_view_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Mountain View lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Mountain View rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "San Jose Tenant Rights", href: "/united-states/california/san-jose" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Mountain View?</h2>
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
