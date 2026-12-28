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
  title: "Orlando Tenant Rights & Lease Review | Florida Statutes Ch. 83, Deposits | LeasePlain",
  description: "Your rights as an Orlando renter: Florida Statutes Chapter 83 deposit rules (15/30-day deadlines), the three-day nonpayment notice, no rent control, and where to get legal help in Central Florida.",
  path: "/united-states/florida/orlando",
});

const faqItems = [
  {
    q: "Does Orlando have rent control?",
    a: "No. Florida preempts local rent control. Orlando renters are governed by Florida Statutes Chapter 83.",
  },
  {
    q: "When must an Orlando landlord return a deposit?",
    a: "If the landlord makes no claim, the deposit must be returned within 15 days. To keep part of it, the landlord must send written notice of the claim within 30 days.",
  },
  {
    q: "Where are Orlando eviction cases filed?",
    a: "With the Orange County Clerk of Courts. Community Legal Services of Mid-Florida can help low-income renters.",
  },
  {
    q: "Is there a deposit cap in Orlando?",
    a: "Florida sets no cap on the deposit amount. The important rules are the 15-day return and 30-day claim deadlines.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/florida/orlando",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/florida/orlando",
};

const protections = [
  "Orlando renters in Orange County are governed by Florida Statutes Chapter 83.",
  "Florida preempts local rent control, so Orlando cannot set a local rent cap.",
  "Florida sets no cap on the deposit amount.",
  "If the landlord makes no claim, the deposit must be returned within 15 days.",
  "If the landlord intends to keep part of the deposit, written notice of the claim must be sent within 30 days.",
  "Missing the 30-day claim notice forfeits the right to impose a claim.",
  "Nonpayment generally requires a three-day written notice, excluding weekends and legal holidays.",
  "Orlando eviction cases are filed with the Orange County Clerk of Courts.",
];

const redFlags = [
  "A claim that Orlando has local rent control, which Florida preempts.",
  "A deposit not returned within 15 days when the landlord makes no claim.",
  "A deposit claim sent after 30 days.",
  "A three-day nonpayment notice that counts weekends and legal holidays.",
  "A failure to maintain the structure, plumbing, or common areas.",
  "An eviction filed without the required written notice.",
];

const resources = [
  { name: "Community Legal Services of Mid-Florida", desc: "Free legal help for low-income renters across Central Florida, including Orlando and surrounding counties, on eviction and deposit disputes." },
  { name: "Florida A&M University College of Law Clinic (Orlando)", desc: "Assists with landlord-tenant and other civil matters in the Orlando area." },
  { name: "Orange County Clerk of Courts", desc: "Where Orlando-area eviction cases are filed; provides information and forms for responding to an eviction." },
  { name: "Florida Attorney General — Landlord/Tenant Guide", desc: "Official state guide to Florida landlord-tenant law, rights, and remedies." },
  { name: "Florida Legal Services", desc: "Statewide nonprofit providing free civil legal help on housing and eviction matters." },
];

export default function OrlandoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Florida", href: "https://leaseplain.com/united-states/florida" },
          { name: "Orlando", href: "https://leaseplain.com/united-states/florida/orlando" },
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
                <Link href="/united-states/florida" className="hover:underline">Florida</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Orlando</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Orlando, Florida
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Orlando Tenant Rights: Deposits, Notice &amp; the Eviction Process
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Orlando renters in Orange County are governed by Florida Statutes Chapter 83, the Residential Landlord and Tenant Act, which sets deposit, notice, and eviction rules. Florida sets no cap on the deposit amount and preempts local rent control, so the 15-day and 30-day deposit deadlines are the protections to watch.
              </p>
              <UsCityQuickLinks state="Florida" stateHref="/united-states/florida" currentHref="/united-states/florida/orlando" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Orlando Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Orlando has <strong>no rent control</strong>, because Florida preempts it; Chapter 83 governs deposits, notices, and eviction.",
                  "Florida sets <strong>no statutory cap</strong> on the size of a security deposit.",
                  "If the landlord makes <strong>no claim</strong>, the deposit must be returned within <strong>15 days</strong>.",
                  "A landlord keeping any deposit must send written notice within <strong>30 days</strong> or <strong>forfeit</strong> the right to deduct.",
                  "Orlando eviction cases are filed with the <strong>Orange County Clerk of Courts</strong>.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_florida_orlando_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Orlando Renters and the Residential Landlord and Tenant Act</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Orlando has no rent-control ordinance, because Florida preempts local rent control, so the size of an increase depends on the lease. <strong>Florida Statutes Chapter 83</strong>, the Residential Landlord and Tenant Act, sets firm rules on deposits and notices. Under <strong>§ 83.49</strong>, a landlord who intends to make no claim on your deposit must return it within <strong>15 days</strong> of the end of the tenancy.</p>
                  <p className="text-slate-700 leading-relaxed">If the landlord intends to keep part of the deposit, it must send written notice of the claim within <strong>30 days</strong>, and failing to do so within that window means the landlord <strong>forfeits the right to impose a claim</strong>. You then have 15 days to object. For nonpayment of rent, the landlord must serve a <strong>three-day notice</strong>, not counting weekends or legal holidays, before filing eviction under <strong>§ 83.56</strong>. Orlando eviction cases are filed with the <strong>Orange County Clerk of Courts</strong>.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Orlando Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Orlando: Deposits Have No Cap, but Deadlines Are Strict</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Florida law preempts local rent control, so there is no cap on the size of an Orlando rent increase, and Florida sets no statutory cap on the deposit amount either. The strongest tool Chapter 83 hands tenants is the deposit timeline: if the landlord wants to keep any of your deposit, it must send written notice of the claim within 30 days of move-out, and missing that deadline forfeits the right to deduct anything. Give a forwarding address in writing and keep proof of the date.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Orlando Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Orlando Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Orlando-Specific Notes: Orange County Courts and Legal Aid</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Orlando is in <strong>Orange County</strong>, and eviction cases are filed with the <strong>Orange County Clerk of Courts</strong>, which provides information and forms for responding to an eviction.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <strong>Community Legal Services of Mid-Florida</strong> offers free legal help for low-income renters across Central Florida, including Orlando and surrounding counties, on eviction and deposit disputes. The <strong>Florida A&M University College of Law Clinic (Orlando)</strong> assists with landlord-tenant and other civil matters in the Orlando area.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Because Orlando is a high-growth rental market, compare deposit amounts carefully before signing, since Florida sets no cap, and get the move-in condition documented with dated photos.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="florida" citySlug="orlando" />


                <ContextCta variant="lease-check" ctaId="united_states_florida_orlando_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Orlando lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Florida and local Orlando rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Miami Tenant Rights", href: "/united-states/florida/miami" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Orlando?</h2>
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
