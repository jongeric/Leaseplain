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
  title: "San Francisco Tenant Rights & Lease Review | Rent Board, Just Cause | LeasePlain",
  description: "Your rights as an SF renter: the San Francisco Rent Ordinance, the annual allowable rent increase (1.6% for 2026–27), just-cause eviction, no-fault relocation payments, and AB 1482 for newer units.",
  path: "/united-states/california/san-francisco",
});

const faqItems = [
  {
    q: "How much can my San Francisco rent go up in 2026?",
    a: "If your unit is under the SF Rent Ordinance (building first occupied before June 13, 1979), the allowable annual increase for March 1, 2026 through February 28, 2027 is 1.6%. A landlord may also pass through certain \"banked\" increases from years they did not raise the rent, but these must be itemized. Units under AB 1482 instead can rise up to 5% plus local CPI, capped at 10% total.",
  },
  {
    q: "What is a no-fault eviction and do I get relocation money?",
    a: "A no-fault eviction is one where you did nothing wrong — the owner or a relative wants to move in, the owner is withdrawing the building from the rental market under the Ellis Act, or the unit needs major capital work. San Francisco requires the landlord to give proper notice and to pay relocation assistance, in amounts the Rent Board updates each March 1. Seniors, people with disabilities, and households with children often qualify for higher payments.",
  },
  {
    q: "Does rent control apply to my condo or single-family home?",
    a: "Usually not the price cap. Under the state Costa-Hawkins Act, single-family homes and condominiums rented on or after January 1, 1996 are exempt from local rent-increase limits. However, California's AB 1482 cap may still apply, and San Francisco's just-cause eviction protections generally continue to apply even to Costa-Hawkins-exempt homes, so you still can't be evicted without a valid reason.",
  },
  {
    q: "How long does my landlord have to return my deposit?",
    a: "21 days after you move out, along with an itemized statement of any deductions, under California Civil Code 1950.5. The deposit is capped at one month's rent (AB 12, effective July 2024), and San Francisco additionally requires landlords to pay you annual interest on a deposit held more than a year. Deductions for normal wear and tear are not permitted.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/san-francisco",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/san-francisco",
};

const protections = [
                      "Rent-controlled units (pre-June 1979) may be raised only once a year by the Rent Board's allowable percentage — 1.6% for the 2026–27 year; unused increases can be \"banked\" but must be itemized.",
                      "Every eviction of a covered unit requires one of 16 just causes under the Rent Ordinance — non-payment, breach, nuisance, owner move-in, Ellis Act withdrawal, and so on.",
                      "No-fault evictions (owner/relative move-in, Ellis Act, demolition, capital improvement, substantial rehab) require advance notice and relocation payments that the Rent Board updates every March 1.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024); San Francisco also requires landlords to pay annual interest on deposits held over a year.",
                      "Deposits must be returned within 21 days of move-out with an itemized statement; deductions for ordinary wear and tear are not allowed.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Tenants have a right to add a roommate or replace a departing one in many cases, and the Rent Ordinance limits how much a landlord can raise rent when the last original tenant leaves.",
                      "The Rent Board accepts tenant petitions over illegal rent increases, failure to repair, and decreased housing services, and can order rent reductions or refunds.",
];

const redFlags = [
                      "An annual increase above the Rent Board's allowable percentage (1.6% for 2026–27) on a rent-controlled unit, with no banked-increase itemization.",
                      "A \"no-fault\" eviction notice (owner move-in, Ellis Act) that omits the required relocation payment or the correct notice period.",
                      "Lease language allowing eviction for no stated reason — every covered SF unit requires just cause, and such clauses are void.",
                      "A deposit above one month's rent, or a lease that lets the landlord keep deposit interest the city requires be paid to you.",
                      "Clauses banning any additional occupant or roommate outright, which can conflict with the Rent Ordinance's roommate rules.",
                      "A waiver of the implied warranty of habitability or of Rent Board petition rights — unenforceable under California and city law.",
];

const resources = [
  { name: "San Francisco Rent Board", desc: "Enforces the Rent Ordinance, sets the annual allowable increase and relocation amounts, and hears tenant petitions. Free counseling at sf.gov." },
  { name: "SF Tenants Union", desc: "Member-based tenant counseling and organizing; drop-in clinics on rent increases, evictions, and buyouts." },
  { name: "Housing Rights Committee of SF", desc: "Free tenant counseling and eviction-prevention help across the city, in multiple languages." },
  { name: "Eviction Defense Collaborative", desc: "Represents low-income SF tenants served with eviction papers and administers rental-assistance funds." },
  { name: "Bay Area Legal Aid", desc: "Free civil legal help for low-income tenants, including habitability and illegal-eviction cases." },
];

export default function SanFranciscoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "San Francisco", href: "https://leaseplain.com/united-states/california/san-francisco" },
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
                <span>San Francisco</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                San Francisco, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                San Francisco Tenant Rights: Rent Control, Just Cause &amp; Relocation
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                San Francisco has one of the oldest and strongest rent-control systems in the country. The Rent Ordinance limits annual increases on most older buildings, requires just cause for every eviction, and pays relocation money for no-fault moves — but which rules apply depends on when your building was built.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/san-francisco" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My SF Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "The <strong>SF Rent Ordinance</strong> caps increases on buildings first occupied before <strong>June 13, 1979</strong>.",
                  "The annual allowable increase for <strong>March 2026–Feb 2027 is 1.6%</strong> (set yearly at 60% of Bay Area CPI).",
                  "<strong>Just cause</strong> is required for every eviction of a covered unit — there are 16 allowed reasons.",
                  "<strong>No-fault evictions</strong> (owner move-in, Ellis, capital improvement) require <strong>relocation payments</strong> set yearly by the Rent Board.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%) and keep SF just-cause rules.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_san_francisco_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The SF Rent Ordinance &amp; AB 1482</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    San Francisco runs a two-tier system. The <strong>Rent Ordinance</strong>, enforced by the SF Rent Board, covers most units in buildings with a first certificate of occupancy before <strong>June 13, 1979</strong>. Those units get a strict annual cap — just <strong>1.6% for March 1, 2026 through February 28, 2027</strong> — plus just-cause eviction protection and relocation pay for no-fault moves.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Units not covered by local rent control — generally buildings newer than 1979, and post-1996 single-family homes and condos exempted by the state Costa-Hawkins Act — still fall under California's <strong>AB 1482</strong>, which caps increases at 5% plus local CPI (never above 10%) and requires just cause after 12 months. Even Costa-Hawkins-exempt homes keep San Francisco's just-cause eviction rules, so almost no SF tenant can be evicted without a legally recognized reason.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">San Francisco Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My SF Unit Rent-Controlled?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    The key date is the building's first certificate of occupancy. If it was issued <strong>before June 13, 1979</strong>, your unit is very likely under full rent control. Newer buildings, and single-family homes or condos rented after January 1, 1996, are usually exempt from the price cap under Costa-Hawkins — but AB 1482's statewide cap and San Francisco's just-cause rules still apply to most of them. The SF Rent Board (sf.gov) can confirm your unit's status and publishes the current allowable increase and relocation amounts.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">San Francisco Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for San Francisco Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="san-francisco" />


                <ContextCta variant="lease-check" ctaId="united_states_california_san_francisco_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your San Francisco lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local San Francisco rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in San Francisco?</h2>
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
