import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, ChevronRight, Upload, CheckCircle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";
import ReviewedByline from "@/components/ReviewedByline";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Tenant Rights & Lease Help in Canada | LeasePlain",
  description: "Understand Canadian tenant rights by province. Each province has its own Residential Tenancies Act. Learn about Ontario, BC, Alberta, and Quebec rental law.",
  path: "/canada",
  image: "/canada/opengraph-image.png",
});

const provinces = [
  {
    name: "Ontario",
    href: "/canada/ontario",
    law: "Residential Tenancies Act (RTA)",
    body: "Ontario Landlord and Tenant Board (LTB)",
    highlights: ["60 days notice to end tenancy", "Annual rent increase guideline", "LTB tenant applications $53 ($48 online)"],
  },
  {
    name: "British Columbia",
    href: "/canada/british-columbia",
    law: "Residential Tenancy Act (RTA)",
    body: "Residential Tenancy Branch (RTB)",
    highlights: ["Security deposit capped at 0.5x monthly rent", "Pet deposit capped at 0.5x monthly rent", "Rent increases tied to BC CPI"],
  },
  {
    name: "Alberta",
    href: "/canada/alberta",
    law: "Residential Tenancies Act (RTA)",
    body: "RTDRS (Residential Tenancy Dispute Resolution Service)",
    highlights: ["No province-wide rent control", "Security deposit capped at 1x monthly rent", "Fixed-term lease ends on its end date"],
  },
  {
    name: "Quebec",
    href: "/canada/quebec",
    law: "Civil Code of Quebec",
    body: "Tribunal administratif du logement (TAL)",
    highlights: ["Mandatory standard lease form (bail)", "July 1 moving day tradition", "Right to maintain occupancy at renewal"],
  },
  {
    name: "Manitoba",
    href: "/canada/manitoba",
    law: "Residential Tenancies Act",
    body: "Residential Tenancies Branch (RTB)",
    highlights: ["Annual rent increase guideline (3.0% for 2027)", "Security deposit capped at 0.5x monthly rent", "Dispute resolution through RTB"],
  },
  {
    name: "Nova Scotia",
    href: "/canada/nova-scotia",
    law: "Residential Tenancies Act",
    body: "Residential Tenancies Program",
    highlights: ["Rent increases capped annually", "Security deposit capped at 0.5x monthly rent", "Hearings handled by Director of Residential Tenancies"],
  },
  {
    name: "New Brunswick",
    href: "/canada/new-brunswick",
    law: "Residential Tenancies Act",
    body: "Tenant and Landlord Relations Office",
    highlights: ["3% annual rent increase cap (since Feb 2025)", "Security deposit capped at 1x monthly rent (one week for week-to-week leases)", "Deposits and rent-increase reviews handled by the Tenant and Landlord Relations Office; eviction applications to the Tenant and Landlord Relations Office"],
  },
  {
    name: "Saskatchewan",
    href: "/canada/saskatchewan",
    law: "Residential Tenancies Act",
    body: "Office of Residential Tenancies",
    highlights: ["No rent control", "Security deposit capped at 1x monthly rent", "Disputes via Office of Residential Tenancies"],
  },
  {
    name: "Prince Edward Island",
    href: "/canada/prince-edward-island",
    law: "Residential Tenancy Act",
    body: "Island Regulatory and Appeals Commission (IRAC)",
    highlights: ["Rent increase cap set by Director of Residential Tenancy", "Security deposit capped at 1 month's rent", "IRAC handles disputes"],
  },
  {
    name: "Newfoundland & Labrador",
    href: "/canada/newfoundland-and-labrador",
    law: "Residential Tenancies Act",
    body: "Department of Government Services",
    highlights: ["No rent control", "Security deposit capped at 75% of one month's rent", "Disputes via Residential Tenancies Section"],
  },
];

const keyFacts = [
  "Each Canadian province and territory has its own residential tenancy legislation — there is no single national tenancy law.",
  "Most provinces cap security deposits, though the limits vary significantly.",
  "Rent control rules differ: Ontario and BC have annual guideline increases; Alberta has none.",
  "Notice periods for ending a tenancy range from 28 days to 3 months depending on the province and reason.",
  "Every province has a tenancy dispute body; filing fees vary, and fee waivers are available in several provinces.",
  "Standard lease forms are mandatory in Ontario and Quebec; other provinces may use custom leases.",
];

