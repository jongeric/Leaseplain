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
import ReviewedBy from "@/components/ReviewedBy";
import ReviewedByline from "@/components/ReviewedByline";
export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "New Brunswick Tenant Rights 2026: Rent, Deposits & Eviction | LeasePlain",
  description: "Understand your rights as a New Brunswick renter under the Residential Tenancies Act. Learn about the 3% rent cap, deposit rules, landlord entry notice, and where to get help from the Tenant and Landlord Relations Office.",
  path: "/canada/new-brunswick",
});

const tenantProtections = [
  "A security deposit is capped at one month's rent for month-to-month, year-to-year and fixed-term leases (one week's rent for a week-to-week lease), and a landlord cannot ask for both the first and last month's rent.",
  "A landlord who collects a security deposit must submit it to the Tenant and Landlord Relations Office within 15 days; the Office sends a Certificate of Deposit to the landlord and tenant.",
  "Rent can only be increased once every 12 months, and the landlord must give 6 months written notice before the increase takes effect.",
  "Tenants who receive a rent increase notice can accept it, end the tenancy with written notice, or request a review within 60 days.",
  "A landlord must give notice before entering an occupied unit unless it is an emergency: at least 24 hours for viewings and inspections, and at least seven days' written notice for routine maintenance. Entering without notice is an offence under the Act.",
  "A landlord who wants a tenant out must apply to the Tenant and Landlord Relations Office; only a Residential Tenancies Officer or a judge of the Court of King's Bench can evict a tenant.",
  "A tenant cannot be evicted for making a complaint against the landlord; the tenant can file an application with the Tenant and Landlord Relations Office within 15 days of being served the notice.",
  "A landlord has seven days from the end of the tenancy to make a claim against the security deposit (unpaid rent or utilities, late fees, cleaning or repairs); each tenant on the Certificate of Deposit applies separately to get their share back.",
];

const watchInLeases = [
  "A deposit above the limit for your lease type (one month's rent for most leases) or a request for both first and last month's rent.",
  "Clauses allowing the landlord to enter without the notice the Act requires (24 hours for viewings and inspections; seven days' written notice for routine maintenance).",
  "Rent increase clauses that do not comply with the 6-month written notice requirement or that allow more than one increase per 12 months.",
  "Leases that try to waive the tenant's right to request a review of a rent increase within 60 days of the notice.",
];

const cities = [
  { name: "Moncton", desc: "Moncton tenants deal with the same provincial Tenant and Landlord Relations Office (PO Box 5001, Moncton) as the rest of New Brunswick" },
  { name: "Fredericton", desc: "Provincial capital; the same provincial rules and 3% rent cap apply as everywhere in New Brunswick" },
  { name: "Saint John", desc: "The same provincial rules and 3% rent cap apply in Saint John as everywhere in New Brunswick" },
];

const faqItems = [
                  { q: "Is there rent control in New Brunswick?", a: "Yes. New Brunswick has had a 3% annual rent increase cap since February 2025, maintained for 2027. Landlords must apply for permission to go above the cap, up to 9%, for justified capital expenditures on renovations, with supporting evidence. Landlords must give tenants 6 months written notice before any rent increase takes effect." },
                  { q: "What is the maximum security deposit in New Brunswick?", a: "For month-to-month, year-to-year and fixed-term leases the maximum is one month's rent; for a week-to-week lease it is one week's rent (a mobile home site lease allows up to three months). A landlord can't ask for both first and last month's rent. The landlord must submit the deposit to the Tenant and Landlord Relations Office within 15 days. When you move out, apply for the return of your deposit; the landlord has seven days from the end of the tenancy to make a claim against it." },
                  { q: "How do I resolve a landlord-tenant dispute in New Brunswick?", a: "Contact the Tenant and Landlord Relations Office (1-888-762-8600, renting@gnb.ca, weekdays 8:30 a.m. to 4 p.m.), which handles applications and reviews for tenants. If a claim is made against your deposit and you disagree, tell the Office and be ready to explain why and to provide evidence; staff will walk you through the hearing process." },
                  { q: "Can a New Brunswick landlord evict a tenant on their own?", a: "No. An eviction is a legal proceeding in which a landlord applies to the Tenant and Landlord Relations Office, and only a Residential Tenancies Officer or a judge of the Court of King's Bench can evict a tenant. A tenant can't be evicted for making a complaint against the landlord; if that happens, file an application with the Tenant and Landlord Relations Office within 15 days of being served the notice." },
                  { q: "How much notice must a landlord give before entering a unit?", a: "Except in an emergency, a landlord must give notice. For viewings (to buyers or new tenants) and inspections, at least 24 hours. For routine maintenance or normal repairs, at least seven days' written notice. After a tenant asks in writing for a repair, the landlord may enter without notice within two working days; after that, at least 24 hours' written notice is required. Entry for repairs is limited to 8 a.m. to 8 p.m., excluding Sundays and holidays, unless it is an emergency or at the tenant's request." }
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/canada/new-brunswick",
};

