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
  title: "Minnesota Tenant Rights (2026): St. Paul Rent Cap & Deposits | LeasePlain",
  description: "St. Paul's 3% rent stabilization cap, Minnesota's 14-day pre-eviction notice, the 21-day deposit return, and the 8% late-fee cap. A plain-English guide for Minnesota renters.",
  path: "/united-states/minnesota",
  ogDescription: "St. Paul's 3% rent cap, Minnesota's 14-day pre-eviction notice, the 21-day deposit return, and the 8% late-fee cap.",
});

const protections = [
  "St. Paul caps rent increases at 3% in any 12-month period under its voter-enacted rent stabilization ordinance; no other Minnesota city has a rent cap.",
  "Before filing a nonpayment eviction, a landlord must give a 14-day written pre-eviction notice (Minn. Stat. § 504B.321), in effect since January 1, 2024.",
  "There is no statewide security-deposit cap, but a deposit must be returned within 21 days of the tenancy ending and the tenant giving a forwarding address (5 days if the building is condemned), with 1% annual interest.",
  "A landlord who keeps a deposit in bad faith can owe the amount plus a penalty.",
  "Late fees are capped at 8% of the overdue rent and must be agreed to in writing (Minn. Stat. § 504B.177).",
  "Minnesota has a covenant of habitability (Minn. Stat. § 504B.161); tenants can use rent escrow or an emergency tenant remedies action to force repairs.",
  "Tenants have the right to organize, and Minnesota has expanded expungement of eviction records.",
  "Only a court can evict a tenant — self-help lockouts and utility shutoffs are illegal.",
];

const cities = [
  { name: "St. Paul", desc: "Voter-enacted 3% rent stabilization cap — the only rent cap in Minnesota" },
  { name: "Minneapolis", desc: "No rent cap, but city tenant-protection ordinances on deposits and screening" },
  { name: "Rochester", desc: "Statewide protections in Minnesota's fast-growing med-tech city" },
  { name: "Duluth", desc: "Statewide protections on Lake Superior's North Shore" },
];

const faqItems = [
  { q: "Is there rent control in Minnesota?", a: "Only in St. Paul. St. Paul voters enacted a rent stabilization ordinance that caps rent increases at 3% in any 12-month period, with exception paths for larger increases and an exemption for newer construction. Minneapolis voters authorized rent stabilization in 2021, but the city has not adopted an ordinance, so there is no cap there. No other Minnesota city has rent control, and there is no statewide cap." },
  { q: "How much notice before eviction in Minnesota?", a: "Since January 1, 2024, a landlord must give a 14-day written pre-eviction notice before filing a nonpayment eviction (Minn. Stat. § 504B.321). The notice must state the amount owed. Only a court can order an eviction — a landlord cannot lock you out or shut off utilities to force you out." },
  { q: "What is the security deposit limit in Minnesota?", a: "There is no statewide cap on the amount (though some cities, like Minneapolis, limit it). A deposit must be returned within 21 days of the tenancy ending and your giving a forwarding address — 5 days if the building is condemned — with 1% annual interest. A landlord who keeps it in bad faith can owe the amount plus a penalty." },
  { q: "How much can a landlord charge for a late fee in Minnesota?", a: "Late fees are capped at 8% of the overdue rent, and the fee must be agreed to in writing in the lease (Minn. Stat. § 504B.177). A fee above 8%, or one not set out in the written lease, is not enforceable." },
  { q: "How much can my rent go up in St. Paul?", a: "St. Paul caps rent increases at 3% in any 12-month period. A landlord can seek an exception: a self-certification path allows an increase between 3% and 8%, and larger increases require city review. Buildings whose first certificate of occupancy was issued after December 31, 2004 are exempt — an exemption made permanent in 2025. The Department of Safety and Inspections administers the program." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/minnesota",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/minnesota",
};

export default function MinnesotaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Minnesota", href: "https://leaseplain.com/united-states/minnesota" },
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
                <span>Minnesota</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Minnesota Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                St. Paul is the only Minnesota city with a rent cap — 3% a year. Statewide,
                Minnesota rewrote its renter law in 2023–24, adding a 14-day pre-eviction notice,
                an 8% late-fee cap, and stronger deposit rules. Here&apos;s what Minnesota law
                provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Minneapolis tenant rights", href: "/united-states/minnesota/minneapolis" },
                { label: "St. Paul tenant rights", href: "/united-states/minnesota/st-paul" },
                { label: "Rochester tenant rights", href: "/united-states/minnesota/rochester" },
                { label: "Duluth tenant rights", href: "/united-states/minnesota/duluth" },
                { label: "Bloomington tenant rights", href: "/united-states/minnesota/bloomington" },
                { label: "Brooklyn Park tenant rights", href: "/united-states/minnesota/brooklyn-park" },
                { label: "Plymouth tenant rights", href: "/united-states/minnesota/plymouth" },
                { label: "St. Cloud tenant rights", href: "/united-states/minnesota/st-cloud" },
                { label: "Woodbury tenant rights", href: "/united-states/minnesota/woodbury" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "<strong>St. Paul</strong> caps rent increases at <strong>3%</strong> a year — the only rent cap in Minnesota.",
                  "A landlord must give a <strong>14-day pre-eviction notice</strong> before filing for nonpayment (since Jan 1, 2024).",
                  "Deposits return within <strong>21 days</strong> with 1% interest; no statewide cap on the amount.",
                  "Late fees are capped at <strong>8%</strong> of the overdue rent and must be in writing.",
                  "Minnesota has a <strong>covenant of habitability</strong> with rent-escrow remedies; only a court can evict.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_minnesota_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Minnesota Statutes, Chapter 504B" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Minnesota Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Minnesota residential tenancies are governed by <em>Minnesota Statutes, Chapter
                    504B</em>, which the Legislature substantially rewrote in 2023–24. Key additions
                    include a <strong>14-day pre-eviction notice</strong> for nonpayment, an
                    <strong> 8% cap on late fees</strong>, stronger deposit and habitability rules,
                    and expanded expungement of eviction records.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    There is no statewide rent control. <strong>St. Paul</strong> is the only city
                    with a cap — a voter-enacted <strong>3% rent stabilization</strong> ordinance.
                    Minneapolis voters authorized rent stabilization in 2021, but the city has not
                    adopted an ordinance, so no cap is in effect there.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Minnesota Tenant Protections</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">Minnesota Cities</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_minnesota_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your Minnesota lease for a free plain-English review of its key terms and red flags.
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
                      { label: "Illinois Tenant Rights", href: "/united-states/illinois" },
                      { label: "Colorado Tenant Rights", href: "/united-states/colorado" },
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
                  <strong>General information, not legal advice.</strong> Confirm with Minnesota Statutes Chapter 504B, the St. Paul ordinance, or a Minnesota attorney.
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
