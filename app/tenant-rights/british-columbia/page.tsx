import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, ChevronRight, Upload, AlertTriangle, CheckCircle } from "lucide-react";
import ArticleSchema from "@/components/ArticleSchema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FAQAccordion from "@/components/FAQAccordion";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";
import ReviewedBy from "@/components/ReviewedBy";
import ReviewedByline from "@/components/ReviewedByline";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "BC Tenant Rights: Residential Tenancy Act Guide (2026)",
  description: "Your rights as a BC tenant under the Residential Tenancy Act: deposit caps, 2.2% rent cap, eviction notice rules, repairs, and RTB disputes.",
  path: "/tenant-rights/british-columbia",
  keywords: ["BC tenant rights", "Residential Tenancy Act BC", "landlord and tenant act BC", "renter rights BC", "RTB British Columbia"],
});

const depositRules = [
  "Security deposit: maximum one-half of one month's rent",
  "Pet damage deposit: maximum one-half of one month's rent (separate from security deposit)",
    "After the tenancy ends and you give your forwarding address in writing, the landlord has 15 days to return the deposit with any interest, or apply to the RTB to keep it",
  "If the landlord does nothing within 15 days, you can apply for its return and the landlord may be ordered to pay double",
  "Interest is owed at the rate the province sets each year (0% for 2026, 0.95% for 2025)",
  "A landlord who doesn't offer the move-out inspection properly (at least 2 opportunities) and complete the Condition Inspection Report may lose the right to claim against the deposit",
];

const rentIncreaseRules = [
  "Rent can only be increased once in any 12-month period",
  "Landlord must give at least 3 full months written notice before any rent increase takes effect",
    "The limit is 2.2% for increases taking effect in 2027 (2.3% in 2026), set from BC inflation",
  "The notice must be on Form RTB-7 and state the exact dollar amount and start date",
  "Above the limit only if you agree in a signed written agreement or the RTB approves an additional rent increase",
];

const noticeToEndTenancy = [
  { who: "Tenant", period: "1 month", reason: "Any reason. Must be received before the day rent is due, a full rental month before the move-out date. Also needed to leave when a fixed term ends." },
  { who: "Landlord", period: "3 months", reason: "Landlord or close family member will occupy the unit (RTB-32L form; reduced from 4 months effective June 18, 2025)" },
  { who: "Landlord", period: "3 months", reason: "Sale of the property (buyer intends to occupy) (RTB-32P form)" },
  { who: "Landlord", period: "4 months", reason: "Demolition or conversion (with permits; Four Month Notice, RTB-29). Renovations need an RTB order that takes effect at least 4 months after it's made." },
  { who: "Landlord", period: "1 month", reason: "Cause, such as disturbing others, damage or not following the tenancy agreement (One Month Notice, RTB-33). You have 10 days to dispute." },
  { who: "Landlord", period: "10 days", reason: "Unpaid rent or utilities (10 Day Notice, RTB-30). You have 5 days to pay in full or dispute it." },
];

const bcRedFlags = [
  "Lease requiring more than half a month's rent as a security deposit — illegal in BC",
  "Rent increase notice shorter than 3 full months — insufficient under the RTA",
  "Lease waiving the landlord's obligation to complete a move-in condition inspection",
  "Clause attempting to charge rent increases above the annual CPI cap without RTB approval",
  "No mention of dispute resolution rights through the Residential Tenancy Branch",
];

