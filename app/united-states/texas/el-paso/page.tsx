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
  title: "El Paso Tenant Rights & Lease Review | Texas Property Code, Deposits | LeasePlain",
  description: "Your rights as an El Paso renter: Texas Property Code Ch. 92 deposit and repair rules, the 30-day refund, bad-faith penalties, the SB 38 eviction changes (2026), and Texas RioGrande Legal Aid.",
  path: "/united-states/texas/el-paso",
});

const faqItems = [
  {
    q: "Is there rent control in El Paso?",
    a: "No. Texas law preempts local rent control, so no El Paso ordinance can cap rent increases. At the end of a lease term the landlord can raise the rent or decline to renew with proper notice. Your protections come from the lease and Texas Property Code Chapter 92, which governs deposits, repairs, lockouts, retaliation, and the eviction process.",
  },
  {
    q: "How long does my landlord have to return my deposit?",
    a: "Within 30 days after you surrender the unit and give a forwarding address, under Texas Property Code 92.103. If the landlord keeps any part of the deposit, they must provide an itemized list of deductions for amounts you owe. A landlord who retains the deposit in bad faith is liable for $100 plus three times the wrongfully withheld amount, plus your attorney's fees (92.109).",
  },
  {
    q: "What did SB 38 change about evictions?",
    a: "Senate Bill 38, effective January 1, 2026, changed the Texas eviction process, including the timeline for a tenant to respond after being served — the window is short, often only a few days. Because the rules changed, if you receive a notice to vacate or eviction papers in El Paso, don't wait: contact Texas RioGrande Legal Aid immediately and check the current response deadline on TexasLawHelp.org.",
  },
  {
    q: "My landlord won't make repairs — what can I do?",
    a: "Give written notice and a reasonable chance to repair conditions that materially affect your health or safety (Texas Property Code 92.056). If the landlord fails to act after you follow the steps, you may be able to terminate the lease, have the repair made and deduct the cost, or sue for damages and a rent reduction. Retaliation for requesting repairs is prohibited, and TRLA can help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/texas/el-paso",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/texas/el-paso",
};

const protections = [
                      "Security deposits must be refunded within 30 days of move-out, with an itemized list of deductions if any rent was owed (Property Code 92.103–92.104).",
                      "A landlord who retains a deposit in bad faith is liable for $100 plus three times the wrongfully withheld amount, plus attorney's fees (Property Code 92.109).",
                      "Landlords must make a diligent effort to repair conditions that materially affect health or safety after proper written notice (Property Code 92.056).",
                      "A tenant who follows the repair-and-remedy steps may be able to terminate, repair and deduct, or sue, depending on the circumstances.",
                      "Before an eviction suit, the landlord must deliver a written notice to vacate — at least three days unless the lease provides otherwise (Property Code 24.005).",
                      "SB 38 (effective January 1, 2026) changed the eviction process and response timeline — a tenant generally has only a few days after service to file a written response, so act fast.",
                      "Lockouts and utility interruptions as self-help eviction are restricted (Property Code 92.008 and 92.0081).",
                      "Retaliation against a tenant for requesting repairs or reporting code violations is prohibited (Property Code 92.331).",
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
  { name: "Texas RioGrande Legal Aid (TRLA) — El Paso", desc: "Free eviction counseling, representation, and prevention for low-income El Paso renters; El Paso office at 1331 Texas Avenue." },
  { name: "El Paso County Justice of the Peace Courts", desc: "Where eviction (forcible detainer) cases are filed and heard; information on responding under SB 38." },
  { name: "Rio Grande Council of Governments — Mediation", desc: "Landlord-tenant mediation for El Paso-area disputes (works only if the landlord agrees to mediate)." },
  { name: "City of El Paso Community & Human Development", desc: "Housing resources and rental-assistance referrals for El Paso renters." },
  { name: "TexasLawHelp.org", desc: "Free forms and plain-English guides on Texas deposit, repair, and eviction law (including SB 38)." },
];

export default function ElPasoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Texas", href: "https://leaseplain.com/united-states/texas" },
          { name: "El Paso", href: "https://leaseplain.com/united-states/texas/el-paso" },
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
                <span>El Paso</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                El Paso, Texas
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                El Paso Tenant Rights: Deposits, Repairs &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Texas has no rent control, but the Property Code gives El Paso renters firm protections on deposits, repairs, and the eviction process — and a 2026 state law, SB 38, changed the eviction timeline. Texas RioGrande Legal Aid serves the area.
              </p>
              <UsCityQuickLinks state="Texas" stateHref="/united-states/texas" currentHref="/united-states/texas/el-paso" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My El Paso Lease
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
                  "A 2026 state law, <strong>SB 38</strong>, changed the eviction process — act fast if you're served.",
                  "<strong>Texas RioGrande Legal Aid (TRLA)</strong> provides free eviction help in El Paso.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_texas_el_paso_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Texas Property Code Chapter 92 in El Paso</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    El Paso renters are governed by <strong>Texas Property Code Chapter 92</strong>. There is no rent control in Texas, so nothing caps the amount of an increase — but Chapter 92 sets hard rules on deposits, repairs, and eviction. A landlord must refund your security deposit within <strong>30 days</strong> of move-out, with an itemized list of deductions for amounts you owe, and a landlord who keeps a deposit in <strong>bad faith</strong> is liable for <strong>$100 plus three times the wrongfully withheld amount, plus attorney's fees</strong> (Property Code 92.109).
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Chapter 92 also requires landlords to make a diligent effort to repair conditions that materially affect health or safety after proper written notice (92.056), restricts lockouts and utility shutoffs, and bars retaliation. A 2026 state law, <strong>Senate Bill 38</strong> (effective January 1, 2026), changed the eviction process — including the timeline for responding — so if you're served with eviction papers, act quickly and get help right away. <strong>Texas RioGrande Legal Aid</strong> provides free eviction counseling and representation in El Paso.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">El Paso Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Control — and a New Eviction Law in 2026</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Texas preempts local rent control, so nothing caps the amount of an El Paso rent increase, and a landlord can raise the rent or decline to renew at the end of a term with proper notice. Your protection is the lease and Property Code Chapter 92. Note that SB 38 (effective January 1, 2026) sped up parts of the eviction process — the window to respond after being served is short — so if you receive eviction papers or a notice to vacate, contact Texas RioGrande Legal Aid immediately rather than waiting.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">El Paso Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for El Paso Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_texas_el_paso_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your El Paso lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Texas and local El Paso rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in El Paso?</h2>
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
