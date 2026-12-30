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
  title: "Colorado Springs Tenant Rights & Lease Review | For-Cause Eviction, Deposits | LeasePlain",
  description: "Your rights as a Colorado Springs renter: Colorado's for-cause eviction law, the two-month deposit cap with treble damages, the late-fee cap, and local legal aid.",
  path: "/united-states/colorado/colorado-springs",
});

const faqItems = [
  {
    q: "How much can my Colorado Springs rent go up?",
    a: "Colorado has no rent control — state law (C.R.S. § 38-12-301) bars cities from adopting it — so there is no percentage cap on how much your Colorado Springs rent can go up. But an increase is limited to once every 12 months and requires at least 60 days' written notice. And since 2024, your landlord generally needs cause to evict you or decline to renew your lease, so a steep increase cannot be used as a backdoor no-cause eviction.",
  },
  {
    q: "What is the security deposit limit in Colorado Springs?",
    a: "Colorado caps the security deposit at two months' rent (C.R.S. § 38-12-102.5). It must be returned within one month of the tenancy ending — or up to 60 days if the lease says so — and a landlord who willfully keeps it without a valid itemized statement can owe three times the amount wrongfully withheld plus attorney's fees. You must first give a 7-day notice of intent to sue.",
  },
  {
    q: "Can my landlord evict me without cause in Colorado Springs?",
    a: "No — not for most tenancies. Since House Bill 24-1098 took effect in April 2024, a landlord generally needs cause to evict you or to decline to renew your lease. Cause includes tenant-fault grounds (like nonpayment or a lease violation) and specified no-fault grounds (like a sale, major renovation, or the owner's family moving in), which require advance written notice. Only a court can evict, and a nonpayment case needs a 10-day demand first.",
  },
  {
    q: "What can I do if my Colorado Springs landlord won't make repairs?",
    a: "Colorado has an implied warranty of habitability (C.R.S. § 38-12-503). If your landlord fails to fix a serious problem after written notice, you may have remedies including repair-and-deduct or a court action. Keep written records of your repair requests and photos, and contact Colorado Legal Services or dial 2-1-1 if you need help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/colorado/colorado-springs",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/colorado/colorado-springs",
};

const protections = [
                      "Since April 2024, a landlord generally needs cause to evict a tenant or to decline to renew a lease (House Bill 24-1098) — ending no-reason non-renewals for most tenancies.",
                      "No-fault grounds for ending a tenancy — a sale, demolition, substantial renovation, conversion to a short-term rental, or the owner's family moving in — require advance written notice (reported as 90 days).",
                      "Security deposits are capped at two months' rent (C.R.S. § 38-12-102.5).",
                      "A deposit must be returned within one month of the tenancy ending (or up to 60 days if the lease says so); willful failure to return it exposes the landlord to three times the amount plus attorney's fees.",
                      "Late fees are capped at the greater of $50 or 5% of the overdue rent, and a landlord must wait at least 7 days before charging one (House Bill 21-1121).",
                      "Rent can be raised only once every 12 months, and most tenancies require at least 60 days' written notice.",
                      "Before a nonpayment eviction, a landlord must give a 10-day demand for rent or possession.",
                      "Colorado has an implied warranty of habitability (C.R.S. § 38-12-503), and there is no local rent control — state law preempts it.",
];

const redFlags = [
                      "A no-reason non-renewal or eviction — since 2024 a landlord generally needs cause.",
                      "A security deposit above two months' rent.",
                      "A deposit kept past one month (or past the lease's deadline, up to 60 days) with no itemized statement.",
                      "A late fee above the greater of $50 or 5% of the overdue rent, or one charged before rent is 7 days late.",
                      "A rent increase more than once in a 12-month period, or with less than 60 days' notice.",
                      "A lockout, utility shutoff, or an eviction filed without the required 10-day demand — only a court can evict.",
];

const resources = [
  { name: "Colorado Legal Services — Colorado Springs", desc: "Free civil legal help for low-income Colorado Springs tenants facing eviction and deposit disputes." },
  { name: "El Paso County Court", desc: "Where Colorado Springs eviction (FED) cases are filed and heard." },
  { name: "Pikes Peak Housing Network", desc: "Rental assistance and housing support for El Paso County renters." },
  { name: "Colorado Poverty Law Project", desc: "Eviction defense and tenant representation across Colorado." },
  { name: "Colorado Attorney General — Consumer Protection", desc: "Statewide guidance on security deposits and landlord-tenant rights." },
];

export default function ColoradoSpringsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Colorado", href: "https://leaseplain.com/united-states/colorado" },
          { name: "Colorado Springs", href: "https://leaseplain.com/united-states/colorado/colorado-springs" },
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
                <Link href="/united-states/colorado" className="hover:underline">Colorado</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Colorado Springs</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Colorado Springs, Colorado
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Colorado Springs Tenant Rights: For-Cause Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Colorado Springs renters are covered by Colorado's 2024 for-cause eviction law — your landlord generally needs a reason to evict you or decline to renew — plus the state's two-month deposit cap, late-fee cap, and once-a-year rent increase rule.
              </p>
              <UsCityQuickLinks state="Colorado" stateHref="/united-states/colorado" currentHref="/united-states/colorado/colorado-springs" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Colorado Springs Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Since <strong>April 2024</strong>, a landlord generally needs <strong>cause</strong> to evict or decline to renew (House Bill 24-1098).",
                  "Security deposits are capped at <strong>two months' rent</strong>, returned within <strong>one month</strong> (up to 60 days by lease).",
                  "Willful failure to return a deposit exposes the landlord to <strong>treble damages</strong> plus attorney's fees.",
                  "Late fees are capped at the greater of <strong>$50 or 5%</strong> of overdue rent, charged no sooner than <strong>7 days</strong> late.",
                  "Rent rises only <strong>once every 12 months</strong> with <strong>60 days'</strong> notice; <strong>no rent control</strong> (state-preempted).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_colorado_colorado_springs_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Colorado Law in Colorado Springs</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Colorado Springs renters are protected by Colorado's statewide tenant law, and the biggest recent change is <strong>House Bill 24-1098</strong> (effective April 2024): a landlord generally needs <strong>cause</strong> to evict you or to decline to renew your lease. Colorado Springs, in El Paso County, is one of the state's fastest-growing rental markets. Cause includes tenant-fault grounds like nonpayment or a lease violation, and specified no-fault grounds like a sale, substantial renovation, or the owner's family moving in — which require advance written notice.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Colorado also caps the security deposit at <strong>two months' rent</strong> and requires its return within <strong>one month</strong> (up to 60 days if the lease says so), with <strong>treble damages</strong> for willful withholding. Late fees are capped at the greater of $50 or 5% of overdue rent, rent can rise only <strong>once every 12 months</strong> with 60 days' notice, and a nonpayment eviction requires a 10-day demand first. There is <strong>no rent control</strong> — Colorado law preempts it.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Colorado Springs Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">For-Cause Eviction: What It Means in Colorado Springs</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    If your Colorado Springs landlord tries to end your tenancy, House Bill 24-1098 means they generally need a reason. They cannot simply decline to renew a long-term tenant for no reason; a no-fault ground (like a sale or the owner moving in) requires advance written notice, and a nonpayment case requires a 10-day demand first. Some protections apply once you have lived in the unit for 12 months, and there are exemptions — so if you receive a non-renewal or eviction notice, check whether it states a valid cause and get help from legal aid.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Colorado Springs Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Colorado Springs Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="colorado" citySlug="colorado-springs" />

                <ContextCta variant="lease-check" ctaId="united_states_colorado_colorado_springs_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Colorado Springs lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Colorado and local Colorado Springs rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Colorado Tenant Rights", href: "/united-states/colorado" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Colorado Springs?</h2>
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
