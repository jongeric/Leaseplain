import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronRight, Tag, Calendar, Clock } from "lucide-react";
import ReviewedByline from "@/components/ReviewedByline";
import TableOfContents from "@/components/TableOfContents";
import ReadingProgress from "@/components/ReadingProgress";
import FAQAccordion from "@/components/FAQAccordion";
import ArticleSchema from "@/components/ArticleSchema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import KeyTakeaways from "@/components/KeyTakeaways";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Illegal Lease Clauses in Canada: What Landlords Can't Enforce | LeasePlain",
  description:
    "Signing a lease doesn't make an illegal clause binding. See which clauses are void by statute in Ontario, BC, Alberta, and Quebec — deposits, no-pet bans, repair waivers, and guest fees.",
  path: "/blog/illegal-lease-clauses-canada",
  ogDescription:
    "Signing a lease doesn't make an illegal clause binding. Which clauses are void by statute across Ontario, BC, Alberta, and Quebec — and what to do before or after signing.",
  type: "article",
  publishedTime: "2026-12-26T00:00:00Z",
  modifiedTime: "2026-12-26T00:00:00Z",
  image: "/blog/illegal-lease-clauses-canada/opengraph-image.png",
  keywords: [
    "illegal lease clauses canada",
    "unenforceable lease terms ontario",
    "void lease clauses bc alberta quebec",
    "can landlord enforce illegal lease clause",
    "canadian tenant rights lease review",
  ],
});

