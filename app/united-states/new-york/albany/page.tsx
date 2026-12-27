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
  title: "Albany NY Tenant Rights & Lease Review | Good Cause Eviction, HSTPA | LeasePlain",
  description: "Your rights as an Albany renter: the city was first outside NYC to opt into Good Cause Eviction, plus statewide HSTPA protections — one-month deposit cap, 14-day return, capped late fees, 14-day rent demand.",
  path: "/united-states/new-york/albany",
});

const faqItems = [
  {
    q: "Does Good Cause Eviction protect me in Albany?",
    a: "Albany was the first city outside New York City to opt into Good Cause Eviction. If your unit is covered, the landlord generally needs a recognized good cause to refuse renewal or to evict. Albany also treats an increase above the lesser of 10% or local CPI plus 5% as presumptively unreasonable on a covered unit.",
  },
  {
    q: "How much can my rent go up in Albany?",
    a: "Albany has no flat rent cap. On a covered Good Cause unit, an increase above the lesser of 10% or local CPI plus 5% is presumptively unreasonable. Units that fall into an exemption are not limited by that standard.",
  },
  {
    q: "How much can my landlord charge for a security deposit?",
    a: "One month's rent is the statewide maximum, and that includes advance rent, under General Obligations Law 7-108. Return is due within 14 days after move-out, with an itemized statement.",
  },
  {
    q: "Where are Albany eviction cases heard?",
    a: "Albany City Court hears eviction cases for Albany renters. For nonpayment, the landlord must first serve a 14-day written rent demand. LASNNY can help income-eligible tenants respond.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/new-york/albany",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/new-york/albany",
};

const protections = [
  "Albany was the first municipality outside New York City to adopt Good Cause Eviction, so a covered landlord generally needs a recognized reason to refuse a renewal.",
  "For a covered Albany unit, a proposed increase above the lesser of 10% or local CPI plus 5% is presumed unreasonable and can be disputed.",
  "Albany's local version leaves out a landlord who owns no more than one unit anywhere in New York State, and units priced above 345% of fair market rent.",
  "A security deposit in Albany cannot exceed one month's rent under General Obligations Law 7-108.",
  "After move-out, the landlord has 14 days to return the deposit together with an itemized list of deductions.",
  "A late fee is allowed only after five days and cannot be more than $50 or 5% of the monthly rent, whichever is less (RPL 238-a).",
  "Before a nonpayment case, Albany landlords must serve a written 14-day rent demand.",
  "Albany City Court is the venue for city eviction cases. A lockout or utility shutoff without a court order is illegal self-help (RPAPL 768).",
];

const redFlags = [
  "An Albany renewal refused without a recognized good cause, even though the city opted into the law.",
  "A proposed Albany increase above the lesser of 10% or CPI plus 5% on a covered unit, with no explanation.",
  "A deposit demand larger than one month's rent, including extra prepaid rent.",
  "Deposit money still unreturned more than 14 days after you moved out, and no itemized statement.",
  "A late charge larger than $50 or 5% of rent, or assessed before the five-day grace period.",
  "An eviction threat that skips the 14-day written rent demand, or a lock change without a court order.",
];

const resources = [
  { name: "Legal Aid Society of Northeastern New York (LASNNY)", desc: "Free civil legal help for low-income Albany tenants facing eviction and housing problems." },
  { name: "United Tenants of Albany", desc: "Tenant counseling, organizing, and know-your-rights support for Albany renters, including Good Cause questions." },
  { name: "City of Albany — Good Cause / Housing", desc: "City information on the Good Cause Eviction opt-in and tenant resources." },
  { name: "Albany City Court", desc: "Where Albany eviction cases are heard; information on responding to a case." },
  { name: "NY Homes and Community Renewal (HCR)", desc: "State agency with the Good Cause Eviction opt-in list, thresholds, and tenant information." },
];

export default function AlbanyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "New York", href: "https://leaseplain.com/united-states/new-york" },
          { name: "Albany", href: "https://leaseplain.com/united-states/new-york/albany" },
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
                <Link href="/united-states/new-york" className="hover:underline">New York</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Albany</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Albany, New York
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Albany Tenant Rights: Good Cause Eviction, Deposits &amp; Notice
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Albany was the first city outside New York City to opt into Good Cause Eviction. Covered tenants get renewal rights, and Albany's version exempts a landlord who owns no more than one unit anywhere in New York State.
              </p>
              <UsCityQuickLinks state="New York" stateHref="/united-states/new-york" currentHref="/united-states/new-york/albany" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Albany Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Albany was the <strong>first city outside New York City</strong> to opt into Good Cause Eviction, giving covered tenants renewal rights.",
                  "An increase above the local standard, the lesser of <strong>10% or CPI + 5%</strong>, is presumed unreasonable.",
                  "Albany's version exempts landlords owning <strong>no more than one unit anywhere in New York State</strong>.",
                  "Statewide deposits are capped at <strong>one month's rent</strong> and due back within <strong>14 days</strong> with an itemized statement.",
                  "Late fees are limited to the <strong>lesser of $50 or 5%</strong> of rent, and nonpayment eviction requires a <strong>14-day demand</strong>.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_new-york_albany_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Good Cause Eviction &amp; New York's HSTPA</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">Albany was the first city outside New York City to opt into Good Cause Eviction. On a covered unit, a landlord generally needs a recognized good cause to refuse renewal or to evict, and an increase above the lesser of 10% or local CPI plus 5% is presumptively unreasonable. Albany's version exempts landlords who own no more than one unit anywhere in New York State and units renting above 345% of fair market rent.</p>
                  <p className="text-slate-700 leading-relaxed">If you rent in Albany, start by asking whether the apartment is a covered Good Cause unit. The city's opt-in is the local layer; the deposit, late-fee, and rent-demand rules below come from state law and apply whether or not Good Cause covers the unit.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Albany Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Is an Albany apartment covered by Good Cause?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Albany's early opt-in still has exemptions. It generally does not cover a landlord who owns no more than one unit anywhere in New York State, units above 345% of fair market rent, owner-occupied small buildings, or newly built units for a set period. Covered tenants can challenge a refusal to renew that lacks a recognized good cause. United Tenants of Albany and New York HCR can help check coverage.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Albany Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Albany Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Albany-Specific Notes: Local Rules, Courts, and Help</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Albany's Good Cause opt-in came first among cities outside New York City. Ask the City of Albany housing office, or check New York HCR's opt-in list, if you are unsure whether your building is covered.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Housing cases that start in the city are heard in <strong>Albany City Court</strong>. Income-eligible renters can ask the <strong>Legal Aid Society of Northeastern New York (LASNNY)</strong> about eviction defense.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>United Tenants of Albany</strong> offers counseling and know-your-rights support, including questions about whether Good Cause applies to a particular lease.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="new-york" citySlug="albany" />


                <ContextCta variant="lease-check" ctaId="united_states_new-york_albany_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Albany lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against New York and local Albany rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "New York Tenant Rights", href: "/united-states/new-york" },
                      { label: "Rochester Tenant Rights", href: "/united-states/new-york/rochester" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Albany?</h2>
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
