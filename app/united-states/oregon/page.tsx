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
  title: "Oregon Tenant Rights (2026): SB 608 Rent Cap & Just Cause | LeasePlain",
  description: "Oregon's first-in-the-nation statewide rent cap (SB 608), the 9.5% limit for 2026, just-cause eviction, deposit-return rules, and Portland's relocation assistance. A plain-English guide.",
  path: "/united-states/oregon",
  ogDescription: "Oregon's SB 608 statewide rent cap (9.5% for 2026), just-cause eviction, and Portland relocation assistance.",
});

const protections = [
  "Statewide rent cap: under SB 608 (ORS 90.323), most rent increases are limited to the lesser of 7% plus the West Region CPI or 10% per 12-month period — 9.5% for 2026 (published by the Department of Administrative Services). No increase is allowed in the first 12 months of a tenancy.",
  "Rent-increase notice is 90 days' written notice for month-to-month tenancies, and the notice must state the applicable cap.",
  "Buildings whose first certificate of occupancy was issued less than 15 years ago are exempt from the percentage cap.",
  "Just cause required: after the first 12 months, a landlord generally needs a legally allowed reason to end a tenancy (ORS 90.427); a lease simply expiring is not enough.",
  "Qualifying landlord no-fault reasons (sale to a buyer who will move in, demolition, major repairs, owner move-in) require 90 days' notice and, for landlords with more than four units, one month's rent in relocation assistance.",
  "No statewide dollar cap on security deposits, but the landlord must return the deposit within 31 days of move-out with a written accounting of any deductions (ORS 90.300).",
  "Landlords must give at least 24 hours' notice before entering (ORS 90.322), except in emergencies.",
  "Portland adds a Mandatory Renter Relocation Assistance ordinance with tiered payments for no-cause terminations and large rent increases.",
];

const cities = [
  { name: "Portland", desc: "Mandatory Renter Relocation Assistance ($2,900–$4,500) on top of SB 608" },
  { name: "Eugene", desc: "SB 608 statewide cap and just-cause rules apply; large student rental market" },
  { name: "Salem", desc: "State capital; SB 608 cap, just cause, and 31-day deposit return" },
  { name: "Bend", desc: "Fast-growing market under the statewide SB 608 cap and just-cause law" },
];

const faqItems = [
  { q: "How much can a landlord raise rent in Oregon?", a: "Under SB 608 (ORS 90.323), most rent increases are capped at the lesser of 7% plus the West Region CPI or 10% in any 12-month period — 9.5% for 2026, as published by the Oregon Department of Administrative Services. No increase is allowed in the first 12 months of a tenancy, and 90 days' written notice is required. Buildings less than 15 years old are exempt from the percentage cap." },
  { q: "Does Oregon require just cause to evict?", a: "Yes, after the first 12 months. Under ORS 90.427, once a tenant has lived in the unit more than a year the landlord generally needs a legally allowed reason to end the tenancy. Qualifying no-fault reasons (sale, demolition, major repairs, owner move-in) require 90 days' notice and, for landlords with more than four units, one month's rent in relocation assistance." },
  { q: "What is the security deposit limit in Oregon?", a: "There is no statewide dollar cap on the deposit amount, but the landlord must return the deposit within 31 days of move-out with a written accounting of any deductions (ORS 90.300). Deductions for ordinary wear and tear are not allowed." },
  { q: "How much notice before a landlord enters in Oregon?", a: "At least 24 hours' notice for entry under ORS 90.322, except in a genuine emergency. Entry must be at reasonable times." },
  { q: "Does Portland have extra tenant protections?", a: "Yes. On top of SB 608, Portland's Mandatory Renter Relocation Assistance ordinance (PCC 30.01.085) requires landlords to pay tiered relocation assistance — currently $2,900 to $4,500 depending on unit size — for no-cause terminations, non-renewals, and rent increases of 10% or more in a rolling 12 months. The city has considered lowering that trigger, so check the current rule with the Portland Housing Bureau." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/oregon",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/oregon",
};

export default function OregonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Oregon", href: "https://leaseplain.com/united-states/oregon" },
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
                <span>Oregon</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Oregon Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                In 2019 Oregon became the first state in the nation with statewide rent control.
                Between SB 608&apos;s rent cap (9.5% for 2026), just-cause eviction, and Portland&apos;s
                relocation-assistance rules, it is one of the more tenant-protective states. Here&apos;s
                what Oregon law provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Portland tenant rights", href: "/united-states/oregon/portland" },
                { label: "Eugene tenant rights", href: "/united-states/oregon/eugene" },
                { label: "Salem tenant rights", href: "/united-states/oregon/salem" },
                { label: "Gresham tenant rights", href: "/united-states/oregon/gresham" },
                { label: "Hillsboro tenant rights", href: "/united-states/oregon/hillsboro" },
                { label: "Beaverton tenant rights", href: "/united-states/oregon/beaverton" },
                { label: "Bend tenant rights", href: "/united-states/oregon/bend" },
                { label: "Medford tenant rights", href: "/united-states/oregon/medford" },
                { label: "Corvallis tenant rights", href: "/united-states/oregon/corvallis" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "Rent increases are capped (SB 608, ORS 90.323) at the lesser of 7% + West CPI or 10% — <strong>9.5% for 2026</strong> — with none in the first year.",
                  "Buildings less than <strong>15 years old</strong> are exempt from the percentage cap; 90 days' notice is required.",
                  "Oregon requires <strong>just cause</strong> to end a tenancy after the first 12 months (ORS 90.427).",
                  "<strong>No statewide deposit dollar cap</strong>, but the deposit returns within <strong>31 days</strong> with a written accounting.",
                  "Portland adds <strong>Mandatory Renter Relocation Assistance</strong> ($2,900–$4,500) for no-cause moves and 10%+ increases.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_oregon_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Oregon ORS Chapter 90 & SB 608" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Oregon Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Oregon residential tenancies are governed by the <em>Oregon Residential Landlord
                    and Tenant Act (ORS Chapter 90)</em>. In 2019, Oregon made history as the
                    <strong> first state with statewide rent control</strong> under Senate Bill 608,
                    which caps annual increases and requires just cause to end most tenancies after
                    the first year.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Local rules can go further: Portland in particular requires relocation assistance
                    for no-cause terminations and large rent increases. Always check your city&apos;s
                    ordinance on top of state law.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Oregon Tenant Protections</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">Oregon Cities</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_oregon_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your Oregon lease for a free plain-English review of its key terms and red flags.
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
                      { label: "Washington Tenant Rights", href: "/united-states/washington" },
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
                  <strong>General information, not legal advice.</strong> Confirm with ORS Chapter 90, SB 608, or an Oregon attorney.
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
