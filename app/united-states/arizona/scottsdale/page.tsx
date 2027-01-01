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
  title: "Scottsdale AZ Tenant Rights & Lease Review | Deposits, Eviction | LeasePlain",
  description: "Your rights as a Scottsdale renter: the 1.5-month deposit cap, the 14-business-day return, the 5-day nonpayment notice, and why there's no rent control.",
  path: "/united-states/arizona/scottsdale",
});

const faqItems = [
  {
    q: "How much can my Scottsdale rent go up?",
    a: "There is no rent control in Arizona — it's banned by statute (A.R.S. § 33-1329) — so Scottsdale has no percentage limit on how much your rent can go up. For a month-to-month tenancy, a landlord must give at least 30 days' written notice before raising rent (10 days for week-to-week), and a fixed-term lease can't be changed mid-term. Late fees must be reasonable and stated in the lease.",
  },
  {
    q: "What is the security deposit limit in Scottsdale?",
    a: "Arizona caps the security deposit (plus any prepaid rent) at 1.5 months' rent under the ARLTA (A.R.S. § 33-1321), and any nonrefundable fee must be clearly labeled as such. After you move out and give a written forwarding address, the landlord has 14 business days to return the deposit with an itemized statement of deductions.",
  },
  {
    q: "How fast can you be evicted in Scottsdale?",
    a: "Arizona evictions move fast. A nonpayment case starts with a 5-day written pay-or-quit notice (A.R.S. § 33-1368); if you pay what's owed, it generally stops. A health-and-safety violation can carry a 5-day notice, and other lease breaches are typically 10 days to cure. Only a court can order an eviction, and self-help lockouts are illegal.",
  },
  {
    q: "What can I do if my Scottsdale landlord won't make repairs?",
    a: "Arizona has a warranty of habitability. Give the landlord written notice of the problem; if it isn't fixed in the statutory time, you may be able to use repair-and-deduct (up to $300 or half a month's rent, whichever is greater) or, when essential services like heat or water are cut off, self-help remedies under A.R.S. § 33-1364. Keep written records and contact Community Legal Services or an Arizona legal-aid office for help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/arizona/scottsdale",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/arizona/scottsdale",
};

const protections = [
                      "The security deposit (plus any prepaid rent) is capped at 1.5 months' rent (A.R.S. § 33-1321); any nonrefundable fee must be clearly labeled as nonrefundable.",
                      "After move-out, the landlord has 14 business days to return the deposit with an itemized statement, once the tenant gives a written forwarding address.",
                      "A nonpayment eviction starts with a 5-day written pay-or-quit notice (A.R.S. § 33-1368); paying what's owed stops the case.",
                      "There is no rent control in Arizona — it is banned by statute (A.R.S. § 33-1329) — and no cap on the amount of a rent increase.",
                      "For a month-to-month tenancy, a landlord must give 30 days' written notice to raise rent or end the tenancy (10 days for week-to-week).",
                      "Late fees must be reasonable and stated in the lease (A.R.S. § 33-1368); Arizona has no fixed percentage cap, so an unreasonable fee can be challenged.",
                      "Arizona has a warranty of habitability, with repair-and-deduct (up to $300 or half a month's rent, whichever is greater) and self-help remedies when essential services are cut off.",
                      "A landlord must give the tenant a copy of the ARLTA (or where to read it), disclose a known bed-bug history, and cannot use self-help lockouts.",
];

const redFlags = [
                      "A security deposit (with prepaid rent) above 1.5 months' rent in Scottsdale — the A.R.S. § 33-1321 cap.",
                      "A nonrefundable fee that isn't clearly labeled as nonrefundable in the lease.",
                      "A deposit kept past 14 business days after move-out (once you've given a forwarding address), or deductions with no itemized statement.",
                      "An unreasonable late fee, or one not stated in the lease.",
                      "A nonpayment eviction filed without a 5-day pay-or-quit notice, or a lockout instead of a court order.",
                      "A lease that waives habitability or your right to the statutory notice.",
];

const resources = [
  { name: "Community Legal Services (East Valley)", desc: "Free civil legal help for low-income Scottsdale tenants facing eviction and deposit disputes." },
  { name: "Maricopa County Justice Courts", desc: "Where Scottsdale eviction (special detainer) cases are heard." },
  { name: "City of Scottsdale Human Services", desc: "Tenant resources and rental assistance for Scottsdale renters." },
  { name: "City of Scottsdale Code Enforcement", desc: "Handles housing-code and habitability complaints for Scottsdale rentals." },
  { name: "Arizona Attorney General — Consumer Information", desc: "Statewide guidance on the ARLTA and landlord-tenant rights." },
];

export default function ScottsdalePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Arizona", href: "https://leaseplain.com/united-states/arizona" },
          { name: "Scottsdale", href: "https://leaseplain.com/united-states/arizona/scottsdale" },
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
                <Link href="/united-states/arizona" className="hover:underline">Arizona</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Scottsdale</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Scottsdale, Arizona
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Scottsdale Tenant Rights: Deposits &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Scottsdale renters get Arizona's statewide ARLTA protections: a 1.5-month deposit cap, a 14-business-day return, and a 5-day nonpayment notice. Rent control is banned by statute in this high-rent market.
              </p>
              <UsCityQuickLinks state="Arizona" stateHref="/united-states/arizona" currentHref="/united-states/arizona/scottsdale" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Scottsdale Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "The deposit (plus prepaid rent) is capped at <strong>1.5 months' rent</strong> (A.R.S. § 33-1321).",
                  "After move-out, the deposit comes back within <strong>14 business days</strong> with an itemized statement.",
                  "A nonpayment eviction starts with a <strong>5-day</strong> pay-or-quit notice (A.R.S. § 33-1368).",
                  "<strong>No rent control</strong> — banned by statute (A.R.S. § 33-1329); no cap on increases.",
                  "Month-to-month rent increases and terminations need <strong>30 days'</strong> written notice.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_arizona_scottsdale_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The ARLTA in Scottsdale</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Scottsdale renters are protected by the <strong>Arizona Residential Landlord and Tenant Act</strong> (ARLTA). Scottsdale, a high-rent East Valley resort city, has no local rent cap. It caps the security deposit (plus any prepaid rent) at <strong>1.5 months' rent</strong>, and the landlord has <strong>14 business days</strong> after move-out to return it with an itemized statement once you give a forwarding address.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Evictions move fast: a nonpayment case starts with a <strong>5-day</strong> pay-or-quit notice, and paying what's owed generally stops it. There is no rent control in Arizona (it's banned by A.R.S. § 33-1329), and late fees aren't capped at a fixed percentage but must be <strong>reasonable</strong>. Scottsdale tenants still have habitability rights, repair-and-deduct, and protection from self-help lockouts.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Scottsdale Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Know Your Deadlines in Scottsdale</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Scottsdale renters should watch the clock: Arizona's nonpayment pay-or-quit notice gives just 5 days, and evictions move fast — but paying what's owed generally stops the case. On the money side, the deposit (with prepaid rent) can't exceed 1.5 months' rent, it must come back within 14 business days of move-out with an itemized statement, and a late fee has to be reasonable. If you get a notice, contact Community Legal Services or an Arizona legal-aid office right away.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Scottsdale Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Scottsdale Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="arizona" citySlug="scottsdale" />

                <ContextCta variant="lease-check" ctaId="united_states_arizona_scottsdale_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Scottsdale lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Arizona and local Scottsdale rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Arizona Tenant Rights", href: "/united-states/arizona" },
                      { label: "Eviction Notice Periods by State", href: "/united-states/eviction-notice-periods-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Scottsdale?</h2>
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
