import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Globe, ChevronRight, Upload, CheckCircle, MapPin } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import KeyTakeaways from "@/components/KeyTakeaways";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";
import ReviewedByline from "@/components/ReviewedByline";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "U.S. Tenant Rights by State (2026): Deposits, Rent, Eviction",
  description: "Plain-English tenant rights guides for 8 U.S. states and Los Angeles, New York City and Miami, plus state-by-state tables for security deposits, rent control, eviction notice and landlord entry.",
  path: "/united-states",
});

// One-line summaries mirror the facts on each state page (verified against
// state statutes; see each page for citations).
const usStates: {
  name: string;
  href: string;
  law: string;
  summary: string;
  cities?: { name: string; href: string }[];
}[] = [
  {
    name: "California",
    href: "/united-states/california",
    law: "Civil Code §§ 1946.2, 1947.12, 1950.5 (AB 1482, AB 12)",
    summary: "Most deposits capped at one month's rent; most increases limited to 5% + CPI (max 10%), with just-cause eviction.",
    cities: [{ name: "Los Angeles", href: "/united-states/california/los-angeles" }],
  },
  {
    name: "New York",
    href: "/united-states/new-york",
    law: "Housing Stability & Tenant Protection Act (HSTPA)",
    summary: "One-month deposit cap statewide, rent stabilization in NYC, and a 14-day rent demand before a non-payment case.",
    cities: [{ name: "New York City", href: "/united-states/new-york/new-york-city" }],
  },
  {
    name: "Florida",
    href: "/united-states/florida",
    law: "Florida Residential Landlord & Tenant Act (Ch. 83)",
    summary: "No rent control and no deposit cap, but strict 15- and 30-day deposit-return rules.",
    cities: [{ name: "Miami", href: "/united-states/florida/miami" }],
  },
  {
    name: "Texas",
    href: "/united-states/texas",
    law: "Texas Property Code, Chapter 92",
    summary: "No rent control or deposit cap; the deposit is due back within 30 days of move-out, with penalties for bad faith.",
  },
  {
    name: "Illinois",
    href: "/united-states/illinois",
    law: "Illinois statutes + Chicago RLTO",
    summary: "No statewide rent control or deposit cap; Chicago's RLTO adds deposit-interest and late-fee protections.",
  },
  {
    name: "Washington",
    href: "/united-states/washington",
    law: "RCW 59.18 + HB 1217 rent cap",
    summary: "Statewide rent-increase cap (9.683% for 2026, 10% for 2027), just-cause eviction, and 90 days' notice of increases.",
  },
  {
    name: "Georgia",
    href: "/united-states/georgia",
    law: "Georgia Code + Safe at Home Act",
    summary: "Deposits capped at two months' rent since 2024 and returned within 30 days; no rent control.",
  },
  {
    name: "Pennsylvania",
    href: "/united-states/pennsylvania",
    law: "Landlord and Tenant Act of 1951",
    summary: "Deposit capped at two months' rent in year one and one month after; no rent control.",
  },
  {
    name: "Oregon",
    href: "/united-states/oregon",
    law: "ORS Chapter 90 + SB 608 rent cap",
    summary: "First-in-the-nation statewide rent cap (9.5% for 2026), just-cause eviction, and 31-day deposit return; Portland adds relocation assistance.",
  },
  {
    name: "New Jersey",
    href: "/united-states/new-jersey",
    law: "Anti-Eviction Act + Security Deposit Act",
    summary: "Statewide just-cause eviction, a 1.5-month deposit cap, and local rent control in 100+ towns like Newark, Jersey City, and Hoboken.",
  },
  {
    name: "Maryland",
    href: "/united-states/maryland",
    law: "Real Property Article, Title 8",
    summary: "A new one-month deposit cap and 45-day return, plus local rent stabilization in Montgomery County (5.2%), Prince George's County (5.7%), and Takoma Park (3%).",
  },
  {
    name: "Connecticut",
    href: "/united-states/connecticut",
    law: "General Statutes, Chapter 831",
    summary: "Fair Rent Commissions (required in every city of 25,000+) can cut an excessive rent; a two-month deposit cap (one month for 62+), and just-cause protection for older and disabled tenants.",
  },
  {
    name: "Colorado",
    href: "/united-states/colorado",
    law: "C.R.S. Title 38 + HB 24-1098",
    summary: "A 2024 for-cause eviction law, a two-month deposit cap with treble damages, capped late fees, and once-a-year rent increases — though no rent control (state-preempted).",
  },
  {
    name: "Minnesota",
    href: "/united-states/minnesota",
    law: "Minn. Stat. Chapter 504B",
    summary: "St. Paul's voter-enacted 3% rent cap (the state's only one), a 14-day pre-eviction notice, a 21-day deposit return with interest, and an 8% late-fee cap.",
  },
  {
    name: "Maine",
    href: "/united-states/maine",
    law: "Maine Rev. Stat. Title 14",
    summary: "Portland's rent control (2.2% cap for 2026) and South Portland's ordinance, a two-month deposit cap, a 45-day rent-increase notice, and a 4% late-fee cap.",
  },
  {
    name: "Massachusetts",
    href: "/united-states/massachusetts",
    law: "Mass. General Laws, Chapter 186",
    summary: "A one-month deposit cap with an interest-bearing account and treble damages, a late fee barred until rent is 30 days late, and no rent control.",
  },
  {
    name: "Virginia",
    href: "/united-states/virginia",
    law: "Virginia Residential Landlord and Tenant Act",
    summary: "A two-month deposit cap with a 45-day return, a 10% late-fee cap, the new 14-day pay-or-quit notice (since July 2026), and no rent control.",
  },
  {
    name: "Nevada",
    href: "/united-states/nevada",
    law: "Nevada Revised Statutes, Chapter 118A",
    summary: "A three-month cap on everything held as security, a 5% late-fee cap, a new 60-day rent-increase notice, and a fast summary eviction — with no rent control.",
  },
  {
    name: "Arizona",
    href: "/united-states/arizona",
    law: "Arizona Residential Landlord and Tenant Act",
    summary: "A 1.5-month deposit cap with a 14-business-day return, a 5-day nonpayment notice, reasonable-only late fees, and a statutory ban on rent control.",
  },
  {
    name: "North Carolina",
    href: "/united-states/north-carolina",
    law: "N.C. General Statutes, Chapter 42",
    summary: "A term-based deposit cap (2 weeks, 1.5 months, or 2 months) held in trust, a 30-day return, a late fee capped at $15 or 5%, and a statutory ban on rent control.",
  },
  {
    name: "Michigan",
    href: "/united-states/michigan",
    law: "Michigan Compiled Laws (MCL 554.601 et seq.)",
    summary: "A 1.5-month deposit cap, a 30-day return with double damages, a move-in checklist, the Truth in Renting Act voiding illegal clauses, and no rent control.",
  },
  {
    name: "Ohio",
    href: "/united-states/ohio",
    law: "Ohio Revised Code, Chapter 5321",
    summary: "No deposit cap but 5% interest on large deposits, a 30-day return with double damages, a rent-escrow remedy for repairs, a 3-day eviction notice, and no rent control.",
  },
];

