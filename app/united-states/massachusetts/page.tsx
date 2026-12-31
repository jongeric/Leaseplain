import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Globe, ChevronRight, Upload, CheckCircle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import ReviewedByline from "@/components/ReviewedByline";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import KeyTakeaways from "@/components/KeyTakeaways";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";
import { UsStateQuickLinks } from "@/components/UsQuickLinks";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Massachusetts Tenant Rights (2026): Deposits & Treble Damages | LeasePlain",
  description: "Massachusetts caps deposits at one month, with an interest-bearing account, a 30-day return, and treble damages. Plus the 30-day late-fee rule and why there's no rent control.",
  path: "/united-states/massachusetts",
  ogDescription: "One-month deposit cap with treble damages, the 30-day late-fee rule, and why Massachusetts has no rent control. A plain-English guide for MA renters.",
});

const protections = [
  "Security deposits are capped at one month's rent (G.L. c. 186, § 15B) and must be held in a separate, interest-bearing Massachusetts bank account, with the interest paid to the tenant each year.",
  "Within 10 days of move-in, a landlord who takes a deposit must give a signed statement of the unit's condition.",
  "A deposit must be returned within 30 days after the tenancy ends, with a sworn, itemized list for any deductions; certain violations expose the landlord to treble (triple) damages plus 5% interest and attorney's fees.",
  "A landlord cannot charge a late fee or interest for late rent unless the rent is 30 or more days overdue (G.L. c. 186, § 15B(1)(c)).",
  "There is no rent control in Massachusetts — it was banned statewide in 1994, and Chapter 40P bars cities from adopting it without the Legislature's approval.",
  "There is no statewide cap on rent increases; for an at-will tenancy, a landlord must give notice equal to one full rental period (at least 30 days) to raise rent or end the tenancy.",
  "Massachusetts has a strong implied warranty of habitability and State Sanitary Code; tenants can report violations and may repair-and-deduct or withhold rent.",
  "A nonpayment eviction requires a 14-day notice to quit; only a court can evict, and self-help lockouts and utility shutoffs are illegal.",
];

const cities = [
  { name: "Boston", desc: "The state's largest rental market; filed a 2023 rent-stabilization petition, but no cap is in effect" },
  { name: "Cambridge", desc: "A high-rent market that had rent control until the 1994 statewide ban" },
  { name: "Worcester", desc: "Statewide deposit and habitability protections in Central Massachusetts" },
  { name: "Somerville", desc: "An advocate for restoring rent control, but none is in effect" },
];

