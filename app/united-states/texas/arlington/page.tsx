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
  title: "Arlington Tenant Rights & Lease Review | Texas Property Code, Deposits | LeasePlain",
  description: "Your rights as an Arlington renter: Texas Property Code Ch. 92 deposit and repair rules, the 30-day refund, bad-faith penalties, SB 38 eviction changes (2026), and Tarrant County legal aid.",
  path: "/united-states/texas/arlington",
});

const faqItems = [
  {
    q: "Can Arlington cap my rent increase?",
    a: "No. Texas law preempts local rent control, so Arlington has no ordinance capping rent increases. At the end of a lease term the landlord can raise the rent or decline to renew with proper notice. Your protections come from the lease and Texas Property Code Chapter 92, which governs deposits, repairs, lockouts, retaliation, and eviction.",
  },
  {
    q: "How long does an Arlington landlord have to return a security deposit?",
    a: "The landlord has 30 days after you surrender the unit and give a forwarding address, under Texas Property Code 92.103. If any part of the deposit is kept, the landlord must provide an itemized list of deductions. Bad-faith retention makes the landlord liable for $100 plus three times the wrongfully withheld amount, plus attorney's fees (92.109).",
  },
  {
    q: "What does SB 38 mean for an eviction in Arlington?",
    a: "Senate Bill 38, effective January 1, 2026, changed the Texas eviction process, including the timeline for a tenant to respond after being served, and that window is short. If you receive a notice to vacate or eviction papers in Arlington, contact Legal Aid of NorthWest Texas, check the current deadline on TexasLawHelp.org, and appear in the Tarrant County Justice of the Peace court handling your case.",
  },
  {
    q: "My Arlington landlord won't fix a health or safety problem. What are my options?",
    a: "Give written notice and a reasonable time to fix conditions that materially affect health or safety (Texas Property Code 92.056). You can also report housing-code problems to Arlington Code Compliance. If the landlord fails to act after you follow the required steps, you may be able to terminate the lease, repair and deduct, or sue for damages and a rent reduction. Keep copies of all notices.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/texas/arlington",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/texas/arlington",
};

const protections = [
  "Arlington landlords must refund security deposits within 30 days after move-out and include an itemized list if deductions are made for rent owed (Property Code 92.103–92.104).",
  "If a landlord keeps deposit money in bad faith, the tenant may recover $100 plus three times the wrongfully withheld portion and attorney's fees (Property Code 92.109).",
  "Health or safety conditions must be addressed with a diligent repair effort once the landlord receives proper written notice (Property Code 92.056).",
  "After following the repair-and-remedy steps, a tenant may, depending on the circumstances, end the lease, repair and deduct, or sue.",
  "An eviction suit must be preceded by a written notice to vacate of at least three days, unless the lease provides a different period (Property Code 24.005).",
  "SB 38, in effect since January 1, 2026, revised the eviction process and shortened how long tenants have to respond, so act quickly if served.",
  "Using lockouts or utility interruptions to force a tenant out is restricted by Property Code 92.008 and 92.0081.",
  "Retaliation for requesting repairs or exercising a legal right is prohibited (Property Code 92.331).",
];

const redFlags = [
  "A clause waiving the landlord's duty to repair or your remedies under Property Code 92.056, which is generally unenforceable.",
  "The deposit still not returned more than 30 days after move-out, with no itemized statement of deductions.",
  "A so-called \"non-refundable deposit\": Texas security deposits are refundable, even if the fee is labeled otherwise.",
  "Lease terms that let the landlord change the locks or shut off utilities, which Property Code 92.008 and 92.0081 restrict.",
  "Deposit deductions for ordinary wear and tear, which the Property Code does not allow.",
  "Delaying after an eviction notice, because the SB 38 response window is short and delay can cost you the case.",
];

const resources = [
  { name: "Legal Aid of NorthWest Texas (LANWT)", desc: "Free civil legal help for low-income Tarrant County tenants facing eviction, deposit disputes, and conditions problems." },
  { name: "Tarrant County Justice of the Peace Courts", desc: "Where Arlington eviction (forcible detainer) cases are filed and heard; information on responding under SB 38." },
  { name: "Arlington Code Compliance", desc: "Handles housing-code complaints and substandard-conditions enforcement in the city." },
  { name: "Tarrant County Bar Association Lawyer Referral", desc: "Referrals to local attorneys for landlord-tenant matters." },
  { name: "TexasLawHelp.org", desc: "Free forms and plain-English guides on Texas deposit, repair, and eviction law (including SB 38)." },
];

export default function ArlingtonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Texas", href: "https://leaseplain.com/united-states/texas" },
          { name: "Arlington", href: "https://leaseplain.com/united-states/texas/arlington" },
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
                <span>Arlington</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Arlington, Texas
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Arlington Tenant Rights: Deposits, Repairs &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Arlington renters are covered by Texas Property Code Chapter 92, which sets deposit, repair, and eviction rules, while Texas law stops cities from capping rent. Arlington Code Compliance handles housing-code complaints, and evictions are heard in the Tarrant County Justice of the Peace courts.
              </p>
              <UsCityQuickLinks state="Texas" stateHref="/united-states/texas" currentHref="/united-states/texas/arlington" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Arlington Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Arlington cannot cap rent because <strong>Texas preempts local rent control</strong>; Property Code Chapter 92 covers deposits, repairs, and eviction instead.",
                  "A landlord has <strong>30 days</strong> after move-out to return the security deposit, with an itemized list of any deductions.",
                  "Keeping deposit money in bad faith can cost a landlord <strong>$100, triple damages</strong> on the wrongfully withheld amount, and attorney's fees.",
                  "Written notice triggers the landlord's duty to make a <strong>diligent effort to repair</strong> health-and-safety conditions.",
                  "<strong>Arlington Code Compliance</strong> handles housing-code complaints, and Tarrant County Justice of the Peace courts hear eviction cases.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_texas_arlington_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Arlington Renters and Texas Property Code Chapter 92</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Rent in Arlington is set by the lease and the market: Texas law prevents cities from adopting rent control, so there is no local percentage limit on increases. The statewide rules in <strong>Texas Property Code Chapter 92</strong> still give Arlington tenants firm rights on security deposits, repairs, lockouts, utility shutoffs, and retaliation.</p>
                  <p className="text-slate-700 leading-relaxed">The deposit must come back within <strong>30 days</strong> of move-out, and a landlord who keeps any part of it must provide an itemized list of deductions. If the withholding is in <strong>bad faith</strong>, the landlord owes <strong>$100 plus three times the amount wrongfully withheld, plus your attorney's fees</strong> (Property Code 92.109). For repairs, the landlord must make a diligent effort to fix health or safety conditions after proper written notice (92.056). Eviction suits involving Arlington rentals go to the <strong>Tarrant County Justice of the Peace courts</strong>, and <strong>Senate Bill 38</strong> (effective January 1, 2026) shortened the tenant's response window.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Arlington Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Rent Increases in Arlington: What You Can Control</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Because Texas preempts local rent control, Arlington cannot limit the size of a rent increase, and at the end of a lease term a landlord may raise the rent or decline to renew with proper notice. Protect yourself by keeping records: put repair requests and notices in writing, save dated copies, and photograph the unit when you move in and move out. If eviction papers arrive, reach out to Legal Aid of NorthWest Texas immediately, since SB 38 shortened the response window.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Arlington Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Arlington Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Arlington-Specific Notes: Code Compliance and Tarrant County Courts</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Arlington is in <strong>Tarrant County</strong>, and eviction (forcible detainer) cases for Arlington rentals are filed and heard in the <strong>Tarrant County Justice of the Peace Courts</strong>. Fort Worth renters use the same county courts, but Arlington has its own city code office.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Arlington Code Compliance</strong> handles housing-code complaints and enforcement against substandard conditions in the city. If a landlord ignores written repair requests about conditions such as leaks, broken heating, or pests, a code complaint creates an independent record of the problem. Keep copies of your written notices to the landlord as well, because the Property Code repair remedies depend on proper written notice.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Income-eligible Tarrant County tenants can seek free help from <strong>Legal Aid of NorthWest Texas</strong>, and the Tarrant County Bar Association offers lawyer referrals. Arlington has no local rent cap, so compare renewal offers carefully and get any promised repairs or concessions written into the lease.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="texas" citySlug="arlington" />


                <ContextCta variant="lease-check" ctaId="united_states_texas_arlington_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Arlington lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Texas and local Arlington rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Arlington?</h2>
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
