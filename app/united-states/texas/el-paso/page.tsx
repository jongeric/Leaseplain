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
  title: "El Paso Tenant Rights & Lease Review | Texas Property Code, Deposits | LeasePlain",
  description: "Your rights as an El Paso renter: Texas Property Code Ch. 92 deposit and repair rules, the 30-day refund, bad-faith penalties, the SB 38 eviction changes (2026), and Texas RioGrande Legal Aid.",
  path: "/united-states/texas/el-paso",
});

const faqItems = [
  {
    q: "Does El Paso have a rent cap?",
    a: "No. Texas law preempts local rent control, so El Paso cannot cap rent increases. At the end of a lease term the landlord can raise the rent or decline to renew with proper notice. The lease and Texas Property Code Chapter 92 provide the renter's protections.",
  },
  {
    q: "When must an El Paso landlord return my security deposit?",
    a: "Within 30 days after you surrender the unit and give a forwarding address, under Texas Property Code 92.103, with an itemized list of deductions. Bad-faith retention makes the landlord liable for $100 plus three times the wrongfully withheld amount, plus attorney's fees (92.109).",
  },
  {
    q: "Is landlord-tenant mediation available in El Paso?",
    a: "Yes, through the Rio Grande Council of Governments, which offers landlord-tenant mediation for El Paso-area disputes. It works only if the landlord agrees to mediate, and it does not pause court deadlines, so still respond to any eviction papers on time.",
  },
  {
    q: "What can I do if my El Paso landlord won't make repairs?",
    a: "Give written notice and a reasonable time to fix conditions that materially affect health or safety (Texas Property Code 92.056). If the landlord fails to act after you follow the steps, you may be able to terminate the lease, repair and deduct, or sue for damages and a rent reduction. Texas RioGrande Legal Aid's El Paso office helps income-eligible tenants.",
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
  "El Paso landlords must refund security deposits within 30 days after move-out and itemize deductions for rent owed (Property Code 92.103–92.104).",
  "A landlord who keeps deposit funds in bad faith is liable for $100 plus three times the wrongfully withheld portion, plus attorney's fees (Property Code 92.109).",
  "Once proper written notice is given, the landlord must make a diligent effort to repair conditions materially affecting health or safety (Property Code 92.056).",
  "A tenant who follows the repair-and-remedy steps may, depending on the circumstances, terminate, repair and deduct, or sue.",
  "Before an eviction suit, a written notice to vacate of at least three days is required unless the lease provides otherwise (Property Code 24.005).",
  "SB 38, effective January 1, 2026, changed eviction procedure and shortened the tenant's response window, so respond quickly if served.",
  "Self-help lockouts and utility interruptions are restricted by Property Code 92.008 and 92.0081.",
  "Retaliation against a tenant for requesting repairs or exercising a legal right is prohibited (Property Code 92.331).",
];

const redFlags = [
  "Lease clauses waiving the landlord's repair duty or your Property Code 92.056 remedies, which are generally unenforceable.",
  "More than 30 days after move-out with the deposit unreturned and no itemized deduction statement.",
  "A \"non-refundable deposit\": in Texas, security deposits are refundable even when labeled otherwise.",
  "Terms allowing the landlord to change locks or cut utilities, restricted by Property Code 92.008 and 92.0081.",
  "Deposit deductions for ordinary wear and tear, which the Property Code does not permit.",
  "Putting off a response to eviction papers, because the SB 38 response window is short.",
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
                El Paso renters look to Texas Property Code Chapter 92 for deposit, repair, and eviction rights, since Texas does not let cities cap rent. Eviction cases are heard in the El Paso County Justice of the Peace courts, and local mediation through the Rio Grande Council of Governments is an option when both sides agree.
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
                  "El Paso cannot cap rent because <strong>Texas preempts local rent control</strong>; Chapter 92 governs deposits, repairs, and eviction.",
                  "The security deposit must be refunded within <strong>30 days</strong> of move-out, with an itemized list of deductions.",
                  "Bad-faith withholding can cost the landlord <strong>$100 plus three times</strong> the wrongfully withheld amount, plus attorney's fees.",
                  "The <strong>Rio Grande Council of Governments</strong> offers landlord-tenant mediation when the landlord agrees to participate.",
                  "Eviction cases are heard in the <strong>El Paso County Justice of the Peace</strong> courts, under the shorter SB 38 timeline.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_texas_el_paso_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">How Texas Property Code Chapter 92 Protects El Paso Tenants</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">El Paso has no local rent cap, because Texas law bars cities from adopting rent control. The statewide rules in <strong>Texas Property Code Chapter 92</strong> still protect El Paso tenants on security deposits, repairs, lockouts, utility shutoffs, and retaliation.</p>
                  <p className="text-slate-700 leading-relaxed">Landlords must refund the deposit within <strong>30 days</strong> of move-out and itemize deductions. If deposit money is kept in <strong>bad faith</strong>, the landlord owes <strong>$100 plus three times the amount wrongfully withheld, plus your attorney's fees</strong> (Property Code 92.109). After proper written notice of a health or safety condition, the landlord must make a diligent effort to repair it (92.056). Eviction suits are heard in the <strong>El Paso County Justice of the Peace courts</strong>, and <strong>Senate Bill 38</strong>, effective January 1, 2026, shortened the time tenants have to respond.</p>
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
                  <h3 className="font-semibold text-blue-900 mb-3">El Paso Disputes: Mediation Is an Option</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Because Texas preempts local rent control, El Paso cannot limit rent increases. For disagreements about deposits, repairs, or move-out charges, the Rio Grande Council of Governments offers landlord-tenant mediation, but only if the landlord agrees to take part. Keep written records of every request and notice, and contact Texas RioGrande Legal Aid's El Paso office immediately if you are served with eviction papers.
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

                <div data-local-notes>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">El Paso-Specific Notes: Mediation, Courts, and Legal Aid</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Eviction (forcible detainer) cases for El Paso rentals are filed and heard in the <strong>El Paso County Justice of the Peace Courts</strong>. Check the hearing date on the citation as soon as you are served, because SB 38 shortened the response window.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    El Paso has a local mediation option: the <strong>Rio Grande Council of Governments</strong> offers landlord-tenant mediation for area disputes, though it works only if the landlord agrees to mediate. Mediation can help resolve deposit or repair disagreements without a court fight.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Texas RioGrande Legal Aid</strong> provides free eviction counseling, representation, and prevention for low-income El Paso renters from its El Paso office at 1331 Texas Avenue. The City of El Paso's Community & Human Development department offers housing resources and rental-assistance referrals.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="texas" citySlug="el-paso" />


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
