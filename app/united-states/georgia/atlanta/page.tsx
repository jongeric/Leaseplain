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
  title: "Atlanta Tenant Rights & Lease Review | Safe at Home Act, Deposits | LeasePlain",
  description: "Your rights as an Atlanta renter: Georgia's 2024 Safe at Home Act (two-month deposit cap, statutory habitability, 3-day notice), the 30-day deposit refund, and no rent control.",
  path: "/united-states/georgia/atlanta",
});

const faqItems = [
  {
    q: "Does Atlanta have rent control?",
    a: "No. Georgia law (O.C.G.A. 44-7-19) prohibits cities, including Atlanta, from enacting rent control, so there is no cap on how much a landlord can raise the rent. During a fixed-term lease the rent can't rise unless the lease allows it; at renewal the landlord can propose any amount, and your protection is the notice your lease requires before a new term.",
  },
  {
    q: "What is the security-deposit limit in Georgia now?",
    a: "Two months' rent, under the Safe at Home Act (O.C.G.A. 44-7-30.1), for leases entered into or renewed on or after July 1, 2024. The cap counts all refundable deposits together, so a landlord can't stack a separate pet or last-month deposit on top to exceed it. The deposit must be returned within 30 days of move-out with an itemized list of deductions.",
  },
  {
    q: "Does my Atlanta landlord have to keep my apartment livable?",
    a: "Yes — and this is new. The Safe at Home Act added Georgia's first statutory warranty of habitability (O.C.G.A. 44-7-13), requiring landlords to keep rental premises fit for habitation and free of conditions that materially affect tenants' health or safety. Before 2024, Georgia had no clear statutory habitability standard. Document problems in writing and report serious ones to code enforcement.",
  },
  {
    q: "How much notice before an eviction in Atlanta?",
    a: "For nonpayment of rent, the Safe at Home Act now requires the landlord to give you three business days to pay or cure before filing a dispossessory (eviction) action (O.C.G.A. 44-7-50). The landlord cannot lock you out or shut off utilities — eviction must go through the court. Respond to any dispossessory filing quickly, because deadlines to answer are short.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/georgia/atlanta",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/georgia/atlanta",
};

const protections = [
                      "Security deposits are capped at two months' rent for leases entered into or renewed on or after July 1, 2024, under the Safe at Home Act (O.C.G.A. 44-7-30.1) — the cap counts all refundable deposits together.",
                      "Georgia now has a statutory warranty of habitability (O.C.G.A. 44-7-13): landlords must keep the premises fit for habitation and free of conditions that materially affect health or safety.",
                      "Before filing a nonpayment eviction, a landlord must give the tenant three business days to pay or cure (O.C.G.A. 44-7-50).",
                      "Security deposits must be returned within 30 days of move-out, with an itemized statement of any deductions (O.C.G.A. 44-7-34).",
                      "Landlords who hold deposits must follow move-in and move-out condition rules — giving the tenant a written list of existing damage before occupancy and a chance to inspect — or risk losing the right to withhold.",
                      "No rent control: Georgia bars Atlanta and other cities from capping rent, so increases are limited only by the lease and the notice required for a new term.",
                      "A landlord cannot use self-help eviction — lockouts and utility shutoffs to force a tenant out are not permitted; eviction runs through the dispossessory court process.",
                      "Retaliation protections and the new habitability duty give tenants grounds to demand repairs and to raise conditions as a defense.",
];

const redFlags = [
                      "A total refundable deposit above two months' rent on a lease signed or renewed on or after July 1, 2024 — over the Safe at Home Act cap.",
                      "A lease that disclaims any duty to maintain the unit — the new statutory warranty of habitability can't simply be waived away.",
                      "A nonpayment eviction filed without giving you three business days to pay or cure first.",
                      "No move-in condition list, then deposit deductions for pre-existing damage at move-out.",
                      "No deposit refund or itemized statement within 30 days of move-out.",
                      "Lockout or utility-shutoff threats — illegal; eviction must go through the dispossessory court.",
];

const resources = [
  { name: "Atlanta Legal Aid Society", desc: "Free civil legal help for low-income metro-Atlanta tenants, including eviction defense, deposits, and conditions cases." },
  { name: "Georgia Legal Services Program", desc: "Free legal aid for low-income tenants outside the city core and across the state." },
  { name: "Atlanta Volunteer Lawyers Foundation (AVLF)", desc: "Runs the Standing With Our Neighbors program, placing volunteer attorneys with tenants facing eviction." },
  { name: "Georgia Appleseed / HouseATL", desc: "Policy and resource networks connecting Atlanta renters to housing stability and legal support." },
  { name: "Atlanta Code Enforcement / 311", desc: "Reports habitability and code violations in rental housing for city inspection." },
];

export default function AtlantaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Georgia", href: "https://leaseplain.com/united-states/georgia" },
          { name: "Atlanta", href: "https://leaseplain.com/united-states/georgia/atlanta" },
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
                <Link href="/united-states/georgia" className="hover:underline">Georgia</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Atlanta</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Atlanta, Georgia
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Atlanta Tenant Rights: the Safe at Home Act, Deposits &amp; Eviction
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Georgia law changed meaningfully in 2024. The Safe at Home Act capped security deposits at two months' rent, created the state's first statutory warranty of habitability, and added a notice period before nonpayment eviction. Atlanta has no rent control, so these state rules are your main protection.
              </p>
              <UsCityQuickLinks state="Georgia" stateHref="/united-states/georgia" currentHref="/united-states/georgia/atlanta" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Atlanta Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Georgia's <strong>Safe at Home Act (HB 404, 2024)</strong> caps security deposits at <strong>two months' rent</strong>.",
                  "The Act created Georgia's <strong>first statutory warranty of habitability</strong> (O.C.G.A. 44-7-13).",
                  "A landlord must now give <strong>3 business days' notice</strong> before filing a nonpayment eviction.",
                  "<strong>No rent control</strong> — Georgia bars cities from capping rent (O.C.G.A. 44-7-19).",
                  "Deposits must be refunded within <strong>30 days</strong> of move-out, with move-in/move-out condition lists.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_georgia_atlanta_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Georgia's Safe at Home Act &amp; State Law</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Atlanta has no rent control — Georgia law (O.C.G.A. 44-7-19) bars its cities from enacting it — so your protections come from state landlord-tenant law. That law was strengthened in 2024 by the <strong>Safe at Home Act (HB 404)</strong>, the biggest tenant-rights change in Georgia in decades.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    The Act did three major things, for leases entered into or renewed on or after July 1, 2024: it capped security deposits at <strong>two months' rent</strong> (O.C.G.A. 44-7-30.1), created Georgia's <strong>first express statutory warranty of habitability</strong> requiring units to be fit for habitation (O.C.G.A. 44-7-13), and added a <strong>three-business-day notice</strong> requirement before a landlord can file an eviction for nonpayment of rent (O.C.G.A. 44-7-50). Deposit-refund and condition-report rules round out your protections.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Atlanta Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">What Changed Under the Safe at Home Act?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    For leases signed or renewed on or after July 1, 2024, three things are new in Georgia. First, your total refundable security deposit can't exceed two months' rent. Second, the law now implies a warranty of habitability into every residential lease, so a landlord must keep the place livable — a right Georgia tenants didn't clearly have before. Third, a landlord must give you three business days to pay before filing a nonpayment eviction. Older leases may not include all of these until they renew. Repeal bills have been proposed, so confirm the current status if a dispute arises.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Atlanta Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Atlanta Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="georgia" citySlug="atlanta" />


                <ContextCta variant="lease-check" ctaId="united_states_georgia_atlanta_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Atlanta lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Georgia and local Atlanta rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Georgia Tenant Rights", href: "/united-states/georgia" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Atlanta?</h2>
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
