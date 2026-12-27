import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Globe, ChevronRight, Upload, CheckCircle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import ReviewedByline from "@/components/ReviewedByline";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import KeyTakeaways from "@/components/KeyTakeaways";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";
import { UsStateQuickLinks } from "@/components/UsQuickLinks";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "California Tenant Rights 2026: Rent Caps, Deposits & Eviction | LeasePlain",
  description: "Learn about California tenant rights under AB 1482, statewide rent cap, just cause eviction, and the Anti-Price Gouging Law. Plus deposit limits, eviction rules, and a Los Angeles guide.",
  path: "/united-states/california",
});

const californiaProtections = [
  "AB 1482 (Tenant Protection Act of 2019) caps annual rent increases at 5% plus local CPI, with a maximum of 10%, for most covered tenancies.",
  "AB 1482 also requires \"just cause\" for evictions of tenants who have lived in a unit for 12 months or more.",
  "As of July 1, 2024, AB 12 caps security deposits at 1 month's rent for all units (furnished and unfurnished), with a limited exception for qualifying small landlords (natural persons owning ≤2 properties/≤4 units) who may charge up to 2 months.",
  "Landlords must return security deposits within 21 days of tenancy end with an itemized statement.",
  "The Anti-Price Gouging Law (Penal Code § 396) prohibits rent increases above 10% in declared state of emergency areas.",
  "Local rent control ordinances (e.g., Los Angeles RSO, San Francisco Rent Ordinance) may provide additional protections beyond AB 1482.",
  "Landlords must maintain rental units in habitable condition — tenants have the right to \"repair and deduct\" for serious habitability issues.",
];

const cities = [
  { name: "Los Angeles", href: "/united-states/california/los-angeles", desc: "LA Rent Stabilization Ordinance, LAHD enforcement, and rent stabilization for most buildings with a certificate of occupancy before October 1978." },
  { name: "San Francisco", href: "/united-states/california/san-francisco", desc: "SF Rent Ordinance rent control and just cause for most older buildings, administered by the SF Rent Board." },
  { name: "San Diego", href: "/united-states/california/san-diego", desc: "Tenant Protection Ordinance: just cause from day one and relocation pay for no-fault moves, on top of AB 1482." },
  { name: "San Jose", href: "/united-states/california/san-jose", desc: "Apartment Rent Ordinance 5% cap on older apartments plus the Tenant Protection Ordinance's just-cause rules." },
  { name: "Oakland", href: "/united-states/california/oakland", desc: "Rent Adjustment Program: increases limited to the annual CPI adjustment, with just cause and relocation payments." },
  { name: "Sacramento", href: "/united-states/california/sacramento", desc: "Tenant Protection and Relief Act caps increases and requires just cause; newer units may fall under AB 1482 instead." },
  { name: "Fresno", href: "/united-states/california/fresno", desc: "No local rent cap, so AB 1482 applies; the city's Eviction Protection Program can appoint a free attorney." },
  { name: "Long Beach", href: "/united-states/california/long-beach", desc: "No local rent cap, but a city just-cause ordinance adds relocation payments for no-fault moves." },
  { name: "Bakersfield", href: "/united-states/california/bakersfield", desc: "No local rent ordinance; statewide AB 1482, the one-month deposit cap, and Kern County legal aid." },
  { name: "Anaheim", href: "/united-states/california/anaheim", desc: "No local rent ordinance; AB 1482 rent cap and just cause, with Orange County legal aid." },
  { name: "Riverside", href: "/united-states/california/riverside", desc: "No local rent ordinance; AB 1482 and statewide deposit rules, with Inland Empire legal aid." },
  { name: "Santa Ana", href: "/united-states/california/santa-ana", desc: "Rent Stabilization and Just Cause Eviction Ordinance: lower of 3% or 80% of CPI, plus a rental registry." },
  { name: "Glendale", href: "/united-states/california/glendale", desc: "No local rent cap, but the Rental Rights Program adds just cause, a right to lease, and relocation when an increase tops 7%." },
  { name: "Pasadena", href: "/united-states/california/pasadena", desc: "Voter-approved Measure H: rent control, a registry, and just cause run by an elected Rental Housing Board." },
  { name: "Berkeley", href: "/united-states/california/berkeley", desc: "Elected Rent Stabilization Board, annual general adjustments, just cause, registration, and deposit interest." },
  { name: "Santa Monica", href: "/united-states/california/santa-monica", desc: "Rent Control Charter Amendment: Maximum Allowable Rent, capped yearly increases, and registration." },
  { name: "West Hollywood", href: "/united-states/california/west-hollywood", desc: "Rent Stabilization Ordinance run by the Rent Stabilization Commission, with registration and relocation protections." },
  { name: "Inglewood", href: "/united-states/california/inglewood", desc: "Housing Protection Ordinance: tiered rent caps by building size, annual registration, and just cause." },
  { name: "Culver City", href: "/united-states/california/culver-city", desc: "Permanent Rent Stabilization Ordinance with a CPI formula (2% floor, 5% ceiling), its own registry, and relocation rules." },
  { name: "Beverly Hills", href: "/united-states/california/beverly-hills", desc: "Rent Stabilization Ordinance Chapters 5 and 6, each with its own cap, and one increase per year." },
  { name: "Baldwin Park", href: "/united-states/california/baldwin-park", desc: "Rent Stabilization Ordinance: lower of 5% or CPI, with just cause and relocation decided by a hearing officer." },
  { name: "Bell Gardens", href: "/united-states/california/bell-gardens", desc: "Rent Stabilization Ordinance: lower of 50% of CPI or 4%, with registration and just-cause eviction." },
  { name: "Alameda", href: "/united-states/california/alameda", desc: "Rent ordinance with a yearly Annual General Adjustment tied to CPI (1% to 5% band) and just cause for every eviction." },
  { name: "Hayward", href: "/united-states/california/hayward", desc: "Residential Rent Stabilization Ordinance: flat 5% yearly cap, with banking never above 10% in a year, and just cause." },
  { name: "Richmond", href: "/united-states/california/richmond", desc: "Fair Rent, Just Cause for Eviction ordinance run by an elected Rent Board." },
  { name: "Concord", href: "/united-states/california/concord", desc: "Residential Tenant Protection Program: flat 5% yearly cap, just cause, no-fault relocation, and a rent registry." },
  { name: "Antioch", href: "/united-states/california/antioch", desc: "Rent Stabilization Ordinance: lower of 3% or 60% of CPI, with just-cause eviction protection." },
  { name: "Mountain View", href: "/united-states/california/mountain-view", desc: "Voter-approved CSFRA rent control run by the Rental Housing Committee, with registration and just cause." },
  { name: "East Palo Alto", href: "/united-states/california/east-palo-alto", desc: "Elected Rent Stabilization Board, a low yearly adjustment with a 10% ceiling, and just cause." },
  { name: "San Rafael", href: "/united-states/california/san-rafael", desc: "No local rent cap, but city just-cause protection and Marin County mediation for increases above 5%." },
];