const faqItems = [
  { q: "How much can a BC landlord charge for a security deposit?", a: "Up to half of the first month's rent, plus a pet damage deposit of up to another half month's rent. After the tenancy ends and you've given your forwarding address in writing, the landlord has 15 days to return them with any interest owed, or apply to the RTB to keep them." },
  { q: "How much can a BC landlord raise rent in 2027?", a: "Up to 2.2% for increases that take effect in 2027 (it was 2.3% in 2026). Landlords must give three full months' written notice on Form RTB-7, and rent can only be raised once every 12 months. Our BC rent increase rules page has worked examples and the dispute steps." },
  { q: "What is the BC Residential Tenancy Branch?", a: "The Residential Tenancy Branch (RTB) is the provincial office that resolves disputes between landlords and tenants in BC. You can apply for dispute resolution online. The filing fee is $100, and it can be waived for low income or recent extraordinary expenses." },
  { q: "Is the BC Landlord and Tenant Act the same as the Residential Tenancy Act?", a: "Yes. BC's landlord and tenant law for most homes is the Residential Tenancy Act (SBC 2002, c. 78), often searched as the \"Landlord and Tenant Act\". Manufactured home park tenancies have a separate Act." },
  { q: "How much notice must a BC landlord give to end a tenancy?", a: "It depends on the reason: 3 months for landlord's or buyer's use of the property, 4 months for demolition or conversion (renovations need an RTB order that takes effect at least 4 months after it's made), and 10 days for unpaid rent (which the tenant can dispute or pay to cancel)." },
  { q: "Can a BC landlord keep my deposit for normal wear and tear?", a: "No. Landlords can only deduct from a deposit for damage beyond normal wear and tear, unpaid rent, or other amounts owed under the tenancy agreement — and only with proper documentation, such as a move-in/move-out condition inspection report." },
];

