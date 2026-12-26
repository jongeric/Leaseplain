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
  title: "Fort Worth Tenant Rights & Lease Review | Texas Property Code, Deposits | LeasePlain",
  description: "Your rights as a Fort Worth renter: Texas Property Code Ch. 92 security-deposit and repair rules, the 30-day refund deadline, bad-faith penalties, the eviction process, and where to get help in Tarrant County.",
  path: "/united-states/texas/fort-worth",
});

const faqItems = [
  {
    q: "Is there rent control in Fort Worth?",
    a: "No. Texas law preempts local rent control, so no Fort Worth ordinance can cap rent increases. At the end of a lease term the landlord can raise the rent or decline to renew with proper notice. Your protections come from the lease and Texas Property Code Chapter 92, which governs deposits, repairs, lockouts, retaliation, and the eviction process.",
  },
  {
    q: "How long does my landlord have to return my deposit?",
    a: "Within 30 days after you surrender the unit and give a forwarding address, under Texas Property Code 92.103. If the landlord keeps any part of the deposit, they must provide an itemized list of deductions for amounts you owe. A landlord who retains the deposit in bad faith is liable for $100 plus three times the wrongfully withheld amount, plus your attorney's fees (92.109).",
  },
  {
    q: "My landlord won't make repairs — what are my options?",
    a: "Give written notice of the problem and a reasonable time to fix conditions that materially affect health or safety (Texas Property Code 92.056). If the landlord fails to act after you follow the steps, you may be able to terminate the lease, have the repair made and deduct the cost, or sue for damages and a rent reduction. Keep copies of all notices, and contact Legal Aid of NorthWest Texas if you need help.",
  },
  {
    q: "How much notice before an eviction in Fort Worth?",
    a: "Before filing an eviction suit, a landlord must give a written notice to vacate — at least three days unless your lease specifies a different period (Texas Property Code 24.005). The case is then filed in a Tarrant County Justice of the Peace court. You have the right to appear and contest it, and legal aid may be able to represent you.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/texas/fort-worth",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/texas/fort-worth",
};

const protections = [
                      "Security deposits must be refunded within 30 days of move-out, with an itemized list of deductions if any rent was owed (Property Code 92.103–92.104).",
                      "Bad-faith retention of a deposit makes a landlord liable for $100 plus three times the wrongfully withheld portion, plus attorney's fees (Property Code 92.109).",
                      "Landlords must make a diligent effort to repair conditions that materially affect the health or safety of an ordinary tenant after proper written notice (Property Code 92.056).",
                      "A tenant who follows the repair-and-remedy steps may be able to terminate the lease, repair and deduct, or sue, depending on the circumstances.",
                      "Before an eviction suit, the landlord must deliver a written notice to vacate — at least three days unless the lease provides otherwise (Property Code 24.005).",
                      "Lockouts and utility interruptions as self-help eviction are restricted (Property Code 92.008 and 92.0081).",
                      "Retaliation against a tenant for requesting repairs or exercising a legal right is prohibited (Property Code 92.331).",
                      "A landlord must provide smoke detectors and cannot require the tenant to disconnect them (Property Code 92.251 et seq.).",
];

const redFlags = [
                      "A lease that waives the landlord's duty to repair or your Property Code 92.056 remedies — generally unenforceable.",
                      "A deposit kept past 30 days with no itemized statement of deductions.",
                      "A \"non-refundable deposit\" — a security deposit is refundable in Texas, and a fee labeled to dodge that can still be a deposit.",
                      "Lease language letting the landlord change the locks or cut off utilities to force you out — restricted by Property Code 92.008/92.0081.",
                      "Deductions for ordinary wear and tear, which the Property Code does not allow.",
                      "A demand that you give up the right to request repairs or report code violations.",
];

const resources = [
  { name: "Legal Aid of NorthWest Texas (LANWT)", desc: "Free civil legal help for low-income Tarrant County tenants facing eviction, deposit disputes, and conditions problems." },
  { name: "Tarrant County Justice of the Peace Courts", desc: "Where eviction (forcible detainer) cases are filed and heard; provides information on responding to an eviction." },
  { name: "Fort Worth Neighborhood Services / Code Compliance", desc: "Handles housing code complaints and substandard-conditions enforcement in the city." },
  { name: "Fair Housing / North Texas fair-housing agencies", desc: "Investigate housing-discrimination complaints and counsel tenants on fair-housing rights." },
  { name: "TexasLawHelp.org", desc: "Free forms and plain-English guides on Texas deposit, repair, and eviction law, maintained by Texas legal-aid groups." },
];

export default function FortWorthPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Texas", href: "https://leaseplain.com/united-states/texas" },
          { name: "Fort Worth", href: "https://leaseplain.com/united-states/texas/fort-worth" },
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
                <Link href="/united-states/texas" className="hover:underline">Texas</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Fort Worth</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Fort Worth, Texas
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Fort Worth Tenant Rights: Deposits, Repairs &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Texas has no rent control, but the Property Code gives Fort Worth renters firm protections on security deposits, repairs, and the eviction process. Knowing the deadlines — and the penalties for breaking them — is your best leverage.
              </p>
              <UsCityQuickLinks state="Texas" stateHref="/united-states/texas" currentHref="/united-states/texas/fort-worth" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Fort Worth Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> in Texas — Property Code Ch. 92 governs deposits, repairs, and eviction instead.",
                  "Deposits must be refunded within <strong>30 days</strong> of move-out, with an itemized list if deductions are made.",
                  "Bad-faith withholding exposes a landlord to <strong>$100 + 3× the wrongfully withheld amount + attorney's fees</strong>.",
                  "Landlords must make a <strong>diligent effort to repair</strong> conditions affecting health and safety after written notice.",
                  "An eviction requires a written <strong>notice to vacate</strong> (at least 3 days unless the lease says otherwise) before suit.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_texas_fort_worth_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Texas Property Code Chapter 92 in Fort Worth</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Fort Worth renters are governed by <strong>Texas Property Code Chapter 92</strong>, the statewide landlord-tenant law. There is no rent control in Texas, so nothing caps the amount of an increase — but Chapter 92 sets hard rules elsewhere. A landlord must refund your security deposit within <strong>30 days</strong> of move-out, and may keep part of it only with an itemized list of deductions for amounts you actually owe.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    A landlord who retains a deposit in <strong>bad faith</strong> is liable for <strong>$100 plus three times the amount wrongfully withheld, plus your attorney's fees</strong> (Property Code 92.109). Chapter 92 also requires landlords to make a diligent effort to repair conditions that materially affect health or safety after proper written notice (92.056), restricts lockouts and utility shutoffs, and bars retaliation. Before filing an eviction, a landlord must give a written notice to vacate under Property Code 24.005.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Fort Worth Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Control — Know Your Deadlines</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Because Texas preempts local rent control, nothing limits the size of a Fort Worth rent increase, and a landlord can raise the rent or decline to renew at the end of a term with proper notice. Your protection is the lease and Property Code Chapter 92. The single most useful habit is documentation: put every repair request and every notice in writing, keep dated copies, and photograph the unit at move-in and move-out so a deposit dispute comes down to your evidence against theirs.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Fort Worth Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Fort Worth Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_texas_fort_worth_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Fort Worth lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Texas and local Fort Worth rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Texas Tenant Rights", href: "/united-states/texas" },
                      { label: "Dallas Tenant Rights", href: "/united-states/texas/dallas" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Fort Worth?</h2>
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
