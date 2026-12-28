import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, ChevronRight, Upload, CheckCircle, AlertTriangle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";

import TenantHelpCities from "@/components/TenantHelpCities";
import ReviewedByline from "@/components/ReviewedByline";
export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Lease Help in Edmonton, Alberta | Tenant Rights | LeasePlain",
  description: "Edmonton renters: understand your rights under Alberta's Residential Tenancies Act. Learn about Edmonton's government and university rental market, no rent control, and the RTDRS process.",
  path: "/canada/alberta/edmonton",
});

const edmontonRights = [
  "Alberta's Residential Tenancies Act (RTA) applies fully to all private residential rentals in Edmonton.",
  "Security deposits are capped at one month's rent — no exceptions regardless of market conditions.",
  "Landlords can only raise rent once every 365 days, and not during a fixed term; there is no limit on the amount. For a periodic tenancy, the landlord must give written notice: 3 full tenancy months for month-to-month, 12 full tenancy weeks for week-to-week, or 90 days for any other periodic tenancy.",
  "Edmonton tenants can apply to the RTDRS. Hearings are scheduled by telephone; a party can ask for an in-person hearing at the Edmonton or Calgary RTDRS office if the other party consents and the Tenancy Dispute Officer agrees.",
  "If there are deductions, within 10 days of the tenant giving up possession the landlord must return the balance with a statement of account or give an estimated statement; any final statement and money owing are due within 30 days after the tenancy ends.",
  "Tenant obligations must be specified in writing; landlords cannot impose new obligations mid-tenancy without mutual agreement.",
];

const edmontonLeaseIssues = [
  "\"Damage deposits\" framed separately from security deposits to collect more than one month's rent total — not permitted under the Alberta RTA.",
  "Student leases in Oliver, Garneau, or Whyte Avenue neighbourhoods with end-of-term vacate clauses. In Alberta a fixed-term lease ends on its end date unless both sides agree to continue, so check what your lease says about staying on.",
  "Clauses that permit landlord entry without notice — Alberta requires written notice (24 hours for most purposes).",
  "Short-term furnished suites marketed as \"corporate housing\" attempting to avoid RTA protections — most private residential rentals are covered regardless of furnishing.",
  "Rental agreements drafted as \"license agreements\" or \"room rental agreements\" to evade the RTA — Alberta courts look at the substance of the arrangement, not the label.",
];

const faqItems = [
                  { q: "Does Edmonton have rent control?", a: "No. Like all of Alberta, Edmonton has no rent control. Landlords can increase rent by any amount, but not until at least 365 days have passed since the last increase or the start of the tenancy, and not during a fixed term. For a periodic tenancy, the landlord must give written notice: 3 full tenancy months for month-to-month, 12 full tenancy weeks for week-to-week, or 90 days for any other periodic tenancy." },
                  { q: "What security deposit rules apply in Edmonton?", a: "Edmonton landlords can collect a security deposit of up to one month's rent. They must provide a receipt and conduct a move-in inspection with the tenant before the tenancy starts." },
                  { q: "How do Edmonton students handle off-campus leases?", a: "Students at the University of Alberta and other institutions renting off-campus have the same rights as any Alberta tenant. Watch for clauses with unusual damage fees, automatic renewal, or penalties for early departure — LeasePlain can flag these." },
                  { q: "What is the RTDRS and how does it help Edmonton tenants?", a: "The Residential Tenancy Dispute Resolution Service (RTDRS) in Edmonton provides fast, inexpensive hearings for deposit disputes, illegal lockouts, lease breaches, and eviction challenges. Decisions are legally binding." },
                  { q: "Can an Edmonton landlord keep my deposit for normal wear and tear?", a: "No. Under the Alberta Residential Tenancies Act, landlords can deduct from a deposit for damages beyond normal wear and tear, unpaid rent, cleaning, repairs, or other costs such as unpaid utilities, late fees or legal fees, but not for normal wear and tear. A move-out inspection report supports any deduction claims." }
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/canada/alberta/edmonton",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/canada/alberta/edmonton",
};