const faqItems = [
  {
    q: "If I already signed a lease with an illegal clause, am I stuck with it?",
    a: "No. Across Ontario (RTA s. 4), British Columbia (RTA s. 5), Alberta (RTA s. 3), and Quebec (Civil Code art. 1893), a clause that conflicts with mandatory provincial tenancy law is void or without effect — even if you initialled or signed it. The rest of your lease normally stays valid.",
  },
  {
    q: "Can a landlord in Ontario enforce a 'no pets' clause?",
    a: "Under s. 14 of Ontario's Residential Tenancies Act, a 'no pets' clause in a residential tenancy agreement is void. Narrow exceptions exist if a condominium corporation's declaration or bylaws validly prohibit pets, or if a landlord later proves at the Landlord and Tenant Board that a specific pet causes serious allergies, damage, or substantial interference.",
  },
  {
    q: "Are damage deposits or pet deposits legal everywhere in Canada?",
    a: "No — deposit rules vary sharply by province. In Ontario (RTA s. 105–106), the only legal security deposit is a rent deposit of up to one month's rent applied to the last rental period; damage deposits and pet deposits are illegal. In Quebec (Civil Code art. 1904), landlords cannot demand any security deposit or more than the first month's rent in advance. In BC (RTA s. 19), security and pet damage deposits are each capped at half a month's rent, and in Alberta (RTA s. 43), the security deposit is capped at one month's rent.",
  },
  {
    q: "Can a lease shift major repairs or 'as-is' maintenance onto the tenant?",
    a: "No. Landlords have a non-waivable statutory duty to keep the rental unit fit for habitation and compliant with health, safety, and maintenance standards (for example, Ontario RTA s. 20 and Quebec Civil Code art. 1900 & 1910). A clause making you pay for plumbing, furnace, roof, or structural repairs is unenforceable.",
  },
  {
    q: "Should I confront my landlord about an illegal clause before signing?",
    a: "It depends on leverage. Before signing, you can politely ask to remove or clarify a questionable clause — or, if you need the unit and the clause is clearly void by statute (such as an Ontario no-pet clause), know that signing does not make it enforceable. However, never pay an illegal upfront fee or deposit assuming it will be easy to recover later; check your lease first and talk to a tenant lawyer or licensed paralegal if the landlord insists.",
  },
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Illegal Lease Clauses in Canada: What Landlords Can't Enforce (By Province)"}
        description={
          "Signing a lease doesn't make an illegal clause binding. See which clauses are void by statute in Ontario, BC, Alberta, and Quebec — deposits, no-pet bans, repair waivers, and guest fees."
        }
        url="https://leaseplain.com/blog/illegal-lease-clauses-canada"
        datePublished="2026-12-26"
        dateModified="2026-12-26"
        keywords={[
          "illegal lease clauses canada",
          "unenforceable lease terms ontario",
          "void lease clauses bc alberta quebec",
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "Blog", href: "https://leaseplain.com/blog" },
          { name: "Illegal Lease Clauses — Canada", href: "https://leaseplain.com/blog/illegal-lease-clauses-canada" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/illegal-lease-clauses-canada",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
          }).replace(/</g, "\u003c"),
        }}
      />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <ReadingProgress />
        <main id="main-content">
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
                <Link href="/" className="hover:underline">Home</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <Link href="/blog" className="hover:underline">Blog</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Illegal Lease Clauses — Canada</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Canada
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  December 26, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  7 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Illegal Lease Clauses in Canada: What Landlords Can&apos;t Enforce (By Province)
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                A landlord can write almost anything into a lease addendum — &ldquo;no overnight guests,&rdquo;
                &ldquo;tenant pays all appliance repairs,&rdquo; or a $500 pet deposit in Ontario. That does
                not make it legal. Across Canada, provincial tenancy statutes automatically override conflicting
                lease terms, even after you sign.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways
                  items={[
                    "In <strong>Ontario, BC, Alberta, and Quebec</strong>, provincial tenancy law overrides any lease clause that tries to waive your statutory rights — even if you signed it.",
                    "<strong>Illegal deposits</strong> are one of the most common violations: Ontario bans damage and pet deposits (RTA s. 105–106), and Quebec bans security deposits altogether (Civil Code art. 1904).",
                    "Blanket <strong>&ldquo;no pets&rdquo;</strong> clauses are void in Ontario (RTA s. 14), though condo bylaws can still apply — while BC, Alberta, and Quebec generally allow pet restrictions.",
                    "Landlords <strong>cannot contract out of habitability or major repairs</strong>, automatic eviction rules, or statutory entry-notice requirements.",
                    "If a landlord threatens eviction or withholds money over a void clause, document it in writing and consult a <a href='/tenant-lawyer' class='text-blue-700 underline'>tenant lawyer or licensed paralegal</a>.",
                  ]}
                />
                <ContextCta variant="lease-check" ctaId="blog_illegal_lease_clauses_canada_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Ontario, BC, Alberta & Quebec residential tenancy statutes" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Why Signing Doesn&apos;t Make an Illegal Clause Binding</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    Residential tenancies are not ordinary commercial contracts where anything goes. Every major
                    Canadian province builds an explicit &ldquo;no contracting out&rdquo; rule directly into its
                    tenancy statute:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>
                      <strong>Ontario — Residential Tenancies Act, 2006 (RTA), s. 4(1):</strong> Any provision
                      in a tenancy agreement that is inconsistent with the Act or its regulations is <em>void</em>.
                    </li>
                    <li>
                      <strong>British Columbia — Residential Tenancy Act (RTA), s. 5 &amp; s. 6(3):</strong> Landlords
                      and tenants may not avoid or contract out of the Act, and a term is unenforceable if it
                      conflicts with the Act, is unconscionable, or is not clearly expressed.
                    </li>
                    <li>
                      <strong>Alberta — Residential Tenancies Act (RTA), s. 3(1):</strong> Any waiver or release
                      by a tenant of the rights, benefits, or protections under the Act is void.
                    </li>
                    <li>
                      <strong>Quebec — Civil Code of Qu&eacute;bec (C.c.Q.), art. 1893 &amp; art. 1900:</strong> Any
                      clause inconsistent with mandatory residential lease rules, or that releases a landlord from
                      liability or imposes a penalty exceeding actual injury, is <em>without effect</em>.
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">6 Common Clauses Landlords Try — And What the Law Actually Says</h2>

                  <h3 className="text-lg font-bold text-slate-900 mt-5 mb-2">1. Illegal Deposits and Upfront Fees</h3>
                  <p className="text-slate-700 leading-relaxed">
                    Deposit caps are strict and vary by province. In Ontario (RTA s. 105–106), a landlord may
                    only collect a last month&apos;s rent deposit (up to one month&apos;s rent for a monthly tenancy);
                    damage deposits, pet deposits, and non-refundable cleaning or move-in fees are illegal. In
                    Quebec (C.c.Q. art. 1904), landlords cannot demand any security deposit, key deposit, or
                    post-dated cheques — only the first payment period (maximum one month&apos;s rent). In BC
                    (RTA s. 19), security deposits and pet damage deposits are each capped at half a month&apos;s
                    rent. In Alberta, a security deposit cannot exceed one month&apos;s rent. See our full{" "}
                    <Link href="/blog/security-deposit-rules-canada" className="text-blue-600 hover:underline">
                      security deposit rules by province
                    </Link>{" "}
                    or run your numbers in the{" "}
                    <Link href="/tools/deposit-calculator" className="text-blue-600 hover:underline">
                      Deposit Calculator
                    </Link>.
                  </p>

                  <h3 className="text-lg font-bold text-slate-900 mt-5 mb-2">2. Blanket &ldquo;No Pets&rdquo; Clauses (Ontario vs. Other Provinces)</h3>
                  <p className="text-slate-700 leading-relaxed">
                    In Ontario, RTA s. 14 makes &ldquo;no pet&rdquo; clauses in residential leases void — even if
                    you signed an addendum agreeing to one (subject to valid condominium corporation rules).
                    Outside Ontario, however, &ldquo;no pets&rdquo; terms are generally enforceable in BC,
                    Alberta, and Quebec, except where human-rights law protects certified service animals. Read
                    our dedicated guide on{" "}
                    <Link href="/blog/no-pet-clause-ontario" className="text-blue-600 hover:underline">
                      no-pet clauses in Ontario
                    </Link>.
                  </p>

                  <h3 className="text-lg font-bold text-slate-900 mt-5 mb-2">3. &ldquo;As-Is&rdquo; or Tenant-Pays-All-Repairs Clauses</h3>
                  <p className="text-slate-700 leading-relaxed">
                    Landlords frequently insert clauses saying &ldquo;tenant is responsible for the first $250 of
                    any repair&rdquo; or &ldquo;appliances are provided as-is.&rdquo; In Ontario (RTA s. 20), BC
                    (RTA s. 32), Alberta (RTA s. 16), and Quebec (C.c.Q. art. 1900 &amp; 1910), landlords cannot
                    shift statutory repair and habitability obligations onto tenants. You are responsible for
                    ordinary cleanliness and damage you or your guests cause — not wear and tear, broken furnaces,
                    or failing plumbing.
                  </p>

                  <h3 className="text-lg font-bold text-slate-900 mt-5 mb-2">4. Guest Bans, Overnight Curfews, and Visitor Fees</h3>
                  <p className="text-slate-700 leading-relaxed">
                    Reasonable guests are part of your statutory right to quiet enjoyment. In Ontario, BC, and
                    Quebec, landlords cannot ban overnight guests or charge a per-night visitor fee. (In BC,
                    landlords may include a reasonable, clearly stated extra-occupant fee only for additional
                    permanent occupants, not short-term guests.)
                  </p>

                  <h3 className="text-lg font-bold text-slate-900 mt-5 mb-2">5. Automatic Eviction, Lockouts, or Waiving Notice Periods</h3>
                  <p className="text-slate-700 leading-relaxed">
                    No lease clause can give a landlord the right to change your locks, seize your belongings, or
                    evict you without following the statutory notice and tribunal process (LTB in Ontario, RTB in
                    BC, RTDRS/court in Alberta, TAL in Quebec). Similarly, a clause waiving the mandatory
                    24-hour written entry notice for routine inspections is void.
                  </p>

                  <h3 className="text-lg font-bold text-slate-900 mt-5 mb-2">6. Automatic Rent Increases Above Statutory Rules</h3>
                  <p className="text-slate-700 leading-relaxed">
                    In rent-controlled jurisdictions (such as most Ontario units first occupied before November
                    15, 2018, and BC residential tenancies), a lease clause purporting to pre-agree to an
                    automatic 8% or 10% annual rent hike is unenforceable — landlords must still serve proper
                    statutory notice and respect provincial rent guidelines.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Quick Comparison: Unenforceable Lease Clauses by Province</h2>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4">Clause Type</th>
                          <th className="py-3 px-4">Ontario</th>
                          <th className="py-3 px-4">BC</th>
                          <th className="py-3 px-4">Alberta</th>
                          <th className="py-3 px-4">Quebec</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-3 px-4 font-medium">Waiving tenancy statute</td>
                          <td className="py-3 px-4">Void (RTA s. 4)</td>
                          <td className="py-3 px-4">Void (RTA s. 5)</td>
                          <td className="py-3 px-4">Void (RTA s. 3)</td>
                          <td className="py-3 px-4">Without effect (art. 1893)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">Damage deposit</td>
                          <td className="py-3 px-4">Illegal (RTA s. 105)</td>
                          <td className="py-3 px-4">Max 0.5 mo. rent</td>
                          <td className="py-3 px-4">Max 1 mo. rent</td>
                          <td className="py-3 px-4">Illegal (art. 1904)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">&ldquo;No pets&rdquo; clause</td>
                          <td className="py-3 px-4">Void (RTA s. 14)*</td>
                          <td className="py-3 px-4">Allowed</td>
                          <td className="py-3 px-4">Allowed</td>
                          <td className="py-3 px-4">Allowed</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">Tenant pays major repairs</td>
                          <td className="py-3 px-4">Void (RTA s. 20)</td>
                          <td className="py-3 px-4">Void (RTA s. 32)</td>
                          <td className="py-3 px-4">Void (RTA s. 16)</td>
                          <td className="py-3 px-4">Without effect (art. 1900)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    *Ontario condo corporations may still enforce valid declaration/bylaw pet restrictions.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What to Do Before You Sign — And If Your Landlord Pushes Back</h2>
                  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>
                      <strong>Scan your lease before signing.</strong> Upload the PDF to{" "}
                      <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain&apos;s free lease analyzer</Link>{" "}
                      or paste suspicious wording into the{" "}
                      <Link href="/tools/clause-checker" className="text-blue-600 hover:underline">Clause Red Flag Scanner</Link>{" "}
                      to spot void clauses and hidden fees in plain English.
                    </li>
                    <li>
                      <strong>Separate &ldquo;void on paper&rdquo; from &ldquo;upfront cash.&rdquo;</strong> Never hand
                      over an illegal damage deposit or non-refundable fee assuming you&apos;ll get it back easily —
                      getting money back later takes a tribunal application.
                    </li>
                    <li>
                      <strong>Keep communications in writing.</strong> If a landlord tries to enforce an illegal
                      clause during your tenancy, politely cite the provincial section by email and save their reply.
                    </li>
                    <li>
                      <strong>Get legal help when eviction or money is on the line.</strong> If your landlord
                      serves an eviction notice based on a void clause or refuses to return an illegal fee, browse
                      legal aid clinics, tenant lawyers, and Ontario licensed paralegals in our{" "}
                      <Link href="/tenant-lawyer" className="text-blue-600 hover:underline">Canadian tenant lawyer directory</Link>.
                    </li>
                  </ol>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    Are You a Canadian Tenant-Rights Lawyer or Licensed Paralegal?
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Renters regularly discover void lease clauses, illegal deposits, and improper notices right
                    after running their lease through LeasePlain. Claim a free verified profile in our directory
                    to connect with tenants who already have their lease and facts organized.
                  </p>
                  <Link
                    href="/for-lawyers"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    List Your Practice on LeasePlain (Free)
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <ContextCta variant="lease-check" ctaId="blog_illegal_lease_clauses_canada_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your lease before you sign</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your PDF or paste a clause to flag void terms, illegal deposits, and hidden fees in
                    seconds.
                  </p>
                  <Link
                    href="/upload"
                    className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center"
                  >
                    Free Lease Review
                  </Link>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Guides</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "Lease Red Flags to Watch For", href: "/blog/lease-red-flags-to-watch-for" },
                      { label: "Security Deposit Rules by Province", href: "/blog/security-deposit-rules-canada" },
                      { label: "No-Pet Clauses in Ontario", href: "/blog/no-pet-clause-ontario" },
                      { label: "Clause Red Flag Scanner", href: "/tools/clause-checker" },
                      { label: "Find a Tenant Lawyer in Canada", href: "/tenant-lawyer" },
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
        </main>
        <Footer />
      </div>
    </>
  );
}
