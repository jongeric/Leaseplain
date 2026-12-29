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
  title: "New Jersey Tenant Rights (2026): Anti-Eviction Act & Rent Control | LeasePlain",
  description: "New Jersey's statewide Anti-Eviction Act just-cause protection, the 1.5-month deposit cap, and local rent control in 100+ towns like Newark, Jersey City, and Hoboken. A plain-English guide.",
  path: "/united-states/new-jersey",
  ogDescription: "New Jersey's Anti-Eviction Act just-cause law, 1.5-month deposit cap, and municipal rent control.",
});

const protections = [
  "Statewide just cause: the Anti-Eviction Act (N.J.S.A. 2A:18-61.1) means a landlord generally needs a legally listed good cause to evict or to refuse to renew — a lease simply expiring is not enough. Owner-occupied buildings with no more than three units are the main exemption.",
  "No statewide rent cap, but more than 100 New Jersey municipalities have local rent control run by a municipal Rent Leveling Board — including Newark, Jersey City, Hoboken, Paterson, and Elizabeth.",
  "Where there is no local cap, a rent increase still cannot be 'unconscionable,' and the landlord must first end the old tenancy with proper notice (generally one full month for a month-to-month tenant).",
  "Security deposits are capped at 1.5 months' rent, and a landlord may collect no more than an extra 10% of the current deposit per year (N.J.S.A. 46:8-21.2).",
  "Deposits must be held in an interest-bearing account, with the interest paid to the tenant, and returned within 30 days of move-out (5 business days after fire, flood, condemnation, or evacuation) with an itemized statement.",
  "A landlord who wrongfully withholds a deposit can be liable for double the amount wrongfully withheld, plus court costs.",
  "The Truth-in-Renting Act requires most landlords to give tenants a statement of their rights and responsibilities.",
  "Tenants have an implied warranty of habitability, and lockouts or utility shutoffs to force a move-out are illegal — only a court can evict.",
];

const cities = [
  { name: "Newark", desc: "Rent control caps increases at the lower of 4% or CPI (buildings with 3+ units)" },
  { name: "Jersey City", desc: "Rent control caps increases at the lower of 4% or CPI (buildings with 5+ units)" },
  { name: "Hoboken", desc: "CPI-based rent control plus a one-time vacancy increase after 3+ years" },
  { name: "Paterson", desc: "Rent Leveling Board caps annual increases (confirm the current figure)" },
];

const faqItems = [
  { q: "Can a landlord evict a tenant without cause in New Jersey?", a: "Generally no. New Jersey's Anti-Eviction Act (N.J.S.A. 2A:18-61.1) requires a landlord to have a legally listed good cause — such as non-payment, a lease violation, or certain owner uses — to evict or to refuse to renew a lease. This is one of the strongest statewide tenant protections in the country. The main exemption is owner-occupied buildings with no more than three units." },
  { q: "Is there rent control in New Jersey?", a: "There is no statewide rent cap, but more than 100 New Jersey municipalities have their own rent control, run by a local Rent Leveling Board. Newark and Jersey City cap most increases at the lower of 4% or CPI; Hoboken ties increases to CPI with a one-time vacancy increase; many smaller cities use a low fixed percentage or a CPI formula. Always confirm the current cap with the city's Rent Leveling Board, since local ordinances change." },
  { q: "What is the security deposit limit in New Jersey?", a: "A landlord may not collect more than 1.5 months' rent as a security deposit, and no more than an extra 10% of the current deposit per year (N.J.S.A. 46:8-21.2). The deposit must be held in an interest-bearing account with the interest paid to the tenant, and returned within 30 days of move-out with an itemized statement — 5 business days after a fire, flood, condemnation, or evacuation." },
  { q: "How much notice to raise rent in New Jersey?", a: "For a month-to-month tenant, the landlord must give at least one full rental period's written notice (generally one month) and must properly end the existing tenancy before a new, higher rent takes effect. Even without local rent control, the increase cannot be 'unconscionable,' and in rent-controlled towns it cannot exceed the local cap." },
  { q: "What happens if my landlord won't return my deposit?", a: "Within 30 days of move-out (5 business days in displacement cases), the landlord must return the deposit plus the tenant's share of interest, with an itemized statement of any deductions. A landlord who wrongfully withholds it can be sued for double the amount wrongfully withheld, plus court costs, in Small Claims or the Special Civil Part." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/new-jersey",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/new-jersey",
};

export default function NewJerseyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "New Jersey", href: "https://leaseplain.com/united-states/new-jersey" },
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
                <span>New Jersey</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                New Jersey Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                New Jersey is one of the most tenant-protective states in the country. Its
                Anti-Eviction Act requires good cause to evict statewide, deposits are capped at
                1.5 months&apos; rent, and more than 100 towns — from Newark to Hoboken — add their
                own rent control. Here&apos;s what New Jersey law provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Newark tenant rights", href: "/united-states/new-jersey/newark" },
                { label: "Jersey City tenant rights", href: "/united-states/new-jersey/jersey-city" },
                { label: "Hoboken tenant rights", href: "/united-states/new-jersey/hoboken" },
                { label: "Paterson tenant rights", href: "/united-states/new-jersey/paterson" },
                { label: "Elizabeth tenant rights", href: "/united-states/new-jersey/elizabeth" },
                { label: "Passaic tenant rights", href: "/united-states/new-jersey/passaic" },
                { label: "Union City tenant rights", href: "/united-states/new-jersey/union-city" },
                { label: "East Orange tenant rights", href: "/united-states/new-jersey/east-orange" },
                { label: "Trenton tenant rights", href: "/united-states/new-jersey/trenton" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "The <strong>Anti-Eviction Act</strong> (N.J.S.A. 2A:18-61.1) requires <strong>good cause</strong> to evict or refuse renewal statewide — a rare, strong protection.",
                  "<strong>No statewide rent cap</strong>, but <strong>100+ municipalities</strong> have local rent control via a Rent Leveling Board.",
                  "<strong>Newark and Jersey City</strong> cap most increases at the lower of <strong>4% or CPI</strong>; Hoboken ties increases to CPI.",
                  "Security deposits are capped at <strong>1.5 months' rent</strong>, held in an interest-bearing account, and returned within <strong>30 days</strong>.",
                  "A wrongfully withheld deposit exposes the landlord to <strong>double damages</strong> plus costs.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_new_jersey_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="New Jersey N.J.S.A. 2A:18 & 46:8" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">New Jersey Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    New Jersey residential tenancies are governed by a set of strong state statutes — the
                    <strong> Anti-Eviction Act</strong> (N.J.S.A. 2A:18-61.1), the <strong>Security Deposit
                    Act</strong> (N.J.S.A. 46:8-19), and the <strong>Truth-in-Renting Act</strong>. The
                    Anti-Eviction Act is the standout: unlike most states, New Jersey requires a landlord
                    to have a legally listed good cause to end almost any tenancy.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    On top of that, more than 100 municipalities have adopted <strong>local rent
                    control</strong>, each run by its own Rent Leveling Board with its own cap and coverage
                    rules. Because those ordinances change, always confirm the current figure with your
                    city&apos;s board.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key New Jersey Tenant Protections</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">New Jersey Cities</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_new_jersey_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your New Jersey lease for a free plain-English review of its key terms and red flags.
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
                      { label: "New York Tenant Rights", href: "/united-states/new-york" },
                      { label: "Pennsylvania Tenant Rights", href: "/united-states/pennsylvania" },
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
                  <strong>General information, not legal advice.</strong> Confirm with N.J.S.A. 2A:18-61.1, the local ordinance, or a New Jersey attorney.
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
