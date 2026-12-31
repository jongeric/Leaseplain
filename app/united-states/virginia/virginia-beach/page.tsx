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
import UsCityNearbyLinks from "@/components/UsCityNearbyLinks";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Virginia Beach Tenant Rights & Lease Review | Deposits, Late Fees | LeasePlain",
  description: "Your rights as a Virginia Beach renter: the VRLTA two-month deposit cap, the 10% late-fee cap, the new 14-day pay-or-quit notice, and local legal aid.",
  path: "/united-states/virginia/virginia-beach",
});

const faqItems = [
  {
    q: "How much can my Virginia Beach rent go up?",
    a: "There is no rent control in Virginia and no statewide cap on rent increases, so Virginia Beach has no percentage limit on how much your rent can go up. For a month-to-month tenancy, a landlord generally must give at least 30 days' written notice before raising rent, and a fixed-term lease can't be changed mid-term. Late fees are capped at 10% of the monthly rent or unpaid balance, whichever is less (Va. Code § 55.1-1204).",
  },
  {
    q: "What is the security deposit limit in Virginia Beach?",
    a: "Virginia caps the security deposit at two months' rent under the VRLTA (Va. Code § 55.1-1226), even if the lease tries to charge more. The landlord must return it within 45 days of move-out with an itemized written statement for any deductions, and must provide a written move-in inspection report within 5 days.",
  },
  {
    q: "How much notice before a nonpayment eviction in Virginia Beach?",
    a: "Effective July 1, 2026, a Virginia landlord must give a 14-day written pay-or-quit notice before filing a nonpayment eviction — raised from the old 5-day notice (Va. Code § 55.1-1245). If you pay the full amount owed within that window, the case generally can't proceed. Only a court can order an eviction; lockouts are illegal.",
  },
  {
    q: "What can I do if my Virginia Beach landlord won't make repairs?",
    a: "Virginia has an implied warranty of habitability. Give the landlord written notice of the problem; if it isn't fixed, the VRLTA offers tenant remedies, including a tenant's assertion with rent escrow through the general district court and, for certain conditions, limited repair-and-deduct. Keep written records and contact Virginia Legal Aid for help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/virginia/virginia-beach",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/virginia/virginia-beach",
};

const protections = [
                      "Security deposits are capped at two months' rent (Va. Code § 55.1-1226), even if the lease says otherwise, and returned within 45 days of move-out with an itemized written statement.",
                      "A landlord must give a written move-in inspection report within 5 days, and must tell the tenant in writing of their right to be present at the move-out inspection.",
                      "Late fees are capped at 10% of the monthly rent or 10% of the unpaid balance, whichever is less (Va. Code § 55.1-1204), and must be stated in the lease.",
                      "A nonpayment eviction now requires a 14-day written pay-or-quit notice — raised from 5 days effective July 1, 2026 (Va. Code § 55.1-1245).",
                      "There is no rent control in Virginia and no statewide cap on rent increases; a month-to-month tenancy generally needs 30 days' written notice to change.",
                      "Victims of family abuse, sexual abuse, or certain crimes can terminate the lease early with proper documentation (Va. Code § 55.1-1236).",
                      "Virginia has an implied warranty of habitability and tenant remedies, including limited repair-and-deduct and rent escrow with the court.",
                      "A landlord cannot use self-help eviction (lockouts, utility shutoffs) or retaliate against a tenant for asserting legal rights.",
];

const redFlags = [
                      "A security deposit of more than two months' rent in Virginia Beach — capped by the VRLTA even if the lease says otherwise.",
                      "A deposit kept past 45 days after move-out, or deductions without an itemized written statement.",
                      "A late fee above 10% of the monthly rent (or unpaid balance), or one not stated in the lease.",
                      "A nonpayment eviction filed on less than a 14-day pay-or-quit notice (the new rule since July 1, 2026).",
                      "No written move-in inspection report within 5 days of move-in.",
                      "A lockout or utility shutoff to force you out — only a court can evict in Virginia.",
];

const resources = [
  { name: "Virginia Legal Aid Society — Hampton Roads", desc: "Free civil legal help for low-income Virginia Beach tenants facing eviction and deposit disputes." },
  { name: "Virginia Beach General District Court", desc: "Where Virginia Beach unlawful-detainer (eviction) cases and tenant's assertions are heard." },
  { name: "Virginia Beach Housing & Neighborhood Preservation", desc: "City housing resources and code enforcement for rental conditions." },
  { name: "Virginia DHCD — Landlord-Tenant Handbook", desc: "The state's plain-English guide to VRLTA rights and the 2026 updates." },
  { name: "Virginia Poverty Law Center — Eviction Legal Helpline", desc: "Statewide phone help for Virginia tenants facing eviction." },
];

export default function VirginiaBeachPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Virginia", href: "https://leaseplain.com/united-states/virginia" },
          { name: "Virginia Beach", href: "https://leaseplain.com/united-states/virginia/virginia-beach" },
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
                <Link href="/united-states/virginia" className="hover:underline">Virginia</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Virginia Beach</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Virginia Beach, Virginia
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Virginia Beach Tenant Rights: Deposits &amp; Rent
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Virginia Beach renters are protected by the VRLTA: a two-month deposit cap returned within 45 days, a 10% late-fee cap, and the new 14-day pay-or-quit notice before a nonpayment eviction. There is no rent control.
              </p>
              <UsCityQuickLinks state="Virginia" stateHref="/united-states/virginia" currentHref="/united-states/virginia/virginia-beach" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Virginia Beach Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Security deposits are capped at <strong>two months' rent</strong> (§ 55.1-1226), returned within <strong>45 days</strong>.",
                  "Late fees are capped at <strong>10%</strong> of the monthly rent or unpaid balance, whichever is less.",
                  "A nonpayment eviction now needs a <strong>14-day</strong> pay-or-quit notice (raised from 5 days on July 1, 2026).",
                  "<strong>No rent control</strong> in Virginia and no statewide cap on increases.",
                  "Victims of family or sexual abuse can <strong>end the lease early</strong> with documentation (§ 55.1-1236).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_virginia_virginia_beach_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The VRLTA in Virginia Beach</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Virginia Beach renters are protected by the <strong>Virginia Residential Landlord and Tenant Act</strong> (VRLTA). Virginia Beach, the state's largest city, has no local rent cap. It caps security deposits at <strong>two months' rent</strong> (even if the lease says otherwise), requires the deposit back within <strong>45 days</strong> with an itemized statement, and caps late fees at <strong>10%</strong> of the monthly rent or unpaid balance.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    A key 2026 change: a nonpayment eviction now requires a <strong>14-day</strong> written pay-or-quit notice, raised from 5 days on July 1, 2026. There is no rent control in Virginia and no statewide cap on increases, but Virginia Beach tenants have move-in inspection rights, early-termination rights for abuse survivors (§ 55.1-1236), the warranty of habitability with rent escrow, and protection from self-help eviction.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Virginia Beach Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Know Your VRLTA Rights in Virginia Beach</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Virginia Beach's protections come from the statewide VRLTA. If your landlord took more than two months' rent as a deposit, kept it past 45 days without an itemized statement, charged a late fee above 10%, or tried to evict on less than a 14-day pay-or-quit notice, those terms aren't enforceable. Keep every receipt and written notice, and contact a Virginia legal-aid office or the eviction helpline if you need help.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Virginia Beach Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Virginia Beach Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="virginia" citySlug="virginia-beach" />

                <ContextCta variant="lease-check" ctaId="united_states_virginia_virginia_beach_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Virginia Beach lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Virginia and local Virginia Beach rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Virginia Tenant Rights", href: "/united-states/virginia" },
                      { label: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Virginia Beach?</h2>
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
        </main>
        <Footer />
      </div>
    </>
  );
}
