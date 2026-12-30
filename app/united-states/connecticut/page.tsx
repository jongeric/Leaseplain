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
  title: "Connecticut Tenant Rights (2026): Fair Rent Commissions & Deposits | LeasePlain",
  description: "Connecticut's Fair Rent Commissions (now required in towns of 25,000+), the two-month deposit cap (one month for tenants 62+), the 21-day return, and just-cause protection. A plain-English guide.",
  path: "/united-states/connecticut",
  ogDescription: "Connecticut's Fair Rent Commissions, the two-month deposit cap (one month for 62+), the 21-day return, and just-cause protection for older and disabled tenants.",
});

const protections = [
  "Security deposits are capped at two months' rent — or one month's rent for a tenant who is 62 or older (Conn. Gen. Stat. § 47a-21).",
  "A deposit must be returned within 21 days of the tenancy ending, or 15 days after the landlord receives the tenant's forwarding address, whichever is later, with interest at the state deposit-index rate.",
  "A landlord who wrongfully withholds a deposit can owe twice the amount wrongfully withheld.",
  "No statewide rent control, but Fair Rent Commissions — required in every municipality of 25,000 or more since 2023 (Public Act 22-30) — can review a rent they find excessive or unconscionable and order it reduced.",
  "Tenants who are 62 or older or who have a disability, in buildings of five or more units, can be evicted only for enumerated good cause (Conn. Gen. Stat. § 47a-23c).",
  "Since January 1, 2024, landlords of buildings with five or more units must give new and renewing tenants written notice of their § 47a-23c rights.",
  "Retaliation against a tenant for asserting legal rights is prohibited (Conn. Gen. Stat. § 47a-20), and only a court can evict — self-help lockouts are illegal.",
  "A tenant gets a 9-day grace period before a nonpayment eviction can begin, and the notice to quit is at least 3 days.",
];

const cities = [
  { name: "Hartford", desc: "State capital with a long-standing Fair Rent Commission" },
  { name: "New Haven", desc: "Active Fair Rent Commission and a Superior Court housing session" },
  { name: "Bridgeport", desc: "Connecticut's largest city, with its own Fair Rent Commission" },
  { name: "Stamford", desc: "High-cost Fairfield County market with a Fair Rent Commission" },
];

const faqItems = [
  { q: "Is there rent control in Connecticut?", a: "There is no statewide rent cap. But since 2023, every Connecticut municipality with a population of 25,000 or more must have a Fair Rent Commission (Public Act 22-30). A Fair Rent Commission can review a rent increase you believe is excessive or unconscionable and order it reduced. If you think an increase is unfair, file a complaint with your city's Fair Rent Commission." },
  { q: "What is the security deposit limit in Connecticut?", a: "Connecticut caps the security deposit at two months' rent — or one month's rent for a tenant who is 62 or older (Conn. Gen. Stat. § 47a-21). The deposit must be returned within 21 days of the tenancy ending (or 15 days after the landlord gets your forwarding address, whichever is later), with interest. A landlord who wrongfully withholds it can owe twice the amount." },
  { q: "Can my landlord evict me without cause in Connecticut?", a: "For most tenants there is no general just-cause rule — a month-to-month tenancy can be ended with a notice to quit for lapse of time. But tenants who are 62 or older or who have a disability, living in buildings of five or more units, can be evicted only for enumerated good cause (Conn. Gen. Stat. § 47a-23c). Only a court can evict, and retaliation is prohibited." },
  { q: "How much notice to raise rent in Connecticut?", a: "There is no single statutory notice period for a rent increase in Connecticut, but a change to a month-to-month tenancy generally requires notice equal to the rent period. There is no statewide cap on the amount, but your city's Fair Rent Commission can review an increase you believe is excessive or unconscionable." },
  { q: "Which Connecticut cities have a Fair Rent Commission?", a: "Every municipality with a population of 25,000 or more has been required to have one since July 1, 2023 — that includes Hartford, New Haven, Bridgeport, Stamford, Waterbury, Norwalk, New Britain, West Haven, Danbury and many others. Some smaller towns also have them voluntarily. The state Department of Housing maintains a list." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/connecticut",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/connecticut",
};

export default function ConnecticutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Connecticut", href: "https://leaseplain.com/united-states/connecticut" },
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
                <span>Connecticut</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Connecticut Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Connecticut has no statewide rent control, but a 2022 law made Fair Rent
                Commissions mandatory in every city of 25,000 or more — giving renters a place to
                challenge an excessive increase. The state also caps deposits and protects older
                and disabled tenants from no-cause eviction. Here&apos;s what Connecticut law provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Hartford tenant rights", href: "/united-states/connecticut/hartford" },
                { label: "New Haven tenant rights", href: "/united-states/connecticut/new-haven" },
                { label: "Bridgeport tenant rights", href: "/united-states/connecticut/bridgeport" },
                { label: "Stamford tenant rights", href: "/united-states/connecticut/stamford" },
                { label: "Waterbury tenant rights", href: "/united-states/connecticut/waterbury" },
                { label: "Norwalk tenant rights", href: "/united-states/connecticut/norwalk" },
                { label: "New Britain tenant rights", href: "/united-states/connecticut/new-britain" },
                { label: "West Haven tenant rights", href: "/united-states/connecticut/west-haven" },
                { label: "Danbury tenant rights", href: "/united-states/connecticut/danbury" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "Every Connecticut city of <strong>25,000+</strong> must have a <strong>Fair Rent Commission</strong> (since 2023) that can order an excessive or unconscionable rent reduced.",
                  "Security deposits are capped at <strong>two months' rent</strong> — <strong>one month</strong> for tenants <strong>62 or older</strong>.",
                  "Deposits return within <strong>21 days</strong> with interest; wrongful withholding can cost the landlord <strong>double</strong>.",
                  "Tenants <strong>62+ or with a disability</strong> in 5+ unit buildings have <strong>just-cause</strong> eviction protection (§ 47a-23c).",
                  "<strong>No statewide rent cap</strong>, but a 9-day grace period and anti-retaliation rules apply.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_connecticut_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Connecticut General Statutes, Chapter 831" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Connecticut Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Connecticut residential tenancies are governed by the <em>General Statutes,
                    Chapter 831</em>. There is no statewide rent control, but the state&apos;s most
                    distinctive tool is the <strong>Fair Rent Commission</strong>. Public Act 22-30
                    (2022) required every municipality with a population of <strong>25,000 or more</strong>
                    to establish one by July 1, 2023. A Fair Rent Commission can review a rent it finds
                    <strong> excessive or unconscionable</strong> and order it reduced.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Connecticut also caps security deposits (<strong>two months&apos; rent</strong>, or
                    <strong> one month</strong> for tenants 62 or older), requires their return within
                    <strong> 21 days</strong> with interest, and gives <strong>just-cause</strong>
                    eviction protection to tenants who are 62 or older or who have a disability in
                    buildings of five or more units.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Connecticut Tenant Protections</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">Connecticut Cities</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_connecticut_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your Connecticut lease for a free plain-English review of its key terms and red flags.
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
                      { label: "New York Tenant Rights", href: "/united-states/new-york" },
                      { label: "New Jersey Tenant Rights", href: "/united-states/new-jersey" },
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
                  <strong>General information, not legal advice.</strong> Confirm with the Connecticut General Statutes, your city's Fair Rent Commission, or a Connecticut attorney.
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
