import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, ChevronRight, Upload, CheckCircle, AlertTriangle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";

import TenantHelpCities from "@/components/TenantHelpCities";
import ReviewedByline from "@/components/ReviewedByline";
export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Nova Scotia Tenant Rights (2026–2027): 5% Rent Cap, Deposits & Eviction | LeasePlain",
  description: "Understand your Nova Scotia tenant rights under the Residential Tenancies Act: the 5% annual rent cap through Dec 31, 2027, half-month security deposit trust rules, Form D 10-day notices, and Residential Tenancies Program hearings.",
  path: "/canada/nova-scotia",
});

const tenantProtections = [
  "Annual rent increases are capped — Nova Scotia has a fixed 5% annual rent increase cap, legislated under the Interim Residential Rental Increase Cap Act and extended through the end of 2027.",
  "Landlords must give at least 4 months written notice before any rent increase takes effect — one of the longest notice requirements in Canada.",
  "Security deposits are capped at half a month's rent (no extra pet, key, or cleaning deposits on top) and must be held in trust by the landlord.",
  "Landlords must return your security deposit with prescribed interest within 10 days of the tenancy ending — or apply to the Residential Tenancies Program to keep any portion.",
  "Landlords must give 24 hours written notice before entering a rental unit, except in genuine emergencies.",
  "Landlords cannot evict a tenant without a formal order from a Residential Tenancies Officer — self-help eviction is illegal.",
  "Tenants can apply to the Director of Residential Tenancies (Form J) to resolve disputes — the application fee is $31.15 (waivable if you receive Income Assistance, Social Assistance, or GIS, and you can ask for the fee to be awarded in the decision).",
  "Landlords cannot disconnect utilities or remove doors and windows as a means of forcing a tenant out of the unit.",
];

const watchInLeases = [
  "Clauses purporting to allow rent increases above the provincial 5% cap — these are unenforceable under the Residential Tenancies Act.",
  "Any clause charging a security deposit above half a month's rent, or stacking extra pet, key, or cleaning deposits on top.",
  "Shortened notice periods for rent increases — Nova Scotia requires a full 4 months written notice before any increase takes effect.",
  "Clauses waiving the tenant's right to apply to the Residential Tenancies Officer or the Director for dispute resolution.",
  "Provisions purporting to allow landlord entry without 24 hours notice for non-emergency inspections or repairs.",
];

const cities = [
  { name: "Halifax", desc: "Nova Scotia's largest and fastest-growing rental market — significant rent growth in recent years" },
];

const faqItems = [
                  { q: "Does Nova Scotia have rent control?", a: "Yes. Nova Scotia has a fixed 5% annual rent increase cap, legislated under the Interim Residential Rental Increase Cap Act and extended through the end of 2027. This cap applies to most residential tenancies and is enforced through the Residential Tenancies Program." },
                  { q: "How are security deposits handled in Nova Scotia?", a: "In Nova Scotia, security deposits are capped at half a month's rent and must be held in trust by the landlord, earning interest at the prescribed rate. After your tenancy ends, the landlord has 10 days to return the deposit or apply to the Residential Tenancies Program to make a claim against it." },
                  { q: "What body handles landlord-tenant disputes in Nova Scotia?", a: "The Residential Tenancies Program administers disputes. The Director of Residential Tenancies hears applications for rent increases, evictions, deposit returns, and maintenance complaints." },
                  { q: "How much notice must a Nova Scotia landlord give to end a tenancy?", a: "For non-payment of rent, a landlord can serve a 10-day Notice to Quit (Form D) once rent is 3 days overdue; paying the full overdue rent within those 10 days voids the notice. Notice periods for other causes or renovations vary by statutory ground." },
                  { q: "Are pet clauses enforceable in Nova Scotia leases?", a: "Generally yes, but human rights legislation protects service animals. A no-pets clause in a Nova Scotia lease is usually valid for regular pets, though the Human Rights Act requires accommodation for animals assisting persons with disabilities." }
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/canada/nova-scotia",
};

