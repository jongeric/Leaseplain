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
  title: "Rochester Tenant Rights & Lease Review | Good Cause Eviction, NY Deposit Cap | LeasePlain",
  description: "Your rights as a Rochester renter: the city opted into New York's Good Cause Eviction law, plus statewide HSTPA protections — one-month deposit cap, 14-day return, capped late fees, 14-day rent demand.",
  path: "/united-states/new-york/rochester",
});

const faqItems = [
  {
    q: "Does Good Cause Eviction protect me in Rochester?",
    a: "Rochester opted into Good Cause Eviction. On a covered unit, the landlord generally needs a recognized good cause to refuse renewal or evict. Some owners and higher-rent units are exempt, including units above 245% of fair market rent under Rochester's version.",
  },
  {
    q: "How much can my rent go up in Rochester?",
    a: "Rochester does not set a hard rent ceiling. Under Good Cause, an increase above the local standard, reported at roughly 8.15% for 2026, is presumptively unreasonable on a covered unit. Confirm the current figure with New York HCR.",
  },
  {
    q: "How much can my landlord charge for a security deposit?",
    a: "The statewide cap is one month's rent, including advance rent (General Obligations Law 7-108). The landlord must return it within 14 days of move-out with an itemized statement.",
  },
  {
    q: "Where are Rochester eviction cases heard?",
    a: "Rochester Housing Court hears Rochester eviction cases. A nonpayment case requires a 14-day written rent demand first. The Legal Aid Society of Rochester and LawNY may be able to help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/new-york/rochester",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/new-york/rochester",
};

const protections = [
  "Rochester opted into Good Cause Eviction, which gives covered tenants a right to renew unless the landlord has a recognized good cause.",
  "The local standard reported for Rochester in 2026 is roughly 8.15%. An increase above that figure on a covered unit is presumptively unreasonable.",
  "Rochester's version exempts an owner of no more than one rental unit statewide, and units renting above 245% of fair market rent.",
  "Rochester deposits follow the statewide one-month cap in General Obligations Law 7-108.",
  "The deposit, plus an itemized statement, is due back within 14 days of move-out.",
  "Late charges in Rochester cannot exceed the lesser of $50 or 5% of monthly rent, and only after five days (RPL 238-a).",
  "A Rochester nonpayment case cannot be filed until the landlord serves a written 14-day rent demand.",
  "Rochester Housing Court hears these cases. Changing the locks or cutting utilities to force a move-out is illegal self-help (RPAPL 768).",
];

const redFlags = [
  "A Rochester landlord refusing renewal of a covered unit without naming a recognized good cause.",
  "An increase on a covered Rochester apartment above the roughly 8.15% standard reported for 2026.",
  "A deposit request above one month's rent.",
  "No deposit refund and no itemized statement 14 days after move-out.",
  "A late fee charged inside the five-day grace period, or larger than $50 or 5% of rent.",
  "A nonpayment filing, or a lockout, without the required 14-day written demand and a court order.",
];

const resources = [
  { name: "Legal Aid Society of Rochester", desc: "Free civil legal help for low-income Rochester tenants facing eviction and housing problems." },
  { name: "Legal Assistance of Western New York (LawNY)", desc: "Free legal services for tenants across the Rochester region, including Good Cause and eviction defense." },
  { name: "City of Rochester — Good Cause / Housing", desc: "City information on the Good Cause Eviction opt-in and tenant resources." },
  { name: "Monroe County / Rochester Housing Court", desc: "Where Rochester eviction cases are heard; information on responding to a case." },
  { name: "NY Homes and Community Renewal (HCR)", desc: "State agency with the Good Cause Eviction opt-in list, thresholds, and tenant information." },
];

export default function RochesterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "New York", href: "https://leaseplain.com/united-states/new-york" },
          { name: "Rochester", href: "https://leaseplain.com/united-states/new-york/rochester" },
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
                <Link href="/united-states/new-york" className="hover:underline">New York</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Rochester</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Rochester, New York
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Rochester Tenant Rights: Good Cause, Deposits &amp; Notice
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Rochester opted into Good Cause Eviction. The local reasonableness standard reported for 2026 is roughly 8.15%, and Rochester's high-rent exemption is set at 245% of fair market rent.
              </p>
              <UsCityQuickLinks state="New York" stateHref="/united-states/new-york" currentHref="/united-states/new-york/rochester" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Rochester Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Rochester <strong>opted into Good Cause Eviction</strong>, so covered tenants have renewal rights and a check on unreasonable increases.",
                  "The local reasonableness standard was reported at roughly <strong>8.15%</strong> for 2026.",
                  "Rochester's version exempts owners of no more than one rental unit statewide and units above <strong>245% of fair market rent</strong>.",
                  "Deposits are capped at <strong>one month's rent</strong> statewide and returned within <strong>14 days</strong>.",
                  "Rochester eviction cases are heard in <strong>Rochester Housing Court</strong>.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_new-york_rochester_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Good Cause Eviction &amp; New York's HSTPA</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Rochester opted into Good Cause Eviction. On a covered unit, a landlord generally needs a recognized good cause to refuse renewal or to evict. The local standard reported for 2026 is roughly 8.15%, and an increase above that figure is presumptively unreasonable. Rochester's version exempts owners of no more than one rental unit statewide and units above 245% of fair market rent.</p>
                  <p className="text-slate-700 leading-relaxed">Rochester renters should separate two questions: whether Good Cause covers the apartment, and which statewide deposit and notice rules apply anyway. The 2026 local reasonableness figure reported for Rochester is about 8.15%, which is not the same number used in every other opted-in city.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Rochester Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is a Rochester apartment covered by Good Cause?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Rochester's opt-in has exemptions. Owners of no more than one rental unit statewide are generally outside the law, and Rochester's version exempts units above 245% of fair market rent. Owner-occupied small buildings and newly built units for a set period can also be exempt. If the unit is covered, renewal generally needs a recognized good cause. Confirm current thresholds with New York HCR.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Rochester Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Rochester Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Rochester-Specific Notes: Local Rules, Courts, and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Rochester is one of the upstate cities that opted into Good Cause Eviction. The local reasonableness standard reported for 2026 is roughly 8.15%, and Rochester's exemption for high-rent units is set at 245% of fair market rent.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Eviction cases for Rochester renters are heard in <strong>Rochester Housing Court</strong>. The <strong>Legal Aid Society of Rochester</strong> provides free civil legal help to income-eligible tenants.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Legal Assistance of Western New York (LawNY)</strong> also serves tenants across the Rochester region, including Good Cause questions and eviction defense.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="new-york" citySlug="rochester" />


                <ContextCta variant="lease-check" ctaId="united_states_new-york_rochester_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Rochester lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against New York and local Rochester rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "New York Tenant Rights", href: "/united-states/new-york" },
                      { label: "New York City Tenant Rights", href: "/united-states/new-york/new-york-city" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Rochester?</h2>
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
