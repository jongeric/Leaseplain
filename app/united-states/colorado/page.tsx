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
  title: "Colorado Tenant Rights (2026): For-Cause Eviction & Deposits | LeasePlain",
  description: "Colorado's 2024 for-cause eviction law, the two-month deposit cap with treble damages, the late-fee cap, and the once-a-year rent increase rule. A plain-English guide for renters.",
  path: "/united-states/colorado",
  ogDescription: "Colorado's for-cause eviction law, the two-month deposit cap with treble damages, the late-fee cap, and the once-a-year rent-increase rule.",
});

const protections = [
  "Since April 2024, a landlord generally needs cause to evict a tenant or to decline to renew a lease (House Bill 24-1098) — ending the old practice of no-reason non-renewals for most tenancies.",
  "No-fault grounds for ending a tenancy — such as a sale, demolition, substantial renovation, conversion to a short-term rental, or the owner's family moving in — require advance written notice (reported as 90 days).",
  "Security deposits are capped at two months' rent (C.R.S. § 38-12-102.5).",
  "A deposit must be returned within one month of the tenancy ending, or up to 60 days if the lease says so; willful failure to return it exposes the landlord to three times the amount plus attorney's fees (C.R.S. § 38-12-103).",
  "Late fees are capped at the greater of $50 or 5% of the overdue rent, and a landlord must wait at least 7 days before charging one (House Bill 21-1121).",
  "Rent can be raised only once every 12 months, and most tenancies require at least 60 days' written notice of an increase.",
  "Before a nonpayment eviction, a landlord must give a 10-day demand for rent or possession.",
  "Colorado has an implied warranty of habitability (C.R.S. § 38-12-503), and there is no local rent control — state law preempts it (C.R.S. § 38-12-301).",
];

const cities = [
  { name: "Denver", desc: "The state's largest rental market, with city housing-stability programs" },
  { name: "Colorado Springs", desc: "El Paso County market covered by the statewide for-cause law" },
  { name: "Boulder", desc: "Strong local tenant programs on top of state law (no rent control)" },
  { name: "Fort Collins", desc: "Larimer County college-town market with mediation services" },
];

const faqItems = [
  { q: "Can my landlord evict me without cause in Colorado?", a: "No — not for most tenancies. Since House Bill 24-1098 took effect in April 2024, a Colorado landlord generally needs cause to evict you or to decline to renew your lease. Cause includes tenant-fault grounds (like nonpayment or a lease violation) and specified no-fault grounds (like a sale, major renovation, or the owner's family moving in), which require advance written notice. Some protections apply once you have lived in the unit for 12 months, and there are exemptions, so confirm the details for your situation." },
  { q: "Is there rent control in Colorado?", a: "No. Colorado state law (C.R.S. § 38-12-301) preempts local rent control, so no Colorado city can cap rent — and repeal attempts have so far failed. There is no percentage limit on how much your rent can go up, but an increase is limited to once every 12 months and generally requires at least 60 days' written notice." },
  { q: "What is the security deposit limit in Colorado?", a: "Colorado caps the security deposit at two months' rent (C.R.S. § 38-12-102.5). The deposit must be returned within one month of the tenancy ending — or up to 60 days if the lease says so — and a landlord who willfully keeps it without a valid itemized statement can owe three times the amount wrongfully withheld plus attorney's fees. You must first give the landlord a 7-day notice of intent to sue." },
  { q: "How much can a landlord charge for a late fee in Colorado?", a: "Late fees are capped at the greater of $50 or 5% of the past-due rent, and the landlord must wait at least 7 days after rent is due before charging one (House Bill 21-1121). A landlord cannot evict you solely for unpaid late fees, and cannot charge a fee higher than the statutory cap." },
  { q: "How much notice to raise rent in Colorado?", a: "A rent increase can happen only once every 12 months, and most tenancies require at least 60 days' written notice. There is no cap on the amount because Colorado has no rent control, but since 2024 a landlord generally needs cause to end a tenancy, so an increase cannot be used as a backdoor no-cause eviction." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/colorado",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/colorado",
};

export default function ColoradoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Colorado", href: "https://leaseplain.com/united-states/colorado" },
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
                <span>Colorado</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Colorado Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Colorado reshaped its renter law in 2024: landlords now need a reason to evict or
                decline to renew most leases. The state also caps deposits and late fees and limits
                rent increases to once a year — though it has no rent control. Here&apos;s what
                Colorado law provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Denver tenant rights", href: "/united-states/colorado/denver" },
                { label: "Colorado Springs tenant rights", href: "/united-states/colorado/colorado-springs" },
                { label: "Aurora tenant rights", href: "/united-states/colorado/aurora" },
                { label: "Fort Collins tenant rights", href: "/united-states/colorado/fort-collins" },
                { label: "Boulder tenant rights", href: "/united-states/colorado/boulder" },
                { label: "Lakewood tenant rights", href: "/united-states/colorado/lakewood" },
                { label: "Arvada tenant rights", href: "/united-states/colorado/arvada" },
                { label: "Pueblo tenant rights", href: "/united-states/colorado/pueblo" },
                { label: "Greeley tenant rights", href: "/united-states/colorado/greeley" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "Since <strong>April 2024</strong>, a landlord generally needs <strong>cause</strong> to evict or decline to renew a lease (House Bill 24-1098).",
                  "Security deposits are capped at <strong>two months' rent</strong>, returned within <strong>one month</strong> (up to 60 days by lease).",
                  "Willful failure to return a deposit exposes the landlord to <strong>treble damages</strong> plus attorney's fees.",
                  "Late fees are capped at the greater of <strong>$50 or 5%</strong> of overdue rent, charged no sooner than <strong>7 days</strong> late.",
                  "Rent can rise only <strong>once every 12 months</strong> with <strong>60 days'</strong> notice; <strong>no rent control</strong> (state-preempted).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_colorado_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Colorado Revised Statutes, Title 38, Article 12" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Colorado Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Colorado residential tenancies are governed by the <em>Colorado Revised Statutes,
                    Title 38, Article 12</em>. The headline change is <strong>House Bill 24-1098</strong>,
                    effective April 2024, which requires a landlord to have <strong>cause</strong> to
                    evict a tenant or to decline to renew a lease — treating a no-reason non-renewal
                    much like an eviction for most tenancies.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Colorado also caps security deposits at <strong>two months&apos; rent</strong> with
                    treble damages for willful withholding, caps <strong>late fees</strong>, limits rent
                    increases to <strong>once every 12 months</strong> with 60 days&apos; notice, and
                    requires a 10-day demand before a nonpayment eviction. There is <strong>no rent
                    control</strong> — state law preempts it.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Colorado Tenant Protections</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">Colorado Cities</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_colorado_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your Colorado lease for a free plain-English review of its key terms and red flags.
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
                      { label: "Texas Tenant Rights", href: "/united-states/texas" },
                      { label: "Washington Tenant Rights", href: "/united-states/washington" },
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
                  <strong>General information, not legal advice.</strong> Confirm with the Colorado Revised Statutes or a Colorado attorney.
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
