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
  title: "Baltimore MD Tenant Rights & Lease Review | Deposit Cap, Lead Paint, Rent Court | LeasePlain",
  description: "Your rights as a Baltimore renter: Maryland's one-month deposit cap, the 45-day return, lead-paint and habitability rules, rent court, and local legal aid. No rent control.",
  path: "/united-states/maryland/baltimore",
});

const faqItems = [
  {
    q: "How much can my Baltimore rent go up?",
    a: "There is no rent control in Baltimore, so a landlord can raise the rent at the end of a term with proper notice (often about 60–90 days; confirm your notice period). Your protections are Maryland's statewide rules — a one-month security deposit cap, a 45-day return with interest, strong lead-paint and habitability requirements, and the rent-escrow process in rent court.",
  },
  {
    q: "What is the security deposit limit in Baltimore?",
    a: "As of October 1, 2024, Maryland caps the security deposit at one month's rent — down from two months — under the Renters' Rights and Stabilization Act of 2024 (Real Property § 8-203). The deposit must be returned within 45 days with interest and an itemized statement, and wrongful withholding can cost the landlord up to three times the amount plus attorney's fees. A narrow exception up to two months can apply for a tenant on utility assistance who pays utilities directly to the landlord.",
  },
  {
    q: "Can my landlord evict me without cause in Baltimore?",
    a: "Maryland does not have a statewide just-cause eviction law, so outside a rent-stabilized jurisdiction a landlord can often decline to renew a periodic tenancy with proper notice. But retaliation for asserting your rights is prohibited, only a court can evict (no lockouts or utility shutoffs), and a rent-stabilized jurisdiction may add further protections.",
  },
  {
    q: "What can I do if my Baltimore landlord won't make repairs?",
    a: "Maryland tenants can use the rent-escrow process in District Court: if the landlord fails to fix a serious habitability problem after notice, you can ask the court to let you pay rent into escrow until it is repaired. Keep written records of your repair requests, and contact Maryland Legal Aid if you need help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/maryland/baltimore",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/maryland/baltimore",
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
                      "A rent increase above the local cap where rent stabilization applies in Baltimore.",
                      "A security deposit above one month's rent (outside the narrow utility-assistance exception) for a lease signed on or after October 1, 2024.",
                      "A deposit kept past 45 days after move-out with no interest or itemized statement.",
                      "Deductions for ordinary wear and tear, which Maryland does not allow.",
                      "A lockout or utility shutoff to force you out — only a court can evict.",
                      "A pre-1978 rental with no lead-paint registration or risk-reduction certificate.",
];

const resources = [
  { name: "Baltimore City Department of Housing & Community Development", desc: "Rental licensing, lead-paint registration, and code enforcement for Baltimore rentals." },
  { name: "Public Justice Center", desc: "Baltimore-based advocacy and representation for low-income tenants, including rent court." },
  { name: "Maryland Legal Aid — Baltimore", desc: "Free civil legal help for low-income Baltimore tenants facing eviction and deposit disputes." },
  { name: "District Court of Maryland — Baltimore City (Rent Court)", desc: "Where Baltimore eviction and rent-escrow cases are heard." },
  { name: "Baltimore Neighborhoods Inc. / fair housing", desc: "Fair-housing counseling and tenant help for Baltimore renters." },
];

export default function BaltimorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Maryland", href: "https://leaseplain.com/united-states/maryland" },
          { name: "Baltimore", href: "https://leaseplain.com/united-states/maryland/baltimore" },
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
                <span>Baltimore</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Baltimore, Maryland
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Baltimore Tenant Rights: Deposits, Repairs &amp; Rent Court
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Baltimore has no rent control, but Maryland's statewide rules — the new one-month deposit cap, strong lead-paint and habitability protections, and the city's rent-escrow process — give renters real tools.
              </p>
              <UsCityQuickLinks state="Maryland" stateHref="/united-states/maryland" currentHref="/united-states/maryland/baltimore" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Baltimore Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> in Baltimore — a landlord can raise the rent at the end of a term with proper notice.",
                  "Maryland caps security deposits at <strong>one month's rent</strong> (since October 1, 2024), returned within <strong>45 days</strong> with interest.",
                  "Pre-1978 rentals must be <strong>registered</strong> and meet Maryland's lead-paint risk-reduction standards.",
                  "Tenants can use the <strong>rent-escrow</strong> process in rent court to force serious repairs.",
                  "Wrongful withholding of a deposit exposes the landlord to <strong>treble damages</strong>.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_maryland_baltimore_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Maryland Law &amp; Baltimore's Rent Court</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Baltimore has <strong>no rent control</strong>, so a landlord can raise the rent at the end of a lease term with proper notice. What protects Baltimore renters is Maryland's statewide law plus some strong local enforcement. The Renters' Rights and Stabilization Act of 2024 cut the security deposit cap to <strong>one month's rent</strong> (effective October 1, 2024), deposits must be returned within <strong>45 days</strong> with interest, and wrongful withholding exposes a landlord to treble damages.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Baltimore's older housing stock makes two protections especially important: the state's strong <strong>lead-paint law</strong> (pre-1978 rentals must be registered and meet risk-reduction standards) and the <strong>rent-escrow</strong> process in the District Court's rent court, which lets tenants pay rent into escrow until serious habitability problems are fixed. Rental properties in the city must also be licensed and pass inspection.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Baltimore Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Control — But Strong Repair and Lead Tools</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Baltimore does not cap rent, so the lease and proper notice govern increases. But the city's older housing makes Maryland's lead-paint law and the rent-escrow process powerful tools: a pre-1978 rental must be registered and lead-certified, and if your landlord won't fix a serious habitability problem, you can ask rent court to let you pay rent into escrow until it's repaired. The one-month deposit cap and 45-day return rule apply too. The Public Justice Center and Maryland Legal Aid help Baltimore tenants.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Baltimore Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Baltimore Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="maryland" citySlug="baltimore" />

                <ContextCta variant="lease-check" ctaId="united_states_maryland_baltimore_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Baltimore lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Maryland and local Baltimore rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Annapolis Tenant Rights", href: "/united-states/maryland/annapolis" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Baltimore?</h2>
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