const faqItems = [
  { q: "Does Canada have a national tenancy law?", a: "No. Residential tenancy law in Canada falls under provincial jurisdiction, so every province has its own legislation, deposit rules, notice periods, and dispute bodies. There is no single federal tenancy statute." },
  { q: "Can a lease clause override provincial tenant-protection law?", a: "No. A clause that conflicts with provincial legislation is automatically void and unenforceable, even if both parties signed the lease. The provincial Residential Tenancies Act (or equivalent) always takes precedence." },
  { q: "What is a security deposit and how much can a landlord charge in Canada?", a: "A security deposit is money held by the landlord to cover unpaid rent or damages. The maximum varies: Ontario only permits a last month's rent deposit (not a security deposit for damages), BC caps it at half a month's rent, and Alberta caps it at one month's rent. Quebec bans security deposits entirely." },
  { q: "How do I dispute a problem with my landlord in Canada?", a: "File an application with your province's tenancy tribunal — the Ontario LTB, BC Residential Tenancy Branch, Alberta RTDRS, or Quebec TAL. Filing fees vary by province, and several provinces offer fee waivers for low-income tenants." },
  { q: "Can I use LeasePlain to check a Canadian lease?", a: "Yes. Upload your PDF or paste your lease text and our AI will flag clauses that may violate your province's tenant-protection rules and explain them in plain English." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/canada",
};


export default function CanadaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Canada", href: "https://leaseplain.com/canada" },
      ]} />
    <div className="flex flex-col min-h-full">
      <Navbar />

      <main id="main-content">
        <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
              <Link href="/" className="hover:underline">Home</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/locations" className="hover:underline">Locations</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <span>Canada</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              Canadian Tenant Rights
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              Tenant Rights &amp; Lease Help in Canada
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              Canada has no single national tenancy law. Each province governs landlord-tenant
              relationships through its own legislation, courts, and dispute resolution bodies. Understanding
              which provincial law applies to your lease is the first step in protecting your rights as
              a renter.
            </p>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <ContextCta variant="lease-check" ctaId="canada_after_intro" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">How Canadian Tenancy Law Works</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Under the Canadian Constitution, property and civil rights fall under provincial
                  jurisdiction. This means every province has enacted its own Residential Tenancies Act
                  (or equivalent), with its own rules about deposits, rent increases, notice periods,
                  evictions, and dispute resolution. Quebec is the most distinct — residential leases are governed by the Civil
                  Code of Québec and the Act respecting the Administrative Housing Tribunal, with disputes heard
                  at the Tribunal administratif du logement (TAL).
                </p>
                <p className="text-slate-700 leading-relaxed">
                  The province where your rental unit is physically located determines which law applies,
                  regardless of where your landlord is based. A clause in your lease that violates
                  provincial law is generally unenforceable — even if both you and your landlord signed it.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Facts About Canadian Tenant Protections</h2>
                <ul className="flex flex-col gap-3">
                  {keyFacts.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">Browse by Province</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {provinces.map((p) => (
                    <Link
                      key={p.href}
                      href={p.href}
                      className="block bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                          {p.name}
                        </h3>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors mt-0.5" aria-hidden="true" />
                      </div>
                      <p className="text-xs text-blue-600 font-medium mb-2">{p.law}</p>
                      <p className="text-xs text-slate-500 mb-3">{p.body}</p>
                      <ul className="flex flex-col gap-1">
                        {p.highlights.map((h) => (
                          <li key={h} className="text-xs text-slate-600 flex items-start gap-1.5">
                            <span className="text-blue-400 flex-shrink-0 mt-0.5">•</span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    </Link>
                  ))}
                </div>
                <p className="mt-4 text-sm text-slate-500">
                  More provincial guides coming soon — Northwest Territories, Yukon, and Nunavut.
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <h3 className="font-semibold text-blue-900 mb-3">Lease Clauses vs. Provincial Law</h3>
                <p className="text-sm text-blue-800 leading-relaxed">
                  A lease clause cannot legally take away rights granted by provincial legislation. For
                  example, if an Ontario lease says a landlord can increase rent by any amount during a
                  tenancy, that clause is void — the rent increase guideline under the RTA still applies.
                  LeasePlain's AI analysis checks your lease against the specific rules of your province
                  and flags any clauses that attempt to override your legal rights.
                </p>
              </div>


              <div>
                              <div data-striking-links className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Rent Costs and Applications</h2>
                <p className="text-slate-700 leading-relaxed">
                  For how much rent is in Canada, see <Link href="/average-rent-by-city-canada" className="text-blue-600 hover:underline">average rent in Canada by city</Link>, including average rent for a one-bedroom. Before you apply, read <Link href="/blog/rental-application-what-landlords-can-ask-canada" className="text-blue-600 hover:underline">what landlords can ask on a rental application</Link>, and <Link href="/blog/cosigner-guarantor-lease-rights-canada" className="text-blue-600 hover:underline">rental guarantor and co-signer rights</Link>.
                </p>
              </div>

<ContextCta variant="lease-check" ctaId="canada_before_faq" className="mb-8" />
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Check your lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Upload your Canadian lease and our AI will flag clauses that may violate your provincial
                  tenant rights — for free.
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
                <h3 className="font-semibold text-slate-900 mb-3 text-sm">Popular Cities</h3>
                <ul className="flex flex-col gap-2">
                  {[
                    { label: "Toronto", href: "/canada/ontario/toronto" },
                    { label: "Ottawa", href: "/canada/ontario/ottawa" },
                    { label: "Vancouver", href: "/canada/british-columbia/vancouver" },
                    { label: "Calgary", href: "/canada/alberta/calgary" },
                    { label: "Edmonton", href: "/canada/alberta/edmonton" },
                    { label: "Montreal", href: "/canada/quebec/montreal" },
                    { label: "All Locations", href: "/locations" },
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
              <section className="max-w-4xl mx-auto px-4 pb-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <h2 className="text-base font-bold text-slate-900 mb-3">Popular Canada-Wide Guides & Quick Answers</h2>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <li><Link href="/blog/snow-removal-responsibility-canada" className="text-blue-600 hover:underline">Snow Removal Responsibility for Tenants & Landlords</Link></li>
              <li><Link href="/blog/holiday-guests-how-long-can-visitors-stay-canada" className="text-blue-600 hover:underline">Guest Rules: How Long Can Visitors Stay in Canada?</Link></li>
              <li><Link href="/answers/can-a-landlord-ask-for-my-sin-canada" className="text-blue-600 hover:underline">Can a Landlord Ask for Your SIN in Canada?</Link></li>
              <li><Link href="/answers/can-a-landlord-run-a-credit-check-without-permission-canada" className="text-blue-600 hover:underline">Can a Landlord Run a Credit Check Without Permission?</Link></li>
            </ul>
          </div>
        </section>
        <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="Canadian provincial and territorial residential tenancy law" />
        </div>
      </main>

      <Footer />
    </div>
    </>
  );
}
