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
  title: "Virginia Tenant Rights (2026): Deposits, Late Fees & the VRLTA | LeasePlain",
  description: "Virginia's two-month deposit cap, 45-day return, the 10% late-fee cap, and the new 14-day pay-or-quit notice under the VRLTA. A plain-English guide for VA renters.",
  path: "/united-states/virginia",
  ogDescription: "The two-month deposit cap, the 10% late-fee cap, and the new 14-day pay-or-quit notice under Virginia's VRLTA. A plain-English guide for VA renters.",
});

const protections = [
  "Security deposits are capped at two months' rent (Va. Code § 55.1-1226), even if the lease says otherwise, and must be returned within 45 days of move-out with an itemized written statement for any deductions.",
  "A landlord must give a written move-in inspection report within 5 days, and for the move-out inspection (within 72 hours of move-out) must tell the tenant in writing of their right to be present.",
  "Late fees are capped at 10% of the monthly rent or 10% of the unpaid balance, whichever is less (Va. Code § 55.1-1204), and must be stated in the lease.",
  "A nonpayment eviction now requires a 14-day written pay-or-quit notice — raised from 5 days effective July 1, 2026 (Va. Code § 55.1-1245).",
  "There is no rent control in Virginia and no statewide cap on rent increases; for a month-to-month tenancy, a landlord must give proper written notice (generally 30 days) to raise rent or end the tenancy.",
  "Tenants who are victims of family abuse, sexual abuse, or certain crimes have the right to terminate the lease early with proper documentation (Va. Code § 55.1-1236).",
  "Virginia has an implied warranty of habitability and tenant remedies, including limited repair-and-deduct and rent escrow with the court.",
  "A landlord cannot use self-help eviction (lockouts, utility shutoffs) or retaliate against a tenant for asserting legal rights.",
];

const cities = [
  { name: "Virginia Beach", desc: "The state's largest city; VRLTA deposit, late-fee, and notice protections" },
  { name: "Richmond", desc: "The capital; statewide VRLTA protections with no local rent cap" },
  { name: "Arlington", desc: "A high-rent Northern Virginia market; VRLTA protections, no rent control" },
  { name: "Alexandria", desc: "A high-rent NoVA city; statewide VRLTA protections apply" },
];

const faqItems = [
  { q: "What is the security deposit limit in Virginia?", a: "Virginia caps the security deposit at two months' rent under the VRLTA (Va. Code § 55.1-1226), even if the lease tries to charge more. The landlord must return the deposit within 45 days of the end of the tenancy, with an itemized written statement for any deductions. Virginia also requires a written move-in inspection report within 5 days and gives the tenant the right to be present at the move-out inspection." },
  { q: "How much can a landlord charge for a late fee in Virginia?", a: "Under Va. Code § 55.1-1204, a late fee can't exceed 10% of the monthly rent or 10% of the unpaid balance, whichever is less, and the fee must be written into the lease. A larger late fee, or one not stated in the lease, is not enforceable." },
  { q: "How much notice before eviction for nonpayment in Virginia?", a: "Effective July 1, 2026, a landlord must give a 14-day written pay-or-quit notice before filing a nonpayment eviction — raised from the previous 5-day notice (Va. Code § 55.1-1245). If you pay the full amount owed within that window, the case generally can't proceed. Only a court can order an eviction; lockouts and utility shutoffs are illegal." },
  { q: "Is there rent control in Virginia?", a: "No. Virginia has no rent control and no statewide cap on how much rent can be raised, and localities do not set their own rent caps. For a month-to-month tenancy, a landlord generally must give at least 30 days' written notice to raise the rent or end the tenancy. A fixed-term lease can't be changed mid-term unless the lease allows it." },
  { q: "Can I break my Virginia lease if I'm a victim of abuse?", a: "Yes. Under Va. Code § 55.1-1236, a tenant who is a victim of family abuse, sexual abuse, or certain other crimes can terminate the lease early by giving written notice with the required documentation (such as a protective order or police report). Active-duty military tenants also have early-termination rights under federal law." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/virginia",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/virginia",
};

export default function VirginiaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Virginia", href: "https://leaseplain.com/united-states/virginia" },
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
                <span>Virginia</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Virginia Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Virginia&apos;s VRLTA caps security deposits at two months, caps late fees at 10%, and
                now requires a 14-day pay-or-quit notice before a nonpayment eviction. There is no rent
                control. Here&apos;s what Virginia law provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Virginia Beach tenant rights", href: "/united-states/virginia/virginia-beach" },
                { label: "Norfolk tenant rights", href: "/united-states/virginia/norfolk" },
                { label: "Chesapeake tenant rights", href: "/united-states/virginia/chesapeake" },
                { label: "Richmond tenant rights", href: "/united-states/virginia/richmond" },
                { label: "Newport News tenant rights", href: "/united-states/virginia/newport-news" },
                { label: "Alexandria tenant rights", href: "/united-states/virginia/alexandria" },
                { label: "Hampton tenant rights", href: "/united-states/virginia/hampton" },
                { label: "Roanoke tenant rights", href: "/united-states/virginia/roanoke" },
                { label: "Arlington tenant rights", href: "/united-states/virginia/arlington" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "Security deposits are capped at <strong>two months' rent</strong> (§ 55.1-1226), returned within <strong>45 days</strong>.",
                  "Late fees are capped at <strong>10%</strong> of the monthly rent or unpaid balance, whichever is less.",
                  "A nonpayment eviction now needs a <strong>14-day</strong> pay-or-quit notice (raised from 5 days on July 1, 2026).",
                  "<strong>No rent control</strong> in Virginia and no statewide cap on increases.",
                  "Victims of family or sexual abuse can <strong>end the lease early</strong> with documentation (§ 55.1-1236).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_virginia_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Virginia Residential Landlord and Tenant Act (Va. Code Title 55.1)" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Virginia Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Most Virginia residential tenancies are governed by the <em>Virginia Residential
                    Landlord and Tenant Act</em> (VRLTA), in Title 55.1 of the Code. The VRLTA caps
                    security deposits at <strong>two months&apos; rent</strong>, requires the deposit
                    back within <strong>45 days</strong> with an itemized statement, and caps late fees
                    at <strong>10%</strong> of the monthly rent or unpaid balance.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    A major 2026 change: the nonpayment pay-or-quit notice rose from 5 days to
                    <strong> 14 days</strong> effective July 1, 2026. There is <strong>no rent
                    control</strong> in Virginia, but tenants have move-in inspection rights, early
                    termination for abuse survivors, and protection from self-help eviction.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Virginia Tenant Protections</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">Virginia Cities</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_virginia_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your Virginia lease for a free plain-English review of its key terms and red flags.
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
                      { label: "Maryland Tenant Rights", href: "/united-states/maryland" },
                      { label: "Massachusetts Tenant Rights", href: "/united-states/massachusetts" },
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
                  <strong>General information, not legal advice.</strong> Confirm with the Code of Virginia (Title 55.1), Virginia DHCD, or a Virginia attorney.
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