export default function NovaScotiaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Canada", href: "https://leaseplain.com/canada" },
        { name: "Nova Scotia", href: "https://leaseplain.com/canada/nova-scotia" },
      ]} />
      <Navbar />

      <main id="main-content">
        <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
              <Link href="/" className="hover:underline">Home</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/locations" className="hover:underline">Locations</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/canada" className="hover:underline">Canada</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <span>Nova Scotia</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              Nova Scotia Tenant Rights
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              Nova Scotia Tenant Rights: Lease Help &amp; Renter Protections
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              Nova Scotia&apos;s <em>Residential Tenancies Act</em> provides meaningful protections for renters
              — including a 5% annual rent cap through December 31, 2027, a half-month security deposit cap with
              a 10-day return rule, and accessible hearings through the Residential Tenancies Program.
              Whether you rent in Halifax or elsewhere in the province, understanding these protections
              is essential before signing any lease.
            </p>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <ContextCta variant="lease-check" province="NS" ctaId="canada_nova_scotia_after_intro" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Nova Scotia Residential Tenancies Act</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  The <em>Residential Tenancies Act</em> governs virtually all private residential rental
                  units in Nova Scotia. The <strong>Residential Tenancies Program</strong>, administered
                  through Service Nova Scotia, appoints the <strong>Director of Residential Tenancies</strong>{" "}
                  and Residential Tenancies Officers (RTOs) to administer the Act and hear disputes. RTOs
                  have authority to issue binding orders on a wide range of tenancy matters, and decisions
                  can be appealed to the Small Claims Court.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Nova Scotia&apos;s Residential Tenancies Program is designed to be accessible — tenants do not
                  need a lawyer to file an application (the Form J application fee is $31.15, with fee waivers
                  available based on income). Hearings can be held by telephone or in person, and Residential
                  Tenancies Officers decide disputes over security deposits, rent increases, repairs, and
                  notices to quit.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Tenant Protections</h2>
                <ul className="flex flex-col gap-3">
                  {tenantProtections.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <h3 className="font-semibold text-blue-900 mb-3">Nova Scotia Rent Cap Explained</h3>
                <p className="text-sm text-blue-800 leading-relaxed mb-3">
                  Nova Scotia has a <strong>fixed 5% annual rent increase cap</strong>, legislated under
                  the <em>Interim Residential Rental Increase Cap Act</em> and extended through the end
                  of 2027. This cap limits how much rent can increase in any 12-month period and applies
                  to existing tenancies — a landlord setting the initial rent for a new tenancy is not
                  constrained by the cap, but once a tenancy is established, subsequent increases must
                  comply.
                </p>
                <p className="text-sm text-blue-800 leading-relaxed">
                  Landlords must give <strong>4 months written notice</strong> before any rent increase
                  takes effect — this is one of the longest notice requirements in Canada. Only one rent
                  increase per 12-month period is permitted. Any increase that exceeds the cap, or that
                  is given without the required 4 months notice, is unenforceable and the tenant is not
                  required to pay it.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">What to Watch for in Nova Scotia Leases</h2>
                <ul className="flex flex-col gap-3">
                  {watchInLeases.map((w) => (
                    <li key={w} className="flex items-start gap-3 text-sm leading-relaxed">
                      <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span className="text-slate-700">{w}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">Nova Scotia Cities</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {cities.map((c) => (
                    <div
                      key={c.name}
                      className="block bg-white border border-slate-200 rounded-2xl p-5"
                    >
                      <h3 className="font-bold text-slate-900 mb-2">
                        {c.name}
                      </h3>
                      <p className="text-sm text-slate-600">{c.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">Nova Scotia Renter Guides</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { label: "Nova Scotia Rent Increase Rules (5% cap)", href: "/blog/nova-scotia-rent-increase-rules" },
                    { label: "Nova Scotia Security Deposit Rules", href: "/blog/nova-scotia-security-deposit-rules" },
                    { label: "Notice to End a Tenancy in Nova Scotia", href: "/blog/nova-scotia-notice-to-end-tenancy" },
                    { label: "The Nova Scotia Eviction Process", href: "/blog/nova-scotia-eviction-process" },
                  ].map((g) => (
                    <Link
                      key={g.href}
                      href={g.href}
                      className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 hover:shadow-sm transition-all"
                    >
                      <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0" aria-hidden="true" />
                      {g.label}
                    </Link>
                  ))}
                </div>
              </div>


              <div>
                <ContextCta variant="lawyer" ctaId="canada_nova_scotia_lawyer_before_faq" className="mb-8" />
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Check your Nova Scotia lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Our AI reviews your lease against the Nova Scotia Residential Tenancies Act and flags
                  clauses that may exceed the rent cap, waive deposit protections, or limit your rights.
                </p>
                <Link
                  href="/upload"
                  className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Lease
                </Link>
                <p className="text-xs text-blue-200 mt-3 text-center">Not legal advice</p>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Pages</h3>
                <ul className="flex flex-col gap-2">
                  {[
                    { label: "Canadian Tenant Rights Guide", href: "/tenant-rights/canada" },
                    { label: "Canada Overview", href: "/canada" },
                    { label: "How much can my landlord raise my rent in Nova Scotia?", href: "/answers/how-much-can-my-landlord-raise-my-rent-in-nova-scotia" },
                    { label: "How much deposit can a landlord charge in Nova Scotia?", href: "/answers/how-much-deposit-can-a-landlord-charge-in-nova-scotia" },
                    { label: "How much notice do I give to move out in Nova Scotia?", href: "/answers/how-much-notice-to-move-out-nova-scotia" },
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
        <TenantHelpCities province="NS" />
              <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="Canadian provincial and territorial residential tenancy law" />
        </div>
      </main>

      <Footer />
    </div>
    </>
  );
}
