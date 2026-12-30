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
  title: "New Britain CT Tenant Rights & Lease Review | Fair Rent Commission, Deposit Cap | LeasePlain",
  description: "Your rights as a New Britain renter: the Fair Rent Commission that can review an excessive increase, the two-month deposit cap, the 21-day return, and local legal aid.",
  path: "/united-states/connecticut/new-britain",
});

const faqItems = [
  {
    q: "How much can my New Britain rent go up?",
    a: "Connecticut has no statewide rent cap, so there is no fixed limit on how much your rent can go up. But New Britain has a Fair Rent Commission (required by state law since 2023), and you can file a complaint if you believe an increase is excessive or unconscionable — the commission can hold a hearing and order the rent reduced. Tenants who are 62 or older or who have a disability in buildings of five or more units have added protection: refusing a fair rent increase is only grounds for eviction if the increase was actually a fair one.",
  },
  {
    q: "What is the security deposit limit in New Britain?",
    a: "Connecticut caps the security deposit at two months' rent — or one month's rent for a tenant who is 62 or older (Conn. Gen. Stat. § 47a-21). The deposit must be returned within 21 days of the tenancy ending (or 15 days after the landlord gets your forwarding address, whichever is later), with interest. A landlord who wrongfully withholds it can owe twice the amount.",
  },
  {
    q: "Can my landlord evict me without cause in New Britain?",
    a: "For most tenants Connecticut has no general just-cause rule, so a month-to-month tenancy can be ended with a notice to quit for lapse of time. But tenants who are 62 or older or who have a disability, living in buildings of five or more units, can be evicted only for enumerated good cause (Conn. Gen. Stat. § 47a-23c). Only a court can evict, retaliation is prohibited, and you get a 9-day grace period before a nonpayment case can begin.",
  },
  {
    q: "What can I do if my New Britain landlord won't make repairs?",
    a: "Connecticut tenants can report code violations to the local housing or health department, and can ask the Superior Court housing session to order repairs or to let rent be paid into court until the problem is fixed. Keep written records of your repair requests, and contact legal aid or Statewide Legal Services (dial 211) if you need help.",
  },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/connecticut/new-britain",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/united-states/connecticut/new-britain",
};

const protections = [
                      "Security deposits are capped at two months' rent — or one month's rent for a tenant who is 62 or older (Conn. Gen. Stat. § 47a-21).",
                      "A deposit must be returned within 21 days of the tenancy ending, or 15 days after the landlord receives the tenant's forwarding address, whichever is later, with interest at the state deposit-index rate.",
                      "A landlord who wrongfully withholds a deposit can owe twice the amount wrongfully withheld.",
                      "Tenants who are 62 or older or who have a disability, in buildings of five or more units, can be evicted only for enumerated good cause (Conn. Gen. Stat. § 47a-23c).",
                      "Since January 1, 2024, landlords of buildings with five or more units must give new and renewing tenants written notice of their § 47a-23c rights.",
                      "Retaliation against a tenant for asserting legal rights is prohibited (Conn. Gen. Stat. § 47a-20).",
                      "Only a court can evict a tenant — self-help lockouts and utility shutoffs are illegal.",
                      "A tenant gets a 9-day grace period before a nonpayment eviction can begin, and the notice to quit is at least 3 days.",
];

const redFlags = [
                      "A rent increase you believe is excessive or unconscionable — you can ask the New Britain Fair Rent Commission to review it.",
                      "A security deposit above two months' rent (or above one month for a tenant 62 or older).",
                      "A deposit kept past 21 days after move-out with no interest or itemized accounting.",
                      "A no-cause eviction threat against a tenant 62+ or with a disability in a building of five or more units.",
                      "A lockout or utility shutoff to force you out — only a court can evict.",
                      "A lease that waives your right to a Fair Rent Commission hearing or to the statutory grace period.",
];

const resources = [
  { name: "New Britain Fair Rent Commission", desc: "Reviews complaints of excessive or unconscionable rent and can order reductions. Part of the City of New Britain; information at newbritainct.gov." },
  { name: "Greater Hartford Legal Aid", desc: "Free civil legal help for low-income New Britain tenants facing eviction and deposit disputes." },
  { name: "Connecticut Superior Court — Hartford Housing Session", desc: "Where New Britain-area eviction and housing-code cases are heard." },
  { name: "Statewide Legal Services of Connecticut", desc: "Free legal information and referrals statewide — dial 211 or visit ctlawhelp.org." },
  { name: "Connecticut Fair Housing Center", desc: "Help with discrimination and some eviction-defense matters statewide." },
];

