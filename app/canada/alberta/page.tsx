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
  title: "Renting in Alberta: Key Numbers, Calculators & City Guides",
  description: "Alberta renting hub: no rent cap, 1-month deposit limit, 10-day return rule, RTDRS fees, calculators, and Calgary & Edmonton rental guides.",
  path: "/canada/alberta",
  image: "/canada/alberta/opengraph-image.png",
});

const albertaProtections = [
  "Security deposits are capped at one month's rent — this is the maximum regardless of lease length.",
  "Within 10 days of the tenant giving up possession, the landlord must return the deposit plus interest, or return the balance with a statement of account (or an estimate of deductions). Any final statement and money owing are due within 30 days after the tenancy ends.",
  "A fixed-term lease ends on its end date without notice from either side, unless you both agree to continue.",
  "To end a month-to-month tenancy, a landlord needs a reason the Act allows and at least 3 tenancy months' written notice (one year for major renovations or a condo conversion); week-to-week tenancies need one week's notice.",
  "Alberta has no province-wide rent control — landlords can raise rent by any amount, but not until at least 365 days have passed since the last increase or the start of the tenancy, and not during a fixed term. For a periodic tenancy, the landlord must give written notice: 3 full tenancy months for month-to-month, 12 full tenancy weeks for week-to-week, or 90 days for any other periodic tenancy.",
  "Tenants can apply to the Residential Tenancy Dispute Resolution Service (RTDRS) for most tenancy disputes.",
  "Landlords cannot enter a unit without proper notice — at least 24 hours for most purposes.",
  "Tenants can't withhold rent over repairs. If a landlord fails to maintain the unit, your options include reporting it to public health and applying to the RTDRS or court.",
];

const albertaLeaseIssues = [
  "Security deposits above one month's rent — any amount above the statutory cap is not legally collectible.",
  "Rent increase clauses in the lease purporting to allow increases more than once every 365 days, during a fixed term, or without the required written notice for a periodic tenancy.",
  "Early termination penalties above what is recoverable at common law — Alberta does not cap these by statute, but courts apply mitigation principles.",
  "Clauses requiring tenants to pay for routine maintenance or repairs that are a landlord's statutory obligation.",
  "Lease provisions waiving the RTDRS dispute process or requiring disputes to be resolved only in court — these cannot override a tenant's statutory right to RTDRS.",
];

const cities = [
  { name: "Calgary", href: "/canada/alberta/calgary", desc: "Oil-economy cycles, historically high vacancy, no rent control" },
  { name: "Edmonton", href: "/canada/alberta/edmonton", desc: "Government hub, university market, affordable relative to other metros" },
];

const faqItems = [
                  { q: "Does Alberta have rent control?", a: "No. Alberta has no province-wide rent control. Landlords can increase rent by any amount, but not until at least 365 days have passed since the last increase or the start of the tenancy, and not during a fixed term. For a periodic tenancy, the landlord must give written notice: 3 full tenancy months for month-to-month, 12 full tenancy weeks for week-to-week, or 90 days for any other periodic tenancy." },
                  { q: "What is the security deposit limit in Alberta?", a: "Alberta landlords can charge a maximum security deposit equal to one month's rent. They cannot charge a separate damage deposit, pet deposit beyond that cap, or additional security fees." },
                  { q: "How do I dispute a landlord-tenant issue in Alberta?", a: "You can apply to the Residential Tenancy Dispute Resolution Service (RTDRS) for a fast, affordable hearing, or file a claim in the Alberta Court of Justice. The RTDRS is available throughout Alberta and often faster than court." },
                  { q: "What notice does an Alberta landlord need to end a tenancy?", a: "For a month-to-month tenancy, landlords can only end it for a reason the Act allows, such as the landlord or a relative moving in, and must give at least 3 tenancy months' written notice (one year for major renovations or a condo conversion). A fixed-term lease ends on its end date without notice from either side, unless you both agree to continue." },
                  { q: "Are Alberta lease clauses restricting pets enforceable?", a: "Yes. Unlike some provinces, Alberta allows landlords to prohibit pets in a lease. However, no-pet clauses do not override human rights protections for service animals and emotional support animals." }
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/canada/alberta",
};

