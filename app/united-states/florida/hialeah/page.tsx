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
  title: "Hialeah Tenant Rights & Lease Review | Florida Statutes Ch. 83, Deposits | LeasePlain",
  description: "Your rights as a Hialeah renter: Florida Statutes Chapter 83 deposit rules (15/30-day deadlines), the three-day nonpayment notice, no rent control, and Miami-Dade legal aid.",
  path: "/united-states/florida/hialeah",
});

const faqItems = [
  {
    q: "Is there rent control in Hialeah?",
    a: "No. Because Florida preempts local rent control, neither Hialeah nor Miami-Dade County can cap rent increases. Once a lease term ends, the landlord can raise the rent or decline to renew with proper notice. Renters are protected by the lease and by Florida Statutes Chapter 83, which governs deposits, notices, maintenance, and eviction.",
  },
  {
    q: "How long does my Hialeah landlord have to return my deposit?",
    a: "The deposit must be returned within 15 days after the tenancy ends if the landlord makes no claim. If the landlord intends to keep part of it, written notice of the claim is due within 30 days, and missing that deadline forfeits the right to impose any claim (Florida Statutes 83.49). The tenant then has 15 days to object in writing.",
  },
  {
    q: "How much notice before eviction for unpaid rent in Hialeah?",
    a: "For nonpayment, Florida requires a three-day written notice before eviction can be filed, and the three days exclude weekends and legal holidays (Florida Statutes 83.56(3)). A seven-day notice to cure generally applies to other material lease violations. Only a court can carry out an eviction.",
  },
  {
    q: "Can my landlord lock me out in Hialeah?",
    a: "No. Florida Statutes 83.67 prohibits self-help eviction, so a landlord cannot change the locks, shut off utilities, or remove belongings to force a tenant out, even if rent is owed. A locked-out tenant may be entitled to damages, and Legal Services of Greater Miami can help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/florida/hialeah",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/florida/hialeah",
};

const protections = [
  "When a Hialeah landlord makes no claim on the deposit, the refund is due within 15 days after the tenancy ends (Florida Statutes 83.49).",
  "A landlord that wants to keep part of the deposit must send written notice of the claim within 30 days; otherwise it forfeits the right to impose a claim.",
  "After a proper claim, Hialeah tenants have 15 days to object in writing before deductions are taken.",
  "Before an eviction for unpaid rent can be filed, the landlord must give a three-day written notice that excludes weekends and legal holidays (83.56(3)).",
  "For material lease violations other than nonpayment, a seven-day notice to cure generally applies (83.56(2)).",
  "The landlord must meet health and safety codes and keep up the structure, plumbing, and common areas (83.51).",
  "Self-help eviction, such as lock changes, utility shutoffs, or removing belongings, is prohibited (83.67).",
  "Entry for repairs requires reasonable notice of at least 12 hours and must happen at reasonable times (83.53).",
];

const redFlags = [
  "A deposit kept with no written notice of claim within 30 days, which means the landlord forfeits the right to deduct.",
  "A lease waiving your Chapter 83 rights or the landlord's 83.51 maintenance duties, which is unenforceable.",
  "An eviction threat for unpaid rent with no proper three-day notice.",
  "Lock changes or utility shutoffs to force you out, which are illegal self-help eviction under 83.67.",
  "Deductions for ordinary wear and tear, which are not proper deposit charges.",
  "A demand to leave immediately with no statutory notice period.",
];

const resources = [
  { name: "Legal Services of Greater Miami", desc: "Free civil legal help for low-income Hialeah and Miami-Dade tenants facing eviction and housing problems." },
  { name: "Dade Legal Aid / Put Something Back", desc: "Free legal services for Miami-Dade residents, including landlord-tenant matters." },
  { name: "Miami-Dade Clerk of Courts", desc: "Where Hialeah-area eviction cases are filed; information and forms for responding to an eviction." },
  { name: "Florida Attorney General — Landlord/Tenant Guide", desc: "Official state guide to Florida landlord-tenant law, rights, and remedies." },
  { name: "Miami-Dade County Lawyer Referral Service", desc: "Referrals to local attorneys for urgent landlord-tenant matters." },
];

export default function HialeahPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Florida", href: "https://leaseplain.com/united-states/florida" },
          { name: "Hialeah", href: "https://leaseplain.com/united-states/florida/hialeah" },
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
                <Link href="/united-states/florida" className="hover:underline">Florida</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Hialeah</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Hialeah, Florida
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Hialeah Tenant Rights: Deposits, Notice &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Hialeah renters in Miami-Dade County rely on Florida Statutes Chapter 83 for deposit, notice, and eviction rules, because Florida preempts local rent control. Watch the deposit deadlines closely: 15 days for a return when no claim is made, and 30 days for the landlord's written claim.
              </p>
              <UsCityQuickLinks state="Florida" stateHref="/united-states/florida" currentHref="/united-states/florida/hialeah" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Hialeah Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Hialeah cannot impose rent control, since <strong>Florida preempts</strong> it; Chapter 83 sets deposit, notice, and eviction rules.",
                  "A deposit with <strong>no claim</strong> against it must be returned within <strong>15 days</strong>.",
                  "To keep any deposit, the landlord has <strong>30 days</strong> to send written notice, or it <strong>forfeits</strong> the right to deduct.",
                  "Unpaid rent requires a <strong>3-day notice</strong> before eviction, excluding weekends and holidays.",
                  "Hialeah eviction cases are filed with the <strong>Miami-Dade Clerk of Courts</strong>; lockouts are illegal under § 83.67.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_florida_hialeah_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Hialeah Renters and Florida's Residential Landlord and Tenant Act</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Hialeah has no local rent control because Florida law preempts it, so rent increases are governed by the lease. The statewide <strong>Florida Statutes Chapter 83</strong>, the Residential Landlord and Tenant Act, still gives Hialeah renters firm deposit and notice rules. Under <strong>§ 83.49</strong>, a landlord who intends to make no claim on the deposit must return it within <strong>15 days</strong> of the end of the tenancy.</p>
                  <p className="text-slate-700 leading-relaxed">When the landlord intends to keep part of the deposit, written notice of the claim must be sent within <strong>30 days</strong>, and a landlord who misses that window <strong>forfeits the right to impose a claim</strong>. Tenants then have 15 days to object. Unpaid rent requires a <strong>three-day notice</strong> that excludes weekends and legal holidays under <strong>§ 83.56(3)</strong>, and other material violations generally require seven days to cure. § 83.67 bars self-help eviction. Hialeah eviction cases are filed with the <strong>Miami-Dade Clerk of Courts</strong>.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Hialeah Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Hialeah Deposit Deadlines: What to Watch</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Florida preempts local rent control, so nothing caps a Hialeah rent increase, and at the end of a lease the landlord can raise the rent or decline to renew with proper notice. The provision that most often helps tenants is the deposit timeline: to keep any of your deposit, the landlord must send written notice of the claim within 30 days of move-out, and missing that window forfeits the right to deduct anything. Leave a written forwarding address and keep proof of the date you sent it.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Hialeah Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Hialeah Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Hialeah-Specific Notes: Miami-Dade Courts and Legal Aid</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Hialeah is in <strong>Miami-Dade County</strong>, so eviction cases are filed with the <strong>Miami-Dade Clerk of Courts</strong>, which provides information and forms for responding to an eviction. Check the summons for your response deadline as soon as you are served.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Legal Services of Greater Miami</strong> offers free civil legal help for low-income Hialeah and Miami-Dade tenants facing eviction and housing problems, and <strong>Dade Legal Aid / Put Something Back</strong> provides free legal services for Miami-Dade residents, including landlord-tenant matters.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The Miami-Dade County Lawyer Referral Service can refer tenants to local attorneys for urgent landlord-tenant matters. Keep copies of your lease, deposit receipts, and any notices, since Chapter 83 deadlines often decide deposit disputes.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="florida" citySlug="hialeah" />


                <ContextCta variant="lease-check" ctaId="united_states_florida_hialeah_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Hialeah lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Florida and local Hialeah rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Florida Tenant Rights", href: "/united-states/florida" },
                      { label: "Miami Tenant Rights", href: "/united-states/florida/miami" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Hialeah?</h2>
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