const faqItems = [
                  { q: "Does California have statewide rent control?", a: "Yes. AB 1482 (California Tenant Protection Act, 2019) caps annual rent increases at 5% plus local CPI (max 10%) for most multi-family buildings 15 years or older. Stricter local rent control applies in cities like Los Angeles, San Francisco, and Oakland." },
                  { q: "What is the security deposit limit in California?", a: "As of July 1, 2024, AB 12 caps security deposits at 1 month's rent for all units (furnished and unfurnished), with a limited exception for qualifying small landlords (up to 2 months). Landlords must return the deposit (with itemized deductions) within 21 days of the tenant vacating." },
                  { q: "What does 'just cause' eviction mean in California?", a: "Under AB 1482, landlords covered by California's tenant protection law can only evict tenants for specific reasons (just cause) — such as non-payment, criminal activity, or owner move-in. After 12 months of tenancy, no-fault evictions require relocation assistance." },
                  { q: "What is California's habitability standard?", a: "California requires landlords to maintain rental units in habitable condition — including adequate heat, plumbing, weatherproofing, pest control, and structural safety. Tenants can repair and deduct (up to one month's rent) or withhold rent for serious habitability failures." },
                  { q: "Do California tenants have the right to sublet?", a: "California tenants generally have the right to assign or sublet with the landlord's consent, which cannot be unreasonably withheld. A lease that prohibits all subletting may be enforceable, but blanket bans can be challenged if the landlord is being unreasonable." }
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california",
};

