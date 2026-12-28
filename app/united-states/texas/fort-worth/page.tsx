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
  title: "Fort Worth Tenant Rights & Lease Review | Texas Property Code, Deposits | LeasePlain",
  description: "Your rights as a Fort Worth renter: Texas Property Code Ch. 92 security-deposit and repair rules, the 30-day refund deadline, bad-faith penalties, the eviction process, and where to get help in Tarrant County.",
  path: "/united-states/texas/fort-worth",
});

const faqItems = [
  {
    q: "Is there rent control in Fort Worth?",
    a: "No. State law prevents Texas cities, Fort Worth included, from adopting rent control, so increases have no percentage limit. When a lease term ends, the landlord may propose a higher rent or decide not to renew, as long as proper notice is given. Chapter 92 of the Texas Property Code and the lease itself are what protect Fort Worth renters.",
  },
  {
    q: "How long does a Fort Worth landlord have to return my deposit?",
    a: "The refund is due within 30 days after the tenant surrenders the unit and gives a forwarding address (Texas Property Code 92.103). Any amount withheld has to be itemized. A landlord who holds back deposit money in bad faith owes $100 plus three times the wrongfully withheld amount, plus attorney's fees (92.109).",
  },
  {
    q: "Does Fort Worth require rental properties to be registered?",
    a: "Fort Worth mandates annual registration for multi-family rentals, while registration for single-family homes and duplexes is mostly voluntary. Registration is separate from your rights under Property Code Chapter 92, which apply regardless.",
  },
  {
    q: "What can I do if my Fort Worth landlord won't make repairs?",
    a: "Put the request in writing and give a reasonable time to fix conditions that materially affect health or safety (Texas Property Code 92.056). Housing-code complaints can also go to Fort Worth Neighborhood Services / Code Compliance. If the landlord still doesn't act after you follow the required steps, options may include terminating the lease, repairing and deducting, or suing for damages and a rent reduction.",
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
  "Fort Worth landlords have 30 days after move-out to refund the security deposit, with an itemized list of deductions if any rent was owed (Property Code 92.103–92.104).",
  "Bad-faith retention of deposit money exposes the landlord to $100 plus three times the wrongfully withheld portion, plus attorney's fees (Property Code 92.109).",
  "After proper written notice, landlords must make a diligent effort to repair conditions materially affecting health or safety (Property Code 92.056).",
  "Tenants who follow the repair-and-remedy steps may be able to terminate, repair and deduct, or sue, depending on the circumstances.",
  "A written notice to vacate, at least three days unless the lease says otherwise, must come before an eviction suit (Property Code 24.005).",
  "SB 38 (effective January 1, 2026) changed eviction procedure and shortened the response window for tenants, so act fast after being served.",
  "Lockouts and utility interruptions used to force a move-out are restricted (Property Code 92.008 and 92.0081).",
  "Landlords cannot retaliate against tenants for requesting repairs or exercising legal rights (Property Code 92.331).",
];

const redFlags = [
  "Lease language waiving the landlord's repair duty or your Property Code 92.056 remedies, which is generally unenforceable.",
  "A deposit not returned within 30 days and no itemized statement of deductions.",
  "A \"non-refundable deposit\" label: security deposits are refundable in Texas regardless of the label.",
  "Terms letting the landlord change locks or cut off utilities, restricted by Property Code 92.008/92.0081.",
  "Deductions from the deposit for ordinary wear and tear, which the Property Code does not allow.",
  "Ignoring an eviction notice: the SB 38 response window is short, so delay can cost you the case.",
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
                Fort Worth renters get deposit, repair, and eviction protections from Texas Property Code Chapter 92, even though Texas bars local rent control. Fort Worth requires annual registration for multi-family rentals, and eviction cases are heard in the Tarrant County Justice of the Peace courts.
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
                  "Fort Worth has <strong>no rent control</strong>, because Texas law preempts it; Chapter 92 of the Property Code governs deposits, repairs, and eviction.",
                  "Security deposits are refundable within <strong>30 days</strong> of move-out, with an itemized list of deductions.",
                  "A landlord who withholds a deposit in bad faith owes <strong>$100 plus three times</strong> the wrongfully withheld amount, plus attorney's fees.",
                  "Fort Worth <strong>mandates annual registration for multi-family rentals</strong>, while registration for single-family homes and duplexes is mostly voluntary.",
                  "Fort Worth Neighborhood Services / Code Compliance handles housing-code complaints, and Tarrant County JP courts hear evictions.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_texas_fort_worth_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Fort Worth Tenant Rights Under the Texas Property Code</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Fort Worth landlords are not limited by any local rent cap, since Texas prohibits cities from enacting rent control. Tenants are still protected by <strong>Texas Property Code Chapter 92</strong>, which covers the security deposit refund, the landlord's repair duty, restrictions on lockouts and utility shutoffs, and retaliation.</p>
                  <p className="text-slate-700 leading-relaxed">After move-out, the landlord has <strong>30 days</strong> to refund the deposit and must itemize any deductions. A <strong>bad-faith</strong> withholding makes the landlord liable for <strong>$100 plus three times the amount wrongfully withheld, plus your attorney's fees</strong> (Property Code 92.109). Repair duties arise after proper written notice of a condition affecting health or safety (92.056). Eviction (forcible detainer) cases for Fort Worth properties are heard in the <strong>Tarrant County Justice of the Peace courts</strong>, and the 2026 law <strong>Senate Bill 38</strong> shortened the tenant's response window.</p>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Fort Worth Rent Increases and Your Records</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Texas preempts local rent control, so Fort Worth cannot cap rent increases, and a landlord may raise the rent or decline to renew at the end of a term with proper notice. Your protection is the lease and Property Code Chapter 92. Keep written repair requests, dated copies of notices, and move-in and move-out photos. Because SB 38 shortened the eviction response window, contact Legal Aid of NorthWest Texas immediately if you are served.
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

                <div data-local-notes>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Fort Worth-Specific Notes: Rental Registration and Code Compliance</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Fort Worth's Code Compliance department runs a <strong>rental property</strong> program: the city <strong>mandates annual registration for multi-family rentals</strong>, while registration for single-family homes and duplexes is mostly voluntary. If you rent an apartment in a multi-family complex, it is reasonable to ask the landlord or manager whether the property is registered with the city.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Fort Worth Neighborhood Services / Code Compliance</strong> handles housing-code complaints and enforcement against substandard conditions in the city. A code inspection can support a repair dispute, but the Property Code repair-and-remedy steps still depend on giving the landlord proper written notice.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Eviction (forcible detainer) cases are heard in the <strong>Tarrant County Justice of the Peace Courts</strong>. <strong>Legal Aid of NorthWest Texas</strong> offers free civil legal help to income-eligible Tarrant County tenants, and North Texas fair-housing agencies investigate discrimination complaints.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="texas" citySlug="fort-worth" />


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
