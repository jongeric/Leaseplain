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
  title: "Pittsburgh Tenant Rights & Lease Review | Deposits, 30-Day Refund | LeasePlain",
  description: "Your rights as a Pittsburgh renter: Pennsylvania's security-deposit caps (2 months year one, 1 month after), the 30-day refund with double-damages, the eviction process, and Allegheny County legal aid.",
  path: "/united-states/pennsylvania/pittsburgh",
});

const faqItems = [
  {
    q: "Is there rent control in Pittsburgh?",
    a: "No. Pennsylvania has no rent control, and nothing caps the amount of a Pittsburgh rent increase. At the end of a lease term the landlord can raise the rent or decline to renew with proper notice. Your protections come from the lease and Pennsylvania's Landlord and Tenant Act, which is strict on security deposits, plus Pittsburgh's rental registration program.",
  },
  {
    q: "How much can my landlord charge for a security deposit?",
    a: "Pennsylvania caps the deposit at two months' rent during the first year of the tenancy and one month's rent in the second and later years (68 P.S. § 250.511a). If you stay beyond the first year and the landlord held more than one month's rent, the excess should be adjusted in your favor. Pittsburgh follows these statewide caps.",
  },
  {
    q: "How long does my landlord have to return my deposit?",
    a: "Within 30 days after the lease ends, the landlord must return the deposit or send an itemized list of damages and the remaining balance (68 P.S. § 250.512). A landlord who fails to do so can be liable for double the amount wrongfully withheld. To protect yourself, give a written forwarding address and keep proof of when you returned the keys and possession.",
  },
  {
    q: "Can my landlord evict me without going to court in Pittsburgh?",
    a: "No. Eviction in Pennsylvania runs through the Magisterial District Courts, and a landlord cannot lawfully lock you out, remove your belongings, or shut off utilities to force you out without a court order. If you are served with an eviction complaint, you have the right to appear and contest it, and Neighborhood Legal Services may be able to represent you.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/pennsylvania/pittsburgh",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/pennsylvania/pittsburgh",
};

const protections = [
                      "Security deposits are capped at two months' rent in the first year and one month's rent in the second and subsequent years (68 P.S. § 250.511a).",
                      "After the first year, if a deposit over one month's rent was held, the excess generally must be adjusted in the tenant's favor.",
                      "The landlord must return the deposit, or provide an itemized list of damages and the balance, within 30 days of the end of the lease (68 P.S. § 250.512).",
                      "A landlord who fails to return the deposit or provide the itemized list within 30 days can be liable for double the amount wrongfully withheld.",
                      "Deposits held over a certain amount and duration can require an escrow account and interest under the Act.",
                      "Pittsburgh requires rental properties to be registered/permitted under the city's rental program, a landlord obligation.",
                      "Eviction requires a court process through the Magisterial District Courts; a landlord cannot lock a tenant out without a court order.",
                      "Pennsylvania law and city ordinance prohibit retaliation against tenants for asserting their rights or reporting code violations.",
];

const redFlags = [
                      "A security deposit above two months' rent in the first year, or above one month's rent in later years.",
                      "A deposit kept past 30 days after move-out with no itemized list of deductions.",
                      "A lease waiving the deposit caps or the 30-day refund rule — unenforceable under the Landlord and Tenant Act.",
                      "Threats to change the locks or remove belongings without a court order — illegal self-help eviction.",
                      "Deductions for ordinary wear and tear, which are not proper deposit charges.",
                      "A demand to vacate immediately with no court process.",
];

const resources = [
  { name: "Neighborhood Legal Services (NLS)", desc: "Free civil legal help for low-income Allegheny County tenants facing eviction, deposit disputes, and conditions problems." },
  { name: "RentHelpPGH / Allegheny County rental resources", desc: "Rental-assistance and tenant-support programs for Pittsburgh-area renters." },
  { name: "Allegheny County Magisterial District Courts", desc: "Where Pittsburgh-area eviction cases are filed and heard; information on responding to an eviction." },
  { name: "City of Pittsburgh Permits, Licenses & Inspections (PLI)", desc: "Handles rental registration/permits and housing code complaints in the city." },
  { name: "Pennsylvania Attorney General — Bureau of Consumer Protection", desc: "Publishes tenant-rights information and handles certain landlord-tenant complaints." },
];

export default function PittsburghPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Pennsylvania", href: "https://leaseplain.com/united-states/pennsylvania" },
          { name: "Pittsburgh", href: "https://leaseplain.com/united-states/pennsylvania/pittsburgh" },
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
                <Link href="/united-states/pennsylvania" className="hover:underline">Pennsylvania</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Pittsburgh</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Pittsburgh, Pennsylvania
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Pittsburgh Tenant Rights: Deposits, Refunds &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Pennsylvania has no rent control, but the Landlord and Tenant Act gives Pittsburgh renters firm deposit protections — caps on the amount, a 30-day refund deadline, and double damages for a landlord who withholds without cause.
              </p>
              <UsCityQuickLinks state="Pennsylvania" stateHref="/united-states/pennsylvania" currentHref="/united-states/pennsylvania/pittsburgh" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Pittsburgh Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> in Pennsylvania — the Landlord and Tenant Act governs deposits and eviction.",
                  "Deposits are capped at <strong>2 months' rent</strong> in the first year and <strong>1 month's rent</strong> thereafter (68 P.S. § 250.511a).",
                  "Deposits must be returned within <strong>30 days</strong> of move-out, with an itemized list of any deductions.",
                  "A landlord who withholds without cause can owe <strong>double</strong> the wrongfully withheld amount (68 P.S. § 250.512).",
                  "Pittsburgh also runs a <strong>rental registration / permit</strong> program for rental units.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_pennsylvania_pittsburgh_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Pennsylvania's Landlord and Tenant Act in Pittsburgh</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Pittsburgh renters are governed by Pennsylvania's <strong>Landlord and Tenant Act of 1951</strong>. There is no rent control in Pennsylvania, so nothing caps the amount of an increase — but the Act is strict on deposits. A landlord may collect no more than <strong>two months' rent</strong> as a security deposit in the first year of a tenancy, and no more than <strong>one month's rent</strong> in the second and later years (68 P.S. § 250.511a).
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    After you move out, the landlord has <strong>30 days</strong> to return the deposit (or send an itemized list of deductions and the remaining balance) under <strong>68 P.S. § 250.512</strong> — and a landlord who fails to do so can be liable for <strong>double</strong> the amount wrongfully withheld. Pittsburgh also operates a <strong>rental registration and permit</strong> program for rental properties, a city-level requirement on landlords. The eviction process runs through the Magisterial District Courts, and self-help lockouts are not permitted.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Pittsburgh Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Control — Deposits Are Your Leverage</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Because Pennsylvania has no rent control, nothing caps a Pittsburgh rent increase, and at the end of a lease a landlord can raise the rent or decline to renew with proper notice. Where the law gives tenants real teeth is the deposit: the amount is capped, the 30-day refund deadline is firm, and a landlord who withholds without cause can owe double. Give a written forwarding address when you move out, keep dated photos of the unit's condition, and keep proof of the date you returned possession.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Pittsburgh Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Pittsburgh Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="pennsylvania" citySlug="pittsburgh" />


                <ContextCta variant="lease-check" ctaId="united_states_pennsylvania_pittsburgh_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Pittsburgh lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Pennsylvania and local Pittsburgh rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Pennsylvania Tenant Rights", href: "/united-states/pennsylvania" },
                      { label: "Philadelphia Tenant Rights", href: "/united-states/pennsylvania/philadelphia" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Pittsburgh?</h2>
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