export default function NewBritainPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Connecticut", href: "https://leaseplain.com/united-states/connecticut" },
          { name: "New Britain", href: "https://leaseplain.com/united-states/connecticut/new-britain" },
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
                <Link href="/united-states/connecticut" className="hover:underline">Connecticut</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>New Britain</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                New Britain, Connecticut
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                New Britain Tenant Rights: Fair Rent Commission
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                New Britain's Fair Rent Commission can review a rent increase you believe is excessive and order it reduced, on top of Connecticut's two-month deposit cap and just-cause protections for older and disabled tenants.
              </p>
              <UsCityQuickLinks state="Connecticut" stateHref="/united-states/connecticut" currentHref="/united-states/connecticut/new-britain" />
              <div className="mt-8">
                <Link href="/upload" className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My New Britain Lease
                </Link>
              </div>
            </div>
          </section>

          <section className="py-14 px-4 bg-white">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-12">

                <KeyTakeaways items={[
                  "<strong>New Britain Fair Rent Commission</strong> can review a rent increase you believe is excessive or unconscionable and order it reduced.",
                  "Security deposits are capped at <strong>two months' rent</strong> — <strong>one month</strong> for tenants <strong>62 or older</strong>.",
                  "Deposits return within <strong>21 days</strong> with interest; wrongful withholding can cost the landlord <strong>double</strong>.",
                  "Tenants <strong>62+ or with a disability</strong> in 5+ unit buildings have <strong>just-cause</strong> eviction protection (§ 47a-23c).",
                  "A <strong>9-day grace period</strong> applies before a nonpayment eviction, and only a court can evict.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_connecticut_new_britain_after_takeaways" />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">New Britain's Fair Rent Commission</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Connecticut requires every municipality of 25,000 or more to run a <strong>Fair Rent Commission</strong>, and New Britain has one. New Britain has its own Fair Rent Commission; eviction cases are heard in the Hartford judicial district. If you believe a rent increase is <strong>excessive or unconscionable</strong>, you can file a complaint with the New Britain Fair Rent Commission: it can hold a hearing, weigh factors like the condition of the unit and the size of the increase, and <strong>order the rent reduced</strong>. There is no statewide cap on the amount of an increase, so the commission is the main tool for challenging one.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    On top of the local commission, Connecticut's statewide rules apply. Security deposits are capped at <strong>two months' rent</strong> (one month for tenants 62 or older), must be returned within <strong>21 days</strong> with interest, and wrongful withholding can cost the landlord double. Tenants who are 62 or older or who have a disability, in buildings of five or more units, also have <strong>just-cause</strong> eviction protection under § 47a-23c.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">New Britain Tenant Protections</h2>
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
                  <h3 className="font-semibold text-blue-900 mb-3">How to Use the New Britain Fair Rent Commission</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    If your New Britain rent jumps and you think it's unfair, you don't have to just accept it: file a complaint with the New Britain Fair Rent Commission. The commission can hold a hearing and, if it finds the rent excessive or unconscionable, order it reduced — and a pending complaint can pause an eviction based on the disputed increase. Bring your lease, the notice of increase, and anything showing the unit's condition. Connecticut's one- or two-month deposit cap and 21-day return rule apply on top.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">New Britain Lease Red Flags</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Local Resources for New Britain Tenants</h2>
                  <ul className="flex flex-col gap-4">
                    {resources.map((r) => (
                      <li key={r.name} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-blue-600 font-bold flex-shrink-0">→</span>
                        <span><strong>{r.name}</strong> — {r.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <UsCityNearbyLinks stateSlug="connecticut" citySlug="new-britain" />

                <ContextCta variant="lease-check" ctaId="united_states_connecticut_new_britain_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>

              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your New Britain lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Our AI reviews your lease against Connecticut and local New Britain rules, flagging illegal terms, missing disclosures, and unenforceable clauses.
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
                      { label: "Connecticut Tenant Rights", href: "/united-states/connecticut" },
                      { label: "Rent Control by State", href: "/united-states/rent-control-by-state" },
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
                <h2 className="text-3xl font-bold text-white mb-3">Renting in New Britain?</h2>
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