const usCities = [
  { name: "Los Angeles", href: "/united-states/california/los-angeles", state: "California", stateHref: "/united-states/california", desc: "City rent stabilization (RSO) on top of AB 1482" },
  { name: "New York City", href: "/united-states/new-york/new-york-city", state: "New York", stateHref: "/united-states/new-york", desc: "Rent-stabilized apartments, the Rent Guidelines Board and HPD" },
  { name: "Miami", href: "/united-states/florida/miami", state: "Florida", stateHref: "/united-states/florida", desc: "Chapter 83 rules, condo leases and hurricane clauses" },
];

// US by-state comparison tables.
const usHubs = [
  { name: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state", desc: "How much a landlord can charge and how fast they must return it" },
  { name: "Rent Control by State", href: "/united-states/rent-control-by-state", desc: "Which states cap rent increases and which ban rent control" },
  { name: "Eviction Notice Periods by State", href: "/united-states/eviction-notice-periods-by-state", desc: "Non-payment and termination notice, plus just-cause rules" },
  { name: "Landlord Entry Rules by State", href: "/united-states/landlord-entry-rules-by-state", desc: "Notice a landlord must give before entering your rental" },
];

const usVsCanada = [
  "US tenancy law is governed at the state level — there is no national equivalent to Canada's provincial tenancy acts.",
  "Security deposit rules vary widely: some states cap deposits at 1–2 months' rent; others have no cap.",
  "Eviction procedures in the US are typically faster and less tenant-protective than Canadian province-level systems.",
  "Rent control is available in only a handful of US cities and states — most US renters have no rent increase protection.",
  "Unlike Ontario and Quebec, no US state requires a standard government lease form — leases are typically custom documents.",
  "US landlords may require renters' insurance as a lease condition more commonly than Canadian landlords do.",
];

const faqItems = [
                  { q: "Does the US have a national tenancy law?", a: "No. Like Canada, residential tenancy law in the United States is governed at the state level (and sometimes city level). There is no single federal residential tenancy act — each state sets its own rules for deposits, rent control, evictions, and notice periods." },
                  { q: "Which US states have the strongest tenant protections?", a: "California, New York, and New Jersey are generally considered among the strongest. California and New York City have rent-control programs; many states have strong habitability and anti-retaliation protections. Always check your specific state's laws." },
                  { q: "Can a US landlord evict a tenant without cause?", a: "This depends on the state and whether the tenancy is fixed-term or month-to-month. In states with just-cause eviction laws (California, Oregon, New York City), landlords need a legal reason. In at-will states, month-to-month tenants can be terminated with proper notice." },
                  { q: "What is the standard security deposit limit in the US?", a: "There is no national limit — it depends on the state. California and New York cap most deposits at one month's rent, Georgia at two months, and Pennsylvania at two months in the first year; Texas, Florida, and Illinois set no statewide cap. Return deadlines range from 14 days (New York) to 45 days (Illinois buildings with 5+ units), usually with an itemized list of deductions." },
                  { q: "Can I use LeasePlain to analyze a US lease?", a: "Yes. LeasePlain's AI can analyze leases from any US state. While our detailed location guides focus on major states like California, New York, and Florida, the AI lease analyzer works for all US residential leases." }
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states",
};

export default function UnitedStatesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "United States", href: "https://leaseplain.com/united-states" },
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
              <span>United States</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              8 states · 3 city guides · 4 state-by-state tables
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              Tenant Rights in the United States, State by State
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              U.S. renters&apos; rights are set mostly by state and city law, so the rules on deposits,
              rent increases, eviction notice and landlord entry change when you cross a state line.
              Pick your state below for a plain-English guide with statute citations, or compare all
              eight states side by side in the tables.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {usStates.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="text-sm font-medium bg-white border border-slate-200 text-slate-700 px-3 py-1.5 rounded-full hover:border-blue-300 hover:text-blue-700 transition-colors"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">

              <KeyTakeaways items={[
                "US tenant law is mostly <strong>state and city law</strong> — rights differ sharply from one state to the next.",
                "Every state recognizes an <strong>implied warranty of habitability</strong> (heat, water, safe conditions) that a lease can't waive.",
                "<strong>Rent control</strong> exists in California, New York, and Washington; Texas, Florida, Georgia, and Illinois bar it.",
                "<strong>Security deposit caps and return deadlines</strong> vary by state (often 14–30 days), and most require an itemized statement.",
                "No landlord can evict you themselves — eviction is a <strong>court process</strong>, and only a sheriff or marshal can remove you.",
              ]} />
              <ContextCta variant="lease-check" ctaId="united_states_after_takeaways" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">Tenant Rights by State</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {usStates.map((s) => (
                    <div
                      key={s.href}
                      className="relative bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                          <Link href={s.href} className="after:absolute after:inset-0">
                            {s.name} Tenant Rights
                          </Link>
                        </h3>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors mt-0.5" aria-hidden="true" />
                      </div>
                      <p className="text-xs text-blue-600 font-medium mb-1">{s.law}</p>
                      <p className="text-sm text-slate-600">{s.summary}</p>
                      {s.cities && (
                        <p className="relative z-10 mt-3 text-xs text-slate-500">
                          City guide:{" "}
                          {s.cities.map((c) => (
                            <Link key={c.href} href={c.href} className="font-semibold text-blue-600 hover:underline">
                              {c.name} tenant rights
                            </Link>
                          ))}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">City Guides</h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {usCities.map((c) => (
                    <div key={c.href} className="bg-white border border-slate-200 rounded-2xl p-5">
                      <h3 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-blue-600" aria-hidden="true" />
                        <Link href={c.href} className="hover:text-blue-700 hover:underline">{c.name}</Link>
                      </h3>
                      <p className="text-sm text-slate-600 mb-2">{c.desc}</p>
                      <Link href={c.stateHref} className="text-xs text-blue-600 hover:underline">
                        {c.state} state rules →
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">Compare the Rules by State</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {usHubs.map((h) => (
                    <Link
                      key={h.href}
                      href={h.href}
                      className="block bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                          {h.name}
                        </h3>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors mt-0.5" aria-hidden="true" />
                      </div>
                      <p className="text-sm text-slate-600">{h.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">How US Tenancy Law Works</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  In the United States, residential tenancy law is a matter of state — not federal —
                  jurisdiction. Each state has enacted its own landlord-tenant statutes, and many
                  cities have passed additional local ordinances. For example,{" "}
                  <Link href="/united-states/new-york/new-york-city" className="text-blue-600 hover:underline">New York City&apos;s rent
                  stabilization rules</Link> operate on top of New York State law;{" "}
                  <Link href="/united-states/california/los-angeles" className="text-blue-600 hover:underline">Los Angeles has its
                  own Rent Stabilization Ordinance</Link> layered on top of California&apos;s AB 1482. In{" "}
                  <Link href="/united-states/florida/miami" className="text-blue-600 hover:underline">Miami</Link>, by contrast,
                  Florida law leaves little room for local tenant rules.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Federal law has a limited role — primarily through the Fair Housing Act, which
                  prohibits housing discrimination based on race, color, national origin, religion,
                  sex, familial status, and disability. But beyond anti-discrimination protections,
                  each state sets its own rules for deposits, evictions, maintenance, and lease terms.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">How US Leases Differ from Canadian Leases</h2>
                <ul className="flex flex-col gap-3">
                  {usVsCanada.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-slate-600">
                  Renting in Canada instead? See{" "}
                  <Link href="/canada" className="text-blue-600 hover:underline">tenant rights by province</Link> and{" "}
                  <Link href="/security-deposit-limits-canada" className="text-blue-600 hover:underline">deposit limits in Canada</Link>.
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <h3 className="font-semibold text-blue-900 mb-3">Check a U.S. Lease</h3>
                <p className="text-sm text-blue-800 leading-relaxed">
                  Upload a lease from any state and LeasePlain explains each clause in plain English and
                  flags terms worth questioning. Pair the results with your state guide above to see which
                  rules apply where you rent. LeasePlain provides general information, not legal advice.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="font-semibold text-slate-900 mb-2">U.S. tenant-rights attorneys and legal aid</h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Are you a tenant-rights attorney, legal aid organization, or tenant advocacy group in the
                  United States?{" "}
                  <Link href="/for-attorneys" className="font-semibold text-blue-600 hover:underline">
                    Apply for a free verified listing
                  </Link>{" "}
                  so renters researching their rights can find you.
                </p>
              </div>

              <div>
                <ContextCta variant="lease-check" ctaId="united_states_before_faq" className="mb-8" />
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>

            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Upload your U.S. or Canadian lease for a free plain-English review of its key terms
                  and red flags.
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
                    { label: "California Tenant Rights", href: "/united-states/california" },
                    { label: "New York Tenant Rights", href: "/united-states/new-york" },
                    { label: "Florida Tenant Rights", href: "/united-states/florida" },
                    { label: "Tenant Rights in Canada", href: "/canada" },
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
              <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="U.S. state and local landlord-tenant law" />
        </div>
      </main>

      <Footer />
    </div>
    </>
  );
}
