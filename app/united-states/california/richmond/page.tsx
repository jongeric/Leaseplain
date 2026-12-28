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
  title: "Richmond CA Tenant Rights & Lease Review | Rent Control, 2026 AGA | LeasePlain",
  description: "Your rights as a Richmond renter: the Richmond Fair Rent, Just Cause for Eviction ordinance, the 2026 Annual General Adjustment (1.5%), banking, registration, and AB 1482 for newer units.",
  path: "/united-states/california/richmond",
});

const faqItems = [
  {
    q: "How much can rent go up in Richmond?",
    a: "On covered units, Richmond limits increases to a yearly Annual General Adjustment set under the Fair Rent, Just Cause for Eviction and Homeowner Protection Ordinance.",
  },
  {
    q: "Who runs Richmond rent control?",
    a: "An elected Rent Board runs Richmond's program. Rent Program Housing Counselors can help tenants.",
  },
  {
    q: "Does Richmond require just cause?",
    a: "Yes. Every eviction needs just cause under the local ordinance.",
  },
  {
    q: "Where can Richmond tenants get help?",
    a: "The Richmond Rent Program, Bay Area Legal Aid, the Eviction Defense Center, and ACCE.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/richmond",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/richmond",
};

const protections = [
  "Richmond's Fair Rent, Just Cause for Eviction and Homeowner Protection Ordinance covers rent control for covered units.",
  "An elected Rent Board administers the ordinance.",
  "Covered increases are limited to a yearly Annual General Adjustment.",
  "Every eviction needs just cause.",
  "Richmond Rent Program housing counselors can explain a notice or an increase.",
  "Most security deposits are capped at one month's rent and returned within 21 days.",
  "Entry generally requires at least 24 hours' written notice.",
  "Self-help lockouts and utility shutoffs are illegal.",
];

const redFlags = [
  "A Richmond increase above the Annual General Adjustment on a covered unit.",
  "An eviction notice with no just cause.",
  "A deposit above one month's rent.",
  "A deposit not returned within 21 days with an itemized statement.",
  "A claimed exemption that does not match the ordinance.",
  "A lockout or utility shutoff without a court order.",
];

const resources = [
  { name: "Richmond Rent Program / Rent Board", desc: "Administers the Fair Rent ordinance, sets the Annual General Adjustment, registers units, and hears petitions. Information at ci.richmond.ca.us." },
  { name: "Bay Area Legal Aid", desc: "Free civil legal services for low-income Richmond and Contra Costa tenants facing eviction and conditions problems." },
  { name: "Eviction Defense Center (East Bay)", desc: "Representation and advice for East Bay tenants served with eviction papers." },
  { name: "ACCE (Alliance of Californians for Community Empowerment)", desc: "Tenant organizing and know-your-rights support in Richmond and the East Bay." },
  { name: "Rent Program Housing Counselors", desc: "Free counseling on allowable increases, banking, registration, and the petition process." },
];

export default function RichmondPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Richmond", href: "https://leaseplain.com/united-states/california/richmond" },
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
                <span>Richmond</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Richmond, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Richmond Tenant Rights: Rent Control &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Richmond's Fair Rent, Just Cause for Eviction and Homeowner Protection Ordinance is run by an elected Rent Board. Covered increases follow a yearly Annual General Adjustment, and every eviction needs just cause.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/richmond" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Richmond Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Richmond's ordinance is run by an <strong>elected Rent Board</strong>.",
                  "Covered increases follow a yearly <strong>Annual General Adjustment</strong>.",
                  "Every eviction needs <strong>just cause</strong>.",
                  "Rent Program Housing Counselors help Richmond tenants.",
                  "ACCE offers organizing support.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_richmond_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Richmond's Elected Rent Board</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Richmond's Fair Rent, Just Cause for Eviction and Homeowner Protection Ordinance gives covered units rent control. An elected Rent Board runs the program, and increases are limited to a yearly Annual General Adjustment.</p>
                  <p className="text-slate-700 leading-relaxed">Every eviction needs just cause. The Richmond Rent Program and its housing counselors, Bay Area Legal Aid, the Eviction Defense Center, and ACCE are local sources of help.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Richmond Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Richmond Unit Rent-Controlled?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Richmond's rent cap generally applies to multi-unit properties built before February 1, 1995. Single-family homes, condos, newer buildings, and subsidized units are usually outside the cap — but AB 1482's statewide limit and Richmond's just-cause rules still apply to most of them. The Richmond Rent Program (ci.richmond.ca.us) can confirm your unit's status, the registered rent, and the current AGA.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Richmond Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Richmond Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Richmond-Specific Notes: Rent Board and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Richmond's Fair Rent, Just Cause for Eviction and Homeowner Protection Ordinance is run by an elected Rent Board. Covered increases follow a yearly Annual General Adjustment, and every eviction needs just cause.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Rent Program Housing Counselors</strong> help Richmond renters.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Bay Area Legal Aid</strong>, the <strong>Eviction Defense Center</strong>, and <strong>ACCE</strong> also assist tenants.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="richmond" />


                <ContextCta variant="lease-check" ctaId="united_states_california_richmond_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Richmond lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Richmond rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Richmond?</h2>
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
