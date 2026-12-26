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
  title: "Alameda CA Tenant Rights & Lease Review | Rent Control, 2026 AGA | LeasePlain",
  description: "Your rights as an Alameda renter: the Rent Program's Annual General Adjustment (2.7% for 2026-27), the banking limit, just-cause eviction, registration, and AB 1482 for newer units.",
  path: "/united-states/california/alameda",
});

const faqItems = [
  {
    q: "How much can my Alameda rent go up in 2026?",
    a: "If your unit is covered by Alameda's rent ordinance, the landlord may raise the rent only by the Annual General Adjustment of 2.7% for September 1, 2026 through August 31, 2027 (70% of regional CPI), once per 12-month period. Even using banked increases, the most that can be charged this cycle is 5.7%. Units under AB 1482 can instead rise up to 5% plus local CPI, capped at 10%.",
  },
  {
    q: "Is my unit rent-controlled in Alameda?",
    a: "Alameda's cap generally covers units at multi-unit properties (two or more units on a legal lot) built before February 1995. Single-family homes, condos, and newer construction are usually outside the local cap, but AB 1482 and the city's just-cause rules still apply to most of them. The Alameda Rent Program can confirm your unit's status.",
  },
  {
    q: "What is the banking limit in Alameda?",
    a: "If a landlord does not take the full Annual General Adjustment in a year, the unused amount can be banked. But even using banked increases, the total charged in a 12-month period cannot exceed the AGA plus 3% — which works out to 5.7% for the 2026–27 cycle.",
  },
  {
    q: "Can I be evicted without a reason in Alameda?",
    a: "Not from a covered unit. The ordinance requires just cause to evict and lists the allowed grounds. No-fault evictions, such as an owner move-in or withdrawal of the unit, require proper notice and relocation assistance. An eviction notice stating no just cause on a covered unit is defective, and you can raise it with the Rent Program.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/alameda",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/alameda",
};

const protections = [
                      "Covered units may be raised only by the Annual General Adjustment — 2.7% for 2026–27 (70% of CPI) — once per 12-month period.",
                      "The AGA is never more than 5% nor less than 1%, and with banked increases the most that can be charged this cycle is 5.7%.",
                      "Just cause is required to evict a tenant from a covered unit, and the ordinance lists the allowed grounds.",
                      "No-fault evictions (owner move-in, withdrawal, substantial repairs) require proper notice and relocation assistance.",
                      "For new tenancies starting on or after August 6, 2026, landlords may not charge fees for utilities that are not separately metered.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Tenants can petition the Rent Program over unlawful increases and decreased housing services.",
];

const redFlags = [
                      "An annual increase above the AGA (2.7% for 2026–27) on a covered unit, with no Rent Program authorization.",
                      "A total increase above 5.7% this cycle, even counting banked increases.",
                      "More than one rent increase in a 12-month period.",
                      "An eviction notice that states no just cause on a covered unit.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A fee for non-separately-metered utilities on a new tenancy starting on or after August 6, 2026.",
];

const resources = [
  { name: "Alameda Rent Program", desc: "Administers the rent ordinance, sets the Annual General Adjustment, registers units, and hears tenant petitions. Information at alamedarentprogram.org." },
  { name: "ECHO Housing", desc: "Free rent-review, mediation, and fair-housing counseling for Alameda and Alameda County tenants." },
  { name: "Centro Legal de la Raza", desc: "Free legal help for low-income East Bay tenants facing eviction and rent disputes." },
  { name: "Bay Area Legal Aid", desc: "Free civil legal services for low-income tenants, including illegal-eviction and conditions cases." },
  { name: "Eviction Defense Center (East Bay)", desc: "Representation for East Bay tenants served with eviction papers." },
];

export default function AlamedaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Alameda", href: "https://leaseplain.com/united-states/california/alameda" },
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
                <span>Alameda</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Alameda, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Alameda Tenant Rights: Rent Control &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Alameda's rent ordinance caps increases on covered units through a yearly Annual General Adjustment, run by the city's Rent Program. The cap is tied to CPI with a 1%-to-5% band, and every eviction needs just cause.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/alameda" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Alameda Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Alameda's <strong>Rent Program</strong> caps increases on covered units through a yearly <strong>Annual General Adjustment (AGA)</strong>.",
                  "The <strong>2026–27 AGA is 2.7%</strong> (70% of CPI), effective September 1, 2026 through August 31, 2027.",
                  "The AGA is never more than <strong>5%</strong> nor less than <strong>1%</strong>, and with banking the most this cycle is <strong>5.7%</strong>.",
                  "Landlords may raise rent only <strong>once per 12 months</strong>, and <strong>just cause</strong> is required to evict.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) while keeping just-cause protection.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_alameda_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Alameda Rent Ordinance &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Alameda's rent ordinance, administered by the city's <strong>Rent Program</strong>, caps annual increases on covered units through an <strong>Annual General Adjustment (AGA)</strong> set under Alameda Municipal Code 6-58.60. The AGA equals <strong>70% of the change in regional CPI</strong>, within a band that is never more than 5% nor less than 1%; for <strong>September 1, 2026 through August 31, 2027 it is 2.7%</strong>. The cap applies to units at multi-unit properties (two or more units on a legal lot) built before February 1995.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    A landlord may raise the rent only <strong>once in any 12-month period</strong>, and even using banked increases the most that can be charged this cycle is <strong>5.7%</strong> (the AGA plus 3%). <strong>Just cause</strong> is required to evict a covered tenant. Units the local ordinance does not cover fall under California's <strong>AB 1482</strong> (5% plus local CPI, capped at 10%), while Alameda's just-cause rules still protect most tenants.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Alameda Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Alameda Unit Rent-Controlled?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Alameda's rent cap generally covers units at multi-unit properties (two or more units on a legal lot) built before February 1995. Single-family homes, condos, and newer construction are usually outside the local cap — but AB 1482's statewide limit and the city's just-cause rules still apply to most of them. The Alameda Rent Program (alamedarentprogram.org) can confirm your unit's status, the registered rent, and the current AGA.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Alameda Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Alameda Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_california_alameda_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Alameda lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Alameda rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Alameda?</h2>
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
