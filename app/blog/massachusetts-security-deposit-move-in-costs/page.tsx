import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronRight, Tag, Calendar, Clock } from "lucide-react";
import ReviewedByline from "@/components/ReviewedByline";
import ReviewedBy from "@/components/ReviewedBy";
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
  title: "Massachusetts Security Deposit & Move-In Costs: Tenant Rules | LeasePlain",
  description:
    "Renting in Massachusetts? What a landlord can collect before move-in, the security deposit cap, receipts, interest, the statement of condition, broker fees, and the 30-day return rule.",
  path: "/blog/massachusetts-security-deposit-move-in-costs",
  ogDescription:
    "Massachusetts move-in costs explained: first and last month's rent, the one-month security deposit cap, receipts, interest, statement of condition, and broker fees.",
  type: "article",
  publishedTime: "2026-12-27T00:00:00Z",
  modifiedTime: "2026-12-27T00:00:00Z",
  image: "/blog/massachusetts-security-deposit-move-in-costs/opengraph-image.png",
  keywords: [
    "massachusetts security deposit law",
    "massachusetts move in costs first last security",
    "massachusetts broker fee law tenants",
    "statement of condition massachusetts",
    "security deposit interest massachusetts 5%",
  ],
});

const faqItems = [
  {
    q: "How much can a Massachusetts landlord collect before I move in?",
    a: "Mass.gov says landlords are allowed to collect the first and last month's rent, a security deposit equal to one month's rent, and money for the purchase and installation costs for a lock and key. Under M.G.L. c. 186, § 15B, a landlord may not require a tenant or prospective tenant to pay more than those amounts at or before the start of the tenancy.",
  },
  {
    q: "Do I have to pay a broker's fee in Massachusetts?",
    a: "As of August 1, 2025, broker's fees for rental units must be paid by the person who hired the broker or salesperson. Mass.gov says that if you didn't hire a broker or salesperson, you shouldn't be paying their fee, and a landlord cannot add their broker's fee as a requirement for a tenant to sign a lease. You pay a broker only if you hired them to work on your behalf.",
  },
  {
    q: "What is a statement of condition?",
    a: "If a landlord accepts a security deposit, they must give the tenant a separate written statement of the present condition of the premises, listing existing damage, when they receive the deposit or within 10 days after the tenancy starts, whichever is later. The tenant must return it within 15 days after receiving it or within 15 days after moving in, whichever is later, attaching a signed list of any other damage.",
  },
  {
    q: "Does my landlord have to pay interest on my deposit?",
    a: "Yes, in many cases. Mass.gov says the tenant is entitled to 5% interest or the lesser amount received from the bank where the deposit is held, if the tenant lives in the apartment for at least one year. For last month's rent, the tenant is entitled to 5% interest or the lesser bank amount, and if it is not held in a bank account the landlord must pay 5% per year; the one-year requirement does not apply to last month's rent.",
  },
  {
    q: "How long does a landlord have to return my security deposit in Massachusetts?",
    a: "The landlord must return the security deposit or balance within 30 days after the tenancy ends. If the landlord fails to return it within 30 days, or fails to keep it in a separate Massachusetts interest-bearing account, the tenant may be entitled to three times the amount owed, plus court costs and reasonable attorney's fees.",
  },
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Massachusetts Security Deposit & Move-In Costs: What a Landlord Can Charge"}
        description={
          "Renting in Massachusetts? What a landlord can collect before move-in, the security deposit cap, receipts, interest, the statement of condition, broker fees, and the 30-day return rule."
        }
        url="https://leaseplain.com/blog/massachusetts-security-deposit-move-in-costs"
        datePublished="2026-12-27"
        dateModified="2026-12-27"
        keywords={[
          "massachusetts security deposit law",
          "massachusetts move in costs first last security",
          "massachusetts broker fee law tenants",
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "Blog", href: "https://leaseplain.com/blog" },
          { name: "Massachusetts Security Deposit & Move-In Costs", href: "https://leaseplain.com/blog/massachusetts-security-deposit-move-in-costs" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/massachusetts-security-deposit-move-in-costs",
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
                <span>Massachusetts Security Deposit &amp; Move-In Costs</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  United States
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  December 27, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  7 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Massachusetts Security Deposit &amp; Move-In Costs: What a Landlord Can Charge
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Massachusetts limits what a landlord can ask for up front, and it sets strict rules for how a
                security deposit must be held, documented, and returned. If you&apos;re about to sign a lease in
                Boston, Cambridge, Worcester, or anywhere else in the state, here&apos;s what you can be charged —
                and the paperwork you should expect.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways
                  items={[
                    "<strong>Upfront limit:</strong> a landlord may collect first month&apos;s rent, last month&apos;s rent, a security deposit equal to one month&apos;s rent, and the purchase and installation cost of a lock and key (Mass.gov; M.G.L. c. 186, &sect; 15B).",
                    "<strong>Broker fees:</strong> since August 1, 2025, the person who hired the broker pays the fee — a landlord can&apos;t require you to pay their broker&apos;s fee to sign.",
                    "<strong>Paperwork:</strong> expect receipts, a bank receipt within 30 days, and a statement of condition if a security deposit is taken.",
                    "<strong>Return:</strong> the deposit or balance must be returned within 30 days after the tenancy ends; some violations can lead to triple damages.",
                    "If a landlord demands extra fees or won&apos;t return your deposit, a <a href='/tenant-lawyer' class='text-blue-700 underline'>tenant-rights attorney</a> can explain your options.",
                  ]}
                />
                <ContextCta variant="lease-check" ctaId="blog_massachusetts_deposit_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Massachusetts General Laws c. 186, § 15B and Mass.gov guidance" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What a Landlord Can Collect Before Move-In</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    Mass.gov says landlords are allowed to collect four things:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>The first month&apos;s rent</li>
                    <li>The last month&apos;s rent</li>
                    <li>A security deposit equal to one month&apos;s rent</li>
                    <li>Money for the purchase and installation costs for a lock and key</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    The statute, M.G.L. c. 186, &sect; 15B(1)(b), says that at or prior to the start of a tenancy,
                    no lessor or agent may require a tenant or prospective tenant to pay more than those amounts.
                    Mass.gov also says these prepayments can&apos;t be transferred to another use unless both
                    parties agree — for example, your security deposit can&apos;t be used as last month&apos;s rent
                    unless you and the landlord agree.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Broker Fees: Who Pays Since August 2025</h2>
                  <p className="text-slate-700 leading-relaxed">
                    Mass.gov explains that as of August 1, 2025, broker&apos;s fees for rental units must be paid
                    by the person who hired the broker or salesperson. If a landlord hires a broker, the landlord
                    pays, and the landlord cannot add that fee as a requirement for a tenant to sign a lease. A
                    broker can charge a tenant only if the tenant chooses to engage them and they work exclusively
                    on the tenant&apos;s behalf. Mass.gov also says landlords are not allowed to include a
                    broker&apos;s fee surcharge in a tenant&apos;s rent, and that admin fees, selection fees,
                    finders&apos; fees, leasing fees, and similarly named fees can&apos;t be used to pass the cost
                    on. If you think you were improperly charged, Mass.gov points tenants to the Attorney
                    General&apos;s Consumer Advocacy and Response Division.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Receipts and the Bank Account</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>
                      <strong>Separate account:</strong> the security deposit must be held in a separate,
                      interest-bearing account in a Massachusetts bank.
                    </li>
                    <li>
                      <strong>Bank receipt within 30 days:</strong> the landlord must give the tenant a receipt
                      within 30 days of receiving the deposit listing the bank&apos;s name, the account number, the
                      amount, and a statement that the tenant is entitled to interest if they live there at least
                      one year.
                    </li>
                    <li>
                      <strong>Receipt at payment:</strong> under &sect; 15B(2)(b), a landlord who receives a
                      security deposit must give a signed receipt at the time of receipt showing the amount, who
                      received it, the date, and the premises. A landlord who receives last month&apos;s rent in
                      advance must give a receipt at the time of payment (&sect; 15B(2)(a)).
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">The Statement of Condition</h2>
                  <p className="text-slate-700 leading-relaxed">
                    Under &sect; 15B(2)(c), a landlord who accepts a security deposit must, upon receiving it or
                    within 10 days after the tenancy begins, whichever is later, give the tenant a separate written
                    statement of the present condition of the premises, with a comprehensive list of existing
                    damage. The statement must carry a notice telling the tenant to read it carefully, sign it if
                    it is correct, or attach a separate signed list of any damage they believe exists. It must be
                    returned within 15 days after the tenant receives it or within 15 days after moving in,
                    whichever is later. If you send your own list, the landlord must return a copy within 15 days
                    with either their signed agreement or a clear statement of disagreement. Walk through the unit,
                    take photos, and don&apos;t skip this step.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Interest on Your Deposit and Last Month&apos;s Rent</h2>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4">Payment</th>
                          <th className="py-3 px-4">Interest (Mass.gov)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-3 px-4 font-medium">Security deposit</td>
                          <td className="py-3 px-4">5% or the lesser amount received from the bank, if you live there at least one year</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">Last month&apos;s rent</td>
                          <td className="py-3 px-4">5% or the lesser bank amount; 5% per year if not held in a bank account. No one-year requirement.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    Interest is payable each year on the anniversary of the tenancy. If you don&apos;t receive it
                    within 30 days of the anniversary, you may deduct it from the next month&apos;s rent. After the
                    tenancy ends, any interest owed must be paid within 30 days.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Getting Your Deposit Back</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    The landlord must return the security deposit or balance within 30 days after the tenancy ends.
                    Mass.gov lists what can be deducted:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>Unpaid rent that was not validly withheld or deducted under the law</li>
                    <li>An unpaid increase in real estate taxes, if you agreed to pay it under a valid tax escalator clause</li>
                    <li>A reasonable amount to repair damage caused by the tenant, someone under the tenant&apos;s control, or a guest</li>
                    <li>Pet damage</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    Tenants do not have to pay for reasonable wear and tear. If there is damage, the landlord must
                    give a detailed list of damages, sworn under the pains and penalties of perjury, within 30 days,
                    plus written evidence of the actual or estimated repair costs.
                  </p>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    Some violations entitle the tenant to immediate return of the deposit, and some can lead to
                    three times the amount owed plus court costs and reasonable attorney&apos;s fees — for example,
                    failing to keep the deposit in a separate Massachusetts interest-bearing account, or failing to
                    return it within 30 days. See also{" "}
                    <Link href="/blog/security-deposit-return-timeline-by-us-state" className="text-blue-600 hover:underline">
                      deposit return timelines by U.S. state
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist Before You Sign in Massachusetts</h2>
                  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>Add up everything requested up front and compare it with the four allowed payments.</li>
                    <li>Question any broker fee, admin fee, or leasing fee charged by a broker the landlord hired.</li>
                    <li>Get a receipt for every payment, and keep the bank receipt when it arrives.</li>
                    <li>Complete the statement of condition within the 15-day window and keep a copy.</li>
                    <li>
                      Upload your lease to{" "}
                      <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain&apos;s free lease review</Link>{" "}
                      to spot fees, deposit terms, and clauses that conflict with Massachusetts law.
                    </li>
                  </ol>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Attorney</h2>
                  <p className="text-slate-700 leading-relaxed">
                    Consider speaking with a tenant-rights attorney or legal aid if a landlord demands payments
                    beyond what the law allows, refuses to provide required receipts, or doesn&apos;t return your
                    deposit. Because some violations carry triple damages and attorney&apos;s fees, legal advice
                    can be worthwhile. Find help through our{" "}
                    <Link href="/tenant-lawyer" className="text-blue-600 hover:underline">tenant lawyer directory</Link>.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    U.S. Tenant-Rights Attorneys: Reach Renters Reviewing Move-In Costs
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Renters use LeasePlain to check deposits, fees, and lease clauses before signing and when a
                    deposit isn&apos;t returned. Claim a free verified listing to connect with renters in your
                    state who need legal counsel.
                  </p>
                  <Link
                    href="/for-attorneys"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Join the U.S. Attorney Directory (Free)
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <ContextCta variant="lease-check" ctaId="blog_massachusetts_deposit_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your lease before you sign</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your PDF or paste a clause to flag deposit terms and hidden fees in seconds.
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
                      { label: "Deposit Return Timelines by U.S. State", href: "/blog/security-deposit-return-timeline-by-us-state" },
                      { label: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state" },
                      { label: "Breaking a Lease Early in the U.S.", href: "/blog/breaking-a-lease-early-us-tenant-rights" },
                      { label: "When to Hire a Tenant Rights Attorney", href: "/blog/when-to-hire-a-tenant-rights-attorney-us" },
                      { label: "For U.S. Tenant Attorneys", href: "/for-attorneys" },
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
          <ReviewedBy path="/blog/massachusetts-security-deposit-move-in-costs" />
        </main>
        <Footer />
      </div>
    </>
  );
}
