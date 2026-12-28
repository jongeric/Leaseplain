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
  title: "Philadelphia Tenant Rights & Lease Review | Good Cause, Diversion, Deposits | LeasePlain",
  description: "Your rights as a Philadelphia renter: Good Cause eviction, the mandatory Eviction Diversion Program, Pennsylvania's deposit caps (2 months then 1), rental-license rules, and where to get help.",
  path: "/united-states/pennsylvania/philadelphia",
});

const faqItems = [
  {
    q: "What is the security-deposit limit in Philadelphia?",
    a: "Pennsylvania law caps it at two months' rent during the first year of the lease, then one month's rent after the first year — the landlord must return the excess once year one passes (68 P.S. 250.511a). Deposits held more than two years earn interest, and the deposit must be returned within 30 days of move-out with an itemized list. Bad-faith withholding can expose the landlord to double damages.",
  },
  {
    q: "Does Philadelphia have Good Cause eviction?",
    a: "Yes. Philadelphia's Good Cause ordinance limits when a landlord can refuse to renew or end a tenancy without a legally recognized reason. The rule originally applied mainly to shorter leases, but a 2026 amendment extended it to the expiration of every residential lease. If you're facing a non-renewal, check whether the landlord has a valid Good Cause — and whether they've met the City's licensing and diversion requirements.",
  },
  {
    q: "What is the Eviction Diversion Program?",
    a: "It's a mandatory City process: before filing most nonpayment eviction cases, a Philadelphia landlord must participate in roughly 30 days of good-faith mediation with the tenant, and the Municipal Court won't hear the case until they have. The program also connects tenants with rental assistance. It gives you a real chance to work out a payment plan before an eviction is filed.",
  },
  {
    q: "What must my landlord have in place before evicting me?",
    a: "In Philadelphia, a landlord generally must hold a current rental license and have given you a Certificate of Rental Suitability plus the City's official tenant handout before collecting rent or evicting — a court can dismiss an eviction if these are missing. For nonpayment they must also complete the Eviction Diversion Program first, and under Good Cause they usually need a valid reason to end your tenancy. Check all of these if you're served.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/pennsylvania/philadelphia",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/pennsylvania/philadelphia",
};

const protections = [
                      "Security deposits are capped at two months' rent during the first year and one month after the first year under Pennsylvania's Landlord and Tenant Act (68 P.S. 250.511a); the excess must be returned once year one ends.",
                      "Deposits held over two years earn interest, and must be returned within 30 days of move-out with an itemized list — bad-faith withholding exposes the landlord to double damages (68 P.S. 250.512).",
                      "Philadelphia's Good Cause ordinance limits a landlord's ability to refuse renewal or end a tenancy without a listed reason; a 2026 amendment extended it to the expiration of every residential lease.",
                      "Before filing most nonpayment evictions, a landlord must participate in the City's Eviction Diversion Program — roughly 30 days of good-faith mediation — or the court won't hear the case.",
                      "Landlords must hold a valid rental license and give tenants a Certificate of Rental Suitability and the City's partners-for-good-housing handout before collecting rent or evicting; failure can bar an eviction.",
                      "Tenants in buildings with three or more units can, in some cases, ask to pay a security deposit above one month's rent in three monthly installments.",
                      "Pennsylvania recognizes an implied warranty of habitability — tenants can pursue repairs, rent escrow, or defenses for serious conditions.",
                      "Self-help eviction is illegal: a landlord must use the court process and cannot lock you out or shut off utilities.",
];

const redFlags = [
                      "A first-year deposit above two months' rent, or a refusal to drop to one month's rent after year one — over Pennsylvania's cap.",
                      "An eviction or non-renewal with no stated reason — Philadelphia's Good Cause rule (expanded in 2026) generally requires one.",
                      "A nonpayment eviction filed with no Eviction Diversion Program mediation first.",
                      "A landlord collecting rent without a valid rental license or without giving you a Certificate of Rental Suitability.",
                      "No deposit refund or itemized statement within 30 days of move-out — bad-faith withholding can mean double damages.",
                      "Lockout or utility-shutoff threats, or a lease waiving the implied warranty of habitability — both unenforceable.",
];

const resources = [
  { name: "Community Legal Services (CLS)", desc: "Philadelphia's leading free legal-aid provider for low-income tenants — eviction defense, deposits, conditions, and subsidized housing." },
  { name: "Philadelphia Eviction Diversion Program", desc: "City program requiring landlord-tenant mediation before most nonpayment filings; connects tenants to rental assistance." },
  { name: "Philadelphia Tenants Union", desc: "Member-based tenant organizing on rent, repairs, and eviction defense across the city." },
  { name: "Philly Tenant Hotline / TURN", desc: "Free phone advice line (run with CLS and partners) on rights, deposits, and eviction." },
  { name: "Philadelphia Licenses & Inspections (L&I)", desc: "Verifies rental licenses and takes complaints about habitability and code violations." },
];

export default function PhiladelphiaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Pennsylvania", href: "https://leaseplain.com/united-states/pennsylvania" },
          { name: "Philadelphia", href: "https://leaseplain.com/united-states/pennsylvania/philadelphia" },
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
                <Link href="/united-states/pennsylvania" className="hover:underline">Pennsylvania</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Philadelphia</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Philadelphia, Pennsylvania
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Philadelphia Tenant Rights: Good Cause, Diversion &amp; Deposits
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Philadelphia pairs Pennsylvania's statewide landlord-tenant law with strong local rules — a Good Cause eviction requirement, a mandatory Eviction Diversion Program before most nonpayment filings, and rental-license obligations a landlord must meet before they can collect rent or evict.
              </p>
              <UsCityQuickLinks state="Pennsylvania" stateHref="/united-states/pennsylvania" currentHref="/united-states/pennsylvania/philadelphia" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Philadelphia Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Pennsylvania caps deposits at <strong>2 months' rent in year one</strong>, dropping to <strong>1 month after the first year</strong>.",
                  "Philadelphia's <strong>Good Cause</strong> rule limits when a landlord can refuse to renew — expanded in 2026 to all lease expirations.",
                  "A landlord must complete the <strong>Eviction Diversion Program</strong> (30 days' mediation) before filing most nonpayment cases.",
                  "Landlords need a <strong>rental license</strong> and Certificate of Rental Suitability to collect rent or evict.",
                  "Deposits must be returned within <strong>30 days</strong> of move-out, with double damages for bad-faith withholding.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_pennsylvania_philadelphia_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Pennsylvania Law &amp; Philadelphia's Local Rules</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Philadelphia renters are covered by Pennsylvania's <strong>Landlord and Tenant Act of 1951</strong> plus a layer of strong City ordinances. There is no rent control, so the rent itself isn't capped — but the City heavily regulates how a landlord can evict and what they must do before collecting rent.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    State law caps security deposits at <strong>two months' rent in the first year, falling to one month after year one</strong> (68 P.S. 250.511a), and requires deposits to be returned within 30 days with double-damages exposure for bad-faith withholding. Philadelphia then adds a <strong>Good Cause</strong> eviction requirement — expanded by a 2026 ordinance to cover the expiration of every residential lease — a mandatory <strong>Eviction Diversion Program</strong>, and rental-licensing rules a landlord must satisfy to collect rent or file for eviction.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Philadelphia Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">What a Philadelphia Landlord Must Do Before Evicting</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Philadelphia puts several gates in front of an eviction. The landlord must hold a current rental license and have given you a Certificate of Rental Suitability and the official tenant handout — without these, a court can dismiss the case. For nonpayment, they must first go through the Eviction Diversion Program, about 30 days of mediation, before filing. And under the City's Good Cause rule, expanded in 2026 to all lease expirations, they generally need a listed reason to end your tenancy. If you're served with eviction papers, check whether these steps were followed and get legal help fast.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Philadelphia Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Philadelphia Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="pennsylvania" citySlug="philadelphia" />


                <ContextCta variant="lease-check" ctaId="united_states_pennsylvania_philadelphia_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Philadelphia lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Pennsylvania and local Philadelphia rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Pennsylvania Tenant Rights", href: "/united-states/pennsylvania" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Philadelphia?</h2>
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
