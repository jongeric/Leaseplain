import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BookOpen, ChevronRight, Upload } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import ArticleSchema from "@/components/ArticleSchema";
import ReviewedBy from "@/components/ReviewedBy";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { buildMetadata } from "@/lib/seo";
import ReviewedByline from "@/components/ReviewedByline";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "What Is a Lease Agreement? Definition, Key Terms & Rules | LeasePlain",
  description: "A lease agreement is a contract that lets a tenant rent a home for a fixed term or month to month at an agreed rent. What it includes and the rules in Canada.",
  path: "/resources/what-is-a-lease-agreement",
  keywords: ["what is a lease agreement", "lease agreement definition", "does a lease have to be in writing", "fixed-term vs month-to-month lease", "lease agreement Canada"],
});

export default function WhatIsALeaseAgreementPage() {
  return (
    <>
      <ArticleSchema
        headline="What Is a Lease Agreement? Definition, Key Terms and the Rules in Canada"
        description="A lease agreement is a contract that lets a tenant rent a home for a fixed term or month to month at an agreed rent. What it includes and the rules in Canada."
        url="https://leaseplain.com/resources/what-is-a-lease-agreement"
        datePublished="2026-05-06"
        dateModified="2026-12-26"
        keywords={["what is a lease agreement", "lease agreement definition", "does a lease have to be in writing", "lease agreement Canada"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Resources", href: "https://leaseplain.com/resources" },
        { name: "Lease Basics", href: "https://leaseplain.com/resources#lease-basics" },
        { name: "What Is a Lease Agreement?", href: "https://leaseplain.com/resources/what-is-a-lease-agreement" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/resources/what-is-a-lease-agreement",
            "speakable": {
              "@type": "SpeakableSpecification",
              "cssSelector": ["h1", ".speakable-summary"]
            }
          }).replace(/</g, "\u003c")
        }}
      />
    <div className="flex flex-col min-h-full">
      <Navbar />
      <main id="main-content">
        {/* Hero */}
        <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
              <Link href="/" className="hover:underline">Home</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/resources" className="hover:underline">Resources</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <Link href="/resources#lease-basics" className="hover:underline">Lease Basics</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <span>What Is a Lease Agreement?</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Lease Resource
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              What Is a Lease Agreement?
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              A lease agreement (also called a tenancy agreement or rental agreement) is a contract
              between a landlord and a tenant. It gives the tenant the right to live in a rental
              unit for a fixed term or month to month in exchange for rent, and it sets out both
              sides&apos; rights and duties. Tenancy law overrides any term that conflicts with it.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 pt-8">
          <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4">
            <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">In short</p>
            <p className="text-sm text-blue-900 leading-relaxed">A lease sets the rent, the due date, the term and the house rules. In Canada, each province&apos;s tenancy law applies on top of it: a clause that takes away a right the law gives you (for example, a no-pets clause in Ontario) can&apos;t be enforced, even if you signed it.</p>
          </div>
        </div>

        {/* Content + Sidebar */}
        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">What Is a Lease Agreement?</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  A lease agreement is a legally binding contract between a tenant and a landlord.
                  It sets out the terms under which the tenant can occupy the rental unit — including
                  how much rent is owed, when it&apos;s due, how long the tenancy lasts, and the rules
                  both parties must follow.
                </p>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Once signed, a lease is binding on both parties. The landlord cannot change the
                  terms mid-lease (for example, raise the rent outside of the permitted annual
                  increase), and the tenant cannot unilaterally leave without following the proper
                  notice process.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  In plain terms: it&apos;s the rulebook for your tenancy, and both sides have agreed
                  to follow it.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">What Does a Lease Agreement Include?</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Every residential lease should cover these core terms. Ontario&apos;s Standard Form of Lease and BC&apos;s Form RTB-1 both build them in:
                </p>
                <ul className="space-y-3">
                  {[
                    { term: "The parties and the unit", detail: "The names of the landlord and every tenant, the address of the rental unit, and any parking or storage included." },
                    { term: "Rent amount", detail: "The total monthly rent, including any separate charges for parking or storage." },
                    { term: "Payment date", detail: "When rent is due each month (typically the 1st) and the accepted payment methods." },
                    { term: "Lease duration", detail: "Whether the lease is fixed-term (e.g., one year) or month-to-month." },
                    { term: "Deposits", detail: "Which deposits are allowed depends on the province: Ontario allows only a rent deposit and a refundable key deposit, while BC allows a security deposit and a pet damage deposit, each up to half a month's rent." },
                    { term: "Services and utilities", detail: "Which utilities and services are included in the rent and which the tenant pays for." },
                    { term: "Rules about pets", detail: "Whether pets are permitted — though note that no-pets clauses are void under Ontario's Residential Tenancies Act." },
                    { term: "Rules about guests and occupants", detail: "Who is permitted to live in or regularly stay at the unit." },
                    { term: "Subletting", detail: "Whether and how you may sublet or assign your lease." },
                  ].map((item) => (
                    <li key={item.term} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2" />
                      <div>
                        <span className="font-semibold text-slate-900">{item.term}: </span>
                        <span className="text-slate-700">{item.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">What Is the Difference Between a Fixed-Term Lease and Month-to-Month?</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-5">
                    <h3 className="font-bold text-slate-900 mb-2">Fixed-Term Lease</h3>
                    <p className="text-slate-700 text-sm leading-relaxed mb-3">
                      A fixed-term lease runs for a set period, most commonly one year. During the
                      term, neither side can simply walk away, and the terms can only change if both
                      agree in writing.
                    </p>
                    <ul className="space-y-1 text-sm text-slate-600">
                      <li className="flex items-start gap-2"><ChevronRight className="w-3 h-3 mt-0.5 text-blue-400 flex-shrink-0" aria-hidden="true" />Terms can&apos;t change without both sides agreeing</li>
                      <li className="flex items-start gap-2"><ChevronRight className="w-3 h-3 mt-0.5 text-blue-400 flex-shrink-0" aria-hidden="true" />Harder to leave early without consequences</li>
                      <li className="flex items-start gap-2"><ChevronRight className="w-3 h-3 mt-0.5 text-blue-400 flex-shrink-0" aria-hidden="true" />In Ontario and BC, usually continues month to month when it ends</li>
                    </ul>
                  </div>
                  <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-5">
                    <h3 className="font-bold text-slate-900 mb-2">Month-to-Month</h3>
                    <p className="text-slate-700 text-sm leading-relaxed mb-3">
                      A month-to-month (periodic) tenancy has no end date and renews each month.
                      A tenant can end it with written notice (in Ontario, at least 60 days, ending on
                      the last day of a rental period). In Ontario and BC, a landlord can end it only for reasons the law allows.
                    </p>
                    <ul className="space-y-1 text-sm text-slate-600">
                      <li className="flex items-start gap-2"><ChevronRight className="w-3 h-3 mt-0.5 text-blue-400 flex-shrink-0" aria-hidden="true" />More flexibility to leave with proper notice</li>
                      <li className="flex items-start gap-2"><ChevronRight className="w-3 h-3 mt-0.5 text-blue-400 flex-shrink-0" aria-hidden="true" />Landlord needs a legal reason and the required notice</li>
                      <li className="flex items-start gap-2"><ChevronRight className="w-3 h-3 mt-0.5 text-blue-400 flex-shrink-0" aria-hidden="true" />Common after a fixed term expires</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Does a Lease Have to Be in Writing?</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Not always, but a written lease is far easier to rely on in a dispute. The rules
                  differ by province. Here is how Canada&apos;s two largest rental markets compare:
                </p>
                <div className="overflow-x-auto mb-10">
                  <table className="w-full text-sm border border-slate-200 rounded-xl">
                    <thead className="bg-slate-50 text-left text-slate-900">
                      <tr><th className="p-3 font-semibold"></th><th className="p-3 font-semibold">Ontario</th><th className="p-3 font-semibold">British Columbia</th></tr>
                    </thead>
                    <tbody className="text-slate-700 divide-y divide-slate-200 align-top">
                      <tr><td className="p-3 font-semibold text-slate-900">Written lease required?</td><td className="p-3">No. The Act covers written, oral and implied agreements. But most written leases signed on or after April 30, 2018 must use the Standard Form of Lease.</td><td className="p-3">Landlords must prepare a written agreement and both sides must sign it. If there&apos;s nothing in writing, the standard terms still apply.</td></tr>
                      <tr><td className="p-3 font-semibold text-slate-900">Copy for the tenant</td><td className="p-3">Within 21 days after the tenant signs</td><td className="p-3">Within 21 days of signing</td></tr>
                      <tr><td className="p-3 font-semibold text-slate-900">When a fixed term ends</td><td className="p-3">You can stay as a monthly tenant; you don&apos;t have to sign a renewal</td><td className="p-3">It usually becomes month to month; a vacate clause is allowed only for a sublet or if the landlord or a close family member will move in</td></tr>
                      <tr><td className="p-3 font-semibold text-slate-900">Deposits</td><td className="p-3">Rent deposit and key deposit only; no damage or pet deposits</td><td className="p-3">One security deposit and one pet damage deposit, each up to half a month&apos;s rent</td></tr>
                      <tr><td className="p-3 font-semibold text-slate-900">Clauses that break the law</td><td className="p-3">Void, for example a no-pets or no-guests clause</td><td className="p-3">Not enforceable, for example entry without 24 hours&apos; written notice</td></tr>
                    </tbody>
                  </table>
                </div>

                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                  What Makes a Lease Legally Binding in Ontario?
                </h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  In Ontario, the <em>Residential Tenancies Act, 2006</em> (RTA) applies to your tenancy
                  whether the agreement is written, oral or implied. For a written lease:
                </p>
                <ul className="space-y-3">
                  {[
                    "The landlord and the tenant sign it on or before the day the tenant can move in, and the landlord gives the tenant a copy within 21 days.",
                    "Most leases signed on or after April 30, 2018 must use Ontario's Standard Form of Lease. If you didn't get one, ask in writing: the landlord has 21 days to provide it, or you can withhold one month's rent.",
                    "Any clause that takes away a right under the RTA is void, even if both parties signed it.",
                    "It names the parties and the rental unit, and any change to it must be agreed in writing.",
                  ].map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-50 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-slate-700 leading-relaxed">{point}</p>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 bg-amber-50 border border-amber-100 rounded-xl p-4">
                  <p className="text-sm text-amber-800 leading-relaxed">
                    <strong>Important:</strong> Even if you sign a lease with an illegal clause
                    (e.g., a damage deposit, a no-pets rule), that specific clause is void — but
                    the rest of the lease remains valid.
                  </p>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 leading-relaxed">
                <p className="font-semibold text-slate-900 mb-1">Next steps</p>Ready to check a real lease? Follow <Link href="/resources/how-to-read-a-lease" className="text-blue-600 hover:underline">how to read a lease</Link>, look up clauses in <Link href="/resources/lease-agreement-explained" className="text-blue-600 hover:underline">lease agreement explained</Link>, or, in Ontario, the <Link href="/resources/ontario-standard-lease-guide" className="text-blue-600 hover:underline">Ontario standard lease guide</Link>.
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={[
                  { q: "What is a lease agreement in simple terms?", a: "A lease agreement is a contract, usually written, between a landlord (property owner) and a tenant (renter) that spells out the rules for renting the property — including how much rent is paid, when it's due, and how long the tenancy lasts." },
                  { q: "What are the essential parts of a lease agreement?", a: "A complete lease must include the landlord and tenant names, the property address, lease start and end dates, monthly rent amount and payment due date, deposit details, and any specific rules (pets, parking, smoking, etc.)." },
                  { q: "Does a lease have to be in writing?", a: "Not always. In Ontario the Residential Tenancies Act covers written, oral and implied agreements, though most written leases must use the Standard Form of Lease. In BC, landlords must prepare a written tenancy agreement, but the standard terms apply even when they don't." },
                  { q: "What happens if there's no written lease?", a: "You still have a tenancy, and provincial tenancy law still applies: rent-increase rules, entry notice requirements and deposit limits. What's hard to prove is any extra term you agreed to verbally, so get important promises in writing." },
                  { q: "Is a lease agreement legally binding?", a: "Yes. A signed lease is a legally binding contract. Both landlord and tenant must follow its terms as long as those terms comply with provincial tenancy law. Terms that violate the law are void even in a signed agreement." },
                  { q: "What is the Ontario standard lease form?", a: "Ontario requires most residential landlords to use the provincially mandated Residential Tenancy Agreement (Standard Form of Lease). If a tenant asks for it in writing and the landlord doesn't provide it within 21 days, the tenant can withhold one month's rent." }
                ]} />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">AI Lease Review</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Upload your lease and get a plain-English breakdown in seconds.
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
                <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Articles</h3>
                <ul className="flex flex-col gap-2">
                  {[
                    { label: "How to Read a Lease", href: "/resources/how-to-read-a-lease" },
                    { label: "Lease Agreement Explained", href: "/resources/lease-agreement-explained" },
                    { label: "Lease vs Rental Agreement", href: "/resources/lease-vs-rental-agreement" },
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
              <ReviewedBy path="/resources/what-is-a-lease-agreement" />
              <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="Canadian and U.S. residential tenancy law" />
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
}
