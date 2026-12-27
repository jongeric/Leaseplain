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
  title: "Beverly Hills Tenant Rights & Lease Review | Rent Stabilization, Chapter 5 & 6 | LeasePlain",
  description: "Your rights as a Beverly Hills renter: the Rent Stabilization Ordinance's Chapter 5 and Chapter 6 caps, the 2026 Chapter 6 figure (3.6%), annual registration, one increase per year, and AB 1482.",
  path: "/united-states/california/beverly-hills",
});

const faqItems = [
  {
    q: "How much can my Beverly Hills rent go up in 2026?",
    a: "It depends on which chapter covers your unit. For Chapter 6 units — most units, where the initial move-in rent was above $600 — the cap is 3% or the LA-area CPI change, whichever is greater, which is 3.6% for 2026. For Chapter 5 units — older, lower-rent units — the cap is CPI-based and the city updates it monthly, so confirm the current figure with the Rent Stabilization Division. Either way, only one increase is allowed per 12 months.",
  },
  {
    q: "What's the difference between Chapter 5 and Chapter 6?",
    a: "Beverly Hills splits rent-stabilized units into two groups. Chapter 6 covers most units (where the initial move-in rent was above $600) with a yearly cap set in June. Chapter 5 covers older, lower-rent units with a CPI-based cap that updates monthly. The city's Rent Stabilization Division can tell you which chapter applies to your unit.",
  },
  {
    q: "Can my landlord skip a year and then raise rent twice as much?",
    a: "No. For both chapters, a landlord may make only one rent increase every 12 months and cannot 'catch up' by applying two years' worth of increases at once if a year was skipped. Increases also have to be registered with the city each year.",
  },
  {
    q: "How much can my deposit be and when is it returned?",
    a: "California caps the security deposit at one month's rent (AB 12, effective July 2024), and the landlord must return it within 21 days of move-out with an itemized statement of any deductions. Deductions for ordinary wear and tear are not allowed. These statewide rules apply in Beverly Hills on top of the rent-stabilization ordinance.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/california/beverly-hills",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/california/beverly-hills",
};

const protections = [
                      "Chapter 6 units (initial rent above $600) may be raised only by 3% or local CPI, whichever is greater — 3.6% for 2026.",
                      "Chapter 5 units (older, lower-rent) have a CPI-based cap the city updates monthly; check the city's current figure.",
                      "A landlord may make only one rent increase every 12 months, with no 'catch-up' for a skipped year.",
                      "Rent increases must be registered with the city each year.",
                      "Just cause and relocation rules apply to covered units under the ordinance; check the city's rules for your situation.",
                      "Security deposits are capped at one month's rent under California Civil Code 1950.5 (AB 12, effective July 2024), returnable within 21 days with an itemized statement.",
                      "Landlords must give at least 24 hours' written notice before entering for repairs, inspections, or showings (Civil Code 1954).",
                      "Tenants can contact the Rent Stabilization Division over unlawful increases and failure to register.",
];

const redFlags = [
                      "A Chapter 6 increase above 3.6% for 2026, or a Chapter 5 increase above the city's current monthly figure.",
                      "More than one rent increase in a 12-month period.",
                      "A landlord trying to 'catch up' two years of increases after skipping a year.",
                      "A rent increase the landlord never registered with the city.",
                      "A deposit above one month's rent, or deductions for ordinary wear and tear.",
                      "A no-fault eviction missing required notice or, where applicable, relocation assistance.",
];

const resources = [
  { name: "Beverly Hills Rent Stabilization Division", desc: "Administers the Chapter 5 and Chapter 6 rent-stabilization rules, registration, and allowable increases. Reach them at 310-285-1000 or beverlyhills.org." },
  { name: "Legal Aid Foundation of Los Angeles (LAFLA)", desc: "Free legal help for low-income Beverly Hills-area tenants facing eviction and rent disputes." },
  { name: "Housing Rights Center", desc: "Free fair-housing and landlord-tenant counseling for the LA area." },
  { name: "Bet Tzedek Legal Services", desc: "Free legal help for LA-area tenants, including eviction defense." },
  { name: "California Courts Self-Help", desc: "Guidance and forms for responding to an unlawful detainer (eviction) in Los Angeles County." },
];

export default function BeverlyHillsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "California", href: "https://leaseplain.com/united-states/california" },
          { name: "Beverly Hills", href: "https://leaseplain.com/united-states/california/beverly-hills" },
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
                <span>Beverly Hills</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Beverly Hills, California
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Beverly Hills Tenant Rights: Rent Stabilization &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Beverly Hills has a long-standing Rent Stabilization Ordinance with two chapters: Chapter 6 covers most units with a yearly cap, while Chapter 5 covers older, lower-rent units with a monthly-updated cap. Both allow only one increase a year.
              </p>
              <UsCityQuickLinks state="California" stateHref="/united-states/california" currentHref="/united-states/california/beverly-hills" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Beverly Hills Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Beverly Hills' <strong>Rent Stabilization Ordinance</strong> has two chapters with different caps.",
                  "<strong>Chapter 6</strong> (most units, initial rent above $600) is capped at <strong>3% or local CPI, whichever is greater</strong> — <strong>3.6% for 2026</strong>, set in June.",
                  "<strong>Chapter 5</strong> (older, lower-rent units) has a <strong>CPI-based cap that updates monthly</strong> — confirm the current figure with the city.",
                  "Only <strong>one increase</strong> is allowed per 12 months, with no 'catch-up' for skipped years, and increases must be <strong>registered</strong> annually.",
                  "Newer units follow California's <strong>AB 1482</strong> (5% + CPI, max 10%).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_california_beverly_hills_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The Rent Stabilization Ordinance: Chapters 5 &amp; 6</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Beverly Hills' <strong>Rent Stabilization Ordinance</strong> divides covered units into two chapters. <strong>Chapter 6</strong> covers most units — those where the initial move-in rent was above $600 — and caps the annual increase at <strong>3% of the current rent or the Los Angeles-area CPI change, whichever is greater</strong>; for <strong>2026 that figure is 3.6%</strong>, set once a year in June. <strong>Chapter 5</strong> covers older, lower-rent units and uses a <strong>CPI-based cap that the city updates monthly</strong>, so the exact percentage changes through the year.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    For both chapters, a landlord may make only <strong>one rent increase every 12 months</strong> and cannot 'catch up' by applying two years' worth of increases at once if a year was skipped. Increases must be <strong>registered</strong> with the city each year. Newer construction and units exempt under the state Costa-Hawkins Act fall instead under California's <strong>AB 1482</strong> (5% plus local CPI, capped at 10%). Because the Chapter 5 figure moves monthly, confirm the current cap with the city's Rent Stabilization Division before relying on a number.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Beverly Hills Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Chapter 5 or Chapter 6 — Which Covers My Unit?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Beverly Hills splits rent-stabilized units into Chapter 6 (most units, where the initial move-in rent was above $600; capped at 3% or CPI, whichever is greater, 3.6% for 2026) and Chapter 5 (older, lower-rent units, with a monthly-updated CPI cap). Because the Chapter 5 figure changes each month and coverage depends on your unit's history, the city's Rent Stabilization Division (310-285-1000) is the place to confirm which chapter applies and the current allowable increase. Newer buildings follow AB 1482 instead.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Beverly Hills Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Beverly Hills Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="california" citySlug="beverly-hills" />


                <ContextCta variant="lease-check" ctaId="united_states_california_beverly_hills_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Beverly Hills lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against California and local Beverly Hills rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Beverly Hills?</h2>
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