export default function BritishColumbiaTenantRightsPage() {
  return (
    <>
      <ArticleSchema
        headline="BC Tenant Rights: Guide to the Residential Tenancy Act"
        description="Your rights as a BC tenant under the Residential Tenancy Act: deposits, rent increases (2.2% for 2027), notice to end a tenancy, evictions and RTB disputes."
        url="https://leaseplain.com/tenant-rights/british-columbia"
        datePublished="2026-05-06"
        dateModified="2026-12-26"
        keywords={["BC tenant rights", "Residential Tenancy Act BC", "landlord and tenant act BC", "renter rights BC", "RTB British Columbia"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Tenant Rights", href: "https://leaseplain.com/tenant-rights" },
        { name: "British Columbia", href: "https://leaseplain.com/tenant-rights/british-columbia" },
      ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": "https://leaseplain.com/tenant-rights/british-columbia",
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": ["h1", ".speakable-summary"],
        },
      }).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <Navbar />

      <main id="main-content">
        {/* Hero */}
        <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
              <Link href="/" className="hover:underline">Home</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/tenant-rights" className="hover:underline">Tenant Rights</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <span>British Columbia</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              BC Tenant Rights
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              BC Tenant Rights: Guide to the Residential Tenancy Act
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              In BC, the <em>Residential Tenancy Act</em> (often searched as the BC Landlord and Tenant
              Act) sets your rights as a tenant. Your landlord can take a deposit of up to half a
              month&apos;s rent, raise rent once a year (by up to 2.2% in 2027), and end your tenancy only
              for a reason the Act allows. The Residential Tenancy Branch (RTB) decides disputes.
              For key BC numbers, calculators, and city guides, visit our{" "}
              <Link href="/canada/british-columbia" className="text-blue-600 hover:underline">Renting in BC hub</Link>.
            </p>
          </div>
        </section>

        {/* Content + sidebar */}
        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              <ContextCta variant="lease-check" province="BC" ctaId="tenant_rights_british_columbia_after_intro" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">BC Residential Tenancy Act Overview</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  The <em>Residential Tenancy Act</em> (RSBC 2002, c. 78) governs the relationship
                  between landlords and tenants in BC. It applies to most residential tenancies —
                  including apartments, houses, basement suites, and secondary suites — but not to
                  co-operative housing, some transitional housing, or accommodation with shared
                  facilities (such as a room in a shared house where the landlord also lives).
                </p>
                <p className="text-slate-700 leading-relaxed mb-4">
                  The <strong>Residential Tenancy Branch (RTB)</strong> is the government body
                  responsible for resolving disputes under the RTA. You can apply for dispute resolution
                  online or in person; the filing fee is $100 and can be waived for low income or recent
                  extraordinary expenses.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  BC tenants have strong protections around security deposits, rent increases,
                  condition inspections, and the right to assign or sublet their tenancy. Many
                  provisions are similar to Ontario&apos;s RTA, but the deposit rules and rent increase
                  caps differ significantly.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Security Deposits in BC</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  BC has some of the most specific security deposit rules in Canada:
                </p>
                <ul className="flex flex-col gap-3">
                  {depositRules.map((rule) => (
                    <li key={rule} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {rule}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 bg-amber-50 border border-amber-100 rounded-xl p-4">
                  <p className="text-sm text-amber-800 leading-relaxed">
                    <strong>Important:</strong> In BC, a landlord who fails to complete a move-in
                    condition inspection cannot later claim against the security deposit for damages.
                    Always insist on a written condition inspection at both move-in and move-out.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Rent Increases in BC</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  BC limits both how much and how often rent can rise. For worked examples, the
                  year-by-year limits and how to dispute an increase, see{" "}
                  <Link href="/blog/bc-rent-increase-rules" className="text-blue-600 hover:underline">BC rent increase rules for 2027</Link>.
                </p>
                <ul className="flex flex-col gap-3">
                  {rentIncreaseRules.map((rule) => (
                    <li key={rule} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Notice to End Tenancy in BC</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  BC law specifies different notice periods depending on who is ending the tenancy
                  and why:
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-50">
                        <th className="text-left p-3 border border-slate-100 font-semibold text-slate-700">Who</th>
                        <th className="text-left p-3 border border-slate-100 font-semibold text-slate-700">Notice</th>
                        <th className="text-left p-3 border border-slate-100 font-semibold text-slate-700">Reason</th>
                      </tr>
                    </thead>
                    <tbody>
                      {noticeToEndTenancy.map((row) => (
                        <tr key={`${row.who}-${row.reason}`} className="border-b border-slate-100">
                          <td className="p-3 text-slate-700 font-medium border border-slate-100">{row.who}</td>
                          <td className="p-3 text-slate-700 border border-slate-100">
                            <span className="font-semibold text-blue-700">{row.period}</span>
                          </td>
                          <td className="p-3 text-slate-600 border border-slate-100">{row.reason}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Fixed-term leases usually continue month to month when the term ends; a landlord can
                  only require you to leave at the end of a term for a sublet or if they or a close family
                  member will move in.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Red Flags in BC Leases</h2>
                <div className="flex flex-col gap-3">
                  {bcRedFlags.map((flag) => (
                    <div key={flag} className="flex items-start gap-3">
                      <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <p className="text-sm text-slate-700 leading-relaxed">{flag}</p>
                    </div>
                  ))}
                </div>
              </div>

              <ContextCta variant="lawyer" province="BC" ctaId="tenant_rights_british_columbia_lawyer_before_faq" />
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Analyze your BC lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Upload your BC rental agreement and our AI will flag clauses that may not comply
                  with the Residential Tenancy Act.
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
                    { label: "BC Rent Increase Rules (2027)", href: "/blog/bc-rent-increase-rules" },
                    { label: "BC Security Deposit Rules", href: "/blog/bc-security-deposit-rules" },
                    { label: "How Much Notice to End a Tenancy in BC", href: "/blog/bc-notice-to-end-tenancy" },
                    { label: "Rent Increase Rules by Province", href: "/rent-increase-rules-canada" },
                    { label: "Security Deposit Limits by Province", href: "/security-deposit-limits-canada" },
                    { label: "Renting in BC: Key Numbers & City Guides", href: "/canada/british-columbia" },
                    { label: "BC Rent Increase History (2003–2027)", href: "/bc-rent-increase-history" },
                    { label: "Canadian Tenant Rights", href: "/tenant-rights/canada" },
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

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                <h3 className="font-semibold text-slate-800 mb-2 text-sm">BC Resources</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  <strong>Residential Tenancy Branch:</strong>{" "}
                  <span className="text-blue-600">gov.bc.ca/tenants</span>
                  <br /><br />
                  File disputes online, access the RTB policy guidelines, and download standard lease forms.
                </p>
              </div>
            </aside>
          </div>
        </section>
        <ReviewedBy path="/tenant-rights/british-columbia" />
              <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="residential tenancy statutes and tribunal rules" />
        </div>
      </main>

      <Footer />
    </div>
    </>
  );
}
