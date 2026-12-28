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
  title: "Austin Tenant Rights & Lease Review | Deposits, Relocation, Repairs | LeasePlain",
  description: "Your rights as an Austin renter: Texas Property Code Chapter 92 (no rent control, 30-day deposit refund, repair-and-remedy) plus Austin's Tenant Notification and Relocation Assistance Ordinance for redevelopment.",
  path: "/united-states/texas/austin",
});

const faqItems = [
  {
    q: "Does Austin have rent control or a rent cap?",
    a: "No. Texas prohibits cities, including Austin, from enacting rent control, so there is no limit on how much the rent can rise. During a fixed-term lease the rent can't increase unless the lease allows it; at renewal the landlord can propose any amount, limited only by the notice your lease requires before the new term.",
  },
  {
    q: "What is Austin's relocation assistance ordinance?",
    a: "Austin's Tenant Notification and Relocation Assistance Ordinance requires landlords to give tenants extended advance notice — reported at around 180 days for apartment buildings, and longer for mobile-home parks — and relocation assistance when they apply to demolish or substantially redevelop a rental property. It's triggered by the redevelopment permit process, not by an ordinary eviction. Contact the City of Austin or the Austin Tenants Council for current details.",
  },
  {
    q: "How long does my Austin landlord have to return my deposit?",
    a: "Thirty days after you surrender the unit and give a written forwarding address, under Texas Property Code §92.103, with any deductions itemized. A landlord who keeps the deposit in bad faith owes $100 plus three times the wrongfully withheld amount plus your attorney's fees.",
  },
  {
    q: "Can my Austin landlord evict me without going to court?",
    a: "No. Self-help eviction — changing the locks, removing your belongings, or cutting off utilities — is illegal in Texas. The landlord must deliver a written notice to vacate (three days unless the lease says otherwise) and win an eviction suit. Texas SB 38, effective January 1, 2026, shortened the court timeline, so respond to any notice or citation immediately and get legal help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/texas/austin",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/texas/austin",
};

const protections = [
                      "No rent control: Texas Local Government Code bars Austin from capping rent, so increases are limited only by the lease term and the notice required for a new term.",
                      "Security deposits have no statutory cap but must be refunded within 30 days after you surrender the unit and provide a written forwarding address, with deductions itemized.",
                      "A landlord who keeps a deposit in bad faith owes $100 plus three times the wrongfully withheld amount plus reasonable attorney's fees (§92.109).",
                      "Austin's Tenant Notification and Relocation Assistance Ordinance requires extended notice and relocation help when a rental is slated for demolition or major redevelopment.",
                      "The repair-and-remedy statute (§92.056) lets a tenant who gives proper written notice of a health-or-safety defect pursue repairs, a rent reduction, or termination.",
                      "Landlords must provide and maintain security devices — keyed deadbolts, window latches, and door viewers (§92.153).",
                      "Self-help eviction is illegal: no lock changes, utility shutoffs, or seizure of belongings; §92.0081 gives lockout remedies.",
                      "A written notice to vacate (three days by default) is required before an eviction suit; SB 38 (2026) shortened the court timeline, so act quickly.",
];

const redFlags = [
                      "A clause allowing a mid-term rent increase during a fixed lease — generally not allowed unless the lease spells it out.",
                      "No mention of relocation help or notice when the property is being redeveloped — Austin's ordinance may entitle you to both.",
                      "A waiver of repair-and-remedy rights (§92.056) or the landlord's security-device duties — these can't be waived.",
                      "Lockout, utility-shutoff, or property-seizure language — illegal self-help under Texas law.",
                      "Vague deposit-deduction terms or no itemization — you're owed an itemized list within 30 days.",
                      "Very short cure periods and fast-stacking fees — riskier now that SB 38 has accelerated evictions.",
];

const resources = [
  { name: "Austin Tenants Council", desc: "A tenant-rights program (a Texas RioGrande Legal Aid project) offering counseling on deposits, repairs, and evictions, plus fair-housing help." },
  { name: "Texas RioGrande Legal Aid (TRLA)", desc: "Free civil legal representation for low-income Austin-area tenants, including eviction defense." },
  { name: "BASTA (Building and Strengthening Tenant Action)", desc: "Austin tenant-organizing group that helps renters form associations and push back on conditions and fees." },
  { name: "City of Austin – Renter Resources / Code Department", desc: "Administers the relocation ordinance and takes code and habitability complaints about rental housing." },
  { name: "Texas Law Help (TexasLawHelp.org)", desc: "Free statewide guides, deposit-demand letters, and repair-and-remedy notice templates." },
];

export default function AustinPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Texas", href: "https://leaseplain.com/united-states/texas" },
          { name: "Austin", href: "https://leaseplain.com/united-states/texas/austin" },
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
                <Link href="/united-states/texas" className="hover:underline">Texas</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Austin</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Austin, Texas
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Austin Tenant Rights: Deposits, Repairs &amp; Relocation
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Austin follows Texas's landlord-tenant law — no rent control, a 30-day deposit refund, and a repair-and-remedy process. On top of that, Austin's own Tenant Notification and Relocation Assistance Ordinance gives extra notice and relocation help when a building is redeveloped.
              </p>
              <UsCityQuickLinks state="Texas" stateHref="/united-states/texas" currentHref="/united-states/texas/austin" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Austin Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>No rent control</strong> — Texas bars cities from capping rent; your lease sets the limit.",
                  "Deposits have <strong>no cap</strong> but must be refunded within <strong>30 days</strong> of move-out, itemized.",
                  "Austin's <strong>Tenant Notification &amp; Relocation Assistance Ordinance</strong> adds notice and help for redevelopment/demolition.",
                  "Texas's <strong>repair-and-remedy</strong> law (§92.056) covers defects affecting health or safety.",
                  "<strong>SB 38</strong> (effective Jan 1, 2026) sped up Texas evictions — respond to any notice fast.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_texas_austin_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Texas Law Plus Austin's Relocation Ordinance</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Most of your rights in Austin come from <strong>Texas Property Code Chapter 92</strong> — the statewide law on deposits, repairs, security devices, and lockouts. Texas bars cities from enacting rent control, so there is no cap on how much an Austin landlord can raise the rent; your protection is the lease and the notice required for a new term.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Austin layers on one notable local rule: the <strong>Tenant Notification and Relocation Assistance Ordinance</strong>. When a landlord seeks a permit to demolish or substantially redevelop a rental property, tenants are entitled to extended advance notice — reported at roughly 180 days for apartments and longer for mobile-home parks — and relocation assistance. The city has also moved to expand eviction-prevention requirements at some affordable properties. These add to, not replace, your Chapter 92 rights.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Austin Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">No Rent Control — So What Limits My Rent?</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Texas law forbids Austin from capping rent, so there's no percentage limit on increases. During a fixed-term lease the landlord can't raise the rent unless the lease allows it; at renewal they can propose any amount, bounded only by the notice your lease requires. The one place Austin adds protection is redevelopment: if your building is being demolished or substantially rebuilt, the city's relocation ordinance entitles you to longer notice and relocation assistance. Read renewal and rent clauses carefully before signing.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Austin Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Austin Tenants</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Austin-Specific Notes: Code Complaints and Tenant Counseling</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The <strong>City of Austin Code Department</strong> administers the relocation ordinance and takes code and habitability complaints about rental housing. If your building is headed for demolition or major redevelopment, ask the city how the Tenant Notification and Relocation Assistance Ordinance applies to your address.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    The <strong>Austin Tenants Council</strong>, a Texas RioGrande Legal Aid project, offers counseling on deposits, repairs, and evictions, plus fair-housing help. <strong>Texas RioGrande Legal Aid</strong> provides free representation for income-eligible Austin-area tenants, and <strong>BASTA</strong> helps renters form tenant associations.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    Austin cannot cap rent, so the local protections that matter most are the relocation ordinance and code enforcement. Document the condition of the unit and keep written records of notices from the landlord.
                  </p>
                </div>

                <UsCityNearbyLinks stateSlug="texas" citySlug="austin" />


                <ContextCta variant="lease-check" ctaId="united_states_texas_austin_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Austin lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Texas and local Austin rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Texas Tenant Rights", href: "/united-states/texas" },
                      { label: "Houston Tenant Rights", href: "/united-states/texas/houston" },
                      { label: "Dallas Tenant Rights", href: "/united-states/texas/dallas" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Austin?</h2>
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
