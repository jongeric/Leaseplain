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
  title: "Breaking a Lease Early in the U.S.: Legal Reasons & Costs | LeasePlain",
  description:
    "When can you legally break an apartment lease in the U.S. without penalty? Federal SCRA military rules, domestic violence protections, habitability, and state duty-to-mitigate laws.",
  path: "/blog/breaking-a-lease-early-us-tenant-rights",
  ogDescription:
    "Legal reasons to end a U.S. lease early without penalty — SCRA military orders, domestic violence statutes, uninhabitable conditions, and how state duty-to-mitigate laws cap what you owe.",
  type: "article",
  publishedTime: "2026-12-26T00:00:00Z",
  modifiedTime: "2026-12-26T00:00:00Z",
  image: "/blog/breaking-a-lease-early-us-tenant-rights/opengraph-image.png",
  keywords: [
    "breaking a lease early us tenant rights",
    "landlord duty to mitigate damages by state",
    "SCRA break lease military orders",
    "early lease termination fee legal",
    "domestic violence lease termination state laws",
  ],
});

const faqItems = [
  {
    q: "Can I break my lease early if I get military orders?",
    a: "Yes. Under the federal Servicemembers Civil Relief Act (50 U.S.C. § 3955), active-duty servicemembers (and spouses or dependents on the lease) can terminate a residential lease without penalty if they enter active duty, receive PCS orders, receive deployment orders for at least 90 days, or receive retirement/separation orders. You must give written notice plus a copy of your orders; the lease ends 30 days after the next rent due date, and no 'military clause' in the lease is required.",
  },
  {
    q: "Does my landlord have to try to re-rent the apartment if I leave early?",
    a: "In most major states, yes. California (Civ. Code § 1951.2), New York (Real Prop. Law § 227-e), Texas (Prop. Code § 91.006), Illinois (735 ILCS 5/9-213.1), and Washington (RCW 59.18.310) require landlords to take reasonable steps to re-rent the unit and offset your remaining rent. Florida (Fla. Stat. § 83.595) is a notable exception where landlords can choose among statutory options, including standing by or charging an agreed liquidated-damages fee capped at 2 months' rent if you signed the separate opt-in addendum.",
  },
  {
    q: "Can a landlord charge both an early termination fee and remaining rent?",
    a: "Generally no — a landlord cannot collect a double recovery. Under statutes like Florida's § 83.595(4), an agreed liquidated-damages fee (up to 2 months' rent) replaces the landlord's right to chase future rent after retaking possession. In duty-to-mitigate states, once a new tenant starts paying rent, your liability for overlapping rent ends.",
  },
  {
    q: "Can survivors of domestic violence break a lease without penalty?",
    a: "Yes in most states, including California (Civ. Code § 1946.7), New York (Real Prop. Law § 227-c), Texas (Prop. Code § 92.016), Illinois (Safe Homes Act, 765 ILCS 750), and Washington (RCW 59.18.575). Each state specifies the written notice and qualifying documentation (such as a protective order, police report, or qualified third-party statement) required.",
  },
  {
    q: "Will breaking a lease hurt my credit or rental history?",
    a: "Ending a lease under a statutory protection (like SCRA or a domestic violence law) or under a written mutual release should not create a debt or eviction record. Walking out without notice or leaving unpaid rent, however, can lead to a collections account, a civil judgment, or an eviction filing — which is why getting any exit agreement in writing is critical.",
  },
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Breaking a Lease Early in the U.S.: Legal Reasons, Mitigation Rules & Costs"}
        description={
          "When can you legally break an apartment lease in the U.S. without penalty? Federal SCRA military rules, domestic violence protections, habitability, and state duty-to-mitigate laws."
        }
        url="https://leaseplain.com/blog/breaking-a-lease-early-us-tenant-rights"
        datePublished="2026-12-26"
        dateModified="2026-12-26"
        keywords={[
          "breaking a lease early us tenant rights",
          "landlord duty to mitigate damages by state",
          "SCRA break lease military orders",
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "Blog", href: "https://leaseplain.com/blog" },
          { name: "Breaking a Lease Early — U.S.", href: "https://leaseplain.com/blog/breaking-a-lease-early-us-tenant-rights" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/breaking-a-lease-early-us-tenant-rights",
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
                <span>Breaking a Lease Early — U.S.</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  United States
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
                Breaking a Lease Early in the U.S.: Legal Reasons, Mitigation Rules &amp; Costs
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                A fixed-term lease is a binding contract — but you are rarely trapped paying the full remaining
                balance. Federal law and state statutes let you exit penalty-free in key situations, and in most
                states, landlords have a legal duty to re-rent the unit rather than bill you for an empty apartment.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways
                  items={[
                    "<strong>Federal military protection (SCRA, 50 U.S.C. &sect; 3955):</strong> Active-duty orders, PCS, or 90+ day deployments let servicemembers end a lease 30 days after the next rent due date with zero penalty.",
                    "<strong>Domestic violence, stalking &amp; assault:</strong> Major states including CA, NY, TX, IL, and WA grant statutory early lease termination with written notice and qualifying documentation.",
                    "<strong>Duty to mitigate damages:</strong> Landlords in CA, NY, TX, IL, and WA must make reasonable efforts to re-rent the unit — they cannot leave it vacant and bill you for the whole term.",
                    "<strong>Florida exception (&sect; 83.595):</strong> Florida landlords can charge an early-termination fee capped at 2 months&apos; rent <em>only</em> if you signed the separate statutory opt-in addendum at lease signing.",
                    "Before paying a buyout fee, check your lease&apos;s termination clauses and consult a <a href='/for-attorneys' class='text-blue-700 underline'>U.S. tenant-rights attorney</a> if the landlord demands unlawful penalties.",
                  ]}
                />
                <ContextCta variant="lease-check" ctaId="blog_breaking_lease_us_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="U.S. federal SCRA & state residential landlord-tenant statutes" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When You Can Break a U.S. Lease Without Penalty</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    Even if your lease contains no early-termination clause, federal and state laws recognize
                    specific grounds that release you from future rent:
                  </p>
                  <ul className="list-disc list-inside space-y-2.5 text-slate-700 leading-relaxed">
                    <li>
                      <strong>Active-duty military orders (Federal SCRA, 50 U.S.C. &sect; 3955):</strong> If you
                      sign a lease and later enter active duty, receive Permanent Change of Station (PCS) orders,
                      deploy for at least 90 days, or receive retirement/separation orders, you (and your spouse or
                      dependents on the lease) can terminate by delivering written notice plus a copy of your
                      orders. Termination takes effect <strong>30 days after the next rent payment is due</strong>.
                      Landlords cannot charge early-termination fees or demand repayment of move-in concessions.
                    </li>
                    <li>
                      <strong>Domestic violence, sexual assault, or stalking:</strong> Most states provide an
                      explicit early-exit right — including California (Civ. Code &sect; 1946.7), New York (Real
                      Prop. Law &sect; 227-c), Texas (Prop. Code &sect; 92.016), Illinois (Safe Homes Act, 765 ILCS
                      750), and Washington (RCW 59.18.575). Follow your state&apos;s exact notice window and
                      documentation list.
                    </li>
                    <li>
                      <strong>Severe habitability breaches (&ldquo;constructive eviction&rdquo;):</strong> If the
                      landlord fails to fix major health or safety defects — such as{" "}
                      <Link href="/blog/no-heat-tenant-rights-by-us-state" className="text-blue-600 hover:underline">
                        no heat in winter
                      </Link>
                      , sewage backups, or severe structural hazards — after written notice and a reasonable
                      chance to cure, state law may treat the unit as constructively evicted. Document everything
                      with photos, written notices, and code-enforcement reports before moving out.
                    </li>
                    <li>
                      <strong>Early-termination clause or mutual buyout:</strong> Many leases include an agreed
                      early-exit clause (often 30–60 days&apos; notice plus a fixed fee). Always check whether
                      that fee is legally capped in your state.
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">State Duty-to-Mitigate Rules Compared</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    If you need to leave for a non-statutory reason — a new job, a breakup, or buying a home —
                    your real financial exposure depends on whether your state requires the landlord to{" "}
                    <strong>mitigate damages</strong> by making reasonable efforts to re-rent the apartment:
                  </p>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4">State</th>
                          <th className="py-3 px-4">Duty to Mitigate?</th>
                          <th className="py-3 px-4">Governing Statute &amp; Key Rule</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-3 px-4 font-medium">
                            <Link href="/united-states/california" className="text-blue-600 hover:underline">California</Link>
                          </td>
                          <td className="py-3 px-4">Yes</td>
                          <td className="py-3 px-4">Cal. Civ. Code &sect; 1951.2 — landlord cannot recover rent they could have reasonably avoided by re-renting.</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">
                            <Link href="/united-states/new-york" className="text-blue-600 hover:underline">New York</Link>
                          </td>
                          <td className="py-3 px-4">Yes</td>
                          <td className="py-3 px-4">N.Y. Real Prop. Law &sect; 227-e — landlord must take reasonable and customary actions to rent at fair market value or lease rate (whichever is lower); burden of proof is on the landlord.</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">
                            <Link href="/united-states/texas" className="text-blue-600 hover:underline">Texas</Link>
                          </td>
                          <td className="py-3 px-4">Yes</td>
                          <td className="py-3 px-4">Tex. Prop. Code &sect; 91.006 — landlord has a statutory duty to mitigate; any lease clause purporting to waive this duty is void.</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">
                            <Link href="/united-states/illinois" className="text-blue-600 hover:underline">Illinois</Link>
                          </td>
                          <td className="py-3 px-4">Yes</td>
                          <td className="py-3 px-4">735 ILCS 5/9-213.1 — landlord shall take reasonable measures to mitigate damages recoverable against a defaulting lessee.</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">
                            <Link href="/united-states/washington" className="text-blue-600 hover:underline">Washington</Link>
                          </td>
                          <td className="py-3 px-4">Yes</td>
                          <td className="py-3 px-4">RCW 59.18.310 — landlord must make a reasonable effort to mitigate by re-renting at a fair rental.</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">
                            <Link href="/united-states/florida" className="text-blue-600 hover:underline">Florida</Link>
                          </td>
                          <td className="py-3 px-4">Landlord choice</td>
                          <td className="py-3 px-4">Fla. Stat. &sect; 83.595 — landlord may retake for own account, retake and relet in good faith, stand by and hold tenant liable, or charge agreed liquidated damages (max 2 months&apos; rent) if signed on the separate statutory addendum.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Minimize What You Pay (Step by Step)</h2>
                  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>
                      <strong>Audit your lease first.</strong> Check the early-termination clause, sublet/assignment
                      rules, notice period, and whether a separate liquidated-damages addendum was actually signed.
                      You can run your lease through{" "}
                      <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain&apos;s free analyzer</Link>{" "}
                      to surface every exit clause in plain English.
                    </li>
                    <li>
                      <strong>Give written notice as early as possible.</strong> The earlier your landlord can list
                      the apartment, the smaller any vacancy gap becomes.
                    </li>
                    <li>
                      <strong>Offer qualified replacement tenants.</strong> In duty-to-mitigate states, presenting
                      credit-qualified applicants makes it hard for a landlord to claim they couldn&apos;t re-rent
                      the unit.
                    </li>
                    <li>
                      <strong>Get a written surrender &amp; release agreement.</strong> Confirm the move-out date,
                      key return, final balance, and{" "}
                      <Link href="/blog/security-deposit-return-timeline-by-us-state" className="text-blue-600 hover:underline">
                        security deposit return timeline
                      </Link>{" "}
                      in writing so surprise charges don&apos;t appear months later.
                    </li>
                  </ol>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    U.S. Tenant-Rights Attorneys: Reach Renters Navigating Lease Disputes
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    LeasePlain helps U.S. renters review early-termination fees, mitigation disputes, and deposit
                    withholding before they escalate. Claim a free verified listing to connect with renters in
                    your state who need legal counsel.
                  </p>
                  <Link
                    href="/for-attorneys"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Join the U.S. Attorney Directory (Free)
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <ContextCta variant="lease-check" ctaId="blog_breaking_lease_us_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your early-exit clauses</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your U.S. lease for a free plain-English breakdown of termination fees, notice rules,
                    and red flags.
                  </p>
                  <Link
                    href="/upload"
                    className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center"
                  >
                    Upload Your Lease Free
                  </Link>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Guides</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "U.S. Tenant Rights Hub", href: "/united-states" },
                      { label: "Security Deposit Return Timelines (U.S.)", href: "/blog/security-deposit-return-timeline-by-us-state" },
                      { label: "No Heat Tenant Rights by U.S. State", href: "/blog/no-heat-tenant-rights-by-us-state" },
                      { label: "When to Hire a U.S. Tenant Attorney", href: "/blog/when-to-hire-a-tenant-rights-attorney-us" },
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
        </main>
        <Footer />
      </div>
    </>
  );
}
