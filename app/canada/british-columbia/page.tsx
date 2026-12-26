import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, ChevronRight, Upload, AlertTriangle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";

import TenantHelpCities from "@/components/TenantHelpCities";
import ReviewedBy from "@/components/ReviewedBy";
import ReviewedByline from "@/components/ReviewedByline";
export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Renting in BC: 2027 Rent Cap, Calculators & City Guides",
  description: "BC renting hub: 2.2% rent cap for 2027, half-month deposit limits, RTB fees, calculators, and Vancouver, Burnaby, Surrey & Victoria guides.",
  path: "/canada/british-columbia",
  image: "/canada/british-columbia/opengraph-image.png",
});

const bcKeyNumbers: Array<{ label: string; value: string; href: string; link: string }> = [
  { label: "Rent increase limit", value: "2.2% for 2027 (2.3% in 2026), once every 12 months, with three full months' notice on Form RTB-7", href: "/blog/bc-rent-increase-rules", link: "BC rent increase rules" },
  { label: "Security deposit", value: "Up to half of the first month's rent", href: "/blog/bc-security-deposit-rules", link: "BC deposit rules" },
  { label: "Pet damage deposit", value: "Up to another half month's rent, no matter how many pets", href: "/blog/bc-security-deposit-rules", link: "BC deposit rules" },
  { label: "Deposit return", value: "Within 15 days of the landlord getting your forwarding address in writing; possibly double if they don't act", href: "/blog/bc-security-deposit-rules", link: "BC deposit rules" },
  { label: "Tenant notice to move out", value: "One full rental month, received before the day rent is due", href: "/blog/bc-notice-to-end-tenancy", link: "Notice to end a tenancy in BC" },
  { label: "Landlord's or buyer's use", value: "Three months' notice", href: "/blog/bc-eviction-notices-rtb", link: "BC eviction notices" },
  { label: "Unpaid rent", value: "10 Day Notice (RTB-30)", href: "/blog/bc-eviction-notices-rtb", link: "BC eviction notices" },
  { label: "Dispute filing fee", value: "$100 at the Residential Tenancy Branch, waivable for low income", href: "/tenant-rights/british-columbia", link: "BC tenant rights guide" },
];

const bcLeaseIssues = [
  "A security deposit above half a month's rent, or a security plus pet deposit above one month's rent in total.",
  "Monthly pet fees: landlords can charge a pet damage deposit, but not ongoing pet fees.",
  "A \"vacate at end of term\" clause. It's only allowed for a sublet, or if the landlord or a close family member will move in; otherwise a fixed term continues month to month.",
  "Rent increase terms that allow increases more than once a year or above the annual limit.",
  "Entry without at least 24 hours' written notice, except in an emergency.",
];

const cities = [
  { name: "Vancouver", href: "/canada/british-columbia/vancouver", desc: "Canada's most expensive rental market, RTB dispute volume high" },
  { name: "Burnaby", href: "/canada/british-columbia/burnaby", desc: "Metro Vancouver city, SFU area, high-rise rental market" },
  { name: "Surrey", href: "/canada/british-columbia/surrey", desc: "BC's second-largest city, growing rental supply, diverse market" },
  { name: "Victoria", href: "/canada/british-columbia/victoria", desc: "BC capital, UVic student market, low vacancy rates" },
];

