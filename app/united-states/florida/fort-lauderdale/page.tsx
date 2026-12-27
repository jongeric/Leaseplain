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
  title: "Fort Lauderdale Tenant Rights & Lease Review | Florida Statutes Ch. 83, Deposits | LeasePlain",
  description: "Your rights as a Fort Lauderdale renter: Florida Statutes Chapter 83 deposit rules (15/30-day deadlines), the three-day nonpayment notice, no rent control, and Broward County legal aid.",
  path: "/united-states/florida/fort-lauderdale",
});

const faqItems = [
  {
    q: "Is there rent control in Fort Lauderdale?",
    a: "No. Florida does not let cities or counties cap rent, so Fort Lauderdale and Broward County have no rent control. At the end of a lease term, a landlord may raise the rent or choose not to renew if proper notice is given. Chapter 83 of the Florida Statutes, covering deposits, notices, maintenance, and eviction, plus the lease itself, protects renters.",
  },
  {
    q: "When must a Fort Lauderdale landlord return my deposit?",
    a: "Within 15 days after the tenancy ends if the landlord makes no claim. A landlord that intends to keep part of the deposit must send written notice of the claim within 30 days; missing that deadline forfeits the right to impose any claim (Florida Statutes 83.49). After a proper claim, the tenant has 15 days to object in writing.",
  },
  {
    q: "How much notice is required before eviction for unpaid rent in Fort Lauderdale?",
    a: "Before filing eviction for nonpayment, Florida requires a three-day written notice, and weekends and legal holidays do not count toward those three days (Florida Statutes 83.56(3)). Other material lease violations generally call for a seven-day notice to cure. Eviction can only be carried out by a court.",
  },
  {
    q: "Can my Fort Lauderdale landlord lock me out?",
    a: "No. Under Florida Statutes 83.67, self-help eviction is prohibited, so a landlord cannot change locks, shut off utilities, or remove belongings to force a tenant out, even when rent is owed. The landlord must go through the courts. A tenant who is locked out may be entitled to damages, and Legal Aid Service of Broward County can help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/florida/fort-lauderdale",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/florida/fort-lauderdale",
};

const protections = [
  "Deposit refund with no claim: due within 15 days after the tenancy ends (Florida Statutes 83.49).",
  "Deposit claim deadline: written notice within 30 days, or the landlord loses the right to impose a claim.",
  "Tenant objection window: 15 days after a proper claim, in writing, before deductions are taken.",
  "Unpaid rent: a three-day written notice, excluding weekends and legal holidays, must come before an eviction filing (83.56(3)).",
  "Other material lease violations: generally a seven-day notice to cure (83.56(2)).",
  "Maintenance: landlords must comply with health and safety codes and maintain the structure, plumbing, and common areas (83.51).",
  "Lockouts: changing locks, shutting off utilities, or removing belongings to force a move-out is prohibited self-help (83.67).",
  "Entry: reasonable notice of at least 12 hours, and entry only at reasonable times, for repairs (83.53).",
];

const redFlags = [
  "Deposit kept, but no written claim notice arrived within 30 days: the landlord forfeits the right to deduct.",
  "Clauses waiving Chapter 83 rights or the landlord's 83.51 maintenance duties, which cannot be enforced.",
  "Threats of eviction for unpaid rent without the proper three-day notice.",
  "Locks changed or utilities shut off to push you out: illegal self-help under 83.67.",
  "Wear-and-tear charges taken from the deposit, which are not proper deductions.",
  "Being told to leave immediately, with no statutory notice period.",
];

const resources = [
  { name: "Legal Aid Service of Broward County", desc: "Free eviction-defense help for Broward County tenants who were served with court documents; Plantation office at 491 N. State Road 7." },
  { name: "Coast to Coast Legal Aid of South Florida", desc: "Free civil legal help for low-income Broward residents, including housing and eviction matters." },
  { name: "Broward County Clerk of Courts", desc: "Where Fort Lauderdale-area eviction cases are filed; information and forms for responding to an eviction." },
  { name: "Florida Attorney General — Landlord/Tenant Guide", desc: "Official state guide to Florida landlord-tenant law, rights, and remedies." },
  { name: "Broward County Lawyer Referral Service", desc: "Referrals to local attorneys for urgent landlord-tenant matters." },
];

export default function FortLauderdalePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Florida", href: "https://leaseplain.com/united-states/florida" },
          { name: "Fort Lauderdale", href: "https://leaseplain.com/united-states/florida/fort-lauderdale" },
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
                <Link href="/united-states/florida" className="hover:underline">Florida</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Fort Lauderdale</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Fort Lauderdale, Florida
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Fort Lauderdale Tenant Rights: Deposits, Notice &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Fort Lauderdale renters in Broward County are protected by Florida Statutes Chapter 83, even though Florida does not allow local rent control. The deposit deadlines matter most: 15 days to return a deposit when no claim is made, and 30 days for the landlord to send written notice of any claim.
              </p>
              <UsCityQuickLinks state="Florida" stateHref="/united-states/florida" currentHref="/united-states/florida/fort-lauderdale" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Fort Lauderdale Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Fort Lauderdale has <strong>no rent control</strong>, because Florida preempts it; Chapter 83 governs deposits, notices, and eviction.",
                  "When the landlord makes <strong>no claim</strong>, your deposit must come back within <strong>15 days</strong>.",
                  "A landlord who wants to keep any of the deposit must send written notice within <strong>30 days</strong> or <strong>forfeit</strong> the right to deduct.",
                  "Eviction for unpaid rent requires a <strong>3-day notice</strong>, excluding weekends and holidays.",
                  "Fort Lauderdale eviction cases are filed with the <strong>Broward County Clerk of Courts</strong>, and lockouts are illegal under § 83.67.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_florida_fort_lauderdale_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Chapter 83 Rules for Fort Lauderdale Renters</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Fort Lauderdale landlords cannot be limited by a local rent cap, because Florida preempts local rent control. Renters are instead protected by <strong>Florida Statutes Chapter 83</strong>, the Residential Landlord and Tenant Act, which sets firm deadlines for deposits and notices. If the landlord plans to make no claim on your deposit, <strong>§ 83.49</strong> requires it to be returned within <strong>15 days</strong> after the tenancy ends.</p>
                  <p className="text-slate-700 leading-relaxed">A landlord who wants to keep part of the deposit must send written notice of the claim within <strong>30 days</strong>, and missing that window means the landlord <strong>forfeits the right to impose a claim</strong>. You then have 15 days to object. For unpaid rent, <strong>§ 83.56(3)</strong> requires a <strong>three-day notice</strong> that excludes weekends and legal holidays, while other material violations generally require seven days to cure. Lockouts and utility shutoffs are barred by § 83.67. Fort Lauderdale eviction cases are filed through the <strong>Broward County Clerk of Courts</strong>.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Fort Lauderdale Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Fort Lauderdale: Track the 30-Day Deposit Notice</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    No Fort Lauderdale ordinance can cap a rent increase, since Florida preempts local rent control, and at the end of a lease the landlord may raise the rent or decline to renew with proper notice. The rule that most often helps tenants is the deposit timeline: a landlord who wants to keep any of the deposit must send written notice of the claim within 30 days of move-out, and missing that window forfeits the right to deduct. Give a written forwarding address and keep proof of when you sent it.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Fort Lauderdale Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Fort Lauderdale Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Fort Lauderdale-Specific Notes: Broward Courts and Legal Aid</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Fort Lauderdale is in <strong>Broward County</strong>, so eviction cases are filed with the <strong>Broward County Clerk of Courts</strong>, which provides information and forms for responding to an eviction. If you are served, read the summons carefully and note the deadline to respond.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The city's <strong>Community Enhancement and Compliance</strong> division enforces city ordinances. Starting November 30, 2026, residents can report vacation rental complaints 24 hours a day, seven days a week by calling the City's Customer Support Center at 954-828-8000.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Free help is available from the <strong>Legal Aid Service of Broward County</strong>, which assists Broward tenants served with court documents, and <strong>Coast to Coast Legal Aid of South Florida</strong>, which helps low-income Broward residents with housing and eviction matters. The Broward County Lawyer Referral Service can refer you to a local attorney.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="florida" citySlug="fort-lauderdale" />


                <ContextCta variant="lease-check" ctaId="united_states_florida_fort_lauderdale_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Fort Lauderdale lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Florida and local Fort Lauderdale rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Fort Lauderdale?</h2>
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
