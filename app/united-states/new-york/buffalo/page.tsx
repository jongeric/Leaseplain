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
  title: "Buffalo Tenant Rights & Lease Review | NY Deposit Cap, Late Fees, Notice | LeasePlain",
  description: "Your rights as a Buffalo renter: New York's statewide HSTPA protections — one-month deposit cap, 14-day deposit return, capped late fees, 14-day rent demand — plus the Good Cause status and Erie County rules.",
  path: "/united-states/new-york/buffalo",
});

const faqItems = [
  {
    q: "Has Buffalo adopted Good Cause Eviction?",
    a: "No. As of 2026 Buffalo has not opted into Good Cause Eviction, although a tenant coalition has pushed the Common Council to adopt it. Statewide HSTPA rules still apply.",
  },
  {
    q: "How much can my landlord charge for a security deposit in Buffalo?",
    a: "No more than one month's rent under General Obligations Law 7-108. The deposit must be returned within 14 days of move-out with an itemized statement.",
  },
  {
    q: "Does Buffalo require rental registration?",
    a: "Buffalo and Erie County require rental registration and maintain a lead-paint registry for rental properties.",
  },
  {
    q: "Can a Buffalo landlord lock me out?",
    a: "No. Only a court can order an eviction. A lockout or utility shutoff without a court order is illegal self-help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/new-york/buffalo",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/new-york/buffalo",
};

const protections = [
  "Buffalo has not adopted Good Cause Eviction locally, so statewide HSTPA rules are the main tenant protection.",
  "A Buffalo security deposit cannot exceed one month's rent under General Obligations Law 7-108.",
  "The landlord must return the deposit within 14 days of move-out with an itemized statement. Missing that deadline can forfeit the right to keep any of it.",
  "Late fees cannot exceed the lesser of $50 or 5% of monthly rent, and only after a 5-day grace period (RPL 238-a).",
  "For nonpayment, the landlord must serve a 14-day written rent demand before filing an eviction.",
  "Only a court can order an eviction in Buffalo. A landlord cannot lock a tenant out or shut off utilities.",
  "Buffalo and Erie County require rental registration and maintain a lead-paint registry for rental properties.",
  "As of 2026, a tenant coalition has been pushing the Common Council to adopt Good Cause, but it has not been adopted locally.",
];

const redFlags = [
  "A Buffalo deposit demand above one month's rent.",
  "A deposit not returned within 14 days of move-out, or returned without an itemized statement.",
  "A late fee above the lesser of $50 or 5% of rent, or charged before five days have passed.",
  "A nonpayment eviction started without a 14-day written rent demand.",
  "A lockout or utility shutoff used to force a move-out without a court order.",
  "A rental that is not registered, or a lead-paint issue the landlord will not address through the local registry process.",
];

const resources = [
  { name: "Legal Aid Bureau of Buffalo", desc: "Free civil legal help for low-income Buffalo tenants facing eviction and housing problems." },
  { name: "Center for Elder Law & Justice", desc: "Free legal services for Buffalo-area tenants, including eviction defense and habitability cases." },
  { name: "Erie County / City of Buffalo Rental Registry", desc: "Administers rental registration and the lead-paint registry for Buffalo rental properties." },
  { name: "Western New York Law Center", desc: "Civil legal help and tenant advocacy for Western New York renters." },
  { name: "NY Homes and Community Renewal (HCR)", desc: "State agency with tenant information, including the Good Cause Eviction opt-in list and rent rules." },
];

export default function BuffaloPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "New York", href: "https://leaseplain.com/united-states/new-york" },
          { name: "Buffalo", href: "https://leaseplain.com/united-states/new-york/buffalo" },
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
                <span>Buffalo</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Buffalo, New York
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Buffalo Tenant Rights: Deposits, Late Fees &amp; Notice
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Buffalo renters are protected by New York's 2019 Housing Stability and Tenant Protection Act (HSTPA): a one-month deposit cap, a 14-day deposit return, capped late fees, and a 14-day rent demand before eviction. Good Cause eviction has not yet been adopted locally.
              </p>
              <UsCityQuickLinks state="New York" stateHref="/united-states/new-york" currentHref="/united-states/new-york/buffalo" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Buffalo Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Security deposits are capped at <strong>one month's rent</strong> statewide (GOL 7-108), returnable within <strong>14 days</strong> with an itemized statement.",
                  "Late fees are capped at the <strong>lesser of $50 or 5%</strong> of the monthly rent, after a 5-day grace period (RPL 238-a).",
                  "Nonpayment eviction requires a <strong>14-day written rent demand</strong> before a case can be filed.",
                  "<strong>Good Cause Eviction</strong> is a local-option law and has <strong>not yet been adopted in Buffalo</strong> (advocacy is ongoing).",
                  "Buffalo and Erie County add a <strong>rental registration and lead registry</strong> for rental properties.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_new-york_buffalo_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">New York's HSTPA &amp; the Good Cause Question</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Buffalo renters are protected by New York's statewide <strong>Housing Stability and Tenant Protection Act of 2019 (HSTPA)</strong>. It caps security deposits at <strong>one month's rent</strong> (General Obligations Law 7-108) and requires the landlord to return the deposit within <strong>14 days</strong> of move-out with an itemized statement — a landlord who misses the deadline can forfeit the right to keep any of it. Late fees are capped at the <strong>lesser of $50 or 5%</strong> of the monthly rent, chargeable only after a 5-day grace period (RPL 238-a).
                  </p>
                  <p className="text-slate-700 leading-relaxed">Buffalo has not opted into Good Cause Eviction, so a Buffalo renewal dispute is not decided under that local law. Statewide HSTPA rules still cap deposits and late fees, and Buffalo and Erie County also run rental registration and a lead-paint registry.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Buffalo Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Does Good Cause Eviction Apply in Buffalo?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Not yet. New York's Good Cause Eviction law applies automatically in New York City, but outside the city it only applies where a municipality opts in by local law. As of 2026, Buffalo has not opted in, though a housing coalition is urging the Common Council to adopt it (nearby and upstate cities such as Rochester and Albany have opted in). Until Buffalo adopts it, your core protections are the statewide HSTPA rules — deposits, late fees, notice periods, and the warranty of habitability. Check the city's status before relying on Good Cause protections.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Buffalo Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Buffalo Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Buffalo-Specific Notes: Local Rules, Courts, and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Buffalo has not adopted Good Cause Eviction locally, so statewide HSTPA rules are the main protection. Only a court can order an eviction; a landlord cannot lock you out or shut off utilities.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The <strong>Erie County / City of Buffalo Rental Registry</strong> administers rental registration and the lead-paint registry.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Free civil legal help for income-eligible tenants is available from the <strong>Legal Aid Bureau of Buffalo</strong>. The <strong>Center for Elder Law &amp; Justice</strong> and the <strong>Western New York Law Center</strong> also help tenants.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="new-york" citySlug="buffalo" />


                <ContextCta variant="lease-check" ctaId="united_states_new-york_buffalo_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Buffalo lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against New York and local Buffalo rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Eviction Notice Periods by State", href: "/united-states/eviction-notice-periods-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Buffalo?</h2>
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
