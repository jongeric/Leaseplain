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
  title: "Houston Tenant Rights & Lease Review | Deposits, Notice, Repairs | LeasePlain",
  description: "Your rights as a Houston renter under Texas Property Code Chapter 92: no rent control, 30-day deposit return, the repair-and-remedy process, and the notice-to-vacate rules (including 2026's SB 38 changes).",
  path: "/united-states/texas/houston",
});

const faqItems = [
  {
    q: "Is there a limit on how much my Houston rent can increase?",
    a: "No. Texas law prohibits cities, including Houston, from enacting rent control, so there is no percentage cap on rent increases. During a fixed-term lease your landlord can't raise the rent unless the lease allows it; when the term ends, they can propose any new amount, and your only protection is the notice your lease requires before the new term begins.",
  },
  {
    q: "How long does my Houston landlord have to return my deposit?",
    a: "Thirty days after you surrender the unit and provide a written forwarding address, under Texas Property Code §92.103. If the landlord keeps any of it, they must give an itemized list of deductions. A landlord who retains the deposit in bad faith is liable for $100 plus three times the amount wrongfully withheld plus your attorney's fees.",
  },
  {
    q: "What can I do if my Houston landlord won't make repairs?",
    a: "Texas's repair-and-remedy law (§92.056) applies to conditions that materially affect your physical health or safety. You generally must be current on rent and give the landlord written notice (certified mail is safest). If they still fail to repair within a reasonable time, you may be able to terminate the lease, have the repair done and deduct the cost, or sue for a rent reduction and damages. TexasLawHelp.org has free notice templates.",
  },
  {
    q: "How fast can I be evicted in Houston under the new 2026 rules?",
    a: "Faster than before. SB 38, effective January 1, 2026, streamlined the eviction process in Texas courts. A landlord still must deliver a written notice to vacate (three days unless your lease says otherwise) and win an eviction suit — self-help lockouts remain illegal — but the court timeline is now shorter, so respond to any notice or court citation right away and get legal help quickly.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/texas/houston",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/texas/houston",
};

const protections = [
                      "No rent control: Texas Local Government Code bars Houston from capping rent, so an increase is limited only by your lease term and the required notice for a new term.",
                      "Security deposits have no statutory cap, but the landlord must refund the deposit within 30 days after you surrender the unit and give a written forwarding address.",
                      "A landlord who retains a deposit in bad faith is liable for $100, plus three times the wrongfully withheld amount, plus reasonable attorney's fees (§92.109).",
                      "The repair-and-remedy statute (§92.056) lets a tenant who gives proper written notice of a condition that materially affects health or safety pursue repairs, rent reduction, or lease termination if the landlord fails to act.",
                      "Landlords must install and maintain certain security devices — window latches, keyed deadbolts, and door viewers — largely at their own expense (§92.153).",
                      "Self-help eviction is illegal: a landlord generally cannot change the locks, remove your property, or cut off utilities to force you out, and lockout rules under §92.0081 give tenants remedies.",
                      "Before an eviction suit, the landlord must deliver a written notice to vacate — three days by default, though a lease can set a different period.",
                      "SB 38 (2026) streamlined eviction court procedures, so a tenant served with a notice or citation should respond and seek help immediately.",
];

const redFlags = [
                      "A clause letting the landlord raise rent mid-term during a fixed lease — generally not allowed unless the lease spells it out.",
                      "Waiver of the repair-and-remedy rights under §92.056, or of the landlord's duty to install security devices — these protections can't be signed away.",
                      "Language permitting lockouts, utility shutoffs, or seizure of your belongings to force payment — illegal self-help under Texas law.",
                      "A deposit with vague, open-ended deduction terms, or no requirement to itemize — you're entitled to an itemized list within 30 days.",
                      "Automatic deposit forfeiture if you move out early, labeled as a non-refundable fee to dodge the 30-day refund rule.",
                      "Extremely short cure periods or fees that pile up quickly — with SB 38 speeding evictions, tight deadlines carry more risk.",
];

const resources = [
  { name: "Lone Star Legal Aid", desc: "Free civil legal help for low-income Houston-area tenants, including eviction defense, deposits, and repairs." },
  { name: "Houston Volunteer Lawyers", desc: "Pro bono representation and clinics for qualifying tenants facing eviction or landlord disputes." },
  { name: "BakerRipley", desc: "Community organization that administers rental and utility assistance and connects tenants to local services." },
  { name: "Texas Law Help (TexasLawHelp.org)", desc: "Free statewide guides, forms, and the repair-and-remedy and deposit-demand letter templates tenants can use." },
  { name: "Houston 311 / Department of Neighborhoods", desc: "Reports habitability and code violations in rental housing to the city for inspection and enforcement." },
];

export default function HoustonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Texas", href: "https://leaseplain.com/united-states/texas" },
          { name: "Houston", href: "https://leaseplain.com/united-states/texas/houston" },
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
                <span>Houston</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Houston, Texas
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Houston Tenant Rights: Deposits, Repairs &amp; Eviction in Texas
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Houston has no rent control and no local rent ordinance — your rights come from Texas Property Code Chapter 92. That still gives you real protections: a 30-day deposit refund, a formal repair-and-remedy process, and limits on how a landlord can evict you.
              </p>
              <UsCityQuickLinks state="Texas" stateHref="/united-states/texas" currentHref="/united-states/texas/houston" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Houston Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> — Texas bars cities from capping rent, so increases are limited only by your lease.",
                  "Deposits have <strong>no legal maximum</strong>, but must be refunded within <strong>30 days</strong> of move-out.",
                  "Texas's <strong>repair-and-remedy</strong> law (§92.056) lets you act after proper written notice of a serious defect.",
                  "A landlord must give a <strong>notice to vacate</strong> (3 days unless the lease says otherwise) before filing eviction.",
                  "<strong>SB 38</strong> (effective Jan 1, 2026) sped up the Texas eviction process — respond to any notice quickly.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_texas_houston_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Texas Property Code Chapter 92</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    There is no Houston rent-control ordinance and no local tenant board — Texas law preempts cities from capping rent. Your protections come from <strong>Property Code Chapter 92</strong>, the statewide landlord-tenant law. It sets the rules for security deposits, repairs, landlord disclosures, and lockouts, and applies to essentially every residential lease in Houston.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Chapter 92 is landlord-friendly compared with California or New York, but it is not toothless. A landlord who keeps your deposit in bad faith owes <strong>$100 plus three times the amount wrongfully withheld plus your attorney's fees</strong>. The repair-and-remedy process gives you leverage over serious defects. And while <strong>SB 38 (effective January 1, 2026)</strong> accelerated evictions, a landlord still must give written notice and go through the courts — self-help lockouts remain illegal.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Houston Tenant Protections</h2>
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
                    In Houston, nothing in the law caps how much your rent can rise. During a fixed-term lease the landlord cannot raise the rent unless the lease allows it; at renewal, they can propose any amount, and your protection is the notice your lease requires before a new term. If you're month-to-month, the landlord generally must give written notice before changing the rent or ending the tenancy. Because there is no cap, reading the renewal and rent-increase clauses before you sign matters more in Texas than in rent-controlled states.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Houston Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Houston Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Houston-Specific Notes: 311 Complaints and Local Legal Aid</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Houston renters can report habitability and code violations in rental housing through <strong>Houston 311 / Department of Neighborhoods</strong>, which sends complaints to the city for inspection and enforcement. Keep copies of your written repair requests to the landlord as well.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Free civil legal help for income-eligible Houston-area tenants, including eviction defense, deposits, and repairs, is available from <strong>Lone Star Legal Aid</strong>. <strong>Houston Volunteer Lawyers</strong> offers pro bono representation and clinics, and <strong>BakerRipley</strong> administers rental and utility assistance and connects tenants to local services.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Houston has no rent control and no local rent ordinance, so check renewal increases against your budget early and ask for any agreed repairs or concessions to be written into the lease.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="texas" citySlug="houston" />


                <ContextCta variant="lease-check" ctaId="united_states_texas_houston_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Houston lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Texas and local Houston rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Houston?</h2>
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
