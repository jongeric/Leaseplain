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
  title: "Cincinnati OH Tenant Rights & Lease Review | Deposit Interest | LeasePlain",
  description: "Your rights as a Cincinnati renter: the 5% deposit interest rule, the 30-day return with double damages, rent escrow for repairs, and the 3-day eviction notice.",
  path: "/united-states/ohio/cincinnati",
});

const faqItems = [
  {
    q: "How much can my Cincinnati rent go up?",
    a: "There is no rent control in Ohio and no statewide cap on rent increases, so Cincinnati has no percentage limit on how much your rent can go up. For a month-to-month tenancy, a landlord generally must give at least 30 days' written notice before raising rent, and a fixed-term lease can't be changed mid-term. Ohio does not set a statutory cap on late fees, but a fee must be reasonable and stated in the lease.",
  },
  {
    q: "Does my landlord owe me interest on my deposit in Cincinnati?",
    a: "Sometimes. Ohio has no cap on the deposit, but under ORC 5321.16 any portion above the greater of $50 or one month's rent earns 5% annual interest once you've rented for six months or more, paid to you each year. A deposit at or below that threshold doesn't earn interest.",
  },
  {
    q: "How long does a landlord have to return my deposit in Cincinnati?",
    a: "A landlord has 30 days after the tenancy ends and you deliver possession to return the deposit with an itemized list of deductions (ORC 5321.16). Give a written forwarding address — if the landlord wrongfully withholds it, you can recover double the amount wrongfully kept plus reasonable attorney's fees, but only if you provided that address.",
  },
  {
    q: "What can I do if my Cincinnati landlord won't make repairs?",
    a: "Ohio gives tenants a rent-escrow remedy (ORC 5321.07). After written notice and a reasonable time (usually up to 30 days) to fix a serious problem, you can deposit your rent with the clerk of the municipal or county court instead of the landlord and ask the court to order repairs, reduce the rent, or release the money. You must be current on rent to use it. Keep written records and contact a legal-aid office for help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/ohio/cincinnati",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/ohio/cincinnati",
};

const protections = [
                      "Ohio sets no cap on the deposit amount, but a deposit over the greater of $50 or one month's rent earns 5% annual interest once the tenancy runs six months or more (ORC 5321.16).",
                      "The deposit must be returned within 30 days of move-out and delivery of possession, with an itemized list of any deductions (ORC 5321.16).",
                      "Wrongful withholding can cost the landlord double the amount wrongfully kept plus reasonable attorney's fees — give a written forwarding address to protect that right.",
                      "If the landlord won't make repairs, the tenant can use rent escrow — depositing rent with the clerk of court — to force repairs, a rent reduction, or termination (ORC 5321.07).",
                      "Ohio has an implied warranty of habitability and specific landlord repair duties (ORC 5321.04).",
                      "There is no rent control in Ohio and no statewide cap on rent increases; no Ohio city has adopted rent control.",
                      "A nonpayment eviction starts with a 3-day notice to leave (ORC 1923.04); a month-to-month tenancy generally needs 30 days' notice, and only a court can evict.",
                      "A landlord cannot retaliate against a tenant for complaining about conditions or using the rent-escrow process.",
];

const redFlags = [
                      "A large deposit held six months or more with no 5% interest paid in Cincinnati (on the portion over $50 or one month's rent).",
                      "A deposit kept past 30 days after move-out, or deductions with no itemized list.",
                      "A landlord who ignores repairs — you may be able to use rent escrow through the court (ORC 5321.07).",
                      "A self-help lockout or utility shutoff instead of a court eviction.",
                      "A nonpayment eviction filed without the required 3-day notice to leave.",
                      "A lease clause that waives your right to habitable conditions or to rent escrow.",
];

const resources = [
  { name: "Legal Aid Society of Greater Cincinnati", desc: "Free civil legal help for low-income Cincinnati tenants facing eviction and deposit disputes." },
  { name: "Hamilton County Municipal Court — Clerk", desc: "Where Cincinnati eviction cases are filed and rent-escrow deposits are made." },
  { name: "Cincinnati Buildings & Inspections", desc: "Handles housing-code and habitability complaints for Cincinnati rentals." },
  { name: "Community Action Agency / rental help", desc: "Cincinnati-area rental and utility assistance." },
  { name: "Ohio Attorney General — Consumer Protection", desc: "Statewide guidance on deposits and landlord-tenant rights." },
];

export default function CincinnatiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Ohio", href: "https://leaseplain.com/united-states/ohio" },
          { name: "Cincinnati", href: "https://leaseplain.com/united-states/ohio/cincinnati" },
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
                <Link href="/united-states/ohio" className="hover:underline">Ohio</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Cincinnati</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Cincinnati, Ohio
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Cincinnati Tenant Rights: Deposits &amp; Repairs
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Cincinnati renters get Ohio's statewide protections: large deposits earn 5% interest, the deposit comes back in 30 days with double damages for wrongful withholding, and tenants can use rent escrow to force repairs. No rent control.
              </p>
              <UsCityQuickLinks state="Ohio" stateHref="/united-states/ohio" currentHref="/united-states/ohio/cincinnati" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Cincinnati Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "No deposit cap, but a deposit over <strong>$50 or one month's rent</strong> earns <strong>5% interest</strong> after six months.",
                  "The deposit comes back within <strong>30 days</strong> with an itemized list of deductions.",
                  "Wrongful withholding can cost the landlord <strong>double</strong> plus attorney's fees (give a forwarding address).",
                  "Tenants can use <strong>rent escrow</strong> — paying rent to the court — to force repairs (ORC 5321.07).",
                  "<strong>No rent control</strong>; a nonpayment eviction starts with a <strong>3-day</strong> notice.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_ohio_cincinnati_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Ohio Law in Cincinnati</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Cincinnati renters are protected by Ohio's Chapter 5321. Cincinnati, a large Southwest Ohio market, has no local rent cap. Ohio sets <strong>no cap</strong> on the deposit, but a deposit over the greater of $50 or one month's rent earns <strong>5% annual interest</strong> once the tenancy runs six months, and it must come back within <strong>30 days</strong> with an itemized list — wrongful withholding can cost the landlord <strong>double</strong> plus attorney's fees.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Ohio's other standout is <strong>rent escrow</strong>: if the landlord won't make repairs, Cincinnati tenants can deposit rent with the clerk of court to force action (ORC 5321.07). There is no rent control in Ohio, and a nonpayment eviction starts with a <strong>3-day</strong> notice to leave — only a court can evict, and self-help lockouts are illegal.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Cincinnati Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Use Your Ohio Rights in Cincinnati</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Cincinnati renters have two tools worth knowing: if your deposit (over $50 or one month's rent) was held six months or more, you're owed 5% annual interest, and a wrongfully withheld deposit can cost the landlord double plus attorney's fees — so always give a written forwarding address. And if repairs are ignored, rent escrow lets you pay rent to the court instead of the landlord. Keep records and contact an Ohio legal-aid office if you need help.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Cincinnati Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Cincinnati Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="ohio" citySlug="cincinnati" />

                <ContextCta variant="lease-check" ctaId="united_states_ohio_cincinnati_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Cincinnati lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Ohio and local Cincinnati rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Ohio Tenant Rights", href: "/united-states/ohio" },
                      { label: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state" },
                      { label: "Eviction Notice Periods by State", href: "/united-states/eviction-notice-periods-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Cincinnati?</h2>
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
