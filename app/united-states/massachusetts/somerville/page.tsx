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
  title: "Somerville MA Tenant Rights & Lease Review | Deposits, Late Fees | LeasePlain",
  description: "Your rights as a Somerville renter: the one-month deposit cap with treble damages, the 30-day late-fee rule, and why there's no rent control despite local support.",
  path: "/united-states/massachusetts/somerville",
});

const faqItems = [
  {
    q: "How much can my Somerville rent go up?",
    a: "There is no rent control in Massachusetts — it was banned statewide in 1994 — and Somerville has no local cap, so there is no percentage limit on a rent increase. For a tenancy at will, though, a landlord must give written notice equal to one full rental period (at least 30 days) before raising rent, and a fixed-term lease can't be changed mid-term. A late fee can't be charged until the rent is 30 or more days overdue (G.L. c. 186, § 15B(1)(c)).",
  },
  {
    q: "What is the security deposit limit in Somerville?",
    a: "Massachusetts caps the security deposit at one month's rent (G.L. c. 186, § 15B). The landlord must hold it in a separate interest-bearing Massachusetts bank account and pay the interest to you each year, give a signed statement of condition within 10 days of move-in, and return the deposit within 30 days of move-out with a sworn, itemized list for any deductions. Certain violations expose the landlord to treble (triple) damages plus interest and attorney's fees.",
  },
  {
    q: "How much notice to raise rent in Somerville?",
    a: "For a tenancy at will, a landlord must give written notice equal to one full rental period — at least 30 days — before raising rent or ending the tenancy. There is no statewide cap on the amount, and no rent control in Massachusetts. A late fee can't be charged until the rent is 30 or more days overdue.",
  },
  {
    q: "What can I do if my Somerville landlord won't make repairs?",
    a: "Massachusetts has a strong implied warranty of habitability and State Sanitary Code. Report serious problems to your local board of health or inspectional services in writing; if the landlord still won't fix them, you may be able to repair-and-deduct, withhold rent, or raise the conditions as a defense to an eviction. Keep written records and contact a legal-aid office for help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/massachusetts/somerville",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/massachusetts/somerville",
};

const protections = [
                      "Security deposits are capped at one month's rent (G.L. c. 186, § 15B), held in a separate interest-bearing Massachusetts bank account, with the interest paid to the tenant each year.",
                      "Within 10 days of move-in, a landlord who takes a deposit must give a signed statement of the unit's condition.",
                      "A deposit must be returned within 30 days after move-out, with a sworn itemized list for any deductions; certain violations expose the landlord to treble (triple) damages plus 5% interest and attorney's fees.",
                      "A late fee or interest for late rent can't be charged unless the rent is 30 or more days overdue (G.L. c. 186, § 15B(1)(c)).",
                      "There is no rent control in Massachusetts — banned statewide in 1994 — and no statewide cap on rent increases.",
                      "For an at-will tenancy, a landlord must give notice equal to one full rental period (at least 30 days) to raise rent or end the tenancy.",
                      "Massachusetts has a strong implied warranty of habitability and State Sanitary Code; tenants can report violations and may repair-and-deduct or withhold rent.",
                      "A nonpayment eviction requires a 14-day notice to quit; only a court can evict, and self-help lockouts are illegal.",
];

const redFlags = [
                      "A security deposit of more than one month's rent in Somerville, or one not held in a separate interest-bearing Massachusetts account.",
                      "No signed statement of condition within 10 days of move-in, or no annual interest paid on the deposit.",
                      "A deposit kept past 30 days after move-out, or deductions without a sworn, itemized list.",
                      "A late fee charged before the rent is 30 days overdue.",
                      "A rent increase during a fixed-term lease, or an at-will increase with less than a full rental period's notice.",
                      "A lockout or utility shutoff to force you out — only a court can evict in Massachusetts.",
];

const resources = [
  { name: "Somerville — Office of Housing Stability", desc: "City tenant resources and eviction-prevention help for Somerville renters." },
  { name: "Greater Boston Legal Services", desc: "Free civil legal help for low-income Somerville tenants facing eviction and deposit disputes." },
  { name: "Eastern Housing Court", desc: "Where Somerville eviction (summary process) cases are heard." },
  { name: "Somerville Inspectional Services", desc: "Enforces the State Sanitary Code; take habitability complaints here." },
  { name: "Massachusetts Attorney General — Consumer Advocacy", desc: "Statewide guidance on security deposits and landlord-tenant rights." },
];

export default function SomervillePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Massachusetts", href: "https://leaseplain.com/united-states/massachusetts" },
          { name: "Somerville", href: "https://leaseplain.com/united-states/massachusetts/somerville" },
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
                <Link href="/united-states/massachusetts" className="hover:underline">Massachusetts</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Somerville</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Somerville, Massachusetts
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Somerville Tenant Rights: Deposits &amp; Rent
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Somerville renters get Massachusetts's strong statewide protections — a one-month deposit cap, an interest-bearing account, and treble damages — plus a late fee that can't be charged until rent is 30 days late. Somerville has backed restoring rent control, but none is in effect.
              </p>
              <UsCityQuickLinks state="Massachusetts" stateHref="/united-states/massachusetts" currentHref="/united-states/massachusetts/somerville" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Somerville Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Security deposits are capped at <strong>one month's rent</strong>, in an <strong>interest-bearing</strong> MA account.",
                  "A deposit is returned within <strong>30 days</strong>; certain violations trigger <strong>treble damages</strong> plus fees.",
                  "A late fee can't be charged until rent is <strong>30 days</strong> overdue (G.L. c. 186, § 15B(1)(c)).",
                  "<strong>No rent control</strong> in Massachusetts — banned statewide in 1994.",
                  "An at-will increase needs <strong>one full rental period</strong> (30+ days) of notice.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_massachusetts_somerville_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Massachusetts Law in Somerville</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Somerville renters are protected by Massachusetts's statewide tenant law, which has some of the strictest <strong>security deposit</strong> rules in the country. Somerville has been a vocal supporter of restoring rent control, but the 1994 statewide ban remains, so no cap is in effect. The deposit is capped at <strong>one month's rent</strong>, must be held in a separate interest-bearing Massachusetts bank account with the interest paid to you each year, and must be returned within <strong>30 days</strong> of move-out with a sworn itemized list — certain violations expose the landlord to <strong>treble damages</strong>.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    There is no rent control in Massachusetts and no statewide cap on rent increases, but a tenancy at will can only be changed on <strong>one full rental period&apos;s</strong> notice (at least 30 days), and a late fee can't be charged until rent is <strong>30 days</strong> overdue (G.L. c. 186, § 15B(1)(c)). Massachusetts's warranty of habitability and State Sanitary Code let tenants report violations and, in some cases, repair-and-deduct or withhold rent, and only a court can evict.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Somerville Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Know Your Deposit Rights in Somerville</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Somerville's strongest protection is Massachusetts's deposit law. If your landlord took more than one month's rent, didn't put it in a separate interest-bearing account, skipped the statement of condition, or kept it past 30 days without a sworn itemized list, you may be owed treble (triple) damages plus interest and attorney's fees. Keep every receipt and written notice, and contact a legal-aid office if you need help.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Somerville Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Somerville Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="massachusetts" citySlug="somerville" />

                <ContextCta variant="lease-check" ctaId="united_states_massachusetts_somerville_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Somerville lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Massachusetts and local Somerville rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Massachusetts Tenant Rights", href: "/united-states/massachusetts" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Somerville?</h2>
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
