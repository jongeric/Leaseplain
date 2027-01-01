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
  title: "Arizona Tenant Rights (2026): Deposits, Evictions & the ARLTA | LeasePlain",
  description: "Arizona's 1.5-month deposit cap, the 14-business-day return, the 5-day nonpayment notice, and why there's no rent control. A plain-English guide for Phoenix and Tucson renters.",
  path: "/united-states/arizona",
  ogDescription: "The 1.5-month deposit cap, the 14-business-day return, the 5-day nonpayment notice, and Arizona's ban on local rent control. A plain-English guide for AZ renters.",
});

const protections = [
  "The security deposit (plus any prepaid rent) is capped at 1.5 months' rent (A.R.S. § 33-1321); any nonrefundable fee must be clearly labeled as nonrefundable.",
  "After move-out, the landlord has 14 business days to return the deposit with an itemized statement, once the tenant gives a written forwarding address.",
  "A nonpayment eviction starts with a 5-day written pay-or-quit notice (A.R.S. § 33-1368); paying what's owed stops the case.",
  "There is no rent control in Arizona — it is banned by statute (A.R.S. § 33-1329), so no city or county can cap rent — and there is no limit on the amount of an increase.",
  "For a month-to-month tenancy, a landlord must give 30 days' written notice to raise rent or end the tenancy (10 days for week-to-week).",
  "Late fees must be reasonable and stated in the lease (A.R.S. § 33-1368) — Arizona has no fixed percentage cap, so an unreasonable fee can be challenged.",
  "Arizona has a warranty of habitability; tenants can use repair-and-deduct (up to $300 or half a month's rent, whichever is greater) or self-help remedies when essential services are cut off.",
  "A landlord must give the tenant a copy of the ARLTA (or tell them where to read it) and disclose a known bed-bug history; self-help lockouts are illegal.",
];

const cities = [
  { name: "Phoenix", desc: "The state's largest rental market; ARLTA deposit and eviction rules, no rent control" },
  { name: "Tucson", desc: "Southern Arizona's biggest market with the same statewide protections" },
  { name: "Mesa", desc: "A large East Valley city; the 1.5-month deposit cap applies" },
  { name: "Scottsdale", desc: "A high-rent East Valley market; statewide ARLTA protections apply" },
];

const faqItems = [
  { q: "What is the security deposit limit in Arizona?", a: "Arizona caps the security deposit (plus any prepaid rent) at 1.5 months' rent under the ARLTA (A.R.S. § 33-1321). Any nonrefundable fee must be clearly labeled as nonrefundable in the lease. After you move out and give a written forwarding address, the landlord has 14 business days to return the deposit with an itemized statement of any deductions." },
  { q: "How much can a landlord charge for a late fee in Arizona?", a: "Arizona does not set a fixed percentage cap on late fees. Under A.R.S. § 33-1368, a late fee must be reasonable and stated in the lease. Because there's no hard cap, an unreasonably high late fee can be challenged — but there is no automatic 5% or 10% limit like some states have." },
  { q: "How fast can you be evicted in Arizona?", a: "Arizona evictions move quickly. A nonpayment case starts with a 5-day written pay-or-quit notice (A.R.S. § 33-1368); if you pay what's owed, the case generally stops. For a health-and-safety lease violation the notice can be as short as 5 days, and for other breaches it's typically 10 days to cure. Only a court can order an eviction, and self-help lockouts are illegal." },
  { q: "Is there rent control in Arizona?", a: "No. Rent control is banned by Arizona statute (A.R.S. § 33-1329), so no city or county can cap rent, and there is no limit on how much rent can be raised. For a month-to-month tenancy, a landlord must give 30 days' written notice to raise the rent (10 days for week-to-week). A fixed-term lease can't be changed mid-term." },
  { q: "How much notice to raise rent in Arizona?", a: "For a month-to-month tenancy, a landlord must give at least 30 days' written notice before raising rent or ending the tenancy (10 days for a week-to-week tenancy) under A.R.S. § 33-1375. There is no cap on the amount of the increase because Arizona bans rent control." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/arizona",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/arizona",
};

export default function ArizonaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Arizona", href: "https://leaseplain.com/united-states/arizona" },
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
                <span>Arizona</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Arizona Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Arizona caps security deposits at 1.5 months, gives landlords 14 business days to return
                them, and starts nonpayment evictions with a 5-day notice. Rent control is banned by
                statute. Here&apos;s what Arizona law provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Phoenix tenant rights", href: "/united-states/arizona/phoenix" },
                { label: "Tucson tenant rights", href: "/united-states/arizona/tucson" },
                { label: "Mesa tenant rights", href: "/united-states/arizona/mesa" },
                { label: "Chandler tenant rights", href: "/united-states/arizona/chandler" },
                { label: "Scottsdale tenant rights", href: "/united-states/arizona/scottsdale" },
                { label: "Gilbert tenant rights", href: "/united-states/arizona/gilbert" },
                { label: "Glendale tenant rights", href: "/united-states/arizona/glendale" },
                { label: "Tempe tenant rights", href: "/united-states/arizona/tempe" },
                { label: "Peoria tenant rights", href: "/united-states/arizona/peoria" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "The deposit (plus prepaid rent) is capped at <strong>1.5 months' rent</strong> (A.R.S. § 33-1321).",
                  "After move-out, the deposit comes back within <strong>14 business days</strong> with an itemized statement.",
                  "A nonpayment eviction starts with a <strong>5-day</strong> pay-or-quit notice (A.R.S. § 33-1368).",
                  "<strong>No rent control</strong> — banned by statute (A.R.S. § 33-1329); no cap on increases.",
                  "Month-to-month rent increases and terminations need <strong>30 days'</strong> written notice.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_arizona_after_takeaways" />
                <ReviewedByline updated="January 2027" jurisdiction="Arizona Residential Landlord and Tenant Act (A.R.S. Title 33, Ch. 10)" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Arizona Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Arizona residential tenancies are governed by the <em>Arizona Residential Landlord
                    and Tenant Act</em> (ARLTA), in Title 33 of the Arizona Revised Statutes. The ARLTA
                    caps the security deposit (plus any prepaid rent) at <strong>1.5 months&apos;
                    rent</strong> and gives the landlord <strong>14 business days</strong> after move-out
                    to return it with an itemized statement.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Evictions move fast — a nonpayment case starts with a <strong>5-day</strong>
                    pay-or-quit notice. There is <strong>no rent control</strong> (it&apos;s banned by
                    A.R.S. § 33-1329), and late fees aren&apos;t capped at a fixed percentage but must be
                    &quot;reasonable.&quot; Tenants still have habitability rights and repair-and-deduct remedies.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Arizona Tenant Protections</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">Arizona Cities</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_arizona_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your Arizona lease for a free plain-English review of its key terms and red flags.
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
                      { label: "Nevada Tenant Rights", href: "/united-states/nevada" },
                      { label: "California Tenant Rights", href: "/united-states/california" },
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
                  <strong>General information, not legal advice.</strong> Confirm with the Arizona Revised Statutes (Title 33) or an Arizona attorney.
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
