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
  title: "Washington Tenant Rights (2026–2027): HB 1217 Rent Cap & Eviction | LeasePlain",
  description: "Washington's new statewide rent cap (HB 1217), just-cause eviction, security-deposit rules, and landlord entry notice. A plain-English guide to Washington tenant rights.",
  path: "/united-states/washington",
  ogDescription: "Washington's HB 1217 rent cap, just-cause eviction, deposits, and entry notice.",
});

const protections = [
  "Statewide rent cap: under HB 1217 (effective May 7, 2025), most rent increases are limited to the lesser of 7% plus CPI or 10% per 12-month period — 9.683% for 2026 and 10% for 2027 (published by Washington Commerce). No increase is allowed in the first 12 months of a tenancy.",
  "Rent-increase notice went from 60 to 90 days statewide; manufactured-home lots have a lower 5% cap.",
  "Just cause required: since 2021 (RCW 59.18.650), a landlord must have a legally allowed reason to end most tenancies — a lease simply expiring is not enough.",
  "Non-payment eviction uses a 14-day pay-or-vacate notice (increased from 3 days in 2019).",
  "No statewide dollar cap on security deposits, but the landlord must provide a move-in condition checklist, and (as of 2023) return the deposit within 30 days. Seattle caps deposits at one month's rent.",
  "Landlords must give at least 2 days' notice before entering (RCW 59.18.150), except in emergencies.",
  "Seattle and some other cities add stronger local protections (e.g., longer rent-increase notice).",
];

const cities = [
  { name: "Seattle", href: "/united-states/washington/seattle", desc: "Strong local protections — 180-day rent-increase notice, 1-month deposit cap." },
  { name: "Tacoma", href: "/united-states/washington/tacoma", desc: "Tenant-protection ordinance layered on state law." },
  { name: "Spokane", href: "/united-states/washington/spokane", desc: "State law applies; growing rental market." },
  { name: "Bellevue", href: "/united-states/washington/bellevue", desc: "Eastside market under Washington's statewide rent cap and just-cause law." },
  { name: "Everett", href: "/united-states/washington/everett", desc: "Snohomish County market under the statewide HB 1217 rent cap and just cause." },
  { name: "Vancouver", href: "/united-states/washington/vancouver", desc: "Statewide HB 1217 cap plus local notice and fee rules adopted by the city." },
  { name: "Bellingham", href: "/united-states/washington/bellingham", desc: "Statewide rent cap plus 120-day increase notice and relocation help for increases of 8% or more." },
];

const faqItems = [
  { q: "How much can a landlord raise rent in Washington?", a: "Since HB 1217 took effect in May 2025, most increases are capped at the lesser of 7% plus CPI or 10% in any 12-month period — 9.683% for 2026 and 10% for 2027 — with no increase allowed in the first year of a tenancy. Manufactured-home lots are capped at 5%, and some cities (like Seattle) require longer notice." },
  { q: "What is the security deposit limit in Washington?", a: "There is no statewide dollar cap on the deposit amount, but the landlord must give a written move-in condition checklist and return the deposit within 30 days of move-out with an itemized statement. Seattle caps deposits at one month's rent." },
  { q: "Does Washington require just cause to evict?", a: "Yes. Since 2021 (RCW 59.18.650), a landlord must have a legally allowed reason to end most tenancies — they can't simply decline to renew because the lease term ended. Non-payment of rent uses a 14-day pay-or-vacate notice." },
  { q: "How much notice before a landlord enters in Washington?", a: "At least 2 days' notice for entry (and 1 day to show the unit to prospective tenants or buyers) under RCW 59.18.150, except in a genuine emergency. Entry must be at reasonable times." },
  { q: "How much notice to raise rent in Washington?", a: "At least 90 days' written notice for a rent increase statewide, raised from 60 days by HB 1217. Seattle requires 180 days. The increase must also stay within the statewide cap." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/washington",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/washington",
};

export default function WashingtonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "<") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Washington", href: "https://leaseplain.com/united-states/washington" },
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
                <span>Washington</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Washington Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Washington became a rent-cap state in 2025. Between HB 1217&apos;s statewide limit,
                just-cause eviction, and a 14-day pay-or-vacate rule, it&apos;s now one of the more
                tenant-protective states. Here&apos;s what Washington law provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Seattle tenant rights", href: "/united-states/washington/seattle" },
                { label: "Tacoma tenant rights", href: "/united-states/washington/tacoma" },
                { label: "Spokane tenant rights", href: "/united-states/washington/spokane" },
                { label: "Bellevue tenant rights", href: "/united-states/washington/bellevue" },
                { label: "Vancouver tenant rights", href: "/united-states/washington/vancouver" },
                { label: "Everett tenant rights", href: "/united-states/washington/everett" },
                { label: "Bellingham tenant rights", href: "/united-states/washington/bellingham" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "Rent increases are capped (HB 1217, 2025) at the lesser of 7% + CPI or 10% — <strong>9.683% for 2026, 10% for 2027</strong> — with none in the first year.",
                  "<strong>No statewide deposit dollar cap</strong>, but a move-in checklist is required and the deposit returns within <strong>30 days</strong> (Seattle caps at one month).",
                  "Washington requires <strong>just cause</strong> to end most tenancies (RCW 59.18.650); non-payment uses a 14-day pay-or-vacate notice.",
                  "Entry needs at least <strong>2 days' notice</strong> (1 day to show the unit), except in a genuine emergency.",
                  "Rent-increase notice is <strong>90 days</strong> statewide (Seattle requires 180).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_washington_after_takeaways" />
                <ReviewedByline updated="October 2026" jurisdiction="Washington RCW 59.18 & HB 1217" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Washington Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Washington residential tenancies are governed by the <em>Residential Landlord-Tenant
                    Act (RCW 59.18)</em>. A run of recent reforms — just-cause eviction (2021), a longer
                    pay-or-vacate notice, and the <strong>HB 1217 statewide rent cap (2025)</strong> — have
                    moved Washington from a fairly landlord-friendly state toward strong tenant protection.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Local rules can go further: Seattle in particular adds longer notice periods and a
                    one-month deposit cap. Always check your city&apos;s ordinance on top of state law.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Washington Tenant Protections</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">Washington Cities</h2>
                  <p data-city-guides-intro className="text-slate-700 leading-relaxed mb-5">Washington's statewide rent cap and just-cause law apply everywhere, and some cities add longer notice or relocation rules. Open the guide for your city:</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      c.href ? (
                        <Link key={c.name} href={c.href} className="block bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-md transition-all group">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">{c.name} tenant rights</h3>
                            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors mt-0.5" aria-hidden="true" />
                          </div>
                          <p className="text-sm text-slate-600">{c.desc}</p>
                        </Link>
                      ) : (
                        <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                          <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                          <p className="text-sm text-slate-600">{c.desc}</p>
                        </div>
                      )
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_washington_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your Washington lease for a free plain-English review of its key terms and red flags.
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
                      { label: "United States Overview", href: "/united-states" },
                      { label: "How much can my landlord raise rent in Washington?", href: "/answers/how-much-can-my-landlord-raise-rent-in-washington" },
                      { label: "What is the security deposit limit in Washington?", href: "/answers/what-is-the-security-deposit-limit-in-washington" },
                      { label: "Can my landlord enter without notice in Washington?", href: "/answers/can-my-landlord-enter-without-notice-in-washington" },
                      { label: "How much notice to evict in Washington?", href: "/answers/how-much-notice-to-evict-in-washington" },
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
                  <strong>General information, not legal advice.</strong> Confirm with RCW 59.18, HB 1217, or a Washington attorney.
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