export default function AlbertaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Canada", href: "https://leaseplain.com/canada" },
        { name: "Alberta", href: "https://leaseplain.com/canada/alberta" },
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
              <span>Alberta</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              Renting in Alberta
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              Renting in Alberta: Key Numbers, Calculators &amp; City Guides
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              Renting in Alberta at a glance: no province-wide rent cap, a 1-month security deposit
              limit with a 10-day return rule, RTDRS filing details, calculators, and city guides for
              Calgary and Edmonton. For a full statutory walk-through of the <em>Residential Tenancies Act</em>,
              read our{" "}
              <Link href="/tenant-rights/alberta" className="text-blue-600 hover:underline">Alberta tenant rights guide</Link>.
            </p>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <ContextCta variant="lease-check" province="AB" ctaId="canada_alberta_after_intro" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">The Alberta RTA & the RTDRS</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Alberta&apos;s <em>Residential Tenancies Act</em> (RTA) establishes the rights and
                  obligations of landlords and tenants across the province. It covers security
                  deposits, entry rights, notice periods, assignment and subletting, and eviction
                  procedures. The <strong>Residential Tenancy Dispute Resolution Service (RTDRS)</strong>
                  handles most landlord-tenant disputes outside of court — it is faster and less
                  expensive than civil litigation.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Unlike Ontario&apos;s LTB or BC&apos;s RTB, Alberta&apos;s RTDRS operates more like an arbitration
                  service: hearings are scheduled by telephone, although a party can ask for an
                  in-person hearing at the Edmonton or Calgary RTDRS office if the other party
                  consents and the Tenancy Dispute Officer agrees. Either party can
                  apply. RTDRS orders are legally binding and enforceable as court judgments.
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                <h3 className="font-semibold text-amber-900 mb-3">No Rent Control in Alberta</h3>
                <p className="text-sm text-amber-800 leading-relaxed">
                  Alberta has no province-wide rent control. A landlord can raise your rent by any
                  amount — but not until at least <strong>365 days</strong> have passed since the
                  last increase or the start of the tenancy, and not during a fixed term. For a
                  periodic tenancy, the landlord must give you written notice before the increase
                  takes effect: <strong>3 full tenancy months</strong> for month-to-month,{" "}
                  <strong>12 full tenancy weeks</strong> for week-to-week, or <strong>90 days</strong>{" "}
                  for any other periodic tenancy. If your landlord tries to raise rent sooner, during
                  a fixed term, or with shorter notice, the increase is not valid. You do not have to
                  pay it.
                </p>
              </div>

              <figure className="mb-8">
                <picture className="block">
                  <source type="image/webp" srcSet="/diagrams/renting-alberta-key-numbers.webp" />
                  <img
                  src="/diagrams/renting-alberta-key-numbers.png"
                  alt="Alberta renting key numbers: no rent increase cap but increases only once every 365 days and not during a fixed term, 3 months written notice for a month-to-month rent increase (12 weeks weekly, 90 days other periodic), security deposits capped at one month's rent, and the deposit or balance returned with a statement or estimate of deductions within 10 days, with any final statement within 30 days"
                  width={1200}
                  height={630}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-xl border border-slate-200"
                />
                </picture>
                <figcaption className="text-sm text-slate-500 mt-2">
                  Alberta&apos;s key rental numbers under the Residential Tenancies Act.
                </figcaption>
              </figure>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Tenant Protections in Alberta</h2>
                <ul className="flex flex-col gap-3">
                  {albertaProtections.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">What to Watch for in Alberta Leases</h2>
                <ul className="flex flex-col gap-3">
                  {albertaLeaseIssues.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                      <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span className="text-slate-700">{i}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">Alberta Cities</h2>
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
                <p className="mt-4 text-sm text-slate-500">More Alberta cities coming soon — Red Deer, Lethbridge, Fort McMurray, and others.</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">Alberta Renter Guides</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { label: "Alberta Rent Increase Rules", href: "/blog/alberta-rent-increase-rules" },
                    { label: "Alberta Security Deposit Rules", href: "/blog/alberta-security-deposit-rules" },
                    { label: "How Much Notice to End a Tenancy in Alberta", href: "/blog/alberta-notice-to-end-tenancy" },
                    { label: "The Alberta Eviction Process", href: "/blog/alberta-eviction-process" },
                    { label: "Breaking a Lease in Alberta", href: "/blog/alberta-breaking-a-lease" },
                    { label: "Landlord Repairs & Maintenance in Alberta", href: "/blog/alberta-landlord-repairs-maintenance" },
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
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Alberta Notice and Lease Questions</h2>
                <p className="text-slate-700 leading-relaxed mb-3">
                  For a <Link href="/blog/alberta-notice-to-end-tenancy" className="text-blue-600 hover:underline">notice to vacate in Alberta</Link>, see how much notice a landlord has to give a tenant to move out, and how much notice a tenant must give.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  If you need to leave before the term ends, read <Link href="/blog/alberta-breaking-a-lease" className="text-blue-600 hover:underline">the penalty for breaking a lease in Alberta</Link>. If the property is being sold, see <Link href="/blog/landlord-selling-property-tenant-rights" className="text-blue-600 hover:underline">tenant rights when a landlord sells property in Alberta</Link>.
                </p>
              </div>

<ContextCta variant="lawyer" ctaId="canada_alberta_lawyer_before_faq" className="mb-8" />
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Check your Alberta lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Upload your Alberta lease and our AI will flag illegal deposit amounts, improper
                  notice clauses, and other issues under the provincial RTA.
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
                    { label: "Calgary Lease Help", href: "/canada/alberta/calgary" },
                    { label: "Edmonton Lease Help", href: "/canada/alberta/edmonton" },
                    { label: "Alberta Tenant Rights Guide", href: "/tenant-rights/alberta" },
                    { label: "Canada Overview", href: "/canada" },
                    { label: "Is there rent control in Alberta?", href: "/answers/is-there-rent-control-in-alberta" },
                    { label: "How much notice for a rent increase in Alberta?", href: "/answers/how-much-notice-for-a-rent-increase-in-alberta" },
                    { label: "How much deposit can a landlord charge in Alberta?", href: "/answers/how-much-deposit-can-a-landlord-charge-in-alberta" },
                    { label: "When do I get my deposit back in Alberta?", href: "/answers/when-do-i-get-my-deposit-back-in-alberta" },
                    { label: "Can my landlord enter without notice in Alberta?", href: "/answers/can-my-landlord-enter-without-notice-alberta" },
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
        <TenantHelpCities province="AB" />
              <section className="max-w-4xl mx-auto px-4 pb-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <h2 className="text-base font-bold text-slate-900 mb-3">Related Alberta Quick Answers</h2>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <li><Link href="/answers/how-much-notice-for-a-rent-increase-in-alberta" className="text-blue-600 hover:underline">How Much Notice for a Rent Increase in Alberta?</Link></li>
              <li><Link href="/answers/how-much-deposit-can-a-landlord-charge-in-alberta" className="text-blue-600 hover:underline">Alberta Security Deposit Limit</Link></li>
              <li><Link href="/blog/alberta-notice-to-end-tenancy" className="text-blue-600 hover:underline">Alberta Notice to End Tenancy Rules</Link></li>
              <li><Link href="/tenant-rights/alberta" className="text-blue-600 hover:underline">Full Alberta Residential Tenancies Act Guide</Link></li>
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