const faqItems = [
  { q: "How much can a BC landlord charge for a security deposit?", a: "Up to half of the first month's rent, plus a pet damage deposit of up to another half month's rent if pets are allowed. Interest is owed at the rate the province sets (0% for 2026)." },
  { q: "How much can rent go up in BC in 2027?", a: "Up to 2.2% for increases that take effect in 2027 (it was 2.3% in 2026), once every 12 months, with three full months' written notice on Form RTB-7. See our BC rent increase rules for examples and how to dispute one." },
  { q: "What is the BC Residential Tenancy Branch?", a: "The Residential Tenancy Branch (RTB) is the provincial office that runs dispute resolution between landlords and tenants in BC. Applying costs $100, and the fee can be waived for low income or recent extraordinary expenses." },
  { q: "Can a BC landlord evict a tenant without a reason?", a: "No. A landlord needs a reason the Residential Tenancy Act allows, such as unpaid rent, cause, or the landlord's or a buyer's good-faith use of the unit, and must use the correct RTB notice form. You can dispute a notice through the RTB." },
  { q: "Does a BC rental agreement have to be in writing?", a: "Landlords must prepare a written tenancy agreement with all the standard terms, both sides sign it, and the tenant gets a copy within 21 days. If there's nothing in writing, the standard terms still apply." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/canada/british-columbia",
};

export default function BritishColumbiaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Canada", href: "https://leaseplain.com/canada" },
        { name: "British Columbia", href: "https://leaseplain.com/canada/british-columbia" },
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
              <Link href="/canada" className="hover:underline">Canada</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <span>British Columbia</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                            Renting in BC
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              Renting in British Columbia: Key Numbers and Local Guides
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              Renting in BC: rent can rise by up to 2.2% in 2027, deposits are capped at half a month&apos;s
              rent, and disputes go to the Residential Tenancy Branch. This page gathers the key numbers and
              links to our city guides and in-depth BC articles. For a full walk-through of your rights, read
              the <Link href="/tenant-rights/british-columbia" className="text-blue-600 hover:underline">BC tenant rights guide</Link>.
            </p>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <ContextCta variant="lease-check" province="BC" ctaId="canada_british_columbia_after_intro" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">The BC Residential Tenancy Act & the RTB</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  The <em>Residential Tenancy Act</em> (RTA) of British Columbia governs most private
                  residential rental arrangements in BC — from single-family homes and basement suites
                  to high-rise apartments and condominiums. The <strong>Residential Tenancy Branch (RTB)</strong>
                  administers the Act and handles dispute resolution through a telephone or written
                  hearing process.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Any clause in a BC lease that attempts to take away rights granted by the RTA is
                  void and unenforceable. Both landlords and tenants can apply to the RTB; the filing
                  fee for tenants is low compared to civil court. Decisions made by the RTB can be
                  challenged by judicial review in the Supreme Court of British Columbia for an error of fact or law, or procedural unfairness (disagreeing with a decision alone is not grounds).
                </p>
              </div>

              <figure className="mb-8">
                <picture className="block">
                  <source type="image/webp" srcSet="/diagrams/renting-bc-key-numbers.webp" />
                  <img
                  src="/diagrams/renting-bc-key-numbers.png"
                  alt="British Columbia renting key numbers: 2.3% is the 2026 maximum allowable rent increase, 3 full months notice before a rent increase, security deposits capped at half a month's rent plus half a month for pets, and deposits returned within 15 days"
                  width={1200}
                  height={630}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-xl border border-slate-200"
                />
                </picture>
                <figcaption className="text-sm text-slate-500 mt-2">
                  BC&apos;s key rental numbers under the Residential Tenancy Act (2026 figures; the 2027 rent increase limit is 2.2%).
                </figcaption>
              </figure>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">BC Renting Key Numbers</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border border-slate-200 rounded-xl">
                    <thead className="bg-slate-50 text-left text-slate-900">
                      <tr><th className="p-3 font-semibold">Rule</th><th className="p-3 font-semibold">What BC law says</th><th className="p-3 font-semibold">Read more</th></tr>
                    </thead>
                    <tbody className="text-slate-700 divide-y divide-slate-200 align-top">
                      {bcKeyNumbers.map((r) => (
                        <tr key={r.label}>
                          <td className="p-3 font-semibold text-slate-900">{r.label}</td>
                          <td className="p-3">{r.value}</td>
                          <td className="p-3"><Link href={r.href} className="text-blue-600 hover:underline">{r.link}</Link></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <h2 className="font-semibold text-blue-900 mb-3">Which BC page do I need?</h2>
                <ul className="text-sm text-blue-900 leading-relaxed space-y-2">
                  <li><strong>Your rights under the Residential Tenancy Act</strong> (deposits, notices, evictions, the RTB): <Link href="/tenant-rights/british-columbia" className="underline">BC tenant rights guide</Link></li>
                  <li><strong>A rent increase notice</strong>: <Link href="/blog/bc-rent-increase-rules" className="underline">BC rent increase rules for 2027</Link> and the <Link href="/bc-rent-increase-history" className="underline">rent increase history by year</Link></li>
                  <li><strong>A lease to sign or review</strong>: <Link href="/lease-review/vancouver" className="underline">Vancouver lease review</Link> or <Link href="/upload" className="underline">upload your lease</Link></li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">What to Watch for in BC Leases</h2>
                <ul className="flex flex-col gap-3">
                  {bcLeaseIssues.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                      <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span className="text-slate-700">{i}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">BC Cities</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {cities.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      className="block bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                          {c.name}
                        </h3>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors mt-0.5" aria-hidden="true" />
                      </div>
                      <p className="text-sm text-slate-600">{c.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-5">BC Renter Guides</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { label: "BC Rent Increase Rules (2027)", href: "/blog/bc-rent-increase-rules" },
                    { label: "BC 2026 Rent Increase Guide", href: "/blog/bc-rent-increase-2026" },
                    { label: "BC Rent Increase History (2003–2027)", href: "/bc-rent-increase-history" },
                    { label: "BC Security Deposit Rules", href: "/blog/bc-security-deposit-rules" },
                    { label: "How Much Notice to End a Tenancy in BC", href: "/blog/bc-notice-to-end-tenancy" },
                    { label: "Can My Landlord Evict Me in BC?", href: "/blog/bc-eviction-notices-rtb" },
                    { label: "Breaking a Lease in BC", href: "/blog/bc-breaking-a-lease" },
                    { label: "Landlord Repairs & Maintenance in BC", href: "/blog/bc-landlord-repairs-maintenance" },
                  ].map((g) => (
                    <Link
                      key={g.href}
                      href={g.href}
                      className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 hover:shadow-sm transition-all"
                    >
                      <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0" aria-hidden="true" />
                      {g.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <ContextCta variant="lawyer" ctaId="canada_british_columbia_lawyer_before_faq" className="mb-8" />
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Check your BC lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Upload your BC lease and our AI will flag clauses that violate the Residential Tenancy
                  Act — including illegal deposits and prohibited vacate clauses.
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
                    { label: "Vancouver Lease Help", href: "/canada/british-columbia/vancouver" },
                    { label: "BC Tenant Rights Guide (Residential Tenancy Act)", href: "/tenant-rights/british-columbia" },
                    { label: "BC Rent Increase Rules (2027)", href: "/blog/bc-rent-increase-rules" },
                    { label: "Canada Overview", href: "/canada" },
                    { label: "How much can my landlord raise my rent in BC?", href: "/answers/how-much-can-my-landlord-raise-my-rent-in-bc" },
                    { label: "Ontario Tenant Rights", href: "/canada/ontario" },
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
        <TenantHelpCities province="BC" />
        <ReviewedBy path="/canada/british-columbia" />
              <section className="max-w-4xl mx-auto px-4 pb-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <h2 className="text-base font-bold text-slate-900 mb-3">Related BC Quick Answers</h2>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <li><Link href="/answers/how-much-can-my-landlord-raise-my-rent-in-bc" className="text-blue-600 hover:underline">How Much Can a Landlord Raise Rent in BC?</Link></li>
              <li><Link href="/tenant-rights/british-columbia" className="text-blue-600 hover:underline">Full BC Residential Tenancy Act Rights Guide</Link></li>
            </ul>
          </div>
        </section>
        <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="Canadian provincial and territorial residential tenancy law" />
        </div>
      </main>

      <Footer />
    </div>
    </>
  );
}
