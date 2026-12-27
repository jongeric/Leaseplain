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
  title: "Inglewood Tenant Rights & Lease Review | Rent Control, Housing Protection Ordinance | LeasePlain",
  description: "Your rights as an Inglewood renter: the Housing Protection Ordinance's tiered rent cap (by building size), annual registration, just-cause eviction, deposits, and AB 1482 for newer units.",
  path: "/united-states/california/inglewood",
});

const faqItems = [
  {
    q: "How much can my Inglewood rent go up in 2026?",
    a: "It depends on your building's size. For buildings with 5 or more units, the cap is 3% or CPI, whichever is greater (about 3.7% in the current period). For buildings with 4 or fewer units, it is 5% plus CPI (about 8.7%). No increase may exceed 10%, and only one increase is allowed per 12 months. Because the CPI component is republished yearly, confirm the exact figure on the city's Allowable Rent Increases page.",
  },
  {
    q: "Why is the cap different for different buildings?",
    a: "Inglewood's Housing Protection Ordinance sets a lower cap for larger buildings (5 or more units) and a higher cap for smaller ones (4 or fewer units), on the theory that small owners face different cost pressures. Both tiers are subject to the overall 10% ceiling. Newer buildings and single-family homes follow AB 1482 instead.",
  },
  {
    q: "Does my landlord have to register my unit?",
    a: "For covered units, yes. Inglewood requires covered rental units to be registered with the city each year, generally by October 1. Registration is tied to the landlord's ability to operate the rental lawfully, so an unregistered unit is a red flag. The city's Housing Protection Department handles registration.",
  },
  {
    q: "Can I be evicted without a reason in Inglewood?",
    a: "Not from a covered unit after 12 months — the Housing Protection Ordinance requires just cause and lists the allowed grounds. Inglewood removed substantial remodel as a ground in 2021, so a remodel-based eviction is a red flag. No-fault evictions require proper notice and, where applicable, relocation assistance.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/inglewood",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/inglewood",
};

const protections = [
                      "Covered units in buildings of 5+ units may be raised only by 3% or CPI, whichever is greater (about 3.7% currently).",
                      "Covered units in buildings of 4 or fewer units may be raised by 5% plus CPI (about 8.7% currently).",
                      "No rent increase may exceed 10%, and only one increase is allowed per 12-month period.",
                      "Covered units must be registered with the city each year, generally by October 1.",
                      "Just cause is required to evict a covered tenant after 12 months; substantial remodel was removed as a ground in 2021.",
                      "No-fault evictions require proper notice and, where applicable, relocation assistance.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
];

const redFlags = [
                      "An increase above your building's cap — about 3.7% for 5+ units, about 8.7% for 4 or fewer — or above 10% in any case.",
                      "More than one rent increase in a 12-month period.",
                      "A rent increase on a covered unit the landlord has not registered with the city.",
                      "A \"substantial remodel\" eviction — no longer a valid just-cause ground in Inglewood since 2021.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "An eviction notice that states no just cause on a covered unit after 12 months.",
];

const resources = [
  { name: "City of Inglewood Housing Protection Department", desc: "Administers the Housing Protection Ordinance, publishes the allowable rent increases, and handles registration. Information at cityofinglewood.org." },
  { name: "Housing Rights Center", desc: "Free fair-housing and landlord-tenant counseling for Inglewood and LA-area tenants." },
  { name: "Legal Aid Foundation of Los Angeles (LAFLA)", desc: "Free legal help for low-income Inglewood-area tenants facing eviction and rent disputes." },
  { name: "Inglewood Housing Rights Workshops", desc: "City-hosted know-your-rights workshops on rent increases and eviction protections." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Los Angeles County." },
];

export default function InglewoodPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Inglewood", href: "https://leaseplain.com/united-states/california/inglewood" },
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
                <Link href="/united-states/california" className="hover:underline">California</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Inglewood</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Inglewood, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Inglewood Tenant Rights: Rent Control &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Inglewood's Housing Protection Ordinance caps rent increases on covered units, with a tiered formula that depends on building size, plus annual registration and just-cause eviction. Larger buildings have a lower cap than smaller ones.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/inglewood" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Inglewood Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Inglewood's <strong>Housing Protection Ordinance</strong> caps increases on covered units, with a cap that depends on building size.",
                  "Buildings with <strong>5 or more units</strong>: 3% or CPI, whichever is greater (about 3.7% in the current period).",
                  "Buildings with <strong>4 or fewer units</strong>: 5% plus CPI (about 8.7% in the current period).",
                  "<strong>No increase may exceed 10%</strong>, and only one increase is allowed per 12 months; covered units must be <strong>registered</strong> each year.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) while keeping just-cause protection.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_inglewood_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Housing Protection Ordinance &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Inglewood's <strong>Housing Protection Ordinance</strong> caps rent increases on covered units with a tiered formula that depends on building size. For buildings with <strong>5 or more units</strong>, the cap is <strong>3% or CPI, whichever is greater</strong> (about 3.7% in the current period). For buildings with <strong>4 or fewer units</strong>, it is <strong>5% plus CPI</strong> (about 8.7% in the current period). In either case, <strong>no increase may exceed 10%</strong>, and only one increase is allowed per 12-month period. Confirm the current figures on the city's Allowable Rent Increases page, since the CPI component changes.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Covered units must be <strong>registered with the city each year</strong> (generally by October 1), and <strong>just cause</strong> is required to evict after 12 months. Inglewood removed substantial remodel as a just-cause ground in 2021. Single-family homes, condos, and newer buildings fall instead under California's <strong>AB 1482</strong> (5% plus local CPI, capped at 10%), while Inglewood's just-cause rules still protect most tenants.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Inglewood Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">What's the Rent Cap for My Inglewood Building?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Inglewood's cap depends on your building's size. Buildings with 5 or more units are capped at 3% or CPI, whichever is greater (about 3.7% in the current period); buildings with 4 or fewer units are capped at 5% plus CPI (about 8.7%). Neither can exceed 10%. Because the CPI component is republished each year, check the city's Allowable Rent Increases page for the exact current figure before relying on a number. Single-family homes and newer buildings follow AB 1482 instead, but Inglewood's just-cause rules still apply to most of them.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Inglewood Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Inglewood Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="inglewood" />


                <ContextCta variant="lease-check" ctaId="united_states_california_inglewood_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Inglewood lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Inglewood rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "California Tenant Rights", href: "/united-states/california" },
                      { label: "Los Angeles Tenant Rights", href: "/united-states/california/los-angeles" },
                      { label: "Rent Control by State", href: "/united-states/rent-control-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Inglewood?</h2>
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
