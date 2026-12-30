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
  title: "Annapolis MD Tenant Rights & Lease Review | Deposit Cap, 45-Day Return | LeasePlain",
  description: "Your rights as an Annapolis renter: Maryland's one-month deposit cap, the 45-day return, habitability and rent-escrow rules, and Anne Arundel County legal aid. No rent control.",
  path: "/united-states/maryland/annapolis",
});

const faqItems = [
  {
    q: "How much can my Annapolis rent go up?",
    a: "There is no rent control in Annapolis, so a landlord can raise the rent at the end of a term with proper notice. Your protections are Maryland's statewide rules — a one-month security deposit cap, a 45-day return with interest, habitability and lead-paint requirements, and the rent-escrow process in District Court.",
  },
  {
    q: "What is the security deposit limit in Annapolis?",
    a: "As of October 1, 2024, Maryland caps the security deposit at one month's rent — down from two months — under the Renters' Rights and Stabilization Act of 2024 (Real Property § 8-203). The deposit must be returned within 45 days with interest and an itemized statement, and wrongful withholding can cost the landlord up to three times the amount plus attorney's fees. A narrow exception up to two months can apply for a tenant on utility assistance who pays utilities directly to the landlord.",
  },
  {
    q: "Can my landlord evict me without cause in Annapolis?",
    a: "Maryland does not have a statewide just-cause eviction law, so outside a rent-stabilized jurisdiction a landlord can often decline to renew a periodic tenancy with proper notice. But retaliation for asserting your rights is prohibited, only a court can evict (no lockouts or utility shutoffs), and a rent-stabilized jurisdiction may add further protections.",
  },
  {
    q: "What can I do if my Annapolis landlord won't make repairs?",
    a: "Maryland tenants can use the rent-escrow process in District Court: if the landlord fails to fix a serious habitability problem after notice, you can ask the court to let you pay rent into escrow until it is repaired. Keep written records of your repair requests, and contact Maryland Legal Aid if you need help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/maryland/annapolis",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/maryland/annapolis",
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
                      "A rent increase above the local cap where rent stabilization applies in Annapolis.",
                      "A security deposit above one month's rent (outside the narrow utility-assistance exception) for a lease signed on or after October 1, 2024.",
                      "A deposit kept past 45 days after move-out with no interest or itemized statement.",
                      "Deductions for ordinary wear and tear, which Maryland does not allow.",
                      "A lockout or utility shutoff to force you out — only a court can evict.",
                      "A pre-1978 rental with no lead-paint registration or risk-reduction certificate.",
];

const resources = [
  { name: "Maryland Legal Aid — Anne Arundel County", desc: "Free civil legal help for low-income Annapolis tenants facing eviction and deposit disputes." },
  { name: "City of Annapolis — Housing & Human Welfare", desc: "Local housing resources and complaint help for Annapolis renters." },
  { name: "District Court of Maryland — Anne Arundel County", desc: "Where Annapolis eviction and rent-escrow cases are heard." },
  { name: "Arundel Community Development Services", desc: "Rent assistance and housing support for Anne Arundel County renters." },
  { name: "Maryland Attorney General — Consumer Protection", desc: "Statewide guidance on security deposits and landlord-tenant rights." },
];

export default function AnnapolisPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Maryland", href: "https://leaseplain.com/united-states/maryland" },
          { name: "Annapolis", href: "https://leaseplain.com/united-states/maryland/annapolis" },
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
                <span>Annapolis</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Annapolis, Maryland
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Annapolis Tenant Rights: Deposits &amp; Repairs
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Annapolis — Maryland's capital — has no rent control, but Maryland's statewide rules protect renters: the new one-month deposit cap, the 45-day return, and the rent-escrow process for serious repairs.
              </p>
              <UsCityQuickLinks state="Maryland" stateHref="/united-states/maryland" currentHref="/united-states/maryland/annapolis" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Annapolis Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> in Annapolis — a landlord can raise the rent at the end of a term with proper notice.",
                  "Maryland caps security deposits at <strong>one month's rent</strong> (since October 1, 2024), returned within <strong>45 days</strong> with interest.",
                  "Wrongful withholding of a deposit exposes the landlord to <strong>treble damages</strong>.",
                  "Tenants can use the <strong>rent-escrow</strong> process in District Court to force serious repairs.",
                  "Pre-1978 rentals must be <strong>registered</strong> and meet Maryland's lead-paint standards.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_maryland_annapolis_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Maryland Law in Annapolis</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Annapolis, Maryland's capital, has <strong>no rent control</strong>, so a landlord can raise the rent at the end of a lease term with proper notice. Annapolis renters are protected by Maryland's statewide law: the Renters' Rights and Stabilization Act of 2024 cut the security deposit cap to <strong>one month's rent</strong> (effective October 1, 2024), deposits must be returned within <strong>45 days</strong> with interest, and wrongful withholding exposes a landlord to treble damages.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Maryland's habitability protections apply too: tenants can use the <strong>rent-escrow</strong> process in District Court to force repairs of serious problems, and pre-1978 rentals must be registered and meet the state's lead-paint risk-reduction standards. Retaliation against a tenant for asserting these rights is prohibited, and only a court can evict.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Annapolis Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Control — Know the Deposit and Repair Rules</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Annapolis does not cap rent, so your lease and proper notice govern increases. Your strongest protections are Maryland's statewide rules: the one-month deposit cap, the 45-day return with interest, the treble-damages penalty for wrongful withholding, and the rent-escrow process for serious repairs. Document the unit's condition at move-in and move-out, and contact Maryland Legal Aid's Anne Arundel office if you need help.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Annapolis Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Annapolis Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="maryland" citySlug="annapolis" />

                <ContextCta variant="lease-check" ctaId="united_states_maryland_annapolis_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Annapolis lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Maryland and local Annapolis rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Baltimore Tenant Rights", href: "/united-states/maryland/baltimore" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Annapolis?</h2>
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
