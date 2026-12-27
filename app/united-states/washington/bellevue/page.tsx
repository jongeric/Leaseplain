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
  title: "Bellevue Tenant Rights & Lease Review | HB 1217 Rent Cap, Just Cause | LeasePlain",
  description: "Your rights as a Bellevue renter: Washington's HB 1217 rent cap (9.683% for 2026), statewide just cause (RCW 59.18.650), 90-day increase notice, deposit rules, and where to get help.",
  path: "/united-states/washington/bellevue",
});

const faqItems = [
  {
    q: "Does Bellevue have rent control?",
    a: "Bellevue has no separate rent-control ordinance. Washington's HB 1217 cap and just-cause law apply.",
  },
  {
    q: "Where are Bellevue eviction cases filed?",
    a: "King County District Court. The King County Bar Association Housing Justice Project offers free eviction-defense help for King County tenants, including Bellevue.",
  },
  {
    q: "How much notice is required for a Bellevue rent increase?",
    a: "90 days' written notice, and no increase is allowed during the first 12 months.",
  },
  {
    q: "What is the 2026 Washington rent cap?",
    a: "HB 1217 limits most annual increases to the lesser of 7% plus CPI or 10%, about 9.683% for 2026.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/washington/bellevue",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/washington/bellevue",
};

const protections = [
  "Bellevue has no separate rent-control ordinance, so Eastside renters rely on statewide HB 1217.",
  "The 2026 HB 1217 cap is the lesser of 7% plus CPI or 10%, about 9.683%.",
  "No increase is allowed in the first 12 months of a Bellevue tenancy.",
  "A rent increase requires 90 days' written notice.",
  "Just cause is required to end most tenancies (RCW 59.18.650).",
  "A landlord cannot refuse a housing voucher.",
  "Deposits must be returned within the statutory period with an itemized statement.",
  "Bellevue eviction cases are filed in King County District Court. The Housing Justice Project helps King County tenants.",
];

const redFlags = [
  "A Bellevue increase above the HB 1217 cap.",
  "An increase during the first 12 months.",
  "An increase with less than 90 days' written notice.",
  "A non-renewal with no stated reason where just cause is required.",
  "A refusal to accept a housing voucher.",
  "A lockout instead of an unlawful detainer case in King County District Court.",
];

const resources = [
  { name: "Northwest Justice Project (CLEAR hotline)", desc: "Free civil legal aid for low-income Washington tenants; the CLEAR line screens for eviction and housing help, including on the Eastside." },
  { name: "Tenants Union of Washington State", desc: "Statewide tenant-rights counseling, a hotline, and know-your-rights resources." },
  { name: "King County Bar Association — Housing Justice Project", desc: "Free eviction-defense help for King County tenants, including Bellevue." },
  { name: "King County District Court", desc: "Where Bellevue eviction (unlawful detainer) cases are filed; information on responding." },
  { name: "Washington Attorney General — Landlord/Tenant", desc: "Official state information on the rent cap, just cause, deposits, and tenant rights." },
];

export default function BellevuePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Washington", href: "https://leaseplain.com/united-states/washington" },
          { name: "Bellevue", href: "https://leaseplain.com/united-states/washington/bellevue" },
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
                <span>Bellevue</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Bellevue, Washington
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Bellevue Tenant Rights: Rent Cap, Just Cause &amp; Notice
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Bellevue has no separate rent-control ordinance. Eastside renters rely on HB 1217 and just cause, and eviction cases are filed in King County District Court.
              </p>
              <UsCityQuickLinks state="Washington" stateHref="/united-states/washington" currentHref="/united-states/washington/bellevue" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Bellevue Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Bellevue has <strong>no separate rent-control ordinance</strong>.",
                  "Eastside renters rely on statewide <strong>HB 1217</strong>.",
                  "The 2026 cap is about <strong>9.683%</strong>.",
                  "Cases are filed in <strong>King County District Court</strong>.",
                  "The Housing Justice Project helps King County tenants.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_washington_bellevue_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bellevue and the Statewide Rent Cap</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Bellevue, on the Eastside, has no separate rent-control ordinance. Washington's HB 1217 cap, about 9.683% for 2026, and the just-cause law are the main protections.</p>
                  <p className="text-slate-700 leading-relaxed">Bellevue eviction cases are filed in King County District Court. The King County Bar Association Housing Justice Project offers free eviction-defense help for King County tenants, including Bellevue.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bellevue Tenant Protections</h2>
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
                    Washington preempts local rent control, so Bellevue cannot set its own cap — but the statewide HB 1217 cap (about 9.683% for 2026) and the just-cause law (RCW 59.18.650) give Bellevue renters real protection. The most useful habits: confirm any increase is within the cap and came with 90 days' notice, and remember a landlord generally needs a recognized reason to end your tenancy. The Northwest Justice Project CLEAR line can help if something looks wrong.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bellevue Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Bellevue Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bellevue-Specific Notes: Eastside Rules and King County Courts</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Bellevue is in <strong>King County</strong>, and eviction (unlawful detainer) cases are filed in <strong>King County District Court</strong>. The <strong>King County Bar Association Housing Justice Project</strong> offers free eviction-defense help for King County tenants, including Bellevue.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Bellevue has no separate rent ordinance, and neither do nearby Eastside cities such as Kirkland, Redmond, and Issaquah, so the statewide HB 1217 cap and just-cause law are the rules to check. Be skeptical of any claim that a local rule overrides them.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The Northwest Justice Project CLEAR hotline screens low-income tenants for help, and the Tenants Union of Washington State offers counseling and know-your-rights resources.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="washington" citySlug="bellevue" />


                <ContextCta variant="lease-check" ctaId="united_states_washington_bellevue_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Bellevue lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Washington and local Bellevue rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Bellevue?</h2>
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
