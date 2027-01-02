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
  title: "Ohio Tenant Rights (2026): Deposit Interest & Rent Escrow | LeasePlain",
  description: "Ohio's 5% deposit interest rule, the 30-day return with double damages, the rent-escrow remedy, and the 3-day eviction notice. A guide for Columbus and Cleveland renters.",
  path: "/united-states/ohio",
  ogDescription: "The 5% deposit interest rule, the 30-day return with double damages, the rent-escrow remedy, and the 3-day eviction notice. A plain-English guide for Ohio renters.",
});

const protections = [
  "Ohio sets no cap on the deposit amount, but a deposit over the greater of $50 or one month's rent earns 5% annual interest once the tenancy runs six months or more (ORC 5321.16).",
  "The deposit must be returned within 30 days of move-out and delivery of possession, with an itemized list of any deductions (ORC 5321.16).",
  "If a landlord wrongfully withholds a deposit, the tenant can recover double the amount wrongfully kept plus reasonable attorney's fees — so give a written forwarding address to protect that right.",
  "If the landlord won't make repairs, the tenant can use rent escrow — depositing rent with the clerk of court — to force repairs, a rent reduction, or termination (ORC 5321.07).",
  "Ohio has an implied warranty of habitability and specific landlord duties to keep the unit safe and in good repair (ORC 5321.04).",
  "There is no rent control in Ohio and no statewide cap on rent increases; no Ohio city has adopted rent control.",
  "A nonpayment eviction starts with a 3-day notice to leave (ORC 1923.04); a month-to-month tenancy generally needs 30 days' notice, and only a court can evict.",
  "A landlord cannot retaliate against a tenant for complaining about conditions or using the rent-escrow process.",
];

const cities = [
  { name: "Columbus", desc: "The state's largest and fastest-growing rental market; deposit interest and rent escrow apply" },
  { name: "Cleveland", desc: "A major Northeast Ohio market with the same statewide protections" },
  { name: "Cincinnati", desc: "A large Southwest Ohio market; the 5% deposit interest rule applies" },
  { name: "Toledo", desc: "A Northwest Ohio city with statewide deposit and habitability protections" },
];

const faqItems = [
  { q: "Does my landlord owe me interest on my deposit in Ohio?", a: "Sometimes. Ohio has no cap on the deposit amount, but under ORC 5321.16 any portion of the deposit above the greater of $50 or one month's rent earns 5% annual interest once you've rented the unit for six months or more. The interest is computed and paid to you each year. A deposit at or below that threshold doesn't earn interest." },
  { q: "How long does a landlord have to return my deposit in Ohio?", a: "A landlord has 30 days after the tenancy ends and you deliver possession to return the deposit with an itemized list of any deductions (ORC 5321.16). Give a written forwarding address — if the landlord wrongfully withholds the deposit, you can recover double the amount wrongfully kept plus reasonable attorney's fees, but you need to have provided that address." },
  { q: "What can I do if my Ohio landlord won't make repairs?", a: "Ohio gives tenants a rent-escrow remedy (ORC 5321.07). After giving the landlord written notice and a reasonable time (usually up to 30 days) to fix a serious problem, you can deposit your rent with the clerk of the municipal or county court instead of the landlord, and ask the court to order repairs, reduce the rent, or release the money. You must be current on rent to use it. Keep written records." },
  { q: "Is there rent control in Ohio?", a: "No. Ohio has no rent control and no statewide cap on how much rent can be raised, and no Ohio city has adopted rent control. For a month-to-month tenancy, a landlord generally must give 30 days' written notice to raise rent or end the tenancy, and a fixed-term lease can't be changed mid-term." },
  { q: "How fast can you be evicted in Ohio?", a: "Ohio evictions start with a 3-day notice to leave the premises (ORC 1923.04) before the landlord can file a forcible entry and detainer action. The 3-day notice must contain specific statutory language. Only a court can order an eviction, and self-help lockouts and utility shutoffs are illegal." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/ohio",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/ohio",
};

export default function OhioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Ohio", href: "https://leaseplain.com/united-states/ohio" },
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
                <span>Ohio</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Ohio Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Ohio doesn&apos;t cap deposits, but large deposits earn 5% interest, and the deposit must
                come back within 30 days — with double damages if it&apos;s wrongfully kept. Tenants can
                use rent escrow to force repairs, and there is no rent control. Here&apos;s what Ohio law
                provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Columbus tenant rights", href: "/united-states/ohio/columbus" },
                { label: "Cleveland tenant rights", href: "/united-states/ohio/cleveland" },
                { label: "Cincinnati tenant rights", href: "/united-states/ohio/cincinnati" },
                { label: "Toledo tenant rights", href: "/united-states/ohio/toledo" },
                { label: "Akron tenant rights", href: "/united-states/ohio/akron" },
                { label: "Dayton tenant rights", href: "/united-states/ohio/dayton" },
                { label: "Parma tenant rights", href: "/united-states/ohio/parma" },
                { label: "Canton tenant rights", href: "/united-states/ohio/canton" },
                { label: "Youngstown tenant rights", href: "/united-states/ohio/youngstown" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "No deposit cap, but a deposit over <strong>$50 or one month's rent</strong> earns <strong>5% interest</strong> after six months.",
                  "The deposit comes back within <strong>30 days</strong> with an itemized list of deductions.",
                  "Wrongful withholding can cost the landlord <strong>double</strong> plus attorney's fees (give a forwarding address).",
                  "Tenants can use <strong>rent escrow</strong> — paying rent to the court — to force repairs (ORC 5321.07).",
                  "<strong>No rent control</strong>; a nonpayment eviction starts with a <strong>3-day</strong> notice.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_ohio_after_takeaways" />
                <ReviewedByline updated="January 2027" jurisdiction="Ohio Revised Code, Chapter 5321" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Ohio Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Ohio residential tenancies are governed by <em>Chapter 5321 of the Revised Code</em>.
                    Ohio sets <strong>no cap</strong> on the deposit, but a deposit over the greater of
                    $50 or one month&apos;s rent earns <strong>5% annual interest</strong> once the
                    tenancy runs six months, and it must come back within <strong>30 days</strong> with
                    an itemized list — wrongful withholding can cost the landlord <strong>double</strong>
                    plus attorney&apos;s fees.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Ohio&apos;s other standout is <strong>rent escrow</strong>: if the landlord won&apos;t
                    make repairs, the tenant can deposit rent with the court to force action (ORC
                    5321.07). There is <strong>no rent control</strong>, and a nonpayment eviction
                    starts with a <strong>3-day</strong> notice to leave.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Ohio Tenant Protections</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">Ohio Cities</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_ohio_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your Ohio lease for a free plain-English review of its key terms and red flags.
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
                      { label: "Michigan Tenant Rights", href: "/united-states/michigan" },
                      { label: "Pennsylvania Tenant Rights", href: "/united-states/pennsylvania" },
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
                  <strong>General information, not legal advice.</strong> Confirm with the Ohio Revised Code (Chapter 5321) or an Ohio attorney.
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
