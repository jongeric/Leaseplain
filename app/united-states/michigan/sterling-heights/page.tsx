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
  title: "Sterling Heights Tenant Rights & Lease Review | Deposits | LeasePlain",
  description: "Your rights as a Sterling Heights renter: the 1.5-month deposit cap, the 30-day return with double damages, the move-in checklist, and the Truth in Renting Act.",
  path: "/united-states/michigan/sterling-heights",
});

const faqItems = [
  {
    q: "How much can my Sterling Heights rent go up?",
    a: "There is no rent control in Michigan — local rent control is preempted by state law — so Sterling Heights has no percentage limit on how much your rent can go up. For a month-to-month tenancy, a landlord generally must give at least 30 days' written notice before raising rent, and a fixed-term lease can't be changed mid-term. Michigan does not set a statutory cap on late fees, but a fee must be reasonable and stated in the lease.",
  },
  {
    q: "What is the security deposit limit in Sterling Heights?",
    a: "Michigan caps the security deposit at 1.5 months' rent (MCL 554.602), and refundable pet or cleaning deposits count toward that limit. The landlord must give a move-in inventory checklist, tell you where the deposit is held, and return it within 30 days of move-out or mail an itemized list of damages with the balance. Wrongful retention can cost double.",
  },
  {
    q: "How long does a landlord have to return my deposit in Sterling Heights?",
    a: "A Michigan landlord has 30 days after move-out to return the full deposit or mail an itemized list of damages with the balance (MCL 554.609). Give a written forwarding address within 4 days of moving out (MCL 554.611). If the landlord keeps money and you dispute it in writing, they must return it or sue within 45 days (MCL 554.613) — otherwise you may be owed double.",
  },
  {
    q: "What can I do if my Sterling Heights lease has an unfair clause?",
    a: "Michigan's Truth in Renting Act (MCL 554.631–.641) makes illegal lease clauses unenforceable — for example, clauses that waive your legal rights or the landlord's duty to keep the home fit. An illegal clause is void, and a landlord who knowingly uses one can face penalties. If you're unsure whether a clause is enforceable, have the lease reviewed and contact Michigan legal aid for help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/michigan/sterling-heights",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/michigan/sterling-heights",
};

const protections = [
                      "The security deposit is capped at 1.5 months' rent (MCL 554.602); refundable pet and cleaning deposits count toward that limit.",
                      "At move-in, the landlord must give two blank copies of an inventory checklist and tell the tenant where the deposit is held (MCL 554.608, 554.604).",
                      "The deposit must be returned within 30 days of move-out, or the landlord must mail an itemized list of damages with the balance (MCL 554.609).",
                      "If the landlord keeps money and the tenant disputes it in writing, the landlord must return it or file suit within 45 days (MCL 554.613); wrongful retention can cost double.",
                      "The tenant should give a written forwarding address within 4 days of moving out to protect their deposit rights (MCL 554.611).",
                      "The Truth in Renting Act (MCL 554.631–.641) voids illegal lease clauses — a landlord can't make you waive legal rights or agree to an unenforceable term.",
                      "There is no rent control in Michigan — local rent control is preempted by state law — and no statewide cap on rent increases.",
                      "A nonpayment eviction needs a 7-day notice to quit; a month-to-month tenancy generally needs 30 days' notice, and only a court can evict.",
];

const redFlags = [
                      "A security deposit above 1.5 months' rent in Sterling Heights — the MCL 554.602 cap, counting refundable pet and cleaning deposits.",
                      "No move-in inventory checklist, or no notice of where the deposit is held.",
                      "A deposit kept past 30 days after move-out, or deductions with no itemized list.",
                      "A lease clause that waives your legal rights or the landlord's duty to keep the unit fit — void under the Truth in Renting Act.",
                      "A nonpayment eviction filed without a 7-day notice to quit, or a lockout instead of a court order.",
                      "A landlord who keeps a disputed deposit but never sues within 45 days (you may be owed double).",
];

const resources = [
  { name: "Lakeshore Legal Aid (Macomb County)", desc: "Free civil legal help for low-income Sterling Heights tenants facing eviction and deposit disputes." },
  { name: "41-A District Court — Sterling Heights", desc: "Where Sterling Heights eviction (summary proceedings) cases are heard." },
  { name: "Sterling Heights Code Enforcement", desc: "Handles housing-code and habitability complaints for local rentals." },
  { name: "MCREST / Macomb housing support", desc: "Macomb County housing counseling and rental assistance." },
  { name: "Michigan Legislature — Tenant & Landlord Guide", desc: "The state's official plain-English guide to tenant rights." },
];

export default function SterlingHeightsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Michigan", href: "https://leaseplain.com/united-states/michigan" },
          { name: "Sterling Heights", href: "https://leaseplain.com/united-states/michigan/sterling-heights" },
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
                <Link href="/united-states/michigan" className="hover:underline">Michigan</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Sterling Heights</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Sterling Heights, Michigan
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Sterling Heights Tenant Rights: Deposits &amp; Rent
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Sterling Heights renters get Michigan's statewide protections: a 1.5-month deposit cap, a 30-day return with double damages for wrongful retention, and the Truth in Renting Act. No rent control.
              </p>
              <UsCityQuickLinks state="Michigan" stateHref="/united-states/michigan" currentHref="/united-states/michigan/sterling-heights" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Sterling Heights Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Security deposits are capped at <strong>1.5 months' rent</strong> (MCL 554.602).",
                  "The deposit comes back within <strong>30 days</strong>, or an itemized damage list is mailed.",
                  "Dispute a deduction in writing and the landlord must refund or <strong>sue within 45 days</strong> (double damages for wrongful retention).",
                  "The <strong>Truth in Renting Act</strong> voids illegal lease clauses (MCL 554.631–.641).",
                  "<strong>No rent control</strong> — preempted by state law; give a forwarding address within 4 days of moving out.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_michigan_sterling_heights_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Michigan Law in Sterling Heights</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Sterling Heights renters are protected by Michigan's Security Deposit Act and Truth in Renting Act (MCL 554.601 et seq.). Sterling Heights, a large Macomb County suburb, has no local rent cap. The deposit is capped at <strong>1.5 months' rent</strong>, the landlord must give a move-in inventory checklist and say where the deposit is held, and it must come back within <strong>30 days</strong> with an itemized list of any damages.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Michigan's standout is the <strong>Truth in Renting Act</strong>, which voids illegal lease clauses — a landlord can't make you waive your legal rights. There is no rent control (it's preempted by state law), and a landlord who wrongfully keeps a deposit and doesn't sue within 45 days of a written dispute can owe <strong>double damages</strong>. Give a written forwarding address within 4 days of moving out to protect your rights.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Sterling Heights Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Protect Your Deposit in Sterling Heights</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Sterling Heights renters: Michigan's deposit law is strong if you use it. The deposit can't exceed 1.5 months' rent, you should get a move-in checklist, and the deposit must come back within 30 days or with an itemized damage list. Give a written forwarding address within 4 days of moving out, and if the landlord keeps money you dispute, they must refund it or sue within 45 days — otherwise you may be owed double. Keep records and contact Michigan legal aid if you need help.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Sterling Heights Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Sterling Heights Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="michigan" citySlug="sterling-heights" />

                <ContextCta variant="lease-check" ctaId="united_states_michigan_sterling_heights_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Sterling Heights lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Michigan and local Sterling Heights rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Michigan Tenant Rights", href: "/united-states/michigan" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Sterling Heights?</h2>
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
