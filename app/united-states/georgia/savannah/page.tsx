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

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Savannah Tenant Rights & Lease Review | Georgia Deposit & Eviction Law | LeasePlain",
  description: "Your rights as a Savannah renter: Georgia's landlord-tenant law and the Safe at Home Act (two-month deposit cap, 30-day return, habitability duty), the dispossessory eviction process, and local legal aid.",
  path: "/united-states/georgia/savannah",
});

const faqItems = [
  {
    q: "Is there rent control in Savannah?",
    a: "No. Georgia law preempts local rent control, so no Savannah ordinance can cap rent increases. At the end of a lease term the landlord can raise the rent or decline to renew with proper notice. Your protections come from the lease, Georgia's Title 44, and the 2024 Safe at Home Act, which govern deposits, habitability, and the dispossessory eviction process.",
  },
  {
    q: "How much can my deposit be and when is it returned?",
    a: "As of July 1, 2024, the Safe at Home Act (HB 404) caps Georgia security deposits at two months' rent — the state's first deposit limit. The landlord must return the deposit within one month of the end of the tenancy with an itemized statement of any deductions (O.C.G.A. 44-7-34). Deductions for ordinary wear and tear are not allowed, and a landlord who wrongfully withholds a deposit can be liable for up to three times the amount withheld.",
  },
  {
    q: "What are the inspection-list rules?",
    a: "Landlords who own more than ten rental units, or who use a management agent, must hold deposits in an escrow account or post a surety bond, and must give the tenant a move-in inspection list before taking a deposit and a move-out list afterward (O.C.G.A. 44-7-31, 44-7-33). Smaller self-managing landlords are exempt from the escrow and inspection requirements but still must return the deposit within a month.",
  },
  {
    q: "How does eviction work in Savannah?",
    a: "Eviction in Georgia is a court dispossessory process. The landlord must first demand that you give up possession, then file a dispossessory in the Chatham County Magistrate Court. Once you're served, you generally have 7 days to file an answer. Only a court can order an eviction — a landlord cannot lock you out or shut off utilities. Contact the Georgia Legal Services Program if you're served.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/georgia/savannah",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/georgia/savannah",
};

const protections = [
                      "The Safe at Home Act (HB 404, effective July 1, 2024) caps security deposits at two months' rent — Georgia's first deposit limit.",
                      "Deposits must be returned within one month of the end of the tenancy, with an itemized statement of deductions (O.C.G.A. 44-7-34).",
                      "Deductions for ordinary wear and tear are not allowed, and a landlord who wrongfully withholds a deposit can face liability for up to three times the amount.",
                      "The Safe at Home Act created a statutory duty for landlords to provide a dwelling fit for human habitation.",
                      "Landlords with more than ten units, or who use an agent, must hold deposits in escrow or post a surety bond and provide move-in/move-out inspection lists (O.C.G.A. 44-7-31, 44-7-33).",
                      "Eviction is a court dispossessory process; the landlord must demand possession first, and only a court can order removal.",
                      "Once served with a dispossessory, a tenant generally has 7 days to file an answer.",
                      "Retaliation against a tenant for exercising legal rights, such as reporting code violations, is restricted under Georgia law.",
];

const redFlags = [
                      "A security deposit above two months' rent, which the Safe at Home Act does not allow.",
                      "A deposit kept past one month after move-out with no itemized statement of deductions.",
                      "Deductions for ordinary wear and tear, which Georgia law does not allow.",
                      "A larger landlord (more than ten units or using an agent) who never provided move-in/move-out inspection lists.",
                      "A demand to leave immediately with no court dispossessory — only a court can order an eviction.",
                      "A lockout or utility shutoff to force you out instead of going through the courts.",
                      "Ignoring a dispossessory summons — you generally have only 7 days to answer.",
];

const resources = [
  { name: "Georgia Legal Services Program (GLSP)", desc: "Free civil legal help for low-income Savannah-area tenants (outside metro Atlanta); reach intake at 1-833-457-7529 or apply online." },
  { name: "City of Savannah — Renter Resources", desc: "Lists security-deposit and eviction-prevention assistance, including the Salvation Army, Union Mission, and Wesley Community Centers. Information at savannahga.gov." },
  { name: "Georgia Department of Community Affairs — Landlord-Tenant Handbook", desc: "Plain-English guide to Georgia rental law, including deposits and the eviction process." },
  { name: "Chatham County Magistrate Court", desc: "Where Savannah dispossessory (eviction) cases are filed and answered." },
  { name: "Savannah-area tenant mediation services", desc: "Free landlord-tenant mediation can help resolve disputes short of court." },
];

export default function SavannahPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Georgia", href: "https://leaseplain.com/united-states/georgia" },
          { name: "Savannah", href: "https://leaseplain.com/united-states/georgia/savannah" },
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
                <Link href="/united-states/georgia" className="hover:underline">Georgia</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Savannah</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Savannah, Georgia
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Savannah Tenant Rights: Deposits, Repairs &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Georgia has no rent control, but Title 44 and the 2024 Safe at Home Act give Savannah renters clear rules on security deposits, habitability, and the dispossessory eviction process. The deposit cap and habitability duty are the newest and most useful protections.
              </p>
              <UsCityQuickLinks state="Georgia" stateHref="/united-states/georgia" currentHref="/united-states/georgia/savannah" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Savannah Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> in Georgia — Title 44 and the Safe at Home Act govern deposits, repairs, and eviction.",
                  "The <strong>Safe at Home Act (HB 404, effective July 1, 2024)</strong> caps security deposits at <strong>two months' rent</strong> — Georgia's first deposit limit.",
                  "Deposits must be returned within <strong>one month</strong> of move-out with an itemized list of any deductions.",
                  "The Safe at Home Act also created a statutory duty to provide a dwelling <strong>fit for human habitation</strong>.",
                  "Eviction is a court <strong>dispossessory</strong> process — you generally have <strong>7 days</strong> to answer once served.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_georgia_savannah_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Georgia's Landlord-Tenant Law &amp; the Safe at Home Act</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Savannah renters are governed by <strong>Georgia's landlord-tenant law (Title 44)</strong> and the <strong>Safe at Home Act (HB 404), effective July 1, 2024</strong>. There is no rent control in Georgia, so nothing caps the amount of an increase — but the Safe at Home Act added Georgia's <strong>first security-deposit cap, two months' rent</strong>, and a statutory duty for landlords to provide a dwelling <strong>fit for human habitation</strong>. A landlord must return the deposit within <strong>one month</strong> of the end of the tenancy, with an itemized statement of any deductions (O.C.G.A. 44-7-34); deductions for ordinary wear and tear are not allowed.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Landlords who own <strong>more than ten rental units</strong>, or who use a management agent, must hold deposits in an <strong>escrow account</strong> or post a surety bond, and must give the tenant a <strong>move-in inspection list</strong> before taking a deposit and a move-out list afterward (O.C.G.A. 44-7-31, 44-7-33). Eviction in Georgia is a court <strong>dispossessory</strong> process: the landlord must first demand possession, then file in court, and once served you generally have <strong>7 days to answer</strong>. Landlords must also keep the premises in repair (O.C.G.A. 44-7-13).
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Savannah Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Control — Know the Deposit &amp; Eviction Rules</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Georgia preempts local rent control, so nothing caps a Savannah rent increase, and at the end of a lease the landlord can raise the rent or decline to renew with proper notice. Your protection is the lease, Title 44, and the 2024 Safe at Home Act — especially the two-month deposit cap, the one-month deposit-return rule, the new habitability duty, and the dispossessory process that requires a court. Document the unit's condition at move-in and move-out, keep copies of all notices, and if you're served with a dispossessory, file your answer within 7 days and contact the Georgia Legal Services Program.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Savannah Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Savannah Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_georgia_savannah_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Savannah lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Georgia and local Savannah rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Georgia Tenant Rights", href: "/united-states/georgia" },
                      { label: "Atlanta Tenant Rights", href: "/united-states/georgia/atlanta" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Savannah?</h2>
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
