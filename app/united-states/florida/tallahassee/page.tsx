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
import ReviewedByline from "@/components/ReviewedByline";
import UsCityNearbyLinks from "@/components/UsCityNearbyLinks";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Tallahassee Tenant Rights & Lease Review | Florida Statutes Ch. 83, Deposits | LeasePlain",
  description: "Your rights as a Tallahassee renter: Florida Statutes Chapter 83 deposit rules (15/30-day deadlines), the three-day nonpayment notice, no rent control, and North Florida legal aid.",
  path: "/united-states/florida/tallahassee",
});

const faqItems = [
  {
    q: "Does Tallahassee have rent control?",
    a: "No. Florida does not allow local rent control. Chapter 83 sets deposit, notice, and eviction rules.",
  },
  {
    q: "Where can Tallahassee students get lease help?",
    a: "Enrolled students can get free landlord-tenant advice from FSU / FAMU Student Legal Services. Legal Services of North Florida also helps low-income tenants.",
  },
  {
    q: "Where are Tallahassee eviction cases filed?",
    a: "With the Leon County Clerk of Courts.",
  },
  {
    q: "What are the deposit deadlines in Tallahassee?",
    a: "15 days to return the deposit if no claim is made, and 30 days for the landlord to send written notice of a claim.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/florida/tallahassee",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/florida/tallahassee",
};

const protections = [
  "Tallahassee renters, including many students near FSU and FAMU, are protected by Florida Statutes Chapter 83.",
  "Florida does not allow local rent control.",
  "The deposit deadlines are 15 days to return a deposit when no claim is made, and 30 days to send a claim notice.",
  "A tenant has 15 days to object in writing after a proper claim.",
  "Nonpayment generally requires a three-day written notice excluding weekends and legal holidays.",
  "Other material lease violations generally require a seven-day notice to cure.",
  "Landlords must comply with health and safety codes and maintain the structure, plumbing, and common areas.",
  "Tallahassee eviction cases are filed with the Leon County Clerk of Courts. Enrolled students can use FSU / FAMU Student Legal Services.",
];

const redFlags = [
  "A Tallahassee deposit not returned within 15 days when no claim is made.",
  "A claim notice sent after 30 days.",
  "A nonpayment notice shorter than three days.",
  "A lease-violation notice that does not give seven days to cure.",
  "Unrepaired problems with the structure, plumbing, or common areas.",
  "An eviction filed without the required notice, especially if a student misses the Leon County response deadline.",
];

const resources = [
  { name: "Legal Services of North Florida", desc: "Free civil legal help for low-income Tallahassee and Leon County tenants facing eviction and housing problems." },
  { name: "Legal Aid Foundation of the Tallahassee Bar Association", desc: "Free legal assistance for income-eligible residents, including landlord-tenant matters." },
  { name: "FSU / FAMU Student Legal Services", desc: "Free landlord-tenant advice for enrolled students renting near campus." },
  { name: "Leon County Clerk of Courts", desc: "Where Tallahassee eviction cases are filed; information and forms for responding to an eviction." },
  { name: "Florida Attorney General — Landlord/Tenant Guide", desc: "Official state guide to Florida landlord-tenant law, rights, and remedies." },
];

export default function TallahasseePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Florida", href: "https://leaseplain.com/united-states/florida" },
          { name: "Tallahassee", href: "https://leaseplain.com/united-states/florida/tallahassee" },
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
                <Link href="/united-states/florida" className="hover:underline">Florida</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Tallahassee</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Tallahassee, Florida
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Tallahassee Tenant Rights: Deposits, Notice &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Tallahassee renters, including many students near FSU and FAMU, are protected by Florida Statutes Chapter 83 on deposits, notices, and eviction. Florida does not allow local rent control, so the deposit deadlines, 15 days to return and 30 days to claim, are especially important.
              </p>
              <UsCityQuickLinks state="Florida" stateHref="/united-states/florida" currentHref="/united-states/florida/tallahassee" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Tallahassee Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Tallahassee has <strong>no rent control</strong>, because Florida preempts it; Chapter 83 governs deposits, notices, and eviction.",
                  "A deposit with <strong>no claim</strong> must be returned within <strong>15 days</strong>.",
                  "The landlord must send written notice of any deposit claim within <strong>30 days</strong> or <strong>forfeit</strong> the right to deduct.",
                  "Student rentals often turn on the deposit timeline and <strong>joint-and-several liability</strong> in shared leases.",
                  "Tallahassee eviction cases are filed with the <strong>Leon County Clerk of Courts</strong>.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_florida_tallahassee_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Tallahassee Renters, Students, and Chapter 83</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Tallahassee has no local rent control, since Florida preempts it. Renters, including the many students who rent near Florida State University and Florida A&M University, are protected by <strong>Florida Statutes Chapter 83</strong>. Under <strong>§ 83.49</strong>, a landlord who intends to make no claim on the deposit must return it within <strong>15 days</strong> after the tenancy ends.</p>
                  <p className="text-slate-700 leading-relaxed">A landlord intending to keep part of the deposit must send written notice of the claim within <strong>30 days</strong>, and missing that window means the landlord <strong>forfeits the right to impose a claim</strong>. You then have 15 days to object. Unpaid rent requires a <strong>three-day notice</strong> excluding weekends and legal holidays (<strong>§ 83.56(3)</strong>), and other material violations generally require seven days to cure. § 83.67 bars self-help eviction. Tallahassee eviction cases are filed with the <strong>Leon County Clerk of Courts</strong>.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Tallahassee Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Tallahassee Students: Document Move-In and Move-Out</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Florida preempts local rent control, so nothing caps a Tallahassee rent increase. In shared student leases, roommates may be jointly responsible, so read who is liable for rent and damage before signing. Keep dated move-in and move-out photos, leave a written forwarding address, and remember the landlord must send any deposit claim within 30 days or forfeit it.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Tallahassee Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Tallahassee Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div data-local-notes>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Tallahassee-Specific Notes: Leon County Courts and Student Legal Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Tallahassee is the county seat of <strong>Leon County</strong>, and eviction cases are filed with the <strong>Leon County Clerk of Courts</strong>, which provides information and forms for responding to an eviction.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Enrolled students can get free landlord-tenant advice from <strong>FSU / FAMU Student Legal Services</strong>. <strong>Legal Services of North Florida</strong> offers free civil legal help for low-income Tallahassee and Leon County tenants facing eviction and housing problems, and the <strong>Legal Aid Foundation of the Tallahassee Bar Association</strong> assists income-eligible residents with landlord-tenant matters.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Because many Tallahassee rentals turn over each academic year, photograph the unit at move-in and move-out and keep a copy of your written forwarding address, which helps if a deposit dispute arises.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="florida" citySlug="tallahassee" />


                <ContextCta variant="lease-check" ctaId="united_states_florida_tallahassee_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Tallahassee lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Florida and local Tallahassee rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Florida Tenant Rights", href: "/united-states/florida" },
                      { label: "Jacksonville Tenant Rights", href: "/united-states/florida/jacksonville" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Tallahassee?</h2>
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
                <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="U.S. state and local landlord-tenant law" />
        </div>
      </main>
        <Footer />
      </div>
    </>
  );
}