export default function EdmontonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
    <div className="flex flex-col min-h-full">
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Canada", href: "https://leaseplain.com/canada" },
        { name: "Alberta", href: "https://leaseplain.com/canada/alberta" },
        { name: "Edmonton", href: "https://leaseplain.com/canada/alberta/edmonton" },
      ]} />
      <Navbar />

      <main id="main-content">
        <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
              <Link href="/" className="hover:underline">Home</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/canada" className="hover:underline">Canada</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/canada/alberta" className="hover:underline">Alberta</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <span>Edmonton</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              Edmonton, Alberta
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              Lease Help in Edmonton, Alberta | Tenant Rights
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              Edmonton's rental market is anchored by the provincial government, the University of
              Alberta, and a growing technology sector. With no provincial rent control, understanding
              the Alberta RTA's deposit rules and notice requirements is essential for every Edmonton renter.
            </p>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <ContextCta variant="lease-check" province="AB" ctaId="canada_alberta_edmonton_after_intro" />

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Edmonton's Rental Market Overview</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Edmonton has historically offered more affordable rents than Vancouver or Toronto,
                  making it an attractive destination for renters priced out of other major Canadian
                  cities. The University of Alberta's south campus and the surrounding Garneau and
                  Strathcona neighbourhoods host a large student rental market, while Glenora,
                  Oliver, and downtown neighbourhoods attract government and professional renters.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  The early 2020s brought rising rents to Edmonton as interprovincial migration
                  accelerated and the construction pipeline lagged demand. Without rent control,
                  tenants in Edmonton face potentially significant rent increases at renewal — though
                  the notice requirement for periodic tenancies (3 full tenancy months for month-to-month) gives them some lead time to plan.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Your Rights as an Edmonton Renter</h2>
                <ul className="flex flex-col gap-3">
                  {edmontonRights.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <h3 className="font-semibold text-blue-900 mb-3">Rent Increases Without Rent Control</h3>
                <p className="text-sm text-blue-800 leading-relaxed">
                  Because Alberta has no rent control, Edmonton landlords can — and sometimes do —
                  use renewal time to dramatically increase rents. Your protection is procedural:
                  for a periodic tenancy, the landlord must give you written notice
                  (3 full tenancy months for month-to-month, 12 full tenancy weeks for week-to-week, or 90 days for any other periodic tenancy) before the increase
                  takes effect. Rent cannot be increased during a fixed term. If they fail to provide adequate notice, the increase is invalid.
                  Receiving a rent increase notice is also an opportunity to negotiate — in a
                  soft rental market, a well-timed counter-offer may result in a lower increase
                  or additional lease concessions.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Common Lease Issues in Edmonton</h2>
                <ul className="flex flex-col gap-3">
                  {edmontonLeaseIssues.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                      <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span className="text-slate-700">{i}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Tenant Resources in Edmonton</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Edmonton tenants can access dispute resolution and legal help through:
                </p>
                <ul className="flex flex-col gap-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                    <span><strong>RTDRS</strong> — apply online, by fax or by mail; hearings are scheduled by telephone, with in-person hearings at the Edmonton or Calgary office only if both parties agree and the Tenancy Dispute Officer decides to hold one</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                    <span><strong>Student Legal Services (University of Alberta)</strong> — free legal help for U of A students</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                    <span><strong>Edmonton Community Legal Centre</strong> — free legal advice for qualifying tenants</span>
                  </li>
                </ul>
              </div>


              <div>
                <ContextCta variant="lease-check" province="AB" ctaId="canada_alberta_edmonton_before_faq" className="mb-8" />
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={faqItems} />
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Review your Edmonton lease</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Upload your lease and our AI will flag issues under the Alberta RTA — including
                  deposit caps, notice requirements, and entry provisions.
                </p>
                <Link
                  href="/upload"
                  className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Lease
                </Link>
                <p className="text-xs text-blue-200 mt-3 text-center">Not legal advice</p>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Pages</h3>
                <ul className="flex flex-col gap-2">
                  {[
                    { label: "Alberta Tenant Rights", href: "/canada/alberta" },
                    { label: "Calgary Lease Help", href: "/canada/alberta/calgary" },
                    { label: "Alberta Tenant Rights Guide", href: "/tenant-rights/alberta" },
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
        <TenantHelpCities province="AB" city="edmonton" />
              <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="Canadian provincial and territorial residential tenancy law" />
        </div>
      </main>

      <Footer />
    </div>
    </>
  );
}
