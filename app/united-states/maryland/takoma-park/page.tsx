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
  title: "Takoma Park MD Tenant Rights & Lease Review | Rent Stabilization 3% Cap | LeasePlain",
  description: "Your rights as a Takoma Park renter: the city's own rent stabilization capping increases at 3.0% for 2026-27, the one-month deposit cap, the 45-day return, and local tenant help.",
  path: "/united-states/maryland/takoma-park",
});

const faqItems = [
  {
    q: "How much can my Takoma Park rent go up?",
    a: "Takoma Park runs its own rent stabilization program (separate from Montgomery County's), tying the annual cap to regional CPI. The cap for July 1, 2026 through June 30, 2027 is 3.0%. The city's Commission on Landlord-Tenant Affairs (COLTA) administers the program and can confirm your unit's coverage and the current figure.",
  },
  {
    q: "What is the security deposit limit in Takoma Park?",
    a: "As of October 1, 2024, Maryland caps the security deposit at one month's rent — down from two months — under the Renters' Rights and Stabilization Act of 2024 (Real Property § 8-203). The deposit must be returned within 45 days with interest and an itemized statement, and wrongful withholding can cost the landlord up to three times the amount plus attorney's fees. A narrow exception up to two months can apply for a tenant on utility assistance who pays utilities directly to the landlord.",
  },
  {
    q: "Can my landlord evict me without cause in Takoma Park?",
    a: "Maryland does not have a statewide just-cause eviction law, so outside a rent-stabilized jurisdiction a landlord can often decline to renew a periodic tenancy with proper notice. But retaliation for asserting your rights is prohibited, only a court can evict (no lockouts or utility shutoffs), and a rent-stabilized jurisdiction may add further protections.",
  },
  {
    q: "What can I do if my Takoma Park landlord won't make repairs?",
    a: "Maryland tenants can use the rent-escrow process in District Court: if the landlord fails to fix a serious habitability problem after notice, you can ask the court to let you pay rent into escrow until it is repaired. Keep written records of your repair requests, and contact Maryland Legal Aid if you need help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/maryland/takoma-park",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/maryland/takoma-park",
};

const protections = [
                      "Security deposits are capped at one month's rent — reduced from two months by the Renters' Rights and Stabilization Act of 2024 (HB 693), effective October 1, 2024, under Real Property § 8-203. A narrow exception up to two months can apply for a tenant on utility assistance who pays utilities directly to the landlord.",
                      "A deposit must be returned within 45 days of the tenancy ending, with interest (the greater of the 1-year Treasury yield or 1.5% per year) and an itemized statement of any deductions.",
                      "A landlord who wrongfully withholds a deposit can be liable for up to three times the amount wrongfully withheld, plus attorney's fees (Real Property § 8-203).",
                      "Retaliation against a tenant for asserting legal rights is prohibited (Real Property § 8-208.1).",
                      "Only a court can evict a tenant — self-help lockouts and utility shutoffs are illegal.",
                      "Tenants can use the rent-escrow process in District Court to force repairs of serious habitability problems.",
                      "Rental units built before 1978 must be registered and meet Maryland's lead-paint risk-reduction standards.",
                      "Maryland has no statewide just-cause eviction law, so outside a rent-stabilized jurisdiction a periodic tenancy can often be ended with proper notice.",
];

const redFlags = [
                      "A rent increase above the local cap where rent stabilization applies in Takoma Park.",
                      "A security deposit above one month's rent (outside the narrow utility-assistance exception) for a lease signed on or after October 1, 2024.",
                      "A deposit kept past 45 days after move-out with no interest or itemized statement.",
                      "Deductions for ordinary wear and tear, which Maryland does not allow.",
                      "A lockout or utility shutoff to force you out — only a court can evict.",
                      "A pre-1978 rental with no lead-paint registration or risk-reduction certificate.",
];

const resources = [
  { name: "Takoma Park Commission on Landlord-Tenant Affairs (COLTA)", desc: "Administers Takoma Park's rent stabilization program and hears landlord-tenant disputes. Information at takomaparkmd.gov." },
  { name: "City of Takoma Park Housing & Community Development", desc: "Local housing office with tenant resources and rent-stabilization information." },
  { name: "Maryland Legal Aid — Montgomery County", desc: "Free civil legal help for low-income Takoma Park tenants facing eviction and deposit disputes." },
  { name: "District Court of Maryland — Montgomery County", desc: "Where Takoma Park eviction and rent-escrow cases are heard." },
  { name: "Maryland Attorney General — Consumer Protection", desc: "Statewide guidance on security deposits and landlord-tenant rights." },
];

export default function TakomaParkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Maryland", href: "https://leaseplain.com/united-states/maryland" },
          { name: "Takoma Park", href: "https://leaseplain.com/united-states/maryland/takoma-park" },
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
                <Link href="/united-states/maryland" className="hover:underline">Maryland</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Takoma Park</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Takoma Park, Maryland
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Takoma Park Tenant Rights: Rent Stabilization &amp; Deposits
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Takoma Park runs one of Maryland's oldest rent stabilization programs — its own, separate from Montgomery County's — capping annual increases at 3.0% for 2026-27, with the statewide one-month deposit cap on top.
              </p>
              <UsCityQuickLinks state="Maryland" stateHref="/united-states/maryland" currentHref="/united-states/maryland/takoma-park" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Takoma Park Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Takoma Park runs its <strong>own rent stabilization</strong> program — separate from Montgomery County's.",
                  "The annual cap is tied to regional CPI; it is <strong>3.0% for July 2026–June 2027</strong>.",
                  "The city's <strong>Commission on Landlord-Tenant Affairs (COLTA)</strong> administers it.",
                  "Maryland caps security deposits at <strong>one month's rent</strong>, returned within <strong>45 days</strong> with interest.",
                  "Only a court can evict, and retaliation is prohibited (Real Property § 8-208.1).",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_maryland_takoma_park_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Takoma Park's Rent Stabilization</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Takoma Park has one of Maryland's longest-standing <strong>rent stabilization</strong> programs, and it runs its own — <strong>separate from Montgomery County's</strong> countywide law. The annual cap is tied to regional CPI, and for <strong>July 1, 2026 through June 30, 2027 it is 3.0%</strong>. The city's <strong>Commission on Landlord-Tenant Affairs (COLTA)</strong> administers the program, hears disputes, and can confirm your unit's coverage.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    On top of the city's rent cap, Maryland's statewide rules apply — a <strong>one-month</strong> security deposit cap (since October 1, 2024), a 45-day return with interest, treble damages for wrongful withholding, and a bar on retaliation. Takoma Park also has strong local tenant protections, including notice and just-cause-style rules administered by COLTA.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Takoma Park Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Takoma Park Runs Its Own Program</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    A common point of confusion: Takoma Park is inside Montgomery County, but the county's rent stabilization does not apply here — Takoma Park administers its own program through COLTA, with a 3.0% cap for 2026–27. If you have a question about your rent increase or a landlord dispute, COLTA is the office to contact, not the county. Maryland's one-month deposit cap and 45-day return rule apply on top.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Takoma Park Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Takoma Park Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="maryland" citySlug="takoma-park" />

                <ContextCta variant="lease-check" ctaId="united_states_maryland_takoma_park_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Takoma Park lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Maryland and local Takoma Park rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Maryland Tenant Rights", href: "/united-states/maryland" },
                      { label: "Silver Spring Tenant Rights", href: "/united-states/maryland/silver-spring" },
                      { label: "Rent Control by State", href: "/united-states/rent-control-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Takoma Park?</h2>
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
