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
  title: "Spokane Tenant Rights & Lease Review | HB 1217 Rent Cap, Just Cause | LeasePlain",
  description: "Your rights as a Spokane renter: Washington's HB 1217 rent cap (9.683% for 2026), statewide just cause (RCW 59.18.650), 90-day increase notice, source-of-income protection, and deposit rules.",
  path: "/united-states/washington/spokane",
});

const faqItems = [
  {
    q: "How much can my Spokane rent go up in 2026?",
    a: "Washington's HB 1217 caps most annual rent increases at the lesser of 7% plus CPI or 10% — about 9.683% for 2026. Rent cannot be raised during the first 12 months of a tenancy, and any increase requires 90 days' written notice. If an increase exceeds the cap, you can end the tenancy penalty-free with 20 days' notice. Local rent control is preempted, so Spokane cannot set a different cap.",
  },
  {
    q: "Does my landlord need a reason to end my tenancy?",
    a: "Generally yes. Washington's just-cause law (RCW 59.18.650) requires a landlord to have a recognized reason to end most tenancies or decline to renew, including month-to-month tenancies — though an initial fixed term of 6–12 months can be allowed to expire on 60 days' notice. A termination with no stated reason is a red flag.",
  },
  {
    q: "Can my landlord refuse my housing voucher in Spokane?",
    a: "No. Spokane prohibits discrimination based on source of income, which includes housing-choice (Section 8) vouchers and other subsidies. A landlord cannot refuse to rent to you, or treat you differently, solely because you would pay part of the rent with a voucher. If this happens, the Northwest Justice Project or the Tenants Union can help.",
  },
  {
    q: "How long does my landlord have to return my deposit?",
    a: "Washington requires the landlord to return the deposit within the statutory period after you move out (RCW 59.18.280), along with an itemized statement of any deductions. Deductions for ordinary wear and tear are not allowed. Keep dated photos of the unit's condition at move-in and move-out to support a deposit dispute.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/washington/spokane",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/washington/spokane",
};

const protections = [
                      "HB 1217 caps most annual rent increases at the lesser of 7% plus CPI or 10% — about 9.683% for 2026.",
                      "Rent cannot be increased during the first 12 months of a tenancy.",
                      "Any rent increase requires 90 days' written notice.",
                      "If an increase exceeds the cap, the tenant may end the tenancy penalty-free with 20 days' written notice.",
                      "Washington requires just cause to end most tenancies (RCW 59.18.650), including month-to-month tenancies.",
                      "Spokane prohibits discrimination based on source of income, including housing vouchers.",
                      "Security deposits must be returned within the statutory period (RCW 59.18.280) with an itemized statement of deductions.",
                      "Only a court can evict a tenant through an unlawful detainer action; self-help lockouts are illegal.",
];

const redFlags = [
                      "A rent increase above the HB 1217 cap (about 9.683% for 2026) where the cap applies.",
                      "A rent increase in the first 12 months of the tenancy, or with less than 90 days' notice.",
                      "A termination or non-renewal with no stated reason, where just cause is required.",
                      "A refusal to accept a housing voucher — prohibited source-of-income discrimination in Spokane.",
                      "A deposit kept past the statutory deadline with no itemized statement.",
                      "A lockout or utility shutoff to force you out — illegal self-help eviction.",
];

const resources = [
  { name: "Northwest Justice Project (CLEAR hotline)", desc: "Free civil legal aid for low-income Washington tenants; the CLEAR line screens for eviction and housing help, including in Spokane." },
  { name: "Tenants Union of Washington State", desc: "Statewide tenant-rights counseling, a hotline, and know-your-rights resources." },
  { name: "SNAP (Spokane Neighborhood Action Partners)", desc: "Local housing counseling, rental assistance, and tenant support in Spokane." },
  { name: "Spokane County District Court", desc: "Where Spokane eviction (unlawful detainer) cases are filed; information on responding." },
  { name: "Washington Attorney General — Landlord/Tenant", desc: "Official state information on the rent cap, just cause, deposits, and tenant rights." },
];

export default function SpokanePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Washington", href: "https://leaseplain.com/united-states/washington" },
          { name: "Spokane", href: "https://leaseplain.com/united-states/washington/spokane" },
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
                <span>Spokane</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Spokane, Washington
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Spokane Tenant Rights: Rent Cap, Just Cause &amp; Notice
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Spokane renters are protected by Washington's statewide rent cap and just-cause law, plus local notice and anti-discrimination rules. There's no local rent control (the state preempts it), but the statewide protections are strong.
              </p>
              <UsCityQuickLinks state="Washington" stateHref="/united-states/washington" currentHref="/united-states/washington/spokane" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Spokane Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Washington's <strong>HB 1217</strong> caps most annual rent increases at <strong>7% + CPI, up to 10%</strong> (about <strong>9.683% for 2026</strong>).",
                  "Rent cannot be raised in the <strong>first 12 months</strong> of a tenancy, and increases require <strong>90 days'</strong> written notice.",
                  "Washington requires <strong>just cause</strong> to end most tenancies (RCW 59.18.650).",
                  "Spokane adds <strong>source-of-income protection</strong> (vouchers) and local notice rules.",
                  "If an increase exceeds the cap, a tenant may end the lease penalty-free with <strong>20 days'</strong> notice.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_washington_spokane_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Washington's HB 1217 &amp; Just-Cause Law</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Spokane renters are covered by Washington's statewide <strong>HB 1217</strong> rent cap, which limits most annual rent increases to the lesser of <strong>7% plus CPI or 10%</strong> — about <strong>9.683% for 2026</strong>. Rent cannot be increased during the first 12 months of a tenancy, and any increase requires <strong>90 days' written notice</strong>. If an increase exceeds the cap, the tenant may end the tenancy penalty-free with 20 days' notice. Local rent control is preempted statewide, so Spokane itself cannot set a different cap.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Washington also requires <strong>just cause</strong> to end most tenancies (RCW 59.18.650) — a landlord generally cannot terminate or decline to renew without a recognized reason, though an initial fixed term of 6–12 months can be allowed to expire on 60 days' notice. Spokane adds local protections, including <strong>source-of-income</strong> anti-discrimination (a landlord can't refuse housing vouchers) and longer local notice requirements. Security deposits must be returned within the statutory period with an itemized statement (RCW 59.18.280).
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Spokane Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Local Rent Control — But Strong State Rules</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Washington preempts local rent control, so Spokane cannot set its own cap — but the statewide HB 1217 cap (about 9.683% for 2026) and the just-cause law (RCW 59.18.650) give Spokane renters real protection, and the city adds source-of-income anti-discrimination and local notice rules. The most useful habits: confirm any increase is within the cap and came with 90 days' notice, and remember a landlord generally needs a recognized reason to end your tenancy. The Northwest Justice Project CLEAR line can help if something looks wrong.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Spokane Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Spokane Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_washington_spokane_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Spokane lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Washington and local Spokane rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Spokane?</h2>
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
