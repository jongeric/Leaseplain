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
  title: "Tacoma Tenant Rights & Lease Review | Landlord Fairness Code, Relocation | LeasePlain",
  description: "Your rights as a Tacoma renter: the Landlord Fairness Code's 180-day notice and tiered relocation assistance, Washington's HB 1217 rent cap, and where to get legal help in Pierce County.",
  path: "/united-states/washington/tacoma",
});

const faqItems = [
  {
    q: "How much notice must my Tacoma landlord give to raise rent?",
    a: "Under Tacoma's Landlord Fairness Code, landlords must give 180 days' written notice before a rent increase — longer than the notice required elsewhere in Washington. Because parts of the voter-approved measure have been subject to litigation, confirm the current requirement with the City of Tacoma. Separately, Washington's HB 1217 caps most increases at 7% plus CPI, up to 10% (about 9.683% through December 31, 2026).",
  },
  {
    q: "Can I get relocation assistance if my rent goes up a lot?",
    a: "Possibly. Under the Landlord Fairness Code, if a rent increase is 5% or more and forces you to move, you can request relocation assistance equal to two months' rent; it rises to two and a half months above 7.5% and three months above 10%, calculated from the rent in effect when the increase notice was issued. The assistance is not automatic — you must request it and then choose to relocate instead of paying the higher rent.",
  },
  {
    q: "Does my landlord need a reason to end my tenancy in Tacoma?",
    a: "Generally yes. Washington's statewide just-cause law (RCW 59.18.650) requires a landlord to have a recognized reason to end most tenancies or decline to renew, and Tacoma's Landlord Fairness Code adds further protections against sudden displacement. A termination or non-renewal with no stated cause is a red flag — contact Tacoma Tenant Legal Aid or the Tenants Union if it happens to you.",
  },
  {
    q: "How is Tacoma different from the rest of Washington?",
    a: "Washington law already caps rent increases (HB 1217) and requires just cause (RCW 59.18.650) statewide. Tacoma goes further through its voter-approved Landlord Fairness Code, which requires a longer 180-day notice for rent increases and provides tiered relocation assistance when a large increase forces a tenant out. If you rent in Tacoma, you have both the state protections and these stronger local ones.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/washington/tacoma",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/washington/tacoma",
};

const protections = [
                      "Landlords must give 180 days' written notice before a rent increase under the Landlord Fairness Code.",
                      "A tenant forced to move by a rent increase can request relocation assistance: two months' rent for an increase of 5% or more, two and a half months above 7.5%, and three months above 10%.",
                      "Relocation assistance is calculated from the rent in effect at the time of the increase notice, and is owed when the tenant requests it and then relocates rather than paying the new rent.",
                      "Washington's HB 1217 caps most annual rent increases at 7% plus CPI, never above 10% (about 9.683% through December 31, 2026).",
                      "Washington requires just cause to end most tenancies (RCW 59.18.650) — a landlord generally cannot refuse to renew or terminate without a recognized reason.",
                      "Security deposits must be returned within the statutory period after move-out with an itemized statement of deductions (RCW 59.18.280).",
                      "Washington limits late fees and caps certain move-in fees and deposits relative to rent.",
                      "The Landlord Fairness Code also restricts certain fees and strengthens protections against retaliation and sudden displacement.",
];

const redFlags = [
                      "A rent-increase notice shorter than 180 days under the Landlord Fairness Code.",
                      "An increase above Washington's HB 1217 cap (about 9.683% through 2026) where the cap applies.",
                      "A large increase (5%+ ) with no information about your right to request relocation assistance.",
                      "A termination or non-renewal with no stated reason, where Washington requires just cause.",
                      "A deposit kept past the statutory deadline with no itemized statement.",
                      "Excessive late fees or move-in charges beyond what Washington law and the city code allow.",
];

const resources = [
  { name: "City of Tacoma — Office of Equity and Human Rights (Rental Housing)", desc: "Administers the Landlord Fairness Code and provides information on notice, relocation assistance, and tenant rights." },
  { name: "Tacoma Tenant Legal Aid", desc: "Free legal help for Tacoma renters facing eviction or rent-increase displacement, launched alongside the Landlord Fairness Code." },
  { name: "Tenants Union of Washington State", desc: "Statewide tenant-rights counseling, a hotline, and know-your-rights resources." },
  { name: "Northwest Justice Project (CLEAR hotline)", desc: "Free civil legal aid for low-income Washington tenants; the CLEAR line screens for eviction and housing help." },
  { name: "Pierce County District Court", desc: "Where Tacoma-area eviction cases are filed; provides information on responding to an unlawful detainer." },
];

export default function TacomaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Washington", href: "https://leaseplain.com/united-states/washington" },
          { name: "Tacoma", href: "https://leaseplain.com/united-states/washington/tacoma" },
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
                <Link href="/united-states/washington" className="hover:underline">Washington</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Tacoma</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Tacoma, Washington
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Tacoma Tenant Rights: the Landlord Fairness Code &amp; Relocation
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Tacoma's voter-approved Landlord Fairness Code adds some of Washington's strongest local protections — long notice for rent increases and tiered relocation payments when a big increase forces a move. The state's HB 1217 rent cap applies on top.
              </p>
              <UsCityQuickLinks state="Washington" stateHref="/united-states/washington" currentHref="/united-states/washington/tacoma" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Tacoma Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "The <strong>Landlord Fairness Code</strong> requires a <strong>180-day</strong> written notice for rent increases.",
                  "A tenant forced out by a large increase can request <strong>tiered relocation assistance</strong>: 2 months' rent at 5%+, 2.5 at 7.5%+, 3 at 10%+.",
                  "Relocation assistance is <strong>not automatic</strong> — the tenant must request it and then choose to move instead of paying.",
                  "Washington's <strong>HB 1217</strong> caps most increases at <strong>7% + CPI, max 10%</strong> (about 9.683% through 2026).",
                  "Washington requires <strong>just cause</strong> to end most tenancies statewide (RCW 59.18.650).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_washington_tacoma_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Landlord Fairness Code &amp; Washington's Rent Cap</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Tacoma renters have two layers of protection. The voter-approved <strong>Landlord Fairness Code</strong> (Tacoma Municipal Code) requires landlords to give a <strong>180-day</strong> written notice before a rent increase and adds relocation assistance when a large increase pushes a tenant out. On top of that, Washington's statewide <strong>HB 1217</strong> caps most annual rent increases at <strong>7% plus CPI, never above 10%</strong> — reported at about 9.683% through December 31, 2026.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The relocation rules are tiered by the size of the increase: assistance equals <strong>two months' rent</strong> for an increase of 5% or more within 12 months, <strong>two and a half months</strong> above 7.5%, and <strong>three months</strong> above 10% — calculated from the rent in effect when the increase notice is issued. Assistance is <strong>not automatic</strong>: a tenant must request it after receiving the notice and then decide to relocate instead of paying the higher rent. Washington's statewide just-cause law (RCW 59.18.650) also requires a recognized reason to end most tenancies.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Tacoma Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Does the 180-Day Notice Apply to Me?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    The Landlord Fairness Code's 180-day rent-increase notice applies to covered Tacoma tenancies, and it is longer than the notice Washington requires elsewhere. Note that there has been litigation over parts of the voter-approved measure, so confirm the current rule with the City of Tacoma before relying on a specific figure. The relocation tiers depend on the size of the increase and require you to request assistance — so read any increase notice carefully and respond in writing.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Tacoma Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Tacoma Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="washington" citySlug="tacoma" />


                <ContextCta variant="lease-check" ctaId="united_states_washington_tacoma_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Tacoma lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Washington and local Tacoma rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Washington Tenant Rights", href: "/united-states/washington" },
                      { label: "Seattle Tenant Rights", href: "/united-states/washington/seattle" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Tacoma?</h2>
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
