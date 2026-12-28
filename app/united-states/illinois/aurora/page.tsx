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
  title: "Aurora IL Tenant Rights & Lease Review | Illinois Deposit & Eviction Law | LeasePlain",
  description: "Your rights as an Aurora renter: Illinois' Security Deposit Return Act, the Landlord Retaliation Act, no rent control (and no Chicago RLTO), the court eviction process, and local legal aid.",
  path: "/united-states/illinois/aurora",
});

const faqItems = [
  {
    q: "Is there rent control in Aurora?",
    a: "No. Illinois bars local rent control statewide under the Rent Control Preemption Act, so no Aurora ordinance can cap rent increases. Chicago's Residential Landlord and Tenant Ordinance (RLTO) also does not apply in Aurora. At the end of a lease the landlord can raise the rent or decline to renew with proper notice; your protections come from the lease and Illinois state law.",
  },
  {
    q: "How long does my landlord have to return my deposit?",
    a: "For buildings with five or more units, the Security Deposit Return Act (765 ILCS 710) generally requires the landlord to return the deposit within 30 to 45 days of move-out, with an itemized statement of any deductions. The exact deadline can depend on the circumstances, so confirm it against the statute or with Illinois Legal Aid Online. Illinois does not set a statewide deposit cap.",
  },
  {
    q: "Can my landlord evict me without a reason in Aurora?",
    a: "Illinois does not require just cause to evict outside Chicago, so a landlord can decline to renew with proper written notice. But a landlord cannot use self-help — changing the locks, removing your belongings, or shutting off utilities is illegal. Eviction must go through the courts, and the new Landlord Retaliation Act bars retaliation for exercising your rights.",
  },
  {
    q: "Does the Chicago tenant ordinance protect me in Aurora?",
    a: "No. Chicago's Residential Landlord and Tenant Ordinance (RLTO) applies only within Chicago and does not reach Aurora. Be skeptical of any lease term that cites the RLTO in an Aurora lease. Your protections are Illinois state law — the Security Deposit Return Act, the Landlord Retaliation Act, and the court eviction process.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/illinois/aurora",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/illinois/aurora",
};

const protections = [
                      "The Security Deposit Return Act (765 ILCS 710) governs deposits for buildings with five or more units, requiring an itemized statement of deductions.",
                      "Deposits are generally returned within 30 to 45 days of move-out, depending on the circumstances.",
                      "A landlord who fails to comply with the deposit-return rules can face liability, including potential damages.",
                      "The Landlord Retaliation Act (effective January 1, 2025) bars retaliation against tenants who exercise legal rights.",
                      "Self-help eviction is illegal — a landlord cannot change the locks, remove belongings, or shut off utilities to force a move-out.",
                      "Eviction must go through the courts under the Illinois eviction (forcible entry and detainer) process.",
                      "Illinois does not require just cause to evict outside Chicago, but proper written notice is required to end a tenancy.",
                      "Chicago's RLTO does not apply in Aurora, so be skeptical of lease terms that cite it.",
];

const redFlags = [
                      "A lease clause citing the Chicago RLTO — it does not apply in Aurora.",
                      "A deposit kept past the Security Deposit Return Act deadline with no itemized statement (buildings of 5+ units).",
                      "Deductions for ordinary wear and tear.",
                      "Retaliation — a rent hike, eviction threat, or service cutoff after you requested repairs or reported a violation.",
                      "A lockout or utility shutoff to force you out — illegal self-help eviction.",
                      "A demand to leave with no proper written notice or court eviction case.",
];

const resources = [
  { name: "Prairie State Legal Services", desc: "Free civil legal help for low-income Aurora and Kane County tenants facing eviction and deposit disputes (pslegal.org)." },
  { name: "Illinois Legal Aid Online", desc: "Plain-English guides and forms on Illinois deposit, retaliation, and eviction law (illinoislegalaid.org)." },
  { name: "Illinois Attorney General — Landlord/Tenant", desc: "Official state information on the Security Deposit Return Act and tenant rights." },
  { name: "Kane County / 16th Circuit Court", desc: "Where Aurora eviction cases are filed and heard; information on responding." },
  { name: "Aurora Community Services", desc: "Local rental-assistance and housing referrals for Aurora renters." },
];

export default function AuroraPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Illinois", href: "https://leaseplain.com/united-states/illinois" },
          { name: "Aurora", href: "https://leaseplain.com/united-states/illinois/aurora" },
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
                <Link href="/united-states/illinois" className="hover:underline">Illinois</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Aurora</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Aurora, Illinois
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Aurora Tenant Rights: Deposits, Retaliation &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Illinois has no rent control, and Chicago's tenant ordinance doesn't reach Aurora — so state law governs. The Security Deposit Return Act, the Landlord Retaliation Act, and the court eviction process are what protect Aurora renters.
              </p>
              <UsCityQuickLinks state="Illinois" stateHref="/united-states/illinois" currentHref="/united-states/illinois/aurora" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Aurora Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> in Illinois — it's barred statewide, and Chicago's RLTO does <strong>not</strong> apply in Aurora.",
                  "The <strong>Security Deposit Return Act</strong> (765 ILCS 710) governs deposits for buildings with <strong>5 or more units</strong>.",
                  "Deposits are generally returned within <strong>30–45 days</strong>, with an itemized statement of deductions.",
                  "The <strong>Landlord Retaliation Act</strong> (effective January 1, 2025) bars retaliation against tenants.",
                  "Illinois does <strong>not</strong> require just cause to evict outside Chicago, and <strong>self-help eviction is illegal</strong>.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_illinois_aurora_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Illinois Landlord-Tenant Law in Aurora</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Aurora renters are governed by <strong>Illinois state law</strong>. Illinois bars local rent control under the Rent Control Preemption Act, and Chicago's Residential Landlord and Tenant Ordinance (RLTO) does <strong>not</strong> apply in Aurora — so there's no local rent cap or Chicago-style ordinance here. The main deposit rule is the <strong>Security Deposit Return Act (765 ILCS 710)</strong>, which applies to buildings with <strong>five or more units</strong> and generally requires the landlord to return the deposit within <strong>30 to 45 days</strong> of move-out, with an itemized statement of any deductions (confirm the exact deadline, which depends on the circumstances).
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The <strong>Landlord Retaliation Act</strong>, effective January 1, 2025, bars landlords from retaliating against tenants who exercise legal rights, such as requesting repairs or reporting code violations. Illinois does <strong>not</strong> require just cause to evict outside Chicago, but <strong>self-help eviction is illegal</strong> — a landlord must go through the courts, and cannot change the locks or shut off utilities. Illinois does not set a statewide deposit cap, so the amount is governed by the lease.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Aurora Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Control — and No Chicago Ordinance</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Illinois bars local rent control, and Chicago's RLTO does not reach Aurora, so nothing caps an Aurora rent increase and there's no Chicago-style local ordinance. Your protections are Illinois state law: the Security Deposit Return Act for buildings with five or more units, the new Landlord Retaliation Act, and the court-only eviction process. Because the deposit-return deadline (30 to 45 days) can depend on the circumstances, confirm it against 765 ILCS 710 or with Illinois Legal Aid Online, and keep dated photos of the unit at move-in and move-out.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Aurora Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Aurora Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="illinois" citySlug="aurora" />


                <ContextCta variant="lease-check" ctaId="united_states_illinois_aurora_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Aurora lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Illinois and local Aurora rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Illinois Tenant Rights", href: "/united-states/illinois" },
                      { label: "Chicago Tenant Rights", href: "/united-states/illinois/chicago" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Aurora?</h2>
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
