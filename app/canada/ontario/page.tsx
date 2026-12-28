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
  title: "Renting in Ontario (2026–2027): Key Numbers & City Guides",
  description: "Ontario renting hub: 2026–2027 rent guidelines, LTB filing fees, calculators, and city guides for Toronto, Ottawa, Hamilton, and more.",
  path: "/canada/ontario",
  image: "/canada/ontario/opengraph-image.png",
});

const tenantProtections = [
  "A fixed-term lease expires on its end date without any notice required — the tenancy automatically converts to month-to-month if neither party acts. If a tenant on a month-to-month tenancy wishes to end the tenancy, they must give 60 days written notice (Form N9).",
  "Rent increases for rent-controlled units are limited to the provincial guideline — 2.1% for 2026 and 1.9% for 2027 (announced by the Ministry of Municipal Affairs and Housing).",
  "Landlords must use the standard Ontario lease form for most residential tenancies.",
  "Tenants can file applications with the Landlord and Tenant Board (LTB) — most tenant applications cost $53 (or $48 through the Tribunals Ontario Portal); fee waivers are available for low-income applicants.",
  "A landlord ending a tenancy for personal use must serve a valid Form N12 and pay one month's rent (or offer another acceptable unit), unless the landlord's own-use notice was given on or after September 21, 2026 with at least 120 days' notice. A purchaser's N12 always requires compensation.",
  "Above-guideline rent increases (AGI) require a formal LTB application by the landlord with documented evidence.",
  "Tenants have the right to sublet their unit — a landlord cannot unreasonably withhold consent.",
  "Security deposits (\"last month's rent\") are capped at one month's rent and must earn interest.",
];

const watchInLeases = [
  "\"Rent-to-income\" ratios or financial screening requirements that may conflict with the Human Rights Code.",
  "Clauses waiving the right to sublet or requiring the landlord's \"sole discretion\" on assignments.",
  "Early termination penalties above what is permitted under the RTA.",
  "Unauthorized fees — condo amenity fees, key fob fees, parking fees bundled into rent without disclosure.",
  "Clauses stating the landlord is not responsible for maintenance — these do not override the RTA duty to repair.",
];

const cities = [
  { name: "Toronto", href: "/canada/ontario/toronto", desc: "Canada's largest rental market, condo-heavy, AGI hearings common" },
  { name: "Ottawa", href: "/canada/ontario/ottawa", desc: "Government & student renters, competitive downtown core" },
  { name: "Mississauga", href: "/canada/ontario/mississauga", desc: "GTA suburb, growing condo inventory, Ontario RTA applies" },
  { name: "Hamilton", href: "/canada/ontario/hamilton", desc: "Fast-growing city, GTA spillover, strong tenant community" },
  { name: "Brampton", href: "/canada/ontario/brampton", desc: "Fast-growing GTA city, diverse rental market, Ontario RTA applies" },
  { name: "London", href: "/canada/ontario/london", desc: "University city, large student rental market, Western University area" },
  { name: "Kitchener", href: "/canada/ontario/kitchener", desc: "Tech hub, growing rental demand, Waterloo Region proximity" },
  { name: "Waterloo", href: "/canada/ontario/waterloo", desc: "University town, student-dominated rental market, Waterloo Region" },
  { name: "Kingston", href: "/canada/ontario/kingston", desc: "Queen's University city, strong student rental demand" },
  { name: "Oshawa", href: "/canada/ontario/oshawa", desc: "Durham Region city, commuter belt, affordable GTA alternative" },
];

