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
  title: "Brooklyn Park MN Tenant Rights & Lease Review | Deposits, Eviction | LeasePlain",
  description: "Your rights as a Brooklyn Park renter: the 14-day pre-eviction notice, the 21-day deposit return, the 8% late-fee cap, and local legal aid. No rent control.",
  path: "/united-states/minnesota/brooklyn-park",
});

const faqItems = [
  {
    q: "How much can my Brooklyn Park rent go up?",
    a: "Minnesota has no statewide rent cap, and Brooklyn Park has not adopted rent control, so there is no percentage limit on how much your rent can go up. A rent increase on a month-to-month tenancy requires written notice (generally one rental period). The statewide protections still apply: a 14-day pre-eviction notice before a nonpayment case, an 8% cap on late fees, and the 21-day deposit return.",
  },
  {
    q: "What is the security deposit limit in Brooklyn Park?",
    a: "Minnesota has no statewide cap on the deposit amount (some cities set their own). The deposit must be returned within 21 days of the tenancy ending and your giving a forwarding address — 5 days if the building is condemned — with 1% annual interest. A landlord who keeps it in bad faith can owe the amount plus a penalty.",
  },
  {
    q: "How much notice before eviction in Brooklyn Park?",
    a: "Since January 1, 2024, a landlord must give a 14-day written pre-eviction notice before filing a nonpayment eviction (Minn. Stat. § 504B.321), stating the amount owed. Only a court can order an eviction — a landlord cannot lock you out or shut off your utilities.",
  },
  {
    q: "What can I do if my Brooklyn Park landlord won't make repairs?",
    a: "Minnesota has a covenant of habitability (Minn. Stat. § 504B.161). If your landlord fails to fix a serious problem after notice, you can use rent escrow or an emergency tenant remedies action to ask a court to order repairs. Keep written records, and call HOME Line, Minnesota's free tenant hotline, for help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/minnesota/brooklyn-park",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/minnesota/brooklyn-park",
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
  { name: "Mid-Minnesota Legal Aid", desc: "Free civil legal help for low-income Brooklyn Park tenants facing eviction and deposit disputes." },
  { name: "HOME Line", desc: "Minnesota's free statewide tenant hotline and advocacy organization." },
  { name: "Hennepin County Housing Court", desc: "Where Brooklyn Park eviction cases are filed and heard." },
  { name: "City of Brooklyn Park — Housing resources", desc: "Local rental and housing-assistance resources for Brooklyn Park renters." },
  { name: "Minnesota Attorney General — Landlords & Tenants", desc: "Statewide guidance on deposits, repairs, and eviction." },
];

export default function BrooklynParkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Minnesota", href: "https://leaseplain.com/united-states/minnesota" },
          { name: "Brooklyn Park", href: "https://leaseplain.com/united-states/minnesota/brooklyn-park" },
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
                <span>Brooklyn Park</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Brooklyn Park, Minnesota
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Brooklyn Park Tenant Rights: Deposits &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Brooklyn Park has no rent control, but Minnesota's 2024 statewide law protects renters: a 14-day pre-eviction notice, an 8% late-fee cap, a 21-day deposit return, and a covenant of habitability.
              </p>
              <UsCityQuickLinks state="Minnesota" stateHref="/united-states/minnesota" currentHref="/united-states/minnesota/brooklyn-park" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Brooklyn Park Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> in Brooklyn Park — Minnesota has no statewide cap either.",
                  "A landlord must give a <strong>14-day pre-eviction notice</strong> before filing for nonpayment.",
                  "Deposits return within <strong>21 days</strong> with 1% interest; no statewide cap on the amount.",
                  "Late fees are capped at <strong>8%</strong> of the overdue rent and must be in writing.",
                  "Minnesota has a <strong>covenant of habitability</strong> with rent-escrow remedies; only a court can evict.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_minnesota_brooklyn_park_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Minnesota Law in Brooklyn Park</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Brooklyn Park renters are protected by Minnesota's statewide tenant law, substantially rewritten in 2023–24. Brooklyn Park, a large Hennepin County suburb northwest of Minneapolis, has no local rent cap. The headline protections: a landlord must give a <strong>14-day written pre-eviction notice</strong> before filing a nonpayment eviction (Minn. Stat. § 504B.321), and late fees are capped at <strong>8%</strong> of the overdue rent and must be set out in the written lease.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    There is no statewide security-deposit cap, but a deposit must be returned within <strong>21 days</strong> of the tenancy ending and your giving a forwarding address, with 1% annual interest; bad-faith retention adds a penalty. Minnesota's covenant of habitability (Minn. Stat. § 504B.161) lets tenants use rent escrow or an emergency tenant remedies action to force repairs, and only a court can evict — self-help lockouts are illegal.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Brooklyn Park Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Cap in Brooklyn Park — Know Your State Protections</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Brooklyn Park has no rent control, so your lease and proper notice govern increases. Your strongest protections are Minnesota's statewide rules: the 14-day pre-eviction notice before a nonpayment case, the 8% late-fee cap, the 21-day deposit return with 1% interest, and the covenant of habitability. If you get an eviction notice or your deposit is withheld, call HOME Line, Minnesota's free tenant hotline, or contact local legal aid.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Brooklyn Park Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Brooklyn Park Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="minnesota" citySlug="brooklyn-park" />

                <ContextCta variant="lease-check" ctaId="united_states_minnesota_brooklyn_park_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Brooklyn Park lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Minnesota and local Brooklyn Park rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Brooklyn Park?</h2>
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
