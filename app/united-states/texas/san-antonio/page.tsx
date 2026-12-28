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
  title: "San Antonio Tenant Rights & Lease Review | Notice of Tenants' Rights, Right to Counsel | LeasePlain",
  description: "Your rights as a San Antonio renter: Texas Property Code Ch. 92 deposit and repair rules, the city's Notice of Tenants' Rights, the Right to Counsel eviction program, and Proactive Apartment Inspections.",
  path: "/united-states/texas/san-antonio",
});

const faqItems = [
  {
    q: "Is there rent control in San Antonio?",
    a: "No. Texas law preempts local rent control, so no San Antonio ordinance can cap rent increases. At the end of a lease term a landlord can raise the rent or choose not to renew, as long as proper notice is given. Your protections are the lease itself and Texas Property Code Chapter 92 on deposits, repairs, lockouts, and retaliation — plus San Antonio's local tenant programs.",
  },
  {
    q: "How long does my landlord have to return my deposit?",
    a: "Within 30 days after you surrender the unit, the landlord must refund the deposit, with an itemized list of deductions if any portion is kept for amounts you owe (Texas Property Code 92.103–92.104). A landlord who keeps the deposit in bad faith is liable for $100 plus three times the amount wrongfully withheld, plus your attorney's fees (92.109).",
  },
  {
    q: "What is San Antonio's Right to Counsel program?",
    a: "San Antonio funds free legal representation for income-eligible tenants facing eviction, delivered through Texas RioGrande Legal Aid. If you are served with an eviction, contact the program as early as possible — having a lawyer in eviction court can make a real difference. The city also requires landlords to give a Notice of Tenants' Rights with any notice to vacate.",
  },
  {
    q: "My apartment complex won't fix serious problems — what can I do?",
    a: "Give the landlord written notice and a reasonable chance to repair conditions that affect your health or safety; the repair-and-remedy process is in Property Code 92.056. If the complex has repeated major violations, San Antonio's Proactive Apartment Inspection program may already be involved — you can report problems to the city. Retaliation for requesting repairs or reporting code issues is prohibited, and Texas RioGrande Legal Aid can help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/texas/san-antonio",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/texas/san-antonio",
};

const protections = [
                      "Security deposits must be refunded within 30 days of move-out, with an itemized list of deductions if any rent was owed (Property Code 92.103–92.104).",
                      "A landlord who retains a deposit in bad faith is liable for $100 plus three times the portion wrongfully withheld, plus the tenant's attorney's fees (Property Code 92.109).",
                      "Landlords must make a diligent effort to repair conditions that materially affect health or safety after proper written notice; the repair-and-remedy process is set out in Property Code 92.056.",
                      "Before an eviction suit, a landlord must give a written notice to vacate (at least three days unless the lease says otherwise) under Property Code 24.005 — and in San Antonio, a Notice of Tenants' Rights with it.",
                      "San Antonio's Right to Counsel program provides free legal representation to income-eligible tenants in eviction court, through Texas RioGrande Legal Aid.",
                      "The city's Proactive Apartment Inspection program inspects complexes and can place those with repeated major violations on a registry with monthly follow-up inspections.",
                      "Tenants may not be locked out or have utilities shut off as self-help eviction; Property Code 92.008 and 92.0081 restrict lockouts and utility interruptions.",
                      "Retaliation against a tenant for requesting repairs or reporting code violations is prohibited (Property Code 92.331).",
];

const redFlags = [
                      "A lease that waives the landlord's duty to repair or your remedies under Property Code 92.056 — such waivers are generally unenforceable.",
                      "A deposit kept past 30 days after move-out with no itemized statement.",
                      "A \"non-refundable deposit\" — Texas treats a security deposit as refundable; a fee labeled to dodge that can still be a deposit.",
                      "Lease language permitting the landlord to change the locks or cut off utilities to force you out — restricted by Property Code 92.008/92.0081.",
                      "A notice to vacate given with no Notice of Tenants' Rights, which San Antonio requires.",
                      "Automatic forfeiture of the deposit for ordinary wear and tear, which the Property Code does not allow.",
];

const resources = [
  { name: "San Antonio Right to Counsel (Texas RioGrande Legal Aid)", desc: "Free legal representation for income-eligible San Antonio tenants facing eviction. Reach it through the city's program or Texas RioGrande Legal Aid (TRLA)." },
  { name: "City of San Antonio Neighborhood & Housing Services", desc: "Runs the Proactive Apartment Inspection program, tenant resources, and rental assistance referrals." },
  { name: "Texas RioGrande Legal Aid (TRLA)", desc: "Free civil legal help for low-income South Texas tenants, including eviction defense and retaliation cases." },
  { name: "Fair Housing Council of Greater San Antonio", desc: "Investigates housing-discrimination complaints and counsels tenants on fair-housing rights." },
  { name: "Texas Law Help / Texas RioGrande Legal Aid self-help", desc: "Free forms and plain-English guides on Texas deposit, repair, and eviction law (texaslawhelp.org)." },
];

export default function SanAntonioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Texas", href: "https://leaseplain.com/united-states/texas" },
          { name: "San Antonio", href: "https://leaseplain.com/united-states/texas/san-antonio" },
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
                <span>San Antonio</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                San Antonio, Texas
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                San Antonio Tenant Rights: Deposits, Repairs &amp; Right to Counsel
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Texas has no rent control, but the Property Code gives San Antonio renters real protections on deposits, repairs, and eviction — and the city adds a Notice of Tenants' Rights, a Right to Counsel program for eviction, and proactive inspections of problem apartment complexes.
              </p>
              <UsCityQuickLinks state="Texas" stateHref="/united-states/texas" currentHref="/united-states/texas/san-antonio" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My San Antonio Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> in Texas — but Property Code Ch. 92 sets firm rules on deposits, repairs, and eviction.",
                  "Deposits must be refunded within <strong>30 days</strong> of move-out; bad-faith withholding exposes a landlord to <strong>$100 + 3× the wrongfully withheld amount + fees</strong>.",
                  "San Antonio landlords must give tenants a <strong>Notice of Tenants' Rights</strong> with a notice to vacate.",
                  "The city funds a <strong>Right to Counsel</strong> program (with Texas RioGrande Legal Aid) for income-eligible tenants facing eviction.",
                  "<strong>Proactive Apartment Inspections</strong> target complexes with repeated major violations.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_texas_san_antonio_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Texas Property Code &amp; San Antonio's Local Programs</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Texas does not allow rent control, so there is no cap on how much a San Antonio landlord can charge. What protects you is <strong>Property Code Chapter 92</strong>: it caps nothing on price but sets hard rules on security deposits, the duty to repair conditions that affect health and safety, and the eviction process. Deposits must be refunded within <strong>30 days</strong>, and a landlord who keeps a deposit in bad faith can owe <strong>$100 plus three times the wrongfully withheld amount plus attorney's fees</strong>.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    San Antonio adds local protections on top of state law. City rules require landlords to give tenants a <strong>Notice of Tenants' Rights</strong> along with any notice to vacate, the city funds a <strong>Right to Counsel</strong> program with Texas RioGrande Legal Aid for income-eligible tenants facing eviction, and a <strong>Proactive Apartment Inspection</strong> program targets complexes with repeated major violations (structural, heating and cooling, or pest problems), which can land a complex on a registry with follow-up inspections.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">San Antonio Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Control — So What Protects Me?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Because Texas law preempts local rent control, nothing caps the amount of a San Antonio rent increase, and at the end of a lease a landlord can raise the rent or decline to renew with proper notice. Your leverage is the written lease and Property Code Chapter 92's rules on deposits, repairs, lockouts, and retaliation — plus San Antonio's local programs. Keep every notice and repair request in writing, and contact the city's Right to Counsel program early if you are served with an eviction.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">San Antonio Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for San Antonio Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="texas" citySlug="san-antonio" />


                <ContextCta variant="lease-check" ctaId="united_states_texas_san_antonio_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your San Antonio lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Texas and local San Antonio rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in San Antonio?</h2>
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
