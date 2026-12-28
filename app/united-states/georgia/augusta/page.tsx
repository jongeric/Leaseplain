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
  title: "Augusta GA Tenant Rights & Lease Review | Georgia Deposit & Eviction Law | LeasePlain",
  description: "Your rights as an Augusta renter: Georgia's landlord-tenant law and the Safe at Home Act (two-month deposit cap, 30-day return, habitability duty), the dispossessory process, and local legal aid.",
  path: "/united-states/georgia/augusta",
});

const faqItems = [
  {
    q: "Is there rent control in Augusta?",
    a: "No. Georgia has no rent control. Augusta renters are covered by Title 44 and the 2024 Safe at Home Act.",
  },
  {
    q: "What is the security deposit limit in Augusta?",
    a: "The Safe at Home Act caps security deposits at two months' rent. The deposit must be returned within one month after the tenancy ends, with an itemized statement.",
  },
  {
    q: "Where are Augusta eviction cases heard?",
    a: "Richmond County Civil & Magistrate Court. Once served, you generally have 7 days to answer.",
  },
  {
    q: "Who can help Augusta tenants?",
    a: "Georgia Legal Services Program and Augusta-Richmond County housing resources. CSRA area tenant mediation services are also listed as a local resource.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/georgia/augusta",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/georgia/augusta",
};

const protections = [
  "Augusta is a consolidated government with Richmond County, and Georgia Title 44 plus the 2024 Safe at Home Act apply.",
  "Georgia has no rent control.",
  "The Safe at Home Act caps security deposits at two months' rent.",
  "A deposit must be returned within one month after the tenancy ends, with an itemized statement (O.C.G.A. 44-7-34).",
  "Landlords must provide a dwelling fit for human habitation.",
  "Landlords who own more than ten rental units, or who use a management agent, must hold deposits in escrow or post a surety bond.",
  "Move-in and move-out inspection lists are required before and after a deposit is taken (O.C.G.A. 44-7-31 and 44-7-33).",
  "Dispossessory cases are heard in Richmond County Civil & Magistrate Court. Once served, you generally have 7 days to answer.",
];

const redFlags = [
  "An Augusta deposit larger than two months' rent.",
  "A deposit not returned within one month after the tenancy ends.",
  "No itemized statement of deductions.",
  "No move-in inspection list before a deposit is taken.",
  "A habitability problem the landlord will not fix.",
  "Missing the 7-day answer deadline after being served in Richmond County Civil & Magistrate Court.",
];

const resources = [
  { name: "Georgia Legal Services Program (GLSP)", desc: "Free civil legal help for low-income Augusta-area tenants (outside metro Atlanta); reach intake at 1-833-457-7529 or apply online." },
  { name: "Augusta-Richmond County — Housing Resources", desc: "Local rental-assistance and housing information for Augusta tenants." },
  { name: "Georgia Department of Community Affairs — Landlord-Tenant Handbook", desc: "Plain-English guide to Georgia rental law, including the Safe at Home Act and the eviction process." },
  { name: "Richmond County Civil & Magistrate Court", desc: "Where Augusta dispossessory (eviction) cases are filed and answered." },
  { name: "CSRA area tenant mediation services", desc: "Free landlord-tenant mediation can help resolve disputes short of court." },
];

export default function AugustaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Georgia", href: "https://leaseplain.com/united-states/georgia" },
          { name: "Augusta", href: "https://leaseplain.com/united-states/georgia/augusta" },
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
                <Link href="/united-states/georgia" className="hover:underline">Georgia</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Augusta</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Augusta, Georgia
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Augusta Tenant Rights: Deposits, Repairs &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Augusta renters in Richmond County are covered by Georgia Title 44 and the 2024 Safe at Home Act, which caps security deposits at two months' rent and requires landlords to provide a dwelling fit for human habitation. Dispossessory eviction cases are heard in the Richmond County courts.
              </p>
              <UsCityQuickLinks state="Georgia" stateHref="/united-states/georgia" currentHref="/united-states/georgia/augusta" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Augusta Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Augusta is consolidated with <strong>Richmond County</strong>.",
                  "Georgia has <strong>no rent control</strong>.",
                  "The Safe at Home Act caps deposits at <strong>two months' rent</strong>.",
                  "Cases are heard in <strong>Richmond County Civil & Magistrate Court</strong>.",
                  "You generally have <strong>7 days</strong> to answer.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_georgia_augusta_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Augusta Renters Under Georgia Law and the Safe at Home Act</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Augusta is a consolidated government with Richmond County. Georgia has no rent control. Title 44 and the 2024 Safe at Home Act cap deposits at two months' rent and require a dwelling fit for human habitation.</p>
                  <p className="text-slate-700 leading-relaxed">Dispossessory cases are heard in Richmond County Civil & Magistrate Court. Once served, calendar the 7-day answer deadline immediately. Georgia Legal Services Program helps income-eligible tenants.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Augusta Tenant Protections</h2>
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
                    Georgia preempts local rent control, so nothing caps an Augusta rent increase, and at the end of a lease the landlord can raise the rent or decline to renew with proper notice. Your protection is the lease, Title 44, and the 2024 Safe at Home Act — especially the two-month deposit cap, the one-month deposit-return rule, the new habitability duty, and the dispossessory process that requires a court. Document the unit's condition at move-in and move-out, and if you're served with a dispossessory, file your answer within 7 days and contact the Georgia Legal Services Program.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Augusta Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Augusta Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Augusta-Specific Notes: Richmond County Courts and Code Enforcement</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Augusta is a consolidated government with Richmond County, and dispossessory (eviction) cases are filed and answered in the <strong>Richmond County Civil & Magistrate Court</strong>. If you are served, calendar the 7-day answer deadline immediately.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Augusta-Richmond County</strong> lists local rental-assistance and housing information for Augusta tenants. If a landlord ignores habitability problems, keep written repair requests and photos; Georgia law restricts retaliation against tenants who exercise legal rights, such as reporting code violations.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Georgia Legal Services Program</strong> provides free civil legal help for low-income Augusta-area tenants; intake is at 1-833-457-7529 or online. Augusta-Richmond County housing resources list rental assistance, and CSRA-area mediation services can help resolve disputes short of court.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="georgia" citySlug="augusta" />


                <ContextCta variant="lease-check" ctaId="united_states_georgia_augusta_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Augusta lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Georgia and local Augusta rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Savannah Tenant Rights", href: "/united-states/georgia/savannah" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Augusta?</h2>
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
