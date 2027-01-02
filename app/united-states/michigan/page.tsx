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
  title: "Michigan Tenant Rights (2026): Deposits & Truth in Renting | LeasePlain",
  description: "Michigan's 1.5-month deposit cap, the 30-day return with double damages, the move-in checklist, and the Truth in Renting Act. A guide for Detroit and Grand Rapids renters.",
  path: "/united-states/michigan",
  ogDescription: "The 1.5-month deposit cap, the 30-day return with double damages, the move-in checklist, and the Truth in Renting Act. A plain-English guide for Michigan renters.",
});

const protections = [
  "The security deposit is capped at 1.5 months' rent (MCL 554.602); refundable pet and cleaning deposits count toward that limit.",
  "At move-in, the landlord must give two blank copies of an inventory checklist and tell the tenant where the deposit is held (MCL 554.608, 554.604).",
  "The deposit must be returned within 30 days of move-out, or the landlord must mail an itemized list of damages and the balance (MCL 554.609).",
  "If the landlord keeps money for damages and the tenant disputes it in writing, the landlord must return it or file suit within 45 days (MCL 554.613); wrongful retention can cost double.",
  "The tenant should give a written forwarding address within 4 days of moving out to protect their deposit rights (MCL 554.611).",
  "The Truth in Renting Act (MCL 554.631–.641) voids illegal lease clauses — a landlord can't make you waive legal rights or agree to an unenforceable term.",
  "There is no rent control in Michigan — local rent control is preempted by state law — and there is no statewide cap on rent increases.",
  "A nonpayment eviction needs a 7-day notice to quit; a month-to-month tenancy generally needs 30 days' notice, and only a court can evict.",
];

const cities = [
  { name: "Detroit", desc: "The state's largest rental market; the 1.5-month deposit cap and Truth in Renting Act apply" },
  { name: "Grand Rapids", desc: "West Michigan's biggest market with the same statewide protections" },
  { name: "Ann Arbor", desc: "A university city with strong local tenant ordinances on top of state law" },
  { name: "Lansing", desc: "The state capital; statewide deposit and habitability protections" },
];

const faqItems = [
  { q: "What is the security deposit limit in Michigan?", a: "Michigan caps the security deposit at 1.5 months' rent (MCL 554.602), and refundable pet or cleaning deposits count toward that limit. The landlord must tell you where the deposit is held, give you a move-in inventory checklist, and return the deposit within 30 days of move-out or mail an itemized list of damages with the balance. Wrongful retention can expose the landlord to double damages." },
  { q: "How does the Truth in Renting Act protect Michigan tenants?", a: "The Truth in Renting Act (MCL 554.631–.641) makes certain lease clauses unenforceable — for example, clauses that waive your legal rights, waive the landlord's duty to keep the unit fit, or try to confess judgment against you. The lease must also be legible and state the landlord's name and address for notices. An illegal clause is void, and a landlord who knowingly uses one can face penalties." },
  { q: "How long does a landlord have to return my deposit in Michigan?", a: "A Michigan landlord has 30 days after you move out to return the full deposit or mail an itemized list of damages with the remaining balance (MCL 554.609). To protect your rights, give a written forwarding address within 4 days of moving out (MCL 554.611). If the landlord keeps money and you dispute it in writing, the landlord must return it or sue within 45 days (MCL 554.613), and wrongful retention can cost double." },
  { q: "Is there rent control in Michigan?", a: "No. Local rent control is preempted by Michigan law, so no city or county can cap rent, and there is no statewide cap on how much rent can be raised. For a month-to-month tenancy, a landlord generally must give 30 days' written notice to raise rent or end the tenancy, and a fixed-term lease can't be changed mid-term." },
  { q: "How much notice before eviction in Michigan?", a: "For nonpayment of rent, a Michigan landlord must give a 7-day written notice to quit before filing for eviction; paying what's owed generally stops the case. Ending a month-to-month tenancy usually takes 30 days' notice. Only a court can order an eviction, and self-help lockouts and utility shutoffs are illegal." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/michigan",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/michigan",
};

export default function MichiganPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Michigan", href: "https://leaseplain.com/united-states/michigan" },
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
                <span>Michigan</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Michigan Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Michigan caps security deposits at 1.5 months, requires them back within 30 days, and
                uses the Truth in Renting Act to void illegal lease clauses. There is no rent control.
                Here&apos;s what Michigan law provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Detroit tenant rights", href: "/united-states/michigan/detroit" },
                { label: "Grand Rapids tenant rights", href: "/united-states/michigan/grand-rapids" },
                { label: "Warren tenant rights", href: "/united-states/michigan/warren" },
                { label: "Sterling Heights tenant rights", href: "/united-states/michigan/sterling-heights" },
                { label: "Ann Arbor tenant rights", href: "/united-states/michigan/ann-arbor" },
                { label: "Lansing tenant rights", href: "/united-states/michigan/lansing" },
                { label: "Dearborn tenant rights", href: "/united-states/michigan/dearborn" },
                { label: "Livonia tenant rights", href: "/united-states/michigan/livonia" },
                { label: "Flint tenant rights", href: "/united-states/michigan/flint" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "Security deposits are capped at <strong>1.5 months' rent</strong> (MCL 554.602).",
                  "The deposit comes back within <strong>30 days</strong>, or an itemized damage list is mailed.",
                  "Dispute a deduction in writing and the landlord must refund or <strong>sue within 45 days</strong> (double damages for wrongful retention).",
                  "The <strong>Truth in Renting Act</strong> voids illegal lease clauses (MCL 554.631–.641).",
                  "<strong>No rent control</strong> — preempted by state law; give a forwarding address within 4 days of moving out.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_michigan_after_takeaways" />
                <ReviewedByline updated="January 2027" jurisdiction="Michigan Compiled Laws (MCL 554.601 et seq.)" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Michigan Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Michigan residential tenancies are governed by the <em>Security Deposit Act</em> and
                    the <em>Truth in Renting Act</em> (MCL 554.601 et seq.). The deposit is capped at
                    <strong> 1.5 months&apos; rent</strong>, the landlord must give a move-in inventory
                    checklist and say where the deposit is held, and the deposit must come back within
                    <strong> 30 days</strong> with an itemized list of any damages.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Michigan&apos;s standout is the <strong>Truth in Renting Act</strong>, which voids
                    illegal lease clauses. There is <strong>no rent control</strong> (it&apos;s preempted
                    by state law), and a landlord who wrongfully keeps a deposit — and doesn&apos;t sue
                    within 45 days of a written dispute — can owe <strong>double damages</strong>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Michigan Tenant Protections</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">Michigan Cities</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_michigan_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your Michigan lease for a free plain-English review of its key terms and red flags.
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
                      { label: "Illinois Tenant Rights", href: "/united-states/illinois" },
                      { label: "Minnesota Tenant Rights", href: "/united-states/minnesota" },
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
                  <strong>General information, not legal advice.</strong> Confirm with the Michigan Compiled Laws (MCL 554.601 et seq.) or a Michigan attorney.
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