const faqItems = [
  { q: "What is the security deposit limit in Massachusetts?", a: "Massachusetts caps the security deposit at one month's rent (G.L. c. 186, § 15B) and has some of the strictest deposit rules in the country. The landlord must hold it in a separate, interest-bearing Massachusetts bank account and pay the tenant the interest each year, give a signed statement of condition within 10 days of move-in, and return the deposit within 30 days of move-out with a sworn, itemized list for any deductions. Certain violations expose the landlord to treble (triple) damages plus interest and attorney's fees." },
  { q: "Is there rent control in Massachusetts?", a: "No. Rent control was banned statewide by a 1994 ballot question, and Chapter 40P prohibits any city or town from adopting it without the Legislature's approval. Boston filed a home-rule petition for rent stabilization in 2023, and advocates pushed a statewide ballot question for 2026, but the Supreme Judicial Court removed that question from the ballot in June 2026. As of late 2026, no Massachusetts city has rent control and there is no statewide cap on rent increases." },
  { q: "How much can a landlord charge for a late fee in Massachusetts?", a: "A Massachusetts landlord cannot charge a late fee or interest for late rent unless the rent is 30 or more days overdue (G.L. c. 186, § 15B(1)(c)). A fee charged before the rent is 30 days late is not allowed, even if the lease says otherwise." },
  { q: "How much notice to raise rent in Massachusetts?", a: "For a tenancy at will, a landlord must give written notice equal to one full rental period — at least 30 days — before raising rent or ending the tenancy. There is no statewide cap on how much the rent can be raised. A fixed-term lease can't be changed mid-term unless the lease allows it." },
  { q: "What can I do if my Massachusetts landlord won't make repairs?", a: "Massachusetts has a strong implied warranty of habitability and a State Sanitary Code. Report serious problems to your local board of health or inspectional services in writing; if the landlord still won't fix them, you may be able to repair-and-deduct, withhold rent, or raise the conditions as a defense to an eviction. Keep written records and contact a legal-aid office for help." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/massachusetts",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/massachusetts",
};

export default function MassachusettsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Massachusetts", href: "https://leaseplain.com/united-states/massachusetts" },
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
                <span>Massachusetts</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Massachusetts Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Massachusetts caps security deposits at one month and backs it with some of the
                strictest deposit rules in the country — an interest-bearing account, a 30-day return,
                and treble damages. A late fee can&apos;t be charged until rent is 30 days late, and
                there is no rent control. Here&apos;s what Massachusetts law provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Boston tenant rights", href: "/united-states/massachusetts/boston" },
                { label: "Worcester tenant rights", href: "/united-states/massachusetts/worcester" },
                { label: "Springfield tenant rights", href: "/united-states/massachusetts/springfield" },
                { label: "Cambridge tenant rights", href: "/united-states/massachusetts/cambridge" },
                { label: "Lowell tenant rights", href: "/united-states/massachusetts/lowell" },
                { label: "Brockton tenant rights", href: "/united-states/massachusetts/brockton" },
                { label: "Quincy tenant rights", href: "/united-states/massachusetts/quincy" },
                { label: "New Bedford tenant rights", href: "/united-states/massachusetts/new-bedford" },
                { label: "Somerville tenant rights", href: "/united-states/massachusetts/somerville" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "Security deposits are capped at <strong>one month's rent</strong>, held in an <strong>interest-bearing</strong> MA account.",
                  "A deposit is returned within <strong>30 days</strong>; certain violations trigger <strong>treble damages</strong> plus fees.",
                  "A late fee can't be charged until rent is <strong>30 days</strong> overdue (G.L. c. 186, § 15B(1)(c)).",
                  "<strong>No rent control</strong> — banned statewide in 1994; the 2026 ballot question was struck by the SJC.",
                  "For a tenancy at will, a landlord must give <strong>one full rental period</strong> (30+ days) to raise rent.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_massachusetts_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Massachusetts General Laws, Chapter 186" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Massachusetts Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Massachusetts residential tenancies are governed mainly by <em>Chapter 186 of the
                    General Laws</em> and the State Sanitary Code. The headline rule is the
                    <strong> security deposit</strong>: it&apos;s capped at <strong>one month&apos;s
                    rent</strong>, must sit in a separate interest-bearing Massachusetts bank account,
                    and must be returned within <strong>30 days</strong> with a sworn itemized list —
                    and getting it wrong can cost a landlord <strong>treble damages</strong>.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    There is <strong>no rent control</strong> — it was banned statewide in 1994, and
                    Chapter 40P keeps cities from reinstating it without the Legislature. A late fee
                    can&apos;t be charged until rent is <strong>30 days</strong> overdue, and an at-will
                    tenancy needs a full rental period&apos;s notice (30+ days) for a rent increase.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Massachusetts Tenant Protections</h2>
                  <ul className="flex flex-col gap-3">
                    {protections.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">Massachusetts Cities</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_massachusetts_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your Massachusetts lease for a free plain-English review of its key terms and red flags.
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
                      { label: "Rent Control by State", href: "/united-states/rent-control-by-state" },
                      { label: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state" },
                      { label: "Eviction Notice Periods by State", href: "/united-states/eviction-notice-periods-by-state" },
                      { label: "United States Overview", href: "/united-states" },
                      { label: "Maine Tenant Rights", href: "/united-states/maine" },
                      { label: "Connecticut Tenant Rights", href: "/united-states/connecticut" },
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
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800">
                  <strong>General information, not legal advice.</strong> Confirm with Massachusetts G.L. c. 186, your local board of health, or a Massachusetts attorney.
                </div>
              </aside>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