const faqItems = [
  { q: "What is the Ontario Residential Tenancies Act?", a: "The Residential Tenancies Act (RTA) is Ontario's main landlord-tenant law. It governs rent increases, deposits, evictions, maintenance obligations, and dispute resolution through the Landlord and Tenant Board (LTB)." },
  { q: "How much can a landlord charge for a security deposit in Ontario?", a: "Ontario landlords may only collect a rent deposit equal to the last month's rent. They cannot charge a separate damage deposit. The deposit must earn interest at the annual rent-increase guideline rate." },
  { q: "What is Ontario's rent increase guideline?", a: "Each year the Ontario government sets a rent-increase guideline — the maximum a landlord can raise rent for most sitting tenants without LTB approval. Units first occupied after November 15, 2018 are exempt from rent control." },
  { q: "How do I file a complaint with the Ontario Landlord and Tenant Board?", a: "Applications are filed at ontario.ca/LTB or in person at an LTB office. Most tenant applications cost $53 (or $48 through the Tribunals Ontario Portal), and landlord eviction applications cost $201 (or $186 through the portal); fee waivers are available for low-income applicants. Common applications include T2 (rights interference), T6 (maintenance), and T3 (vital services)." },
  { q: "What notice must an Ontario landlord give to end a tenancy?", a: "The required notice depends on the reason: 60 days for landlord's own use, 60 days for purchaser's own use, or the prescribed notice for non-payment of rent (N4) plus the right to void the notice by paying by its termination date (at least 7 days after it is given, for N4s from September 21, 2026)." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/canada/ontario",
};

export default function OntarioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Canada", href: "https://leaseplain.com/canada" },
        { name: "Ontario", href: "https://leaseplain.com/canada/ontario" },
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
              <span>Ontario</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              Renting in Ontario
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              Renting in Ontario: Key Numbers, Calculators &amp; City Guides
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              Renting in Ontario at a glance: the annual rent increase guideline, LTB filing fees ($48 online / $53 paper, with fee waivers available), calculators, and city guides across the province. For a full walk-through of your statutory protections under the <em>Residential Tenancies Act</em>, read our{" "}
              <Link href="/tenant-rights/ontario" className="text-blue-600 hover:underline">Ontario tenant rights guide</Link>.
            </p>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <ContextCta variant="lease-check" province="ON" ctaId="canada_ontario_after_intro" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">The Residential Tenancies Act & the LTB</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  The <em>Residential Tenancies Act, 2006</em> governs almost all private residential
                  rental units in Ontario. It sets out the rights and obligations of both landlords and
                  tenants and establishes the <strong>Landlord and Tenant Board (LTB)</strong> as the
                  tribunal for resolving disputes. The LTB hears applications about rent, maintenance,
                  evictions, and a wide range of tenancy issues.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Tenants pay a filing fee of $53 (or $48 through the Tribunals Ontario Portal) for most applications, such as T2 and T6; fee waivers are available for low-income applicants. Landlord eviction applications cost $201 (or $186 through the portal). Applications can be
                  filed online through the Tribunals Ontario portal, and hearings are typically conducted
                  via videoconference. The LTB has authority to order rent abatements, repairs, and in
                  some cases dismiss eviction applications.
                </p>
              </div>

              <figure className="mb-8">
                <picture className="block">
                  <source type="image/webp" srcSet="/diagrams/renting-ontario-key-numbers.webp" />
                  <img
                  src="/diagrams/renting-ontario-key-numbers.png"
                  alt="Ontario renting key numbers: 2.1% is the 2026 rent increase guideline, 90 days written notice before a rent increase, deposits limited to last month's rent with no damage deposit allowed, and 24 hours written notice before landlord entry"
                  width={1200}
                  height={630}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-xl border border-slate-200"
                />
                </picture>
                <figcaption className="text-sm text-slate-500 mt-2">
                  Ontario's key rental numbers under the Residential Tenancies Act, 2006.
                </figcaption>
              </figure>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Tenant Protections Under the RTA</h2>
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
                <h3 className="font-semibold text-blue-900 mb-3">Form N12: Owner's Own Use</h3>
                <p className="text-sm text-blue-800 leading-relaxed">
                  If a landlord wants to move into your unit (or have a close family member move in),
                  they must serve you a Form N12 with at least 60 days notice and pay you one month's
                  rent as compensation (RTA s. 48.1), unless the landlord's own-use notice gives at least 120 days' notice (a rule in effect since September 21, 2026); a purchaser's N12 still requires compensation. If the landlord does not genuinely occupy the unit within a
                  reasonable time, you may have grounds for a bad-faith eviction claim at the LTB,
                  which can result in significant financial remedies.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">What to Watch for in Ontario Leases</h2>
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
                <h2 className="text-2xl font-bold text-slate-900 mb-5">Ontario Cities</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {cities.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      className="block bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                          {c.name}
                        </h3>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors mt-0.5" aria-hidden="true" />
                      </div>
                      <p className="text-sm text-slate-600">{c.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">Ontario Renter Guides</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { label: "2026 Rent Increase Guideline", href: "/blog/ontario-rent-increase-guideline-2026" },
                    { label: "How to Dispute a Rent Increase", href: "/blog/how-to-dispute-a-rent-increase-ontario" },
                    { label: "Post-2018 Rent Control Exemption", href: "/blog/post-2018-rent-control-exemption-ontario" },
                    { label: "Got an N4? Non-Payment Explained", href: "/blog/n4-non-payment-rent-ontario" },
                    { label: "N12: Landlord's Own Use Eviction", href: "/blog/n12-eviction-ontario" },
                    { label: "How to Break a Lease in Ontario", href: "/tenant-rights/breaking-a-lease" },
                    { label: "Last Month's Rent Deposit Rules", href: "/blog/last-months-rent-deposit-ontario" },
                    { label: "Landlord Harassment: How to Stop It", href: "/blog/landlord-harassment-ontario" },
                    { label: "Behind on Rent? Rent Banks & Help", href: "/blog/rent-bank-arrears-help-ontario" },
                    { label: "No Written Lease? Your Rights", href: "/blog/no-written-lease-tenant-rights-ontario" },
                    { label: "Every LTB Form Explained", href: "/ltb-forms" },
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
                              <div data-striking-links className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Ontario Questions Renters Search For</h2>
                <p className="text-slate-700 leading-relaxed mb-3">
                  If you need to leave early, start with <Link href="/tenant-rights/breaking-a-lease" className="text-blue-600 hover:underline">breaking a lease in Ontario</Link>, including whether you can back out of a lease after signing. If the owner is selling, see <Link href="/blog/landlord-selling-property-tenant-rights" className="text-blue-600 hover:underline">tenant rights when a landlord sells the property</Link>.
                </p>
                <p className="text-slate-700 leading-relaxed mb-3">
                  For a move-out letter, use the <Link href="/letters/notice-to-end-tenancy-letter" className="text-blue-600 hover:underline">60 day notice to landlord template</Link>. For deposit interest, use the <Link href="/tools/deposit-interest-calculator" className="text-blue-600 hover:underline">rent deposit interest calculator Ontario</Link>.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Also see <Link href="/blog/tenant-maintenance-duties-ontario" className="text-blue-600 hover:underline">tenant maintenance and cleaning responsibilities in Ontario</Link>, <Link href="/blog/illegal-basement-apartment-ontario" className="text-blue-600 hover:underline">illegal basement apartment rules in Ontario</Link>, <Link href="/blog/quiet-enjoyment-noise-complaints-canada" className="text-blue-600 hover:underline">quiet enjoyment and noise complaints</Link>, and <Link href="/blog/cosigner-guarantor-lease-rights-canada" className="text-blue-600 hover:underline">the difference between a co-signer and a guarantor</Link>.
                </p>
              </div>

<ContextCta variant="lawyer" ctaId="canada_ontario_lawyer_before_faq" className="mb-8" />
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Check your Ontario lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Our AI reviews your lease against the Ontario RTA and flags clauses that may limit
                  your rights or impose unenforceable obligations.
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
                    { label: "Ontario Tenant Rights Guide", href: "/tenant-rights/ontario" },
                    { label: "Toronto Lease Help", href: "/canada/ontario/toronto" },
                    { label: "Ottawa Lease Help", href: "/canada/ontario/ottawa" },
                    { label: "Canada Overview", href: "/canada" },
                    { label: "What is the Ontario rent increase guideline for 2027?", href: "/answers/what-is-the-rent-increase-guideline-for-2027-ontario" },
                    { label: "Why can my landlord raise my rent by any amount in Ontario?", href: "/answers/can-my-landlord-increase-rent-on-a-new-building-ontario" },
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
        <TenantHelpCities province="ON" />
        <ReviewedBy path="/canada/ontario" />
              <section className="max-w-4xl mx-auto px-4 pb-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <h2 className="text-base font-bold text-slate-900 mb-3">Related Ontario Guides & Quick Answers</h2>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <li><Link href="/blog/rooming-house-tenant-rights-ontario" className="text-blue-600 hover:underline">Rooming House Tenant Rights in Ontario</Link></li>
              <li><Link href="/blog/no-written-lease-tenant-rights-ontario" className="text-blue-600 hover:underline">Tenant Rights Without a Written Lease in Ontario</Link></li>
              <li><Link href="/answers/what-is-the-rent-increase-guideline-for-2027-ontario" className="text-blue-600 hover:underline">2027 Ontario Rent Increase Guideline</Link></li>
              <li><Link href="/answers/can-my-landlord-increase-rent-on-a-new-building-ontario" className="text-blue-600 hover:underline">Rent Increases on Post-2018 Buildings in Ontario</Link></li>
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
