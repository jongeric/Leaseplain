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
import UsCityNearbyLinks from "@/components/UsCityNearbyLinks";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Minneapolis MN Tenant Rights & Lease Review | Deposits, Eviction Notice | LeasePlain",
  description: "Your rights as a Minneapolis renter: city tenant-protection ordinances, Minnesota's 14-day pre-eviction notice, the 21-day deposit return, and the 8% late-fee cap.",
  path: "/united-states/minnesota/minneapolis",
});

const faqItems = [
  {
    q: "How much can my Minneapolis rent go up?",
    a: "Minneapolis has no rent cap. Voters authorized rent stabilization in 2021, but the City Council never adopted an ordinance, so there is no percentage limit on increases. A month-to-month increase requires written notice. Minneapolis does have its own tenant-protection ordinances (including a security-deposit limit and an inclusive tenant-screening ordinance), and Minnesota's statewide rules apply: a 14-day pre-eviction notice, an 8% late-fee cap, and the 21-day deposit return.",
  },
  {
    q: "What is the security deposit limit in Minneapolis?",
    a: "Minnesota has no statewide cap on the deposit amount (some cities set their own). The deposit must be returned within 21 days of the tenancy ending and your giving a forwarding address — 5 days if the building is condemned — with 1% annual interest. A landlord who keeps it in bad faith can owe the amount plus a penalty.",
  },
  {
    q: "How much notice before eviction in Minneapolis?",
    a: "Since January 1, 2024, a landlord must give a 14-day written pre-eviction notice before filing a nonpayment eviction (Minn. Stat. § 504B.321), stating the amount owed. Only a court can order an eviction — a landlord cannot lock you out or shut off your utilities.",
  },
  {
    q: "What can I do if my Minneapolis landlord won't make repairs?",
    a: "Minnesota has a covenant of habitability (Minn. Stat. § 504B.161). If your landlord fails to fix a serious problem after notice, you can use rent escrow or an emergency tenant remedies action to ask a court to order repairs. Keep written records, and call HOME Line, Minnesota's free tenant hotline, for help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/minnesota/minneapolis",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/minnesota/minneapolis",
};

const protections = [
                      "Before filing a nonpayment eviction, a landlord must give a 14-day written pre-eviction notice (Minn. Stat. § 504B.321), in effect since January 1, 2024.",
                      "There is no statewide security-deposit cap, but a deposit must be returned within 21 days of the tenancy ending and the tenant giving a forwarding address (5 days if the building is condemned), with 1% annual interest.",
                      "A landlord who keeps a deposit in bad faith can owe the amount plus a penalty.",
                      "Late fees are capped at 8% of the overdue rent and must be agreed to in writing (Minn. Stat. § 504B.177).",
                      "Minnesota has a covenant of habitability (Minn. Stat. § 504B.161); tenants can use rent escrow or an emergency tenant remedies action to force repairs.",
                      "Tenants have the right to organize, and Minnesota has expanded expungement of eviction records.",
                      "Only a court can evict a tenant — self-help lockouts and utility shutoffs are illegal.",
];

const redFlags = [
                      "A nonpayment eviction filed without the required 14-day written pre-eviction notice.",
                      "A late fee above 8% of the overdue rent, or one not set out in the written lease.",
                      "A deposit kept past 21 days after move-out (with a forwarding address) and no 1% interest.",
                      "A lockout or utility shutoff to force you out — only a court can evict.",
                      "A lease that waives the covenant of habitability or your right to a rent-escrow remedy.",
                      "A rent increase with no written notice, or (in St. Paul) above the 3% cap without an approved exception.",
];

const resources = [
  { name: "Minneapolis Regulatory Services — Housing Inspections", desc: "Enforces the housing maintenance code and the city's tenant-protection ordinances. Information at minneapolismn.gov." },
  { name: "Mid-Minnesota Legal Aid", desc: "Free civil legal help for low-income Minneapolis tenants facing eviction and deposit disputes." },
  { name: "HOME Line", desc: "Minnesota's free statewide tenant hotline and advocacy organization." },
  { name: "Hennepin County Housing Court", desc: "Where Minneapolis eviction cases are filed and heard." },
  { name: "Minnesota Attorney General — Landlords & Tenants", desc: "Statewide guidance on deposits, repairs, and eviction." },
];

export default function MinneapolisPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Minnesota", href: "https://leaseplain.com/united-states/minnesota" },
          { name: "Minneapolis", href: "https://leaseplain.com/united-states/minnesota/minneapolis" },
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
                <Link href="/united-states/minnesota" className="hover:underline">Minnesota</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Minneapolis</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Minneapolis, Minnesota
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Minneapolis Tenant Rights: Deposits &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Minneapolis has no rent cap — voters authorized rent stabilization in 2021 but the city never adopted an ordinance. What protects renters is the city's own tenant-protection ordinances plus Minnesota's 2024 statewide law: a 14-day pre-eviction notice, an 8% late-fee cap, and strong deposit rules.
              </p>
              <UsCityQuickLinks state="Minnesota" stateHref="/united-states/minnesota" currentHref="/united-states/minnesota/minneapolis" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Minneapolis Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent cap</strong> in Minneapolis — voters authorized stabilization in 2021 but no ordinance was adopted.",
                  "Minneapolis has its own <strong>tenant-protection ordinances</strong> (deposit limit, inclusive tenant screening).",
                  "Minnesota requires a <strong>14-day pre-eviction notice</strong> before a nonpayment filing.",
                  "Deposits return within <strong>21 days</strong> with 1% interest; late fees capped at <strong>8%</strong>.",
                  "Only a court can evict; the city has moved to lengthen its nonpayment notice period.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_minnesota_minneapolis_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Minneapolis Tenant Protections</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Minneapolis has <strong>no rent cap</strong>. In 2021 voters authorized the city to create rent stabilization, but the City Council has not adopted an ordinance, so there is no limit on how much rent can rise. What protects Minneapolis renters is a combination of the city's own <strong>tenant-protection ordinances</strong> — including a security-deposit limit and an "inclusive" tenant-screening ordinance that restricts how far back landlords can look at credit, criminal, and eviction history — and Minnesota's statewide law.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Minnesota's 2023–24 overhaul applies in Minneapolis: a landlord must give a <strong>14-day pre-eviction notice</strong> before filing for nonpayment, late fees are capped at <strong>8%</strong> of the overdue rent, deposits must be returned within <strong>21 days</strong> with 1% interest, and the covenant of habitability lets tenants use rent escrow to force repairs. The city has also moved to lengthen its pre-eviction notice period — confirm the current period with the city.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Minneapolis Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Cap — But Real City and State Protections</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    A common misunderstanding: even though Minneapolis voters approved rent stabilization in 2021, the city never put a cap in place, so there is no limit on increases. Your protections are the city's tenant-screening and deposit ordinances plus Minnesota's statewide rules — the 14-day pre-eviction notice, the 8% late-fee cap, and the 21-day deposit return. If you get an eviction notice or a steep increase, contact HOME Line or Mid-Minnesota Legal Aid.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Minneapolis Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Minneapolis Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="minnesota" citySlug="minneapolis" />

                <ContextCta variant="lease-check" ctaId="united_states_minnesota_minneapolis_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Minneapolis lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Minnesota and local Minneapolis rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Minnesota Tenant Rights", href: "/united-states/minnesota" },
                      { label: "Eviction Notice Periods by State", href: "/united-states/eviction-notice-periods-by-state" },
                      { label: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Minneapolis?</h2>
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
        </main>
        <Footer />
      </div>
    </>
  );
}
