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
  title: "St. Petersburg Tenant Rights & Lease Review | Florida Statutes Ch. 83, Deposits | LeasePlain",
  description: "Your rights as a St. Petersburg renter: Florida Statutes Chapter 83 deposit rules (15/30-day deadlines), the three-day nonpayment notice, no rent control, and Pinellas County legal aid.",
  path: "/united-states/florida/st-petersburg",
});

const faqItems = [
  {
    q: "Is there rent control in St. Petersburg?",
    a: "No. Florida preempts local rent control, so St. Petersburg and Pinellas County cannot cap rent increases. At the end of a lease term the landlord can raise the rent or decline to renew with proper notice. A recent state law also preempted several local tenant protections, so statewide Chapter 83 rules govern.",
  },
  {
    q: "How long does my St. Petersburg landlord have to return my deposit?",
    a: "If the landlord makes no claim, the deposit must be returned within 15 days after the tenancy ends. If the landlord intends to keep part of it, written notice of the claim must be sent within 30 days, and missing that deadline forfeits the right to impose any claim (Florida Statutes 83.49). You then have 15 days to object in writing.",
  },
  {
    q: "What happened to the Pinellas Tenants Bill of Rights?",
    a: "A recent Florida state law preempted several local tenant protections, including the Pinellas County Tenants Bill of Rights, which is no longer in effect. St. Petersburg renters should rely on statewide Chapter 83 rules on deposits, notice periods, and the ban on self-help eviction.",
  },
  {
    q: "Is there eviction help in St. Petersburg?",
    a: "Yes. The City of St. Petersburg runs an eviction diversion program that reaches out to tenants after an eviction is filed to explain the process and available aid. The Community Law Program is connected to the Pinellas Eviction Diversion Program, and Gulfcoast Legal Services and Bay Area Legal Services offer free legal help to eligible tenants.",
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
  "St. Petersburg landlords who make no claim on the deposit must return it within 15 days after the tenancy ends (Florida Statutes 83.49).",
  "Keeping part of the deposit requires written notice of the claim within 30 days; failing to send it forfeits the right to impose a claim.",
  "After a proper claim, the tenant has 15 days to object in writing before deductions are taken.",
  "Nonpayment of rent requires a three-day written notice, excluding weekends and legal holidays, before an eviction can be filed (83.56(3)).",
  "Material lease violations other than nonpayment generally require a seven-day notice to cure (83.56(2)).",
  "The landlord must comply with health and safety codes and maintain the structure, plumbing, and common areas (83.51).",
  "Self-help eviction is prohibited, including lock changes, utility shutoffs, or removal of belongings (83.67).",
  "For repairs, reasonable notice of at least 12 hours is required, and entry must be at reasonable times (83.53).",
];

const redFlags = [
  "A deposit kept with no written notice of claim within 30 days, which forfeits the right to deduct.",
  "Lease terms waiving Chapter 83 rights or the landlord's 83.51 maintenance duties, which are unenforceable.",
  "An eviction threat for unpaid rent with no proper three-day notice.",
  "Lock changes or utility shutoffs to force you out, illegal self-help eviction under 83.67.",
  "Deductions for ordinary wear and tear, which are not proper deposit charges.",
  "Relying on the former Pinellas County Tenants Bill of Rights, which a state law preempted.",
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
                St. Petersburg renters in Pinellas County rely on Florida Statutes Chapter 83 for deposit, notice, and eviction rules. A recent state law preempted several local tenant protections, including the former Pinellas County Tenants Bill of Rights, and the city runs an eviction diversion program.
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
                  "St. Petersburg has <strong>no rent control</strong>; Florida preempts it, and Chapter 83 governs deposits, notices, and eviction.",
                  "A recent state law <strong>preempted</strong> several local protections, including the former Pinellas County Tenants Bill of Rights.",
                  "If the landlord makes <strong>no claim</strong>, the deposit must be returned within <strong>15 days</strong>.",
                  "Keeping any deposit requires written notice within <strong>30 days</strong>, or the landlord <strong>forfeits</strong> the right to deduct.",
                  "The <strong>City of St. Petersburg eviction diversion</strong> program reaches out to tenants after an eviction is filed.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_florida_st_petersburg_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">St. Petersburg Renters After Local Protections Were Preempted</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">St. Petersburg renters are covered by <strong>Florida Statutes Chapter 83</strong>, the Residential Landlord and Tenant Act. Florida preempts local rent control, so nothing caps the size of a rent increase, but Chapter 83 is firm on deposits and notices. Under <strong>§ 83.49</strong>, a landlord who intends to make no claim on your deposit must return it within <strong>15 days</strong> of the end of the tenancy.</p>
                  <p className="text-slate-700 leading-relaxed">If the landlord intends to keep part of the deposit, written notice of the claim must be sent within <strong>30 days</strong>, and missing that window means the landlord <strong>forfeits the right to impose a claim</strong>. You then have 15 days to object. For unpaid rent, a <strong>three-day notice</strong> excluding weekends and legal holidays is required under <strong>§ 83.56(3)</strong>. A recent Florida state law has <strong>preempted</strong> several local tenant protections, including the former Pinellas County Tenants Bill of Rights, so the statewide Chapter 83 rules are what govern in St. Petersburg.</p>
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
                  <h3 className="font-semibold text-blue-900 mb-3">St. Petersburg: Rely on Statewide Chapter 83 Rules</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Florida preempts local rent control, so nothing caps a St. Petersburg rent increase. A recent state law also preempted several local tenant protections, including the former Pinellas County Tenants Bill of Rights, so don't rely on it. The statewide Chapter 83 rules govern: the deposit timeline, the three-day nonpayment notice, and the ban on self-help eviction. Leave a written forwarding address and keep proof of when you sent it.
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

                <div data-local-notes>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">St. Petersburg-Specific Notes: Eviction Diversion and Pinellas Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The <strong>City of St. Petersburg eviction diversion</strong> program reaches out to tenants after an eviction is filed to explain the process and available aid. If you receive eviction papers, watch for that outreach and respond to the court deadline regardless.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Gulfcoast Legal Services</strong> offers free legal help for income-eligible Pinellas County tenants on housing matters, and the <strong>Community Law Program</strong> provides free civil legal services in Pinellas County and is connected to the Pinellas Eviction Diversion Program. <strong>Bay Area Legal Services</strong> serves the Tampa Bay area, including St. Petersburg.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The <strong>Pinellas County Office of Human Rights</strong> handles housing-discrimination and retaliation complaints. Because the former local Tenants Bill of Rights was preempted, ask these providers which statewide rules apply to your situation.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="florida" citySlug="st-petersburg" />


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