export default function NewBrunswickPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Canada", href: "https://leaseplain.com/canada" },
        { name: "New Brunswick", href: "https://leaseplain.com/canada/new-brunswick" },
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
              <span>New Brunswick</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              New Brunswick Tenant Rights
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              New Brunswick Tenant Rights: Lease Help &amp; Renter Protections
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              New Brunswick&apos;s <em>Residential Tenancies Act</em> governs landlord-tenant relationships
              across Canada's only officially bilingual province. With a 3% annual rent increase cap
              (in effect since February 2025 and maintained for 2027), notice requirements for rent
              increases and landlord entry, and a Tenant and Landlord Relations Office that holds security
              deposits, NB renters in Moncton, Fredericton, and Saint John need to understand what protections the law provides.
            </p>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <ContextCta variant="lease-check" province="NB" ctaId="canada_new_brunswick_after_intro" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">New Brunswick Residential Tenancies Act</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  The <em>Residential Tenancies Act</em> (New Brunswick) governs the rights and obligations
                  of landlords and tenants for rental units in the province. Day to day, tenants deal with
                  the <strong>Tenant and Landlord Relations Office</strong>, which holds security deposits,
                  reviews rent increases and takes applications for assistance. A landlord who wants a
                  tenant evicted applies to the <strong>Tenant and Landlord Relations Office</strong>, which investigates and decides whether the eviction proceeds.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  The Office can be reached at 1-888-762-8600 or renting@gnb.ca, Monday to Friday, 8:30 a.m. to 4 p.m.
                  New Brunswick is Canada&apos;s only officially bilingual province, and the Government of New Brunswick
                  publishes its renting pages in English and French.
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

              <div className="bg-amber-50 border border-amber-100 rounded-xl p-6">
                <h3 className="font-semibold text-amber-900 mb-3">New Brunswick Rent Cap Explained</h3>
                <p className="text-sm text-amber-800 leading-relaxed mb-3">
                  New Brunswick has had a <strong>3% annual rent increase cap since February 2025</strong>, maintained for 2027. Landlords must apply for permission to go above the cap, up to 9%, for justified capital
                  expenditures on renovations, with supporting evidence. Rent can only be increased once
                  every 12 months, and the landlord must give <strong>6 months written notice</strong>{" "}
                  before the increase takes effect.
                </p>
                <p className="text-sm text-amber-800 leading-relaxed">
                  If you receive a rent increase notice you can accept it, end your tenancy, or request a
                  review through the Tenant and Landlord Relations Office. A review request must be made
                  within <strong>60 days</strong> of receiving the notice, and there is no fee. To leave
                  instead, give at least one month&apos;s written notice before the increase starts (one week
                  for a week-to-week lease).</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">What to Watch for in New Brunswick Leases</h2>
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
                <h2 className="text-2xl font-bold text-slate-900 mb-5">New Brunswick Cities</h2>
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
                <h2 className="text-2xl font-bold text-slate-900 mb-5">New Brunswick Renter Guides</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { label: "New Brunswick Rent Increase Rules", href: "/blog/new-brunswick-rent-increase-rules" },
                    { label: "New Brunswick Security Deposit Rules", href: "/blog/new-brunswick-security-deposit-rules" },
                    { label: "Notice to End a Tenancy in New Brunswick", href: "/blog/new-brunswick-notice-to-end-tenancy" },
                    { label: "The New Brunswick Eviction Process", href: "/blog/new-brunswick-eviction-process" },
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
                <ContextCta variant="lawyer" ctaId="canada_new_brunswick_lawyer_before_faq" className="mb-8" />
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Check your New Brunswick lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Our AI reviews your lease against the New Brunswick Residential Tenancies Act and
                  flags clauses that may exceed deposit limits, skip required notice, or create
                  unenforceable obligations.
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
        <TenantHelpCities province="NB" />
        <ReviewedBy path="/canada/new-brunswick" />
              <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="Canadian provincial and territorial residential tenancy law" />
        </div>
      </main>

      <Footer />
    </div>
    </>
  );
}
