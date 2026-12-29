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
  title: "Jersey City Tenant Rights & Lease Review | Rent Control 4% Cap, Anti-Eviction Act | LeasePlain",
  description: "Your rights as a Jersey City renter: rent control at the lower of 4% or CPI, New Jersey's Anti-Eviction Act just-cause protection, the 1.5-month deposit cap, and Hudson County legal aid.",
  path: "/united-states/new-jersey/jersey-city",
});

const faqItems = [
  {
    q: "How much can my Jersey City rent go up?",
    a: "If your building is covered by Jersey City's rent control, the increase at the end of a lease generally cannot exceed the lower of 4% or the CPI change over the lease term (Jersey City Code § 260-3). The ordinance generally covers buildings with five or more units and is run by the Rent Leveling Board. Newer and tax-abated construction can be exempt for years, so confirm your building's status and the current figure with the Rent Leveling Board.",
  },
  {
    q: "Can my landlord evict me without cause in Jersey City?",
    a: "Generally no. New Jersey's Anti-Eviction Act (N.J.S.A. 2A:18-61.1) requires a landlord to have a legally listed good cause — such as non-payment, a lease violation, or certain owner uses — to evict or refuse to renew. The main exemption is owner-occupied buildings with no more than three units. A notice with no stated good cause is a red flag you can raise in the Special Civil Part.",
  },
  {
    q: "What is the security deposit limit in Jersey City?",
    a: "Under New Jersey's Security Deposit Act, a landlord may not collect more than 1.5 months' rent, and no more than an extra 10% of the current deposit per year. The deposit must be held in an interest-bearing account with the interest paid to you, and returned within 30 days of move-out (5 business days after a fire, flood, condemnation, or evacuation) with an itemized statement. A landlord who wrongfully withholds it can owe double the amount plus costs.",
  },
  {
    q: "How much notice before a rent increase in Jersey City?",
    a: "For a month-to-month tenant, the landlord must give at least one full rental period's written notice (generally one month) and properly end the existing tenancy before a higher rent takes effect. In a rent-controlled building the increase also cannot exceed the local cap, and even where there is no cap it cannot be 'unconscionable.'",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/new-jersey/jersey-city",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/new-jersey/jersey-city",
};

const protections = [
                      "Statewide just cause under the Anti-Eviction Act (N.J.S.A. 2A:18-61.1): a landlord generally needs a legally listed good cause to evict or to refuse to renew; owner-occupied buildings with no more than three units are the main exemption.",
                      "Security deposits are capped at 1.5 months' rent, with no more than an extra 10% of the current deposit per year (N.J.S.A. 46:8-21.2).",
                      "Deposits must be held in an interest-bearing account, with interest paid to the tenant, and returned within 30 days of move-out (5 business days after fire, flood, condemnation, or evacuation) with an itemized statement.",
                      "A landlord who wrongfully withholds a deposit can be liable for double the amount wrongfully withheld, plus court costs.",
                      "A month-to-month rent increase requires at least one full rental period's written notice, and the old tenancy must be properly ended before a higher rent takes effect.",
                      "Even without a local cap, a rent increase cannot be 'unconscionable,' and newer or tax-abated construction is often exempt from local rent control.",
                      "Tenants have an implied warranty of habitability, and lockouts or utility shutoffs are illegal — only a court can evict through the Special Civil Part.",
                      "The Truth-in-Renting Act requires most landlords to give tenants a statement of their rights and responsibilities.",
];

const redFlags = [
                      "An eviction or refusal to renew with no good cause under the Anti-Eviction Act (outside the owner-occupied three-unit exemption).",
                      "A security deposit above 1.5 months' rent, or an annual top-up above 10% of the current deposit.",
                      "A deposit kept past 30 days after move-out (5 business days in displacement cases) with no itemized statement or interest.",
                      "A rent increase above the local Rent Leveling Board cap on a covered unit.",
                      "A lockout or utility shutoff to force you out — only a court can evict.",
                      "A claimed rent-control exemption for 'new construction' with no proof of the exemption's terms.",
];

const resources = [
  { name: "Jersey City Rent Leveling & Stabilization Board", desc: "Administers Jersey City's rent control ordinance and confirms coverage and exemptions. Information at jerseycitynj.gov." },
  { name: "Northeast New Jersey Legal Services", desc: "Free civil legal help for low-income Jersey City and Hudson County tenants facing eviction." },
  { name: "Waterfront Project", desc: "Free legal services for low-income Hudson County tenants, including eviction defense." },
  { name: "New Jersey Tenants Organization (NJTO)", desc: "Statewide tenant-rights organization with know-your-rights resources." },
  { name: "Hudson County Superior Court — Special Civil Part", desc: "Where Jersey City eviction cases are heard; information on responding to a case." },
];

export default function JerseyCityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "New Jersey", href: "https://leaseplain.com/united-states/new-jersey" },
          { name: "Jersey City", href: "https://leaseplain.com/united-states/new-jersey/jersey-city" },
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
                <Link href="/united-states/new-jersey" className="hover:underline">New Jersey</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Jersey City</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Jersey City, New Jersey
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Jersey City Tenant Rights: Rent Control &amp; Just Cause
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Jersey City renters get the city's rent control — capping most increases at the lower of 4% or CPI — plus New Jersey's statewide Anti-Eviction Act, which requires good cause to evict.
              </p>
              <UsCityQuickLinks state="New Jersey" stateHref="/united-states/new-jersey" currentHref="/united-states/new-jersey/jersey-city" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Jersey City Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "Jersey City <strong>rent control</strong> caps most increases at the <strong>lower of 4% or CPI</strong> over the lease term (§ 260-3).",
                  "Coverage generally runs to buildings with <strong>five or more units</strong>, through the Rent Leveling Board.",
                  "New Jersey's <strong>Anti-Eviction Act</strong> requires <strong>good cause</strong> to evict or refuse renewal.",
                  "Security deposits are capped at <strong>1.5 months' rent</strong> and returned within <strong>30 days</strong>.",
                  "Newer and tax-abated construction can be <strong>exempt</strong> from rent control for years.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_new_jersey_jersey_city_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Jersey City Rent Control &amp; the Anti-Eviction Act</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Jersey City renters are protected by the city's <strong>rent control ordinance</strong> (Jersey City Code Chapter 260), which generally limits the increase at the end of a lease to the <strong>lower of 4% or the CPI change over the lease term</strong> (§ 260-3). The ordinance generally covers buildings with <strong>five or more units</strong> and is administered by the city's <strong>Rent Leveling Board</strong>. A large share of Jersey City's newer towers are tax-abated and can be exempt from rent control for years, so confirm your building's status.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    On top of local rent control, New Jersey's statewide <strong>Anti-Eviction Act</strong> (N.J.S.A. 2A:18-61.1) requires a landlord to have a legally listed <strong>good cause</strong> to evict or to refuse to renew, with owner-occupied three-unit buildings the main exemption. Statewide deposit rules also apply: 1.5 months' rent, held in an interest-bearing account, returned within 30 days.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Jersey City Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">Tax-Abated Towers and Rent Control</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Jersey City's waterfront and downtown are full of newer, tax-abated apartment towers — and many are exempt from rent control, sometimes for decades under their abatement terms. If you live in a newer building and your increase exceeds the lower of 4% or CPI, ask whether the building is exempt and on what basis. Even in an exempt building, the Anti-Eviction Act's good-cause rule and the 1.5-month deposit cap still protect you. The Rent Leveling Board can confirm your building's status.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Jersey City Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for Jersey City Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="new-jersey" citySlug="jersey-city" />

                <ContextCta variant="lease-check" ctaId="united_states_new_jersey_jersey_city_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your Jersey City lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against New Jersey and local Jersey City rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "New Jersey Tenant Rights", href: "/united-states/new-jersey" },
                      { label: "Hoboken Tenant Rights", href: "/united-states/new-jersey/hoboken" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in Jersey City?</h2>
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
