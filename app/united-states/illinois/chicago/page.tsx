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
  title: "Chicago Tenant Rights & Lease Review | RLTO, Deposits & Fair Notice | LeasePlain",
  description: "Your rights as a Chicago renter under the Residential Landlord and Tenant Ordinance (RLTO): strict security-deposit rules and interest, the Fair Notice Ordinance, repair remedies, and where to get help.",
  path: "/united-states/illinois/chicago",
});

const faqItems = [
  {
    q: "Does the Chicago RLTO apply to my apartment?",
    a: "The Residential Landlord and Tenant Ordinance (RLTO) covers most rental units in Chicago. The main exception is an owner-occupied building with six or fewer units — those are largely exempt. Units in larger buildings, and virtually all tenant-occupied rentals, are covered. If you rent in suburban Cook County, a near-identical county ordinance (RTLO) gives you similar protections.",
  },
  {
    q: "How much notice must my Chicago landlord give to raise rent or not renew?",
    a: "Under Chicago's Fair Notice Ordinance the required written notice depends on how long you've lived there: 30 days if you've been a tenant less than 6 months, 60 days for 6 months to 3 years, and 120 days if you've lived there more than 3 years. The same notice periods apply whether the landlord is raising the rent or declining to renew. If the landlord gives short notice, you can generally stay at the current rent for the remainder of the notice period.",
  },
  {
    q: "What are the security-deposit rules in Chicago?",
    a: "Chicago has some of the strictest deposit rules in the country. The landlord must hold your deposit in a separate, interest-bearing account in an Illinois bank, give you a receipt naming the bank, pay annual interest (the City-set rate is just 0.01% for 2026), and return the deposit within 45 days of move-out with an itemized list of any deductions. Violating the deposit rules can expose a landlord to damages of two times the deposit plus the deposit itself, interest, and your attorney's fees.",
  },
  {
    q: "Is there rent control in Chicago?",
    a: "No. Illinois's Rent Control Preemption Act bars Chicago and every other Illinois municipality from enacting rent control, so there is no cap on how much a landlord can raise the rent. Your protection is the Fair Notice Ordinance's advance-notice requirement and the terms of your lease — not a percentage limit. Repeal of the state preemption has been proposed but has not become law.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/illinois/chicago",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/illinois/chicago",
};

const protections = [
  "The Residential Landlord and Tenant Ordinance (RLTO) governs most Chicago rentals and gives tenants far more protection than Illinois state law alone — the main carve-out is owner-occupied buildings of six units or fewer.",
  "Security deposits must be held in a separate, interest-bearing Illinois bank account; the landlord must give a written receipt identifying the bank and pay annual interest at the City Comptroller's rate (0.01% for 2026).",
  "Deposits must be returned within 45 days of move-out, with an itemized statement of deductions delivered within 30 days — failure to follow the deposit rules can mean damages of twice the deposit, plus the deposit, interest, and attorney's fees.",
  "The Fair Notice Ordinance requires 30, 60, or 120 days' written notice to raise rent or decline to renew, scaled to how long you've lived in the unit.",
  "Illinois's Rent Control Preemption Act bans rent control statewide, so there is no cap on the amount of an increase — only the advance-notice requirement.",
  "Tenants have repair remedies under the RLTO: after proper written notice, you may be able to withhold a portion of rent, make repairs and deduct the cost, or terminate if the landlord fails to maintain the unit.",
  "Chicago's Heat Ordinance requires landlords to supply heat from September 15 through June 1 (minimum 68°F during the day, 66°F overnight).",
  "The RLTO prohibits landlord retaliation and lockouts — a landlord cannot shut off utilities, change the locks, or remove your belongings to force you out; only the Cook County Sheriff can carry out a court-ordered eviction.",
];

const redFlags = [
  "A deposit held in the landlord's personal or operating account, or no written receipt naming the bank — both are RLTO violations that can trigger penalty damages.",
  "A lease that waives RLTO rights or the implied warranty of habitability — such clauses are void, and the RLTO requires a summary of the ordinance to be attached to every lease.",
  "Rent increase or non-renewal on less than the Fair Notice Ordinance's 30/60/120-day schedule for your tenancy length.",
  "\"Move-in\" or non-refundable fees dressed up to dodge the deposit rules — a fee that functions as a deposit is still subject to RLTO deposit protections.",
  "Automatic forfeiture of the whole deposit for any damage, or deductions for ordinary wear and tear, which the RLTO does not allow.",
  "Self-help eviction language — threats to change the locks, remove belongings, or cut off heat or water are illegal regardless of what the lease says.",
];

const resources = [
  { name: "City of Chicago Department of Housing", desc: "Administers and enforces the RLTO; publishes the annual deposit-interest rate and the required RLTO summary. Call 311 for housing complaints." },
  { name: "Metropolitan Tenants Organization (MTO)", desc: "Runs a free Tenants' Rights Hotline and organizes renters citywide on deposits, repairs, heat, and eviction defense." },
  { name: "Law Center for Better Housing (LCBH)", desc: "Free legal help for Chicago renters facing eviction, deposit disputes, and conditions problems; also runs the Rentervention tool." },
  { name: "CARPLS Legal Aid", desc: "Chicago's legal-aid hotline; gives advice and brief service on landlord-tenant matters and eviction court." },
  { name: "Cook County Legal Aid for Housing & Debt", desc: "Free help for tenants in suburban Cook County, where the county RTLO mirrors the Chicago RLTO." },
];

export default function ChicagoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Illinois", href: "https://leaseplain.com/united-states/illinois" },
          { name: "Chicago", href: "https://leaseplain.com/united-states/illinois/chicago" },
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
                <Link href="/united-states/illinois" className="hover:underline">Illinois</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Chicago</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Chicago, Illinois
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Chicago Tenant Rights: the RLTO, Deposits &amp; Fair Notice
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Chicago's Residential Landlord and Tenant Ordinance (RLTO) gives renters some of the
                strongest protections in the Midwest — strict security-deposit rules, a Fair Notice
                Ordinance for rent increases, and real repair remedies. There is no rent control, but
                there are hard rules your landlord must follow.
              </p>
              <UsCityQuickLinks state="Illinois" stateHref="/united-states/illinois" currentHref="/united-states/illinois/chicago" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Chicago Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "The <strong>RLTO</strong> covers most Chicago rentals; owner-occupied buildings of <strong>6 units or fewer</strong> are the main exception.",
                  "Deposits must sit in a <strong>separate interest-bearing account</strong> and be returned within <strong>45 days</strong> with an itemized list.",
                  "The <strong>Fair Notice Ordinance</strong> requires <strong>30/60/120 days'</strong> notice to raise rent or not renew, by tenancy length.",
                  "<strong>No rent control</strong> — Illinois bans it statewide, so there is no cap on the size of an increase.",
                  "Deposit violations can cost a landlord <strong>two times the deposit</strong> plus interest and your attorney's fees.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_illinois_chicago_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">The RLTO &amp; the Fair Notice Ordinance</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Chicago renters are governed primarily by the <strong>Residential Landlord and Tenant
                    Ordinance (RLTO)</strong>, a city law that goes well beyond Illinois's thin state code. It
                    covers most units citywide; the big exception is a building of six or fewer units where the
                    owner lives on-site. The RLTO sets strict rules for deposits, repairs, lockouts, and
                    retaliation, and requires a plain-language summary of the ordinance to be attached to every lease.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    On top of the RLTO, the <strong>Fair Notice Ordinance</strong> controls how much warning a
                    landlord must give before raising the rent or ending a tenancy: 30 days if you've lived there
                    under six months, 60 days for six months to three years, and 120 days once you pass three years.
                    Because Illinois's Rent Control Preemption Act bans rent control, there is no ceiling on the
                    amount of an increase — but the notice must still arrive on time and in writing.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Chicago Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is My Building Covered by the RLTO?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Assume the RLTO applies unless you rent a unit in a building of <strong>six or fewer units
                    where the owner also lives</strong> — that is the principal exemption. Even some exempt
                    buildings are still bound by the RLTO's rules against lockouts and retaliation. If you rent in
                    suburban Cook County rather than the City of Chicago, the county's Residential Tenant and
                    Landlord Ordinance (RTLO) gives you nearly identical protections. When in doubt, call 311 or a
                    tenant hotline before signing or before responding to a notice.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Chicago Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Chicago Tenants</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Chicago has an active network of tenant organizers, legal-aid providers, and a city
                    department that enforces the RLTO. Whether you're fighting an illegal deposit deduction,
                    a short-notice rent hike, or an eviction, these can help:
                  </p>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="illinois" citySlug="chicago" />


                <ContextCta variant="lease-check" ctaId="united_states_illinois_chicago_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Chicago lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against the RLTO — flagging illegal deposit terms, missing
                    disclosures, short-notice clauses, and unenforceable waivers.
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
                      { label: "Illinois Tenant Rights", href: "/united-states/illinois" },
                      { label: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state" },
                      { label: "Eviction Notice Periods by State", href: "/united-states/eviction-notice-periods-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Chicago?</h2>
                <p className="text-blue-100 leading-relaxed max-w-xl">
                  Upload your lease and get a plain-English breakdown before you sign. Know your RLTO rights.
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
