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
  title: "Savannah Tenant Rights & Lease Review | Georgia Deposit & Eviction Law | LeasePlain",
  description: "Your rights as a Savannah renter: Georgia's landlord-tenant law and the Safe at Home Act (two-month deposit cap, 30-day return, habitability duty), the dispossessory eviction process, and local legal aid.",
  path: "/united-states/georgia/savannah",
});

const faqItems = [
  {
    q: "Is there rent control in Savannah?",
    a: "No. Georgia has no rent control. Savannah renters rely on Title 44 and the 2024 Safe at Home Act.",
  },
  {
    q: "What is the deposit cap in Savannah?",
    a: "Two months' rent. The deposit must be returned within one month after the tenancy ends, with an itemized statement.",
  },
  {
    q: "Where are Savannah eviction cases heard?",
    a: "Chatham County Magistrate Court. Once served, you generally have 7 days to answer.",
  },
  {
    q: "Who can help Savannah tenants?",
    a: "Georgia Legal Services Program, City of Savannah renter resources, and Savannah-area tenant mediation services.",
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
  "Savannah renters are covered by Georgia Title 44 and the 2024 Safe at Home Act.",
  "Georgia does not have rent control, so Savannah has no local rent cap.",
  "Security deposits are capped at two months' rent under the Safe at Home Act.",
  "The landlord must return the deposit within one month after the tenancy ends, with an itemized statement of deductions.",
  "The Safe at Home Act requires a dwelling fit for human habitation.",
  "If a Savannah landlord ignores habitability problems, put repair requests in writing and keep photos and copies.",
  "Georgia law restricts retaliation against tenants who assert their rights.",
  "Dispossessory cases are heard in Chatham County Magistrate Court, and you generally have 7 days to answer.",
];

const redFlags = [
  "A Savannah deposit above two months' rent.",
  "A deposit kept longer than one month after the tenancy ends.",
  "Deductions with no itemized statement.",
  "A habitability problem that continues after written repair requests.",
  "Retaliation after a tenant asks for repairs or asserts a right.",
  "Missing the 7-day answer deadline in Chatham County Magistrate Court.",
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
                Savannah renters are covered by Georgia Title 44 and the 2024 Safe at Home Act, which caps security deposits at two months' rent and created a statutory habitability duty. Dispossessory eviction cases are heard in Chatham County Magistrate Court.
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
                  "Savannah is in <strong>Chatham County</strong>.",
                  "Georgia has <strong>no rent control</strong>.",
                  "Deposits are capped at <strong>two months' rent</strong>.",
                  "Cases are heard in <strong>Chatham County Magistrate Court</strong>.",
                  "Written repair requests help document habitability problems.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_georgia_savannah_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Savannah Tenant Rights and Georgia's Safe at Home Act</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Savannah is in Chatham County. Georgia Title 44 and the 2024 Safe at Home Act apply, and Georgia has no rent control. The Safe at Home Act caps deposits at two months' rent and created a statutory habitability duty.</p>
                  <p className="text-slate-700 leading-relaxed">Dispossessory cases are heard in Chatham County Magistrate Court. If a landlord ignores habitability problems, put repair requests in writing and keep photos and copies. You generally have 7 days to answer.</p>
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

                <div data-local-notes>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Savannah-Specific Notes: Chatham County Court and Code Compliance</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Savannah is in <strong>Chatham County</strong>, and dispossessory (eviction) cases are filed and answered in <strong>Chatham County Magistrate Court</strong>. Once served, you generally have 7 days to answer.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    If a Savannah landlord ignores habitability problems, put repair requests in writing and keep photos and copies. Georgia law restricts retaliation against tenants who exercise legal rights, such as reporting code violations.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The City of Savannah's renter resources list security-deposit and eviction-prevention assistance, including the Salvation Army, Union Mission, and Wesley Community Centers. <strong>Georgia Legal Services Program</strong> provides free civil legal help for low-income Savannah-area tenants.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="georgia" citySlug="savannah" />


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
