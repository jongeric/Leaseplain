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
  title: "Bell Gardens Tenant Rights & Lease Review | Rent Stabilization, 2026 Cap | LeasePlain",
  description: "Your rights as a Bell Gardens renter: the 2022 Rent Stabilization Ordinance (lower of 50% of CPI or 4%, 1.5% for 2025-26), registration, just-cause eviction, and AB 1482 for newer units.",
  path: "/united-states/california/bell-gardens",
});

const faqItems = [
  {
    q: "How much can rent go up in Bell Gardens?",
    a: "Under the 2022 Rent Stabilization Ordinance, covered increases are capped at the lower of 50% of CPI or 4%.",
  },
  {
    q: "Does Bell Gardens require registration?",
    a: "Yes. The local ordinance includes registration for covered rentals, along with just-cause eviction protection.",
  },
  {
    q: "Where can Bell Gardens tenants get help?",
    a: "City of Bell Gardens Housing / Rent Stabilization, Housing Rights Center, LAFLA, and Neighborhood Legal Services of LA County can help.",
  },
  {
    q: "How much is the deposit limit?",
    a: "Most deposits are capped at one month's rent statewide and must be returned within 21 days with an itemized statement.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/bell-gardens",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/bell-gardens",
};

const protections = [
  "Bell Gardens' 2022 Rent Stabilization Ordinance caps covered increases at the lower of 50% of CPI or 4%.",
  "That formula is one of the tighter local caps in Los Angeles County.",
  "Covered rentals are subject to registration under the ordinance.",
  "Just-cause eviction protection applies to covered units.",
  "The City of Bell Gardens Housing / Rent Stabilization office is the local contact.",
  "Most security deposits cannot exceed one month's rent and are due back within 21 days.",
  "Entry for repairs or showings generally requires at least 24 hours' written notice.",
  "Self-help lockouts and utility shutoffs are prohibited.",
];

const redFlags = [
  "A Bell Gardens increase above the lower of 50% of CPI or 4% on a covered unit.",
  "A covered rental that is not registered as the ordinance requires.",
  "An eviction without just cause on a covered unit.",
  "A deposit above one month's rent.",
  "A deposit not returned within 21 days with an itemized statement.",
  "A lockout or utility shutoff used to force a move-out.",
];

const resources = [
  { name: "City of Bell Gardens Housing / Rent Stabilization", desc: "Administers the Rent Stabilization Ordinance, registration, and the annual cap. Information at bellgardens.org." },
  { name: "Housing Rights Center", desc: "Free fair-housing and landlord-tenant counseling for Bell Gardens and LA-area tenants." },
  { name: "Legal Aid Foundation of Los Angeles (LAFLA)", desc: "Free legal help for low-income southeast LA County tenants facing eviction and rent disputes." },
  { name: "Neighborhood Legal Services of LA County (NLSLA)", desc: "Free civil legal help for southeast LA County tenants, including eviction defense." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Los Angeles County." },
];

export default function BellGardensPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Bell Gardens", href: "https://leaseplain.com/united-states/california/bell-gardens" },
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
                <Link href="/united-states/california" className="hover:underline">California</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Bell Gardens</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Bell Gardens, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Bell Gardens Tenant Rights: Rent Stabilization &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Bell Gardens adopted a Rent Stabilization Ordinance in 2022. Covered increases are capped at the lower of 50% of CPI or 4%, with registration and just-cause eviction.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/bell-gardens" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Bell Gardens Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Bell Gardens adopted rent stabilization in <strong>2022</strong>.",
                  "Covered increases are capped at the <strong>lower of 50% of CPI or 4%</strong>.",
                  "The ordinance includes <strong>registration</strong> and just-cause eviction.",
                  "City of Bell Gardens Housing / Rent Stabilization is the local office.",
                  "Most deposits are capped at one month's rent statewide.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_bell_gardens_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bell Gardens Rent Stabilization Since 2022</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Bell Gardens adopted its Rent Stabilization Ordinance in 2022. Covered units are limited to the lower of 50% of CPI or 4%, one of the tighter caps in Los Angeles County. The ordinance also includes registration and just-cause eviction.</p>
                  <p className="text-slate-700 leading-relaxed">The City of Bell Gardens Housing / Rent Stabilization office handles local ordinance questions. Housing Rights Center, LAFLA, and Neighborhood Legal Services of LA County can help tenants. Statewide deposit rules still apply.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bell Gardens Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Bell Gardens Unit Rent-Stabilized?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Bell Gardens' ordinance generally covers units with a certificate of occupancy issued before February 1, 1995. Single-family homes, condos, and newer construction are usually outside the local cap — but AB 1482's statewide limit and the city's just-cause rules still apply to most of them. Because the cap is the lower of 50% of CPI or 4% and the unit must be registered before an increase, the city's housing office is the place to confirm your unit's status and the current allowable increase.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bell Gardens Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Bell Gardens Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Bell Gardens-Specific Notes: 2022 Ordinance and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Bell Gardens adopted a Rent Stabilization Ordinance in 2022 that caps covered increases at the lower of 50% of CPI or 4%, with registration and just-cause eviction.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The <strong>City of Bell Gardens Housing / Rent Stabilization</strong> office handles local questions.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>Housing Rights Center</strong>, <strong>LAFLA</strong>, and <strong>Neighborhood Legal Services of LA County</strong> also help tenants.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="bell-gardens" />


                <ContextCta variant="lease-check" ctaId="united_states_california_bell_gardens_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Bell Gardens lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Bell Gardens rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Bell Gardens?</h2>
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
