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
  title: "Dallas Tenant Rights & Lease Review | Deposits, Notice, Repairs | LeasePlain",
  description: "Your rights as a Dallas renter under Texas Property Code Chapter 92: no rent control, 30-day deposit refund, repair-and-remedy, notice-to-vacate rules, and 2026's faster SB 38 eviction process.",
  path: "/united-states/texas/dallas",
});

const faqItems = [
  {
    q: "Is there a cap on rent increases in Dallas?",
    a: "No. Texas prohibits cities, including Dallas, from enacting rent control, so there's no percentage limit on increases. During a fixed-term lease the rent can't rise unless the lease allows it; at renewal the landlord can propose any new amount, and your protection is the notice your lease requires before the new term starts.",
  },
  {
    q: "When must my Dallas landlord return my security deposit?",
    a: "Within 30 days of surrendering the unit and giving a written forwarding address (Texas Property Code §92.103). The landlord must itemize any deductions. Keeping the deposit in bad faith exposes the landlord to $100 plus three times the wrongfully withheld amount plus your attorney's fees.",
  },
  {
    q: "What can I do about repairs my Dallas landlord ignores?",
    a: "Use Texas's repair-and-remedy process (§92.056) for conditions that materially affect health or safety. You generally must be current on rent and give written notice — certified mail is safest. If the landlord doesn't repair within a reasonable time, you may terminate the lease, repair-and-deduct, or sue for a rent reduction and damages. TexasLawHelp.org provides free templates.",
  },
  {
    q: "How quickly can I be evicted in Dallas in 2026?",
    a: "More quickly than before. Texas SB 38, effective January 1, 2026, streamlined eviction court procedures. The landlord still must give a written notice to vacate (three days unless the lease says otherwise) and win an eviction suit — lockouts remain illegal — but the court timeline is shorter now, so respond to any notice or citation immediately and get legal help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/texas/dallas",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/texas/dallas",
};

const protections = [
  "Dallas has no rent control because the Texas Local Government Code bars cities from capping rent; only the lease term and the notice required for a new term limit an increase.",
  "There is no statutory maximum on a Dallas security deposit, but it must be refunded within 30 days after you surrender the unit and give a written forwarding address.",
  "If a Dallas landlord keeps deposit money in bad faith, the tenant is owed $100 plus three times the wrongfully withheld amount plus reasonable attorney's fees (§92.109).",
  "Under the repair-and-remedy statute (§92.056), a tenant who gives proper written notice of a health-or-safety defect can pursue repairs, a rent reduction, or termination if the landlord doesn't act.",
  "Landlords must install and maintain security devices such as keyed deadbolts, window latches, and door viewers (§92.153).",
  "Lock changes, utility shutoffs, or seizing property to force payment are illegal self-help eviction; §92.0081 gives tenants remedies for unlawful lockouts.",
  "Before filing an eviction suit, the landlord must give a written notice to vacate, three days by default unless the lease sets a different period.",
  "Because SB 38 (2026) streamlined eviction procedures, Dallas tenants served with notice or a court citation should respond and seek help immediately.",
];

const redFlags = [
  "Language letting the landlord raise rent mid-term on a fixed lease, which generally isn't allowed unless the lease spells it out.",
  "A waiver of repair-and-remedy rights (§92.056) or of the landlord's security-device duties, which tenants can't sign away.",
  "Lockout, utility-shutoff, or property-seizure clauses, which are illegal self-help under Texas law.",
  "Vague deposit-deduction terms or no itemization requirement, even though you're owed an itemized list within 30 days.",
  "A large \"non-refundable\" fee that works like a deposit to dodge the 30-day refund rule.",
  "Very short cure periods and quickly stacking fees, which are riskier now that SB 38 has sped up evictions.",
];

const resources = [
  { name: "Legal Aid of NorthWest Texas", desc: "Free civil legal help for low-income Dallas tenants, including eviction defense, deposit claims, and repair disputes." },
  { name: "Dallas Volunteer Attorney Program", desc: "Pro bono representation and legal clinics for qualifying tenants in landlord-tenant matters." },
  { name: "Dallas Eviction Intervention / City of Dallas", desc: "City-connected rental assistance and eviction-prevention resources for Dallas residents." },
  { name: "Texas Law Help (TexasLawHelp.org)", desc: "Free statewide guides, deposit-demand letters, and repair-and-remedy notice templates." },
  { name: "Dallas 311 / Code Compliance", desc: "Reports habitability and code violations in rental housing for city inspection and enforcement." },
];

export default function DallasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Texas", href: "https://leaseplain.com/united-states/texas" },
          { name: "Dallas", href: "https://leaseplain.com/united-states/texas/dallas" },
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
                <span>Dallas</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Dallas, Texas
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Dallas Tenant Rights: Deposits, Repairs &amp; Eviction in Texas
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Dallas has no rent control — your rights come from Texas Property Code Chapter 92. It still guarantees a 30-day deposit refund, a repair-and-remedy process for serious defects, and a required notice and court process before any eviction.
              </p>
              <UsCityQuickLinks state="Texas" stateHref="/united-states/texas" currentHref="/united-states/texas/dallas" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Dallas Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> — Texas bars cities from capping rent; increases are limited only by your lease.",
                  "Deposits have <strong>no cap</strong> but must be refunded within <strong>30 days</strong> of move-out, itemized.",
                  "The <strong>repair-and-remedy</strong> law (§92.056) applies to defects affecting health or safety.",
                  "A <strong>written notice to vacate</strong> (3 days by default) is required before an eviction suit.",
                  "<strong>SB 38</strong> (effective Jan 1, 2026) accelerated Texas evictions — act fast on any notice.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_texas_dallas_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Texas Property Code Chapter 92</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Dallas has no rent-control ordinance and no municipal tenant board; Texas law preempts cities from capping rent. Your rights come from the statewide <strong>Property Code Chapter 92</strong>, which governs deposits, repairs, security devices, and lockouts for essentially every residential lease in the city.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Texas law tilts toward landlords, but Chapter 92 still carries real penalties. Keep a deposit in bad faith and the landlord owes <strong>$100 plus three times the wrongfully withheld amount plus attorney's fees</strong>. The repair-and-remedy statute gives tenants leverage over serious defects, and self-help lockouts are illegal. Note that <strong>SB 38 (effective January 1, 2026)</strong> shortened the eviction timeline, so responding quickly to any notice matters.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Dallas Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Control — So What Limits My Rent?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Nothing in Texas law caps a Dallas rent increase. During a fixed-term lease the landlord can't raise the rent unless the lease permits it; at renewal they can propose any amount, limited only by the notice your lease requires before a new term. Month-to-month tenants generally must receive written notice before a rent change or termination. Because there's no cap, the renewal and rent-increase clauses are the most important terms to read before signing in Dallas.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Dallas Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Dallas Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Dallas-Specific Notes: Code Complaints and Eviction Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Dallas renters can report habitability and code violations in rental housing through <strong>Dallas 311 / Code Compliance</strong>, which routes complaints for city inspection and enforcement. Pair any city complaint with written repair notices to the landlord, because the Property Code repair-and-remedy process depends on proper written notice.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The City of Dallas also connects residents with <strong>eviction intervention</strong> and rental-assistance resources. For legal help, income-eligible tenants can contact <strong>Legal Aid of NorthWest Texas</strong>, and the <strong>Dallas Volunteer Attorney Program</strong> offers pro bono representation and legal clinics for qualifying tenants.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Dallas has no rent cap and no municipal tenant board, so renewal offers are negotiable only through the lease. Get any promised repairs, fee waivers, or concessions in writing before you sign a renewal.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="texas" citySlug="dallas" />


                <ContextCta variant="lease-check" ctaId="united_states_texas_dallas_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Dallas lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Texas and local Dallas rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Houston Tenant Rights", href: "/united-states/texas/houston" },
                      { label: "Austin Tenant Rights", href: "/united-states/texas/austin" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Dallas?</h2>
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
