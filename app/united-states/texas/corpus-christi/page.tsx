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
  title: "Corpus Christi Tenant Rights & Lease Review | Texas Property Code, Deposits | LeasePlain",
  description: "Your rights as a Corpus Christi renter: Texas Property Code Ch. 92 deposit and repair rules, the 30-day refund, bad-faith penalties, the SB 38 eviction changes (2026), and South Texas legal aid.",
  path: "/united-states/texas/corpus-christi",
});

const faqItems = [
  {
    q: "Can Corpus Christi limit rent increases?",
    a: "No. Texas law preempts local rent control, so Corpus Christi cannot cap rent increases. At the end of a lease term the landlord may raise the rent or decline to renew with proper notice. The lease and Texas Property Code Chapter 92 provide the renter's protections.",
  },
  {
    q: "When is my Corpus Christi security deposit due back?",
    a: "Within 30 days after you surrender the unit and give a forwarding address, under Texas Property Code 92.103, with an itemized list of any deductions. Bad-faith retention makes the landlord liable for $100 plus three times the wrongfully withheld amount, plus attorney's fees (92.109).",
  },
  {
    q: "Which court hears eviction cases in Corpus Christi?",
    a: "The Nueces County Justice of the Peace courts. Under SB 38, effective January 1, 2026, the suit must be filed in the precinct where the property is located, and the tenant's response window is shorter. Contact Texas RioGrande Legal Aid or Coastal Bend Legal Services quickly if you are served.",
  },
  {
    q: "What if my Corpus Christi landlord won't repair a serious problem?",
    a: "Give written notice and a reasonable time to fix conditions that materially affect health or safety (Texas Property Code 92.056). You can also report code violations to the city's Code Compliance division through 311. If the landlord still fails to act after you follow the steps, you may be able to terminate the lease, repair and deduct, or sue for damages and a rent reduction.",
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
  "Corpus Christi landlords must return the security deposit within 30 days of move-out, itemizing deductions for amounts the tenant actually owes (Property Code 92.103–92.104).",
  "Keeping deposit money in bad faith exposes the landlord to $100, triple the wrongfully withheld portion, and attorney's fees (Property Code 92.109).",
  "Health or safety problems must get a diligent repair effort after the tenant gives proper written notice (Property Code 92.056).",
  "Tenants who complete the repair-and-remedy steps may be able to terminate the lease, repair and deduct, or sue, depending on circumstances.",
  "The landlord must deliver a written notice to vacate before suing for eviction, at least three days unless the lease sets another period (Property Code 24.005).",
  "Since January 1, 2026, SB 38 has shortened the tenant's response window and requires eviction suits to be filed in the precinct where the property is located.",
  "Lockouts and utility shutoffs used to force a tenant out are restricted (Property Code 92.008 and 92.0081).",
  "Landlords may not retaliate against tenants who request repairs or exercise legal rights (Property Code 92.331).",
];

const redFlags = [
  "Lease terms waiving the landlord's repair duty or your remedies under Property Code 92.056, which are generally unenforceable.",
  "A deposit still held more than 30 days after move-out without an itemized deduction statement.",
  "A deposit described as \"non-refundable\": Texas security deposits are refundable whatever the label.",
  "Clauses permitting lock changes or utility shutoffs, which Property Code 92.008 and 92.0081 restrict.",
  "Withholding deposit money for ordinary wear and tear, which the Property Code does not allow.",
  "Waiting to respond to eviction papers, since the SB 38 response window is short.",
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
                In Corpus Christi, Texas Property Code Chapter 92 is what protects renters on deposits, repairs, and eviction, because state law prevents cities from capping rent. Nueces County Justice of the Peace courts hear local eviction cases, and since 2026 SB 38 requires each suit to be filed in the precinct where the rental is located.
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
                  "No Corpus Christi ordinance can cap rent, since <strong>Texas preempts local rent control</strong>; Chapter 92 supplies the deposit, repair, and eviction rules.",
                  "After move-out, the landlord has <strong>30 days</strong> to refund the security deposit and must itemize anything withheld.",
                  "A <strong>bad-faith</strong> withholding can make the landlord owe $100 plus triple the wrongfully withheld amount, plus attorney's fees.",
                  "SB 38 (2026) requires an eviction suit to be filed in the <strong>precinct where the property is located</strong> and shortened response time.",
                  "Corpus Christi eviction cases go to the <strong>Nueces County Justice of the Peace</strong> courts; city Code Compliance takes code complaints.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_texas_corpus_christi_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Deposit, Repair, and Eviction Rules for Corpus Christi Renters</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">There is no rent cap in Corpus Christi: Texas law preempts local rent control, so increases are set by the lease and the market. Renters still have enforceable rights under <strong>Texas Property Code Chapter 92</strong>, covering security deposits, repairs, lockouts, utility shutoffs, and retaliation.</p>
                  <p className="text-slate-700 leading-relaxed">Deposit refunds are due within <strong>30 days</strong> after move-out, and deductions must be itemized. When a landlord withholds deposit money in <strong>bad faith</strong>, the tenant can recover <strong>$100 plus three times the amount wrongfully withheld, plus attorney's fees</strong> (Property Code 92.109). Health and safety repairs require a diligent effort by the landlord after proper written notice (92.056). Eviction cases are heard by the <strong>Nueces County Justice of the Peace courts</strong>; under <strong>Senate Bill 38</strong>, effective January 1, 2026, the response window is shorter and the suit must be filed in the precinct where the property is located.</p>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Corpus Christi: Keep a Record of the Unit's Condition</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    No local rule caps a Corpus Christi rent increase, because Texas preempts rent control. Your protection is the lease plus Property Code Chapter 92. Photograph the unit at move-in and move-out, including any moisture or storm damage common on the coast, and put repair requests in writing. If eviction papers arrive, contact Texas RioGrande Legal Aid or Coastal Bend Legal Services quickly, since SB 38 shortened the response window.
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

                <div data-local-notes>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Corpus Christi-Specific Notes: Nueces County Courts and Code Compliance</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Eviction (forcible detainer) cases for Corpus Christi rentals are filed and heard in the <strong>Nueces County Justice of the Peace Courts</strong>. Since SB 38 took effect on January 1, 2026, the suit must be filed in the <strong>precinct where the property is located</strong>, so check that the citation names the right precinct.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The City of Corpus Christi's <strong>Code Compliance</strong> division, part of Development Services, handles code complaints. Reporting substandard conditions to the city can create a record alongside the written repair notices you send your landlord.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Free help for income-eligible renters is available from <strong>Texas RioGrande Legal Aid</strong> and <strong>Coastal Bend Legal Services</strong>, and the State Bar of Texas runs a lawyer referral service at 1-877-9TEXBAR.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="texas" citySlug="corpus-christi" />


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