export default function CaliforniaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "United States", href: "https://leaseplain.com/united-states" },
        { name: "California", href: "https://leaseplain.com/united-states/california" },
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
              <span>California</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              Plain-English State Guide
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              California Tenant Rights 2026: Rent Caps, Deposits &amp; Eviction
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              California enacted landmark statewide tenant protections in 2019 with AB 1482, capping
              rent increases and requiring just cause for most evictions. Here&apos;s a plain-English guide
              to current California tenant rights.
            </p>
            <UsStateQuickLinks cities={[
              { label: "Los Angeles tenant rights", href: "/united-states/california/los-angeles" },
              { label: "San Francisco tenant rights", href: "/united-states/california/san-francisco" },
              { label: "San Diego tenant rights", href: "/united-states/california/san-diego" },
              { label: "Oakland tenant rights", href: "/united-states/california/oakland" },
              { label: "San Jose tenant rights", href: "/united-states/california/san-jose" },
              { label: "Sacramento tenant rights", href: "/united-states/california/sacramento" },
              { label: "Berkeley tenant rights", href: "/united-states/california/berkeley" },
              { label: "Santa Monica tenant rights", href: "/united-states/california/santa-monica" },
              { label: "Long Beach tenant rights", href: "/united-states/california/long-beach" },
              { label: "Fresno tenant rights", href: "/united-states/california/fresno" },
              { label: "Mountain View tenant rights", href: "/united-states/california/mountain-view" },
              { label: "Richmond tenant rights", href: "/united-states/california/richmond" },
              { label: "Hayward tenant rights", href: "/united-states/california/hayward" },
              { label: "Pasadena tenant rights", href: "/united-states/california/pasadena" },
              { label: "Inglewood tenant rights", href: "/united-states/california/inglewood" },
              { label: "West Hollywood tenant rights", href: "/united-states/california/west-hollywood" },
              { label: "Santa Ana tenant rights", href: "/united-states/california/santa-ana" },
              { label: "East Palo Alto tenant rights", href: "/united-states/california/east-palo-alto" },
              { label: "Culver City tenant rights", href: "/united-states/california/culver-city" },
              { label: "Beverly Hills tenant rights", href: "/united-states/california/beverly-hills" },
              { label: "Concord tenant rights", href: "/united-states/california/concord" },
              { label: "Alameda tenant rights", href: "/united-states/california/alameda" },
              { label: "Antioch tenant rights", href: "/united-states/california/antioch" },
              { label: "Glendale tenant rights", href: "/united-states/california/glendale" },
              { label: "San Rafael tenant rights", href: "/united-states/california/san-rafael" },
              { label: "Baldwin Park tenant rights", href: "/united-states/california/baldwin-park" },
              { label: "Bell Gardens tenant rights", href: "/united-states/california/bell-gardens" },
              { label: "Bakersfield tenant rights", href: "/united-states/california/bakersfield" },
              { label: "Anaheim tenant rights", href: "/united-states/california/anaheim" },
              { label: "Riverside tenant rights", href: "/united-states/california/riverside" },
            ]} />
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <KeyTakeaways items={[
                "<strong>Statewide rent control</strong> (AB 1482): annual increases capped at 5% + local CPI (max 10%) for most buildings 15+ years old.",
                "Security deposits are capped at <strong>one month's rent</strong> (AB 12, 2024), returned within <strong>21 days</strong>.",
                "<strong>Just cause</strong> is required to evict under AB 1482; no-fault evictions after 12 months need relocation assistance.",
                "Strong <strong>habitability</strong> standard — repair-and-deduct (up to one month's rent) for serious failures.",
                "Tenants can generally <strong>sublet with consent</strong> that can't be unreasonably withheld.",
              ]} />
              <ContextCta variant="lease-check" ctaId="united_states_california_after_takeaways" />
              <ReviewedByline updated="October 2026" jurisdiction="California Civil Code & AB 1482" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">California Tenancy Law Overview</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  California's tenancy law landscape is a patchwork of state law and local ordinances.
                  The state's baseline is set by the Civil Code, the Code of Civil Procedure (for
                  evictions), and the landmark <em>Tenant Protection Act of 2019 (AB 1482)</em>.
                  On top of state law, many California cities have enacted their own stronger
                  protections — particularly rent stabilization and just-cause eviction rules.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  AB 1482 does not apply to all rentals. Key exemptions include: single-family homes
                  and condos (unless owned by a corporation or REIT), buildings constructed within
                  the last 15 years (on a rolling basis), and owner-occupied duplexes. If your
                  unit is exempt from AB 1482, you may still be covered by a local ordinance.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Key California Tenant Protections</h2>
                <ul className="flex flex-col gap-3">
                  {californiaProtections.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <h3 className="font-semibold text-blue-900 mb-3">AB 1482: Just Cause Eviction</h3>
                <p className="text-sm text-blue-800 leading-relaxed">
                  Under AB 1482, California landlords cannot evict tenants who have lived in a covered
                  unit for 12 months or longer without "just cause." Just cause includes both
                  "at-fault" reasons (non-payment of rent, criminal activity, lease violations) and
                  "no-fault" reasons (owner move-in, substantial remodel, withdrawal of unit from
                  rental market). For no-fault evictions, the landlord must pay the tenant one
                  month's rent as relocation assistance. These protections represent a major
                  departure from California's historically landlord-friendly eviction framework.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">California Cities</h2>
                  <p data-city-guides-intro className="text-slate-700 leading-relaxed mb-5">Local rules vary widely across California. Some cities have their own rent control or just-cause ordinances that go beyond AB 1482, while others rely on statewide law. Open the guide for your city:</p>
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

              <ContextCta variant="lease-check" ctaId="united_states_california_before_faq" />
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Upload your California lease for a free plain-English review of its key terms and red flags.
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
                    { label: "Los Angeles Lease Help", href: "/united-states/california/los-angeles" },
                    { label: "United States Overview", href: "/united-states" },
                      { label: "How much can my landlord raise rent in California?", href: "/answers/how-much-can-my-landlord-raise-rent-in-california" },
                      { label: "What is the security deposit limit in California?", href: "/answers/what-is-the-security-deposit-limit-in-california" },
                      { label: "Can my landlord enter without notice in California?", href: "/answers/can-my-landlord-enter-without-notice-in-california" },
                      { label: "How much notice to evict in California?", href: "/answers/how-much-notice-to-evict-in-california" },
                    { label: "New York Tenant Rights", href: "/united-states/new-york" },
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
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800">
                <strong>General information, not legal advice.</strong> Confirm with the California Civil Code, AB 1482, or a California attorney.
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
    </>
  );
}
