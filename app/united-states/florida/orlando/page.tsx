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
  title: "Orlando Tenant Rights & Lease Review | Florida Statutes Ch. 83, Deposits | LeasePlain",
  description: "Your rights as an Orlando renter: Florida Statutes Chapter 83 deposit rules (15/30-day deadlines), the three-day nonpayment notice, no rent control, and where to get legal help in Central Florida.",
  path: "/united-states/florida/orlando",
});

const faqItems = [
  {
    q: "Is there rent control in Orlando?",
    a: "No. Florida law preempts local rent control, so no Orlando ordinance can cap rent increases. At the end of a lease term the landlord can raise the rent or decline to renew with proper notice. Your protections come from the lease and Florida Statutes Chapter 83, which governs deposits, notices, maintenance, and the eviction process.",
  },
  {
    q: "How long does my landlord have to return my deposit?",
    a: "If the landlord makes no claim on your deposit, it must be returned within 15 days after the tenancy ends. If the landlord intends to keep part of it, they must send you written notice of the claim within 30 days — and a landlord who misses that 30-day deadline forfeits the right to impose any claim on the deposit (Florida Statutes 83.49). After a proper claim, you have 15 days to object.",
  },
  {
    q: "How much notice before eviction for unpaid rent?",
    a: "For nonpayment of rent, Florida requires a three-day written notice before the landlord can file for eviction — and the three days do not count weekends or legal holidays (Florida Statutes 83.56(3)). For other material lease violations, the landlord generally must give a seven-day notice to cure the problem. Only a court can order an actual eviction.",
  },
  {
    q: "Is there a limit on how big my deposit can be?",
    a: "No. Florida sets no statutory cap on the amount of a security deposit, so the amount is whatever the lease provides. What the law does control is how the deposit is handled and returned: the landlord must follow Chapter 83's 15-day and 30-day deadlines, and self-help seizures or deductions for ordinary wear and tear are not allowed.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/florida/orlando",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/florida/orlando",
};

const protections = [
                      "A landlord who makes no claim on the deposit must return it within 15 days after the tenancy ends (Florida Statutes 83.49).",
                      "To keep any part of the deposit, the landlord must give written notice of the claim within 30 days; failing to do so forfeits the right to impose a claim.",
                      "After a proper claim, the tenant has 15 days to object in writing before the landlord may deduct.",
                      "Nonpayment of rent requires a three-day written notice (excluding weekends and legal holidays) before an eviction can be filed (83.56(3)).",
                      "A material lease violation other than nonpayment generally requires a seven-day notice to cure (83.56(2)).",
                      "The landlord must keep the dwelling in compliance with health and safety codes and maintain the structure, plumbing, and common areas (83.51).",
                      "Self-help evictions are prohibited — a landlord cannot shut off utilities, change the locks, or remove a tenant's belongings to force a move-out (83.67).",
                      "A landlord must generally give reasonable notice (at least 12 hours) before entering for repairs, and may enter only at reasonable times (83.53).",
];

const redFlags = [
                      "A deposit kept with no written notice of claim within 30 days of move-out — the landlord forfeits the right to deduct.",
                      "A lease waiving your Chapter 83 rights or the landlord's maintenance duties under 83.51 — unenforceable.",
                      "An eviction threat for nonpayment without the required three-day notice (excluding weekends and holidays).",
                      "Lease language allowing the landlord to change the locks or cut off utilities — illegal self-help eviction under 83.67.",
                      "A demand to vacate immediately with no notice period at all.",
                      "Deductions for ordinary wear and tear, which are not proper deposit charges.",
];

const resources = [
  { name: "Community Legal Services of Mid-Florida", desc: "Free legal help for low-income renters across Central Florida, including Orlando and surrounding counties, on eviction and deposit disputes." },
  { name: "Florida A&M University College of Law Clinic (Orlando)", desc: "Assists with landlord-tenant and other civil matters in the Orlando area." },
  { name: "Orange County Clerk of Courts", desc: "Where Orlando-area eviction cases are filed; provides information and forms for responding to an eviction." },
  { name: "Florida Attorney General — Landlord/Tenant Guide", desc: "Official state guide to Florida landlord-tenant law, rights, and remedies." },
  { name: "Florida Legal Services", desc: "Statewide nonprofit providing free civil legal help on housing and eviction matters." },
];

export default function OrlandoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Florida", href: "https://leaseplain.com/united-states/florida" },
          { name: "Orlando", href: "https://leaseplain.com/united-states/florida/orlando" },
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
                <span>Orlando</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Orlando, Florida
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Orlando Tenant Rights: Deposits, Notice &amp; the Eviction Process
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Florida has no rent control, but the Residential Landlord and Tenant Act (Chapter 83) sets clear rules on security deposits, notices, and eviction. The deposit deadlines in particular can work strongly in a tenant's favor.
              </p>
              <UsCityQuickLinks state="Florida" stateHref="/united-states/florida" currentHref="/united-states/florida/orlando" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Orlando Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> in Florida — Chapter 83 governs deposits, notice, and eviction instead.",
                  "If the landlord makes <strong>no claim</strong> on the deposit, it must be returned within <strong>15 days</strong>.",
                  "To keep any deposit, the landlord must send written notice within <strong>30 days</strong> — miss it and the right to deduct is <strong>forfeited</strong>.",
                  "Nonpayment of rent triggers a <strong>3-day notice</strong> (excluding weekends and legal holidays) before eviction.",
                  "There is <strong>no statutory cap</strong> on the deposit amount, but it must be returned on Chapter 83's clock.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_florida_orlando_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Florida's Residential Landlord and Tenant Act (Chapter 83)</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Orlando renters are governed by <strong>Florida Statutes Chapter 83</strong>, the Residential Landlord and Tenant Act. Florida preempts local rent control, so nothing caps the amount of an increase — but Chapter 83 sets firm rules on deposits and notices. Under <strong>§ 83.49</strong>, a landlord who intends to make no claim on your deposit must return it within <strong>15 days</strong> of the end of the tenancy.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    If the landlord does intend to keep part of the deposit, they must send you written notice of the claim within <strong>30 days</strong> — and a landlord who fails to give that notice within the 30-day window <strong>forfeits the right to impose a claim</strong> on the deposit. You then have 15 days to object to the claim. For nonpayment of rent, the landlord must serve a <strong>three-day notice</strong> (not counting weekends or legal holidays) before filing eviction under <strong>§ 83.56</strong>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Orlando Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Control — But Watch the Deposit Clock</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Florida law preempts local rent control, so there is no cap on the size of an Orlando rent increase, and at the end of a lease the landlord may raise the rent or decline to renew with proper notice. The strongest tool Chapter 83 hands tenants is the deposit timeline: if the landlord wants to keep any of your deposit, they must send written notice of the claim within 30 days of move-out — and missing that deadline forfeits their right to deduct anything. Give a forwarding address in writing and keep proof of the date.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Orlando Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Orlando Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_florida_orlando_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Orlando lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Florida and local Orlando rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Orlando?</h2>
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
