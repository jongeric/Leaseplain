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
  title: "Bellingham Tenant Rights & Lease Review | HB 1217, 120-Day Notice, Relocation | LeasePlain",
  description: "Your rights as a Bellingham renter: Washington's HB 1217 rent cap, the city's 120-day notice rule, and relocation assistance when a rent increase is 8% or more (BMC 6.14).",
  path: "/united-states/washington/bellingham",
});

const faqItems = [
  {
    q: "How much notice does my Bellingham landlord need to raise the rent?",
    a: "Bellingham requires 120 days' written notice for any rent increase — longer than Washington's statewide 90-day rule — and 180 days' notice for a base-rent increase of 10% or more. The increase itself is also capped by HB 1217 at the lesser of 7% plus CPI or 10% (about 9.683% for 2026), and no increase is allowed in the first 12 months of a tenancy.",
  },
  {
    q: "Do I get relocation money for a big increase in Bellingham?",
    a: "Possibly. Under Bellingham Municipal Code 6.14, if the total rent increase is 8% or more over a rolling 12-month period, the notice must include a rationale and information about the city's Economic Displacement Relocation Assistance program, and you can request assistance within 45 days of the notice. The payment is generally several times the rent or the HUD fair market rent — confirm the current amount with the city.",
  },
  {
    q: "Does Bellingham have its own rent cap?",
    a: "No. Washington preempts local rent control, so Bellingham cannot set its own cap — the statewide HB 1217 cap (about 9.683% for 2026) applies. But Bellingham does add stronger local notice rules (120 days, or 180 days for a 10%+ base-rent increase) and the BMC 6.14 relocation program for increases of 8% or more, which go beyond state law.",
  },
  {
    q: "Does my landlord need a reason to end my tenancy?",
    a: "Generally yes. Washington's just-cause law (RCW 59.18.650) requires a landlord to have a recognized reason to end most tenancies or decline to renew, including month-to-month tenancies. Washington also bars source-of-income discrimination, so a landlord cannot refuse a housing voucher. A termination with no stated reason is a red flag.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/washington/bellingham",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/washington/bellingham",
};

const protections = [
                      "HB 1217 caps most annual rent increases at the lesser of 7% plus CPI or 10% — about 9.683% for 2026 — with no increase in the first 12 months.",
                      "Bellingham requires 120 days' written notice for any rent increase — longer than the statewide 90 days.",
                      "A base-rent increase of 10% or more requires 180 days' written notice.",
                      "An increase of 8% or more over a rolling 12-month period triggers the city's Economic Displacement Relocation Assistance program (BMC 6.14).",
                      "A tenant can request relocation assistance within 45 days of receiving a qualifying increase notice.",
                      "Washington requires just cause to end most tenancies (RCW 59.18.650), and bars source-of-income discrimination.",
                      "Security deposits must be returned within the statutory period (RCW 59.18.280) with an itemized statement of deductions.",
                      "Bellingham runs a rental registration and inspection program for rental units.",
];

const redFlags = [
                      "A rent increase above the HB 1217 cap (about 9.683% for 2026) where the cap applies.",
                      "A rent increase with less than 120 days' notice, or less than 180 days for a base-rent increase of 10% or more.",
                      "An increase of 8% or more with no rationale or information about relocation assistance (BMC 6.14).",
                      "A termination or non-renewal with no stated reason, where just cause is required.",
                      "A refusal to accept a housing voucher — prohibited source-of-income discrimination.",
                      "A deposit kept past the statutory deadline with no itemized statement.",
];

const resources = [
  { name: "LAW Advocates (Whatcom County)", desc: "Free civil legal help for low-income Bellingham and Whatcom County tenants facing eviction and housing problems." },
  { name: "Northwest Justice Project (CLEAR hotline)", desc: "Free civil legal aid for low-income Washington tenants; the CLEAR line screens for eviction and housing help." },
  { name: "City of Bellingham — Rental Registration & Rent Increase FAQ", desc: "City information on the 120-day notice rule, BMC 6.14 relocation assistance, and the rental registration program. Information at cob.org." },
  { name: "Whatcom Dispute Resolution Center", desc: "Landlord-tenant mediation for Bellingham-area disputes." },
  { name: "Washington Attorney General — Landlord/Tenant", desc: "Official state information on the rent cap, just cause, deposits, and tenant rights." },
];

export default function BellinghamPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Washington", href: "https://leaseplain.com/united-states/washington" },
          { name: "Bellingham", href: "https://leaseplain.com/united-states/washington/bellingham" },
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
                <Link href="/united-states/washington" className="hover:underline">Washington</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Bellingham</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Bellingham, Washington
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Bellingham Tenant Rights: Rent Cap, 120-Day Notice &amp; Relocation
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Bellingham renters get Washington's statewide rent cap plus two strong local rules: a 120-day notice requirement for rent increases, and relocation assistance when an increase is 8% or more over a rolling year.
              </p>
              <UsCityQuickLinks state="Washington" stateHref="/united-states/washington" currentHref="/united-states/washington/bellingham" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Bellingham Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Washington's <strong>HB 1217</strong> caps most annual rent increases at <strong>7% + CPI, up to 10%</strong> (about <strong>9.683% for 2026</strong>).",
                  "Bellingham requires <strong>120 days'</strong> written notice for any rent increase — longer than the state's 90 days.",
                  "A base-rent increase of <strong>10% or more</strong> requires <strong>180 days'</strong> notice.",
                  "An increase of <strong>8% or more</strong> over a rolling 12 months triggers the city's <strong>relocation assistance</strong> program (BMC 6.14).",
                  "Washington requires <strong>just cause</strong> to end most tenancies (RCW 59.18.650).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_washington_bellingham_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Washington's HB 1217 &amp; Bellingham's Local Rules</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Bellingham renters are covered by Washington's statewide <strong>HB 1217</strong> rent cap, which limits most annual rent increases to the lesser of <strong>7% plus CPI or 10%</strong> — about <strong>9.683% for 2026</strong> — with no increase in the first 12 months, and the statewide <strong>just-cause</strong> requirement (RCW 59.18.650). On top of that, Bellingham has two notably strong local rules. The city requires <strong>120 days' written notice</strong> for any rent increase — longer than the state's 90 days — and <strong>180 days' notice</strong> for a base-rent increase of 10% or more.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Bellingham's signature protection is its <strong>Economic Displacement Relocation Assistance</strong> program under <strong>BMC 6.14</strong>: if the total rent increase is <strong>8% or more</strong> over a rolling 12-month period, the notice must include a rationale and information about relocation assistance, and the tenant can <strong>request assistance within 45 days</strong>. The payment is generally several times the rent or the HUD fair market rent (confirm the current amount with the city). Bellingham also runs a rental registration and inspection program.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bellingham Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Bellingham's 120-Day Notice &amp; 8% Relocation Trigger</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Bellingham layers two strong local rules on top of Washington's HB 1217 cap. First, any rent increase needs 120 days' written notice (180 days if the base-rent increase is 10% or more) — longer than the state's 90 days. Second, under BMC 6.14, if the total increase is 8% or more over a rolling 12 months, the notice must explain the increase and describe the city's Economic Displacement Relocation Assistance program, and you can request assistance within 45 days. The payment is several times the rent or HUD fair market rent — confirm the current amount with the city, and don't miss the 45-day window.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bellingham Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Bellingham Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bellingham-Specific Notes: Registration, Mediation, and Local Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The <strong>City of Bellingham</strong> publishes information on its 120-day notice rule, BMC 6.14 relocation assistance, and its rental registration program. Bellingham also runs a rental registration and inspection program.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>LAW Advocates</strong> offers free civil legal help for low-income Bellingham and Whatcom County tenants facing eviction and housing problems, and the <strong>Whatcom Dispute Resolution Center</strong> offers landlord-tenant mediation.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    If you receive a large rent increase, check whether the notice includes the rationale and relocation-assistance information required when the increase is 8% or more over a rolling 12-month period, and note the 45-day window to request assistance.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="washington" citySlug="bellingham" />


                <ContextCta variant="lease-check" ctaId="united_states_washington_bellingham_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Bellingham lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Washington and local Bellingham rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Bellingham?</h2>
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
