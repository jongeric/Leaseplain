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
  title: "Tampa Tenant Rights & Lease Review | Florida Statutes Ch. 83, Deposits | LeasePlain",
  description: "Your rights as a Tampa renter: Florida Statutes Chapter 83 deposit rules (15/30-day deadlines), the three-day nonpayment notice, no rent control, and legal-aid resources in Hillsborough County.",
  path: "/united-states/florida/tampa",
});

const faqItems = [
  {
    q: "Does Tampa have rent control?",
    a: "No. Florida bars local rent control. Chapter 83 sets deposit deadlines, notice periods, and eviction rules.",
  },
  {
    q: "What are Tampa's deposit deadlines?",
    a: "15 days to return the deposit if the landlord makes no claim, and 30 days for written notice if the landlord intends to keep part of it.",
  },
  {
    q: "Where are Tampa eviction cases filed?",
    a: "With the Hillsborough County Clerk of Court. Bay Area Legal Services and Gulfcoast Legal Services help low-income tenants.",
  },
  {
    q: "How much notice is required for nonpayment in Tampa?",
    a: "Generally a three-day written notice, excluding weekends and legal holidays.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/florida/tampa",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/florida/tampa",
};

const protections = [
  "Tampa renters in Hillsborough County follow Florida Statutes Chapter 83.",
  "Florida bars local rent control, so Tampa has no city rent cap.",
  "Deposit timing matters: 15 days to return a deposit when no claim is made.",
  "A landlord who intends to keep part of the deposit must send written notice within 30 days.",
  "The tenant then has 15 days to object in writing to a proper claim.",
  "Nonpayment generally requires a three-day written notice excluding weekends and legal holidays.",
  "Other material lease violations generally require a seven-day notice to cure.",
  "Tampa eviction cases are filed with the Hillsborough County Clerk of Court. Bay Area Legal Services helps low-income tenants.",
];

const redFlags = [
  "A Tampa deposit not returned within 15 days when no claim is made.",
  "A claim notice sent after the 30-day deadline.",
  "A deduction taken before the tenant's 15-day objection window ends.",
  "A nonpayment notice shorter than three days, or one that counts weekends and holidays.",
  "A cure notice for a material lease violation shorter than seven days.",
  "A lockout instead of a court eviction filed with the Hillsborough County Clerk.",
];

const resources = [
  { name: "Bay Area Legal Services", desc: "Free civil legal help for low-income tenants in Hillsborough, Pasco, Pinellas, Manatee, and Sarasota counties, including eviction and deposit cases." },
  { name: "Hillsborough County Clerk of Court", desc: "Where Tampa-area eviction cases are filed; provides information and forms for responding to an eviction." },
  { name: "Gulfcoast Legal Services", desc: "Free legal aid for low-income residents of the Tampa Bay region on housing and other civil matters." },
  { name: "Florida Attorney General — Landlord/Tenant Guide", desc: "Official state guide to Florida landlord-tenant law, rights, and remedies." },
  { name: "Florida Legal Services", desc: "Statewide nonprofit providing free civil legal help on housing and eviction matters." },
];

export default function TampaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Florida", href: "https://leaseplain.com/united-states/florida" },
          { name: "Tampa", href: "https://leaseplain.com/united-states/florida/tampa" },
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
                <Link href="/united-states/florida" className="hover:underline">Florida</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Tampa</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Tampa, Florida
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Tampa Tenant Rights: Deposits, Notice &amp; the Eviction Process
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Tampa renters in Hillsborough County are covered by Florida Statutes Chapter 83, the Residential Landlord and Tenant Act, which sets deposit deadlines, notice periods, and eviction rules. Florida bars local rent control, so the 15-day and 30-day deposit deadlines are the key protections to know.
              </p>
              <UsCityQuickLinks state="Florida" stateHref="/united-states/florida" currentHref="/united-states/florida/tampa" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Tampa Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Tampa has <strong>no rent control</strong>; Florida preempts it, and Chapter 83 governs deposits, notices, and eviction.",
                  "If the landlord makes <strong>no claim</strong>, the deposit must be returned within <strong>15 days</strong>.",
                  "To keep any deposit, the landlord must send written notice within <strong>30 days</strong>, or <strong>forfeit</strong> the right to deduct.",
                  "A landlord must give at least <strong>12 hours'</strong> notice before entering for repairs.",
                  "Tampa eviction cases are filed with the <strong>Hillsborough County Clerk of Court</strong>.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_florida_tampa_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Tampa Tenant Rights Under Florida Chapter 83</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Tampa cannot adopt rent control because Florida preempts it, so rent increases depend on the lease. <strong>Florida Statutes Chapter 83</strong>, the Residential Landlord and Tenant Act, gives Tampa renters firm rules on deposits and notices. Under <strong>§ 83.49</strong>, a landlord who intends to make no claim on your deposit must return it within <strong>15 days</strong> after the tenancy ends.</p>
                  <p className="text-slate-700 leading-relaxed">If the landlord intends to keep part of the deposit, written notice of the claim must be sent within <strong>30 days</strong>, and a landlord who misses that window <strong>forfeits the right to impose a claim</strong>. You then have 15 days to object. For unpaid rent, <strong>§ 83.56(3)</strong> requires a <strong>three-day notice</strong> excluding weekends and legal holidays, while other material violations generally require seven days to cure. § 83.67 bars self-help eviction, and § 83.53 requires reasonable notice, at least 12 hours, before entry for repairs. Tampa eviction cases are filed with the <strong>Hillsborough County Clerk of Court</strong>.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Tampa Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Tampa: Entry Notice and the Deposit Clock</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Florida preempts local rent control, so nothing caps a Tampa rent increase, and at the end of a lease the landlord can raise the rent or decline to renew with proper notice. Two rules often help tenants: the landlord must give reasonable notice, at least 12 hours, before entering for repairs, and must send written notice of any deposit claim within 30 days of move-out or forfeit the right to deduct. Leave a written forwarding address and keep proof of the date you sent it.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Tampa Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Tampa Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Tampa-Specific Notes: Hillsborough Courts and Legal Aid</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Tampa is in <strong>Hillsborough County</strong>, and eviction cases are filed with the <strong>Hillsborough County Clerk of Court</strong>, which provides information and forms for responding to an eviction.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Bay Area Legal Services</strong> offers free civil legal help for low-income tenants in Hillsborough, Pasco, Pinellas, Manatee, and Sarasota counties, including eviction and deposit cases. <strong>Gulfcoast Legal Services</strong> provides free legal aid for low-income residents of the Tampa Bay region on housing and other civil matters.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    If your Tampa rental has unresolved health or safety problems, put repair requests to the landlord in writing and keep copies. Chapter 83 requires landlords to comply with health and safety codes and maintain the structure, plumbing, and common areas.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="florida" citySlug="tampa" />


                <ContextCta variant="lease-check" ctaId="united_states_florida_tampa_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Tampa lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Florida and local Tampa rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Florida Tenant Rights", href: "/united-states/florida" },
                      { label: "Miami Tenant Rights", href: "/united-states/florida/miami" },
                      { label: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Tampa?</h2>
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
