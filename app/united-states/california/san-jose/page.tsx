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
  title: "San Jose Tenant Rights & Lease Review | Apartment Rent Ordinance, TPO | LeasePlain",
  description: "Your rights as a San Jose renter: the Apartment Rent Ordinance (ARO) 5% cap, the Tenant Protection Ordinance (TPO) just-cause rules, the rent registry, and AB 1482 for newer units.",
  path: "/united-states/california/san-jose",
});

const faqItems = [
  {
    q: "How much can my San Jose rent go up?",
    a: "If your apartment is covered by the Apartment Rent Ordinance (a building of three or more units first built before September 7, 1979), the landlord may raise the rent by no more than 5% once in any 12-month period. That 5% cap is fixed in the ordinance and does not change with inflation. Apartments outside the ARO may fall under California's AB 1482, which caps increases at 5% plus regional CPI, up to 10% total.",
  },
  {
    q: "Does my landlord need a reason to end my tenancy?",
    a: "For units covered by the Tenant Protection Ordinance, yes. The TPO requires the landlord to state one of the enumerated just causes — such as non-payment, breach, owner move-in, or substantial rehabilitation. The TPO covers more buildings than the ARO, including many newer apartments of three or more units, so even tenants without a rent cap often still have just-cause protection.",
  },
  {
    q: "What is the San Jose rent registry?",
    a: "San Jose requires landlords of ARO-covered apartments to register their units and report rents to the City's Rent Stabilization Program. Registration supports enforcement of the rent cap, and a landlord who has not properly registered a unit can face limits on raising its rent. Tenants can check a unit's status with the program.",
  },
  {
    q: "How long does my landlord have to return my deposit?",
    a: "21 days after you move out, with an itemized statement of any deductions, under California Civil Code 1950.5. The deposit is capped at one month's rent (AB 12, effective July 2024), and deductions for normal wear and tear are not allowed. These statewide rules apply on top of San Jose's ARO and TPO protections.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/san-jose",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/san-jose",
};

const protections = [
                      "ARO-covered apartments (3+ units, built before September 7, 1979) may be raised by no more than 5% once in any 12-month period — a fixed cap that does not rise with inflation.",
                      "The Tenant Protection Ordinance requires one of the enumerated just causes to end a tenancy, covering a broader set of units than the ARO.",
                      "San Jose maintains a rent registry for covered apartments; landlords must register and report rents, and an unregistered unit can face limits on raising rent.",
                      "No-fault terminations under the TPO (owner move-in, substantial rehabilitation, removal from the market) require proper notice and, in many cases, relocation assistance.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Tenants can petition the City's Rent Stabilization Program over unlawful increases, failure to register, and reductions in housing services.",
                      "Retaliation against tenants who assert ARO or TPO rights is prohibited.",
];

const redFlags = [
                      "An increase above 5% in a 12-month period on an ARO-covered apartment.",
                      "More than one rent increase within a single 12-month period.",
                      "A termination notice that states no reason on a unit covered by the Tenant Protection Ordinance.",
                      "A rent increase on an apartment the landlord has failed to register in the City's rent registry.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A lease clause purporting to waive ARO or TPO protections, which is unenforceable.",
];

const resources = [
  { name: "San Jose Rent Stabilization Program", desc: "Administers the ARO and TPO, runs the rent registry, and handles tenant petitions and complaints. Information at sanjoseca.gov." },
  { name: "Law Foundation of Silicon Valley", desc: "Free legal help for low-income Santa Clara County tenants facing eviction, habitability, and rent problems." },
  { name: "Sacred Heart Community Service", desc: "Tenant counseling, rental assistance, and advocacy for San Jose renters." },
  { name: "Santa Clara County Tenant Hotline", desc: "Free advice line (run with community partners) on rent increases, evictions, and local ordinance rights." },
  { name: "Bay Area Legal Aid", desc: "Free civil legal services for low-income tenants across Santa Clara County." },
];

export default function SanJosePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "San Jose", href: "https://leaseplain.com/united-states/california/san-jose" },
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
                <span>San Jose</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                San Jose, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                San Jose Tenant Rights: the ARO, the TPO &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                San Jose protects renters through two local laws: the Apartment Rent Ordinance caps increases on older apartments at 5% a year, and the Tenant Protection Ordinance requires a just cause to end a tenancy. Together they cover far more renters than state law alone.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/san-jose" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My San Jose Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "The <strong>Apartment Rent Ordinance (ARO)</strong> caps increases at <strong>5% once every 12 months</strong> for apartments of 3+ units built before <strong>September 7, 1979</strong>.",
                  "The ARO's 5% cap is <strong>fixed in the ordinance</strong>, not tied to inflation, so it does not change year to year.",
                  "The <strong>Tenant Protection Ordinance (TPO)</strong> requires one of the enumerated <strong>just causes</strong> to end a tenancy.",
                  "The TPO reaches <strong>more units than the ARO</strong>, including many newer buildings of three or more units.",
                  "Newer units not covered locally follow California's <strong>AB 1482</strong> (5% + CPI, capped at 10%).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_san_jose_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Apartment Rent Ordinance &amp; the Tenant Protection Ordinance</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    San Jose's <strong>Apartment Rent Ordinance (ARO)</strong> limits rent increases to <strong>5% once every 12 months</strong> for apartments in buildings of three or more units first built before <strong>September 7, 1979</strong>. Unlike most California rent caps, the 5% figure is set directly in the ordinance rather than tied to CPI, so it stays the same from year to year. The City also maintains an annual rent registry for covered units.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    A separate law, the <strong>Tenant Protection Ordinance (TPO)</strong>, requires landlords to state one of the enumerated just causes before ending a tenancy, and it reaches many units the ARO does not — including newer buildings of three or more units, guesthouse rooms, and some unpermitted units. Apartments not covered by either local law fall under California's statewide <strong>AB 1482</strong>, which caps increases at 5% plus regional CPI (never above 10%) and requires just cause after 12 months.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">San Jose Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My San Jose Apartment Covered?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    The Apartment Rent Ordinance generally applies to apartments in buildings of <strong>three or more units built before September 7, 1979</strong>. Even if your building is newer and outside the ARO's price cap, the <strong>Tenant Protection Ordinance</strong> still likely requires just cause to end your tenancy, and California's AB 1482 may cap your increases. Single-family homes and condos are often exempt from the local price cap under Costa-Hawkins but can still be covered by just-cause rules. San Jose's Rent Stabilization Program (sanjoseca.gov) can confirm your unit's status.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">San Jose Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for San Jose Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="san-jose" />


                <ContextCta variant="lease-check" ctaId="united_states_california_san_jose_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your San Jose lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local San Jose rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "San Francisco Tenant Rights", href: "/united-states/california/san-francisco" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in San Jose?</h2>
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
