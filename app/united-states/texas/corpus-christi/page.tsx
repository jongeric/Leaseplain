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
  title: "Corpus Christi Tenant Rights & Lease Review | Texas Property Code, Deposits | LeasePlain",
  description: "Your rights as a Corpus Christi renter: Texas Property Code Ch. 92 deposit and repair rules, the 30-day refund, bad-faith penalties, the SB 38 eviction changes (2026), and South Texas legal aid.",
  path: "/united-states/texas/corpus-christi",
});

const faqItems = [
  {
    q: "Is there rent control in Corpus Christi?",
    a: "No. Texas law preempts local rent control, so no Corpus Christi ordinance can cap rent increases. At the end of a lease term the landlord can raise the rent or decline to renew with proper notice. Your protections come from the lease and Texas Property Code Chapter 92, which governs deposits, repairs, lockouts, retaliation, and eviction.",
  },
  {
    q: "How long does my landlord have to return my deposit?",
    a: "Within 30 days after you surrender the unit and give a forwarding address, under Texas Property Code 92.103. If the landlord keeps any part of the deposit, they must provide an itemized list of deductions. A landlord who retains the deposit in bad faith is liable for $100 plus three times the wrongfully withheld amount, plus your attorney's fees (92.109).",
  },
  {
    q: "What did SB 38 change about evictions?",
    a: "Senate Bill 38, effective January 1, 2026, changed the Texas eviction process, including the timeline for a tenant to respond after being served and a rule that the suit be filed in the justice precinct where the property is located. The response window is short, so if you receive a notice to vacate or eviction papers in Corpus Christi, don't wait: contact Texas RioGrande Legal Aid and check the current deadline on TexasLawHelp.org.",
  },
  {
    q: "My landlord won't make repairs — what are my options?",
    a: "Give written notice and a reasonable time to fix conditions that materially affect health or safety (Texas Property Code 92.056). If the landlord fails to act after you follow the steps, you may be able to terminate the lease, have the repair made and deduct the cost, or sue for damages and a rent reduction. Keep copies of all notices, and contact Texas RioGrande Legal Aid if you need help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/texas/corpus-christi",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/texas/corpus-christi",
};

const protections = [
                      "Security deposits must be refunded within 30 days of move-out, with an itemized list of deductions if any rent was owed (Property Code 92.103–92.104).",
                      "Bad-faith retention of a deposit makes a landlord liable for $100 plus three times the wrongfully withheld portion, plus attorney's fees (Property Code 92.109).",
                      "Landlords must make a diligent effort to repair conditions that materially affect health or safety after proper written notice (Property Code 92.056).",
                      "A tenant who follows the repair-and-remedy steps may be able to terminate, repair and deduct, or sue, depending on the circumstances.",
                      "Before an eviction suit, the landlord must deliver a written notice to vacate — at least three days unless the lease provides otherwise (Property Code 24.005).",
                      "SB 38 (effective January 1, 2026) changed the eviction process, shortened the tenant's response window, and requires the suit to be filed in the precinct where the property is located.",
                      "Lockouts and utility interruptions as self-help eviction are restricted (Property Code 92.008 and 92.0081).",
                      "Retaliation against a tenant for requesting repairs or exercising a legal right is prohibited (Property Code 92.331).",
];

const redFlags = [
                      "A lease that waives the landlord's duty to repair or your Property Code 92.056 remedies — generally unenforceable.",
                      "A deposit kept past 30 days with no itemized statement of deductions.",
                      "A \"non-refundable deposit\" — a security deposit is refundable in Texas; a fee labeled to dodge that can still be a deposit.",
                      "Lease language letting the landlord change the locks or cut off utilities — restricted by Property Code 92.008/92.0081.",
                      "Deductions for ordinary wear and tear, which the Property Code does not allow.",
                      "Ignoring an eviction notice — under SB 38 the response window is short, so delay can cost you the case.",
];

const resources = [
  { name: "Texas RioGrande Legal Aid (TRLA)", desc: "Free eviction counseling and representation for low-income South Texas renters, including the Corpus Christi area." },
  { name: "Nueces County Justice of the Peace Courts", desc: "Where Corpus Christi eviction (forcible detainer) cases are filed and heard; information on responding under SB 38." },
  { name: "Coastal Bend Legal Services", desc: "Free civil legal help for low-income Corpus Christi and Coastal Bend tenants." },
  { name: "State Bar of Texas Lawyer Referral", desc: "Help finding an attorney for landlord-tenant matters, at 1-877-9TEXBAR." },
  { name: "TexasLawHelp.org", desc: "Free forms and plain-English guides on Texas deposit, repair, and eviction law (including SB 38)." },
];

export default function CorpusChristiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Texas", href: "https://leaseplain.com/united-states/texas" },
          { name: "Corpus Christi", href: "https://leaseplain.com/united-states/texas/corpus-christi" },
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
                <Link href="/united-states/texas" className="hover:underline">Texas</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Corpus Christi</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Corpus Christi, Texas
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Corpus Christi Tenant Rights: Deposits, Repairs &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Texas has no rent control, but the Property Code gives Corpus Christi renters firm protections on deposits, repairs, and eviction. A 2026 state law, SB 38, changed the eviction timeline and venue — so knowing the rules matters.
              </p>
              <UsCityQuickLinks state="Texas" stateHref="/united-states/texas" currentHref="/united-states/texas/corpus-christi" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Corpus Christi Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> in Texas — Property Code Ch. 92 governs deposits, repairs, and eviction.",
                  "Deposits must be refunded within <strong>30 days</strong> of move-out, with an itemized list of deductions.",
                  "Bad-faith withholding exposes a landlord to <strong>$100 + 3× the wrongfully withheld amount + attorney's fees</strong>.",
                  "Landlords must make a <strong>diligent effort to repair</strong> health-and-safety conditions after written notice.",
                  "A 2026 state law, <strong>SB 38</strong>, changed the eviction process, timeline, and venue — respond quickly if you're served.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_texas_corpus_christi_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Texas Property Code Chapter 92 in Corpus Christi</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Corpus Christi renters are governed by <strong>Texas Property Code Chapter 92</strong>, the statewide landlord-tenant law. There is no rent control in Texas, so nothing caps the size of an increase — but Chapter 92 is firm elsewhere. A landlord must refund your security deposit within <strong>30 days</strong> of move-out, and may keep part only with an itemized list of deductions for amounts you actually owe (Property Code 92.103–92.104).
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    A landlord who retains a deposit in <strong>bad faith</strong> is liable for <strong>$100 plus three times the amount wrongfully withheld, plus your attorney's fees</strong> (Property Code 92.109). Chapter 92 also requires a diligent effort to repair conditions affecting health or safety after proper written notice (92.056), restricts lockouts and utility shutoffs, and bars retaliation. A 2026 state law, <strong>Senate Bill 38</strong> (effective January 1, 2026), changed the eviction process — including the response timeline, and a rule that the suit be filed in the justice precinct where the property is located — so act quickly if you're served. Corpus Christi cases are heard in the Nueces County Justice of the Peace courts.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Corpus Christi Tenant Protections</h2>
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
                    Texas preempts local rent control, so nothing limits the size of a Corpus Christi rent increase, and a landlord can raise the rent or decline to renew at the end of a term with proper notice. Your protection is the lease and Property Code Chapter 92. Document everything — put repair requests and notices in writing, keep dated copies, and photograph the unit at move-in and move-out. And because SB 38 (effective January 1, 2026) shortened the eviction response window, contact Texas RioGrande Legal Aid immediately if you're served.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Corpus Christi Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Corpus Christi Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_texas_corpus_christi_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Corpus Christi lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Texas and local Corpus Christi rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "San Antonio Tenant Rights", href: "/united-states/texas/san-antonio" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Corpus Christi?</h2>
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
