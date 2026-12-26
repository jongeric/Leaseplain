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
  title: "St. Petersburg Tenant Rights & Lease Review | Florida Statutes Ch. 83, Deposits | LeasePlain",
  description: "Your rights as a St. Petersburg renter: Florida Statutes Chapter 83 deposit rules (15/30-day deadlines), the three-day nonpayment notice, no rent control, and Pinellas County legal aid.",
  path: "/united-states/florida/st-petersburg",
});

const faqItems = [
  {
    q: "Is there rent control in St. Petersburg?",
    a: "No. Florida law preempts local rent control, so no St. Petersburg or Pinellas County ordinance can cap rent increases. At the end of a lease term the landlord can raise the rent or decline to renew with proper notice. A recent state law also preempted several local tenant protections, so the statewide Chapter 83 rules govern.",
  },
  {
    q: "How long does my landlord have to return my deposit?",
    a: "If the landlord makes no claim, the deposit must be returned within 15 days after the tenancy ends. If the landlord intends to keep part of it, they must send written notice of the claim within 30 days — and missing that 30-day deadline forfeits the right to impose any claim (Florida Statutes 83.49). You then have 15 days to object in writing.",
  },
  {
    q: "What happened to the Pinellas Tenants Bill of Rights?",
    a: "A recent Florida state law preempted several local tenant protections, including the Pinellas County Tenants Bill of Rights, which is no longer in effect. That means St. Petersburg renters should rely on the statewide Chapter 83 rules — deposits, notice periods, and the ban on self-help eviction — rather than the former local ordinance. Legal aid providers can explain what still applies.",
  },
  {
    q: "How much notice before eviction for unpaid rent?",
    a: "Florida requires a three-day written notice for nonpayment before the landlord can file eviction, and the three days exclude weekends and legal holidays (Florida Statutes 83.56(3)). For other material lease violations, a seven-day notice to cure generally applies. Only a court can carry out an eviction — the landlord cannot remove you or your belongings themselves.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/florida/st-petersburg",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/florida/st-petersburg",
};

const protections = [
                      "A landlord making no claim on the deposit must return it within 15 days after the tenancy ends (Florida Statutes 83.49).",
                      "To keep part of the deposit, the landlord must give written notice of the claim within 30 days; failing to do so forfeits the right to impose a claim.",
                      "The tenant has 15 days after a proper claim to object in writing before deductions are taken.",
                      "Nonpayment of rent requires a three-day written notice (excluding weekends and legal holidays) before an eviction can be filed (83.56(3)).",
                      "A material lease violation other than nonpayment generally requires a seven-day notice to cure (83.56(2)).",
                      "The landlord must comply with health and safety codes and maintain the structure, plumbing, and common areas (83.51).",
                      "Self-help eviction is prohibited — no lock changes, utility shutoffs, or removal of belongings to force a move-out (83.67).",
                      "The landlord must give reasonable notice (at least 12 hours) and enter only at reasonable times for repairs (83.53).",
];

const redFlags = [
                      "A deposit kept with no written notice of claim within 30 days — the landlord forfeits the right to deduct.",
                      "A lease waiving your Chapter 83 rights or the landlord's 83.51 maintenance duties — unenforceable.",
                      "An eviction threat for unpaid rent with no proper three-day notice.",
                      "Lock changes or utility shutoffs to force you out — illegal self-help eviction under 83.67.",
                      "Reliance on the former Pinellas Tenants Bill of Rights, which a new state law has preempted.",
                      "Deductions for ordinary wear and tear, which are not proper deposit charges.",
];

const resources = [
  { name: "Gulfcoast Legal Services", desc: "Free legal help for income-eligible Pinellas County tenants on housing matters; Pinellas office at (727) 821-0726 or gulfcoastlegal.org." },
  { name: "Bay Area Legal Services", desc: "Free civil legal help across the Tampa Bay area, including St. Petersburg; (800) 625-2257, with a 24/7 Florida landlord-tenant assistant." },
  { name: "Community Law Program", desc: "Free civil legal services in Pinellas County, connected to the Pinellas Eviction Diversion Program." },
  { name: "City of St. Petersburg — Eviction Diversion", desc: "City program that reaches out to tenants after an eviction is filed to explain the process and available aid. Information at stpete.org." },
  { name: "Pinellas County Office of Human Rights", desc: "Handles housing-discrimination and retaliation complaints; (727) 464-4880." },
];

export default function StPetersburgPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Florida", href: "https://leaseplain.com/united-states/florida" },
          { name: "St. Petersburg", href: "https://leaseplain.com/united-states/florida/st-petersburg" },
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
                <span>St. Petersburg</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                St. Petersburg, Florida
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                St. Petersburg Tenant Rights: Deposits, Notice &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Florida has no rent control, but Chapter 83 gives St. Petersburg renters clear rules on security deposits, notice periods, and the eviction process. A new state law has also preempted some local renter protections, so the statewide rules are what govern.
              </p>
              <UsCityQuickLinks state="Florida" stateHref="/united-states/florida" currentHref="/united-states/florida/st-petersburg" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My St. Petersburg Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> in Florida — Chapter 83 governs deposits, notice, and eviction.",
                  "If the landlord makes <strong>no claim</strong>, the deposit must be returned within <strong>15 days</strong>.",
                  "To keep any deposit, the landlord must send written notice within <strong>30 days</strong>, or <strong>forfeit</strong> the right to deduct.",
                  "Nonpayment of rent requires a <strong>3-day notice</strong> (excluding weekends and holidays) before eviction.",
                  "A new state law has <strong>preempted</strong> local tenant protections like the former Pinellas Tenants Bill of Rights.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_florida_st_petersburg_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Florida's Residential Landlord and Tenant Act (Chapter 83)</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    St. Petersburg renters are covered by <strong>Florida Statutes Chapter 83</strong>, the Residential Landlord and Tenant Act. Florida preempts local rent control, so nothing caps the size of a rent increase — but Chapter 83 is firm on deposits and notices. Under <strong>§ 83.49</strong>, a landlord who intends to make no claim on your deposit must return it within <strong>15 days</strong> of the end of the tenancy.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    If the landlord does intend to keep part of the deposit, they must send written notice of the claim within <strong>30 days</strong> — and a landlord who misses that window <strong>forfeits the right to impose a claim</strong>. You then have 15 days to object. For unpaid rent, a <strong>three-day notice</strong> (not counting weekends or legal holidays) is required under <strong>§ 83.56(3)</strong>. Note that a recent Florida state law has <strong>preempted</strong> several local tenant protections, including the former Pinellas County Tenants Bill of Rights, so the statewide Chapter 83 rules are what govern in St. Petersburg.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">St. Petersburg Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Control — and Local Protections Preempted</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Florida preempts local rent control, so nothing caps a St. Petersburg rent increase, and at the end of a lease the landlord can raise the rent or decline to renew with proper notice. A recent state law has also preempted several local tenant protections, including the former Pinellas County Tenants Bill of Rights — so don't rely on it. The statewide Chapter 83 rules are what govern: the deposit timeline, the three-day nonpayment notice, and the ban on self-help eviction. Leave a written forwarding address and keep proof of when you sent it.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">St. Petersburg Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for St. Petersburg Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_florida_st_petersburg_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your St. Petersburg lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Florida and local St. Petersburg rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Tampa Tenant Rights", href: "/united-states/florida/tampa" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in St. Petersburg?</h2>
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
