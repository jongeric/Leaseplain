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
  title: "Plano Tenant Rights & Lease Review | Texas Property Code, Deposits | LeasePlain",
  description: "Your rights as a Plano renter: Texas Property Code Ch. 92 deposit and repair rules, the 30-day refund, bad-faith penalties, SB 38 eviction changes (2026), and Collin County legal aid.",
  path: "/united-states/texas/plano",
});

const faqItems = [
  {
    q: "Does Plano limit how much my rent can go up?",
    a: "No. Texas law preempts local rent control, so Plano cannot cap rent increases. When a lease term ends, the landlord may raise the rent or decline to renew with proper notice. The lease itself and Texas Property Code Chapter 92, which covers deposits, repairs, lockouts, retaliation, and eviction, are the renter's protections.",
  },
  {
    q: "When does a Plano landlord have to refund my security deposit?",
    a: "Within 30 days after you surrender the unit and provide a forwarding address, under Texas Property Code 92.103. Any withheld portion must be itemized. If the landlord keeps the deposit in bad faith, the tenant is owed $100 plus three times the wrongfully withheld amount, plus attorney's fees (92.109).",
  },
  {
    q: "How did SB 38 change evictions for Plano tenants?",
    a: "Senate Bill 38 took effect January 1, 2026 and changed Texas eviction procedure, including how long a tenant has to respond after being served; that window is short. If you get a notice to vacate or eviction papers for a Plano rental, contact Legal Aid of NorthWest Texas, confirm the current deadline on TexasLawHelp.org, and appear for your case in the Collin County Justice of the Peace court.",
  },
  {
    q: "What can I do if my Plano landlord ignores repair requests?",
    a: "Send written notice and allow a reasonable time to fix conditions that materially affect health or safety (Texas Property Code 92.056). If the landlord still does not act after you follow the required steps, you may be able to terminate the lease, have the repair made and deduct the cost, or sue for damages and a rent reduction. Keep copies of every notice, and ask Legal Aid of NorthWest Texas for help if needed.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/texas/plano",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/texas/plano",
};

const protections = [
  "Within 30 days of move-out, a Plano landlord must refund the security deposit and itemize any deductions for money the tenant actually owes (Property Code 92.103–92.104).",
  "A bad-faith decision to keep deposit funds makes the landlord liable for $100, three times the wrongfully withheld portion, and attorney's fees (Property Code 92.109).",
  "Once a tenant gives proper written notice, the landlord owes a diligent effort to repair conditions that materially affect health or safety (Property Code 92.056).",
  "Depending on the circumstances, a tenant who completes the repair-and-remedy steps may terminate the lease, repair and deduct, or sue.",
  "Before filing an eviction suit, the landlord has to deliver a written notice to vacate, at least three days unless the lease sets a different period (Property Code 24.005).",
  "Since January 1, 2026, SB 38 has changed eviction procedure and shortened the tenant's response window, so a served tenant should act fast.",
  "Property Code 92.008 and 92.0081 restrict lockouts and utility interruptions used as self-help eviction.",
  "A landlord may not retaliate because a tenant asked for repairs or exercised a legal right (Property Code 92.331).",
];

const redFlags = [
  "Lease terms that waive the landlord's repair duty or your Property Code 92.056 remedies, which are generally unenforceable.",
  "More than 30 days passing after move-out with the deposit still held and no itemized deduction statement.",
  "A deposit labeled \"non-refundable\": in Texas a security deposit is refundable, and renaming it as a fee does not change that.",
  "Clauses allowing the landlord to change locks or cut utilities, which Property Code 92.008 and 92.0081 restrict.",
  "Charges against the deposit for ordinary wear and tear, which the Property Code does not permit.",
  "Setting aside eviction papers: under SB 38 the response window is short, and waiting can cost you the case.",
];

const resources = [
  { name: "Legal Aid of NorthWest Texas (LANWT)", desc: "Free civil legal help for low-income Collin County tenants facing eviction, deposit disputes, and conditions problems." },
  { name: "Collin County Justice of the Peace Courts", desc: "Where Plano eviction (forcible detainer) cases are filed and heard; information on responding under SB 38." },
  { name: "City of Plano — Housing / Community Services", desc: "City housing resources and rental-assistance referrals for Plano renters." },
  { name: "Collin County Bar Association Lawyer Referral", desc: "Referrals to local attorneys for landlord-tenant matters." },
  { name: "TexasLawHelp.org", desc: "Free forms and plain-English guides on Texas deposit, repair, and eviction law (including SB 38)." },
];

export default function PlanoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Texas", href: "https://leaseplain.com/united-states/texas" },
          { name: "Plano", href: "https://leaseplain.com/united-states/texas/plano" },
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
                <span>Plano</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Plano, Texas
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Plano Tenant Rights: Deposits, Repairs &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Plano renters in Collin County rely on Texas Property Code Chapter 92 for deposit, repair, and eviction rights, because Texas does not allow cities to cap rent. Watch the 30-day deposit refund, put repair requests in writing, and respond quickly if you are served with eviction papers under the 2026 SB 38 timeline.
              </p>
              <UsCityQuickLinks state="Texas" stateHref="/united-states/texas" currentHref="/united-states/texas/plano" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Plano Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Plano has <strong>no rent cap</strong>: Texas bars cities from adopting rent control, so Chapter 92 of the Property Code is the main source of renter protections.",
                  "Your security deposit is due back within <strong>30 days</strong> after move-out, together with an itemized list if anything is withheld.",
                  "If a Plano landlord keeps deposit money in bad faith, the tenant can recover <strong>$100 plus three times</strong> the amount wrongfully withheld, plus attorney's fees.",
                  "After proper written notice, the landlord must make a <strong>diligent effort to repair</strong> problems that affect health or safety.",
                  "Eviction cases for Plano addresses are heard by the <strong>Collin County Justice of the Peace</strong> courts, and SB 38 (2026) shortened the response window.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_texas_plano_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">What Texas Law Guarantees Plano Renters</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Because Texas does not permit local rent control, a Plano landlord can set the rent at whatever the market bears when a lease starts or renews. What the landlord cannot do is ignore <strong>Texas Property Code Chapter 92</strong>. That statute sets the deposit deadline, the repair duty, limits on lockouts and utility shutoffs, and a ban on retaliation against tenants who assert their rights.</p>
                  <p className="text-slate-700 leading-relaxed">On deposits, the clock runs <strong>30 days</strong> from move-out, and any amount kept must be explained in an itemized list. Keeping money in <strong>bad faith</strong> exposes the landlord to <strong>$100 plus three times the wrongfully withheld amount, plus your attorney's fees</strong> (Property Code 92.109). Repair requests should be in writing; once the landlord receives proper notice of a health or safety condition, it must make a diligent effort to fix it (92.056). For Plano renters, an eviction (forcible detainer) suit is filed in the <strong>Collin County Justice of the Peace courts</strong>, and <strong>Senate Bill 38</strong>, effective January 1, 2026, shortened the time a tenant has to respond after being served.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Plano Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Cap in Plano: Protect Yourself With Paperwork</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    No Plano ordinance can limit how much the rent goes up, because Texas preempts local rent control. At the end of a term, the landlord may raise the rent or choose not to renew, provided proper notice is given. Your leverage is documentation: written repair requests, dated copies of every notice, and photos of the unit at move-in and move-out. If you are served with eviction papers, contact Legal Aid of NorthWest Texas right away, because SB 38 shortened the response window.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Plano Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Plano Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Plano-Specific Notes: Courts, City Offices, and Lease Checks</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Plano sits in <strong>Collin County</strong>, so an eviction (forcible detainer) filed against a Plano tenant is heard in the <strong>Collin County Justice of the Peace Courts</strong>, not in Dallas or Tarrant County. If you are served, check the precinct and hearing date on the citation and calendar the response deadline right away, because SB 38 shortened that window.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    For problems with the physical condition of a rental, the city's <strong>Property Standards</strong> division inspects residential properties for compliance with Plano's codes and takes complaints online through Fix It Plano, by phone at 972-208-8150, or in person at the Neighborhood Services office. A city inspection record can be useful evidence alongside your written repair requests to the landlord. The city's housing and community services office also points renters to rental-assistance referrals.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Free legal help for income-eligible Collin County tenants is available from <strong>Legal Aid of NorthWest Texas</strong>, and the Collin County Bar Association runs a lawyer referral service. Before signing, check the lease for repair waivers, "non-refundable" deposit language, and lockout clauses, all of which conflict with Chapter 92 protections.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="texas" citySlug="plano" />


                <ContextCta variant="lease-check" ctaId="united_states_texas_plano_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Plano lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Texas and local Plano rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Plano?</h2>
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
