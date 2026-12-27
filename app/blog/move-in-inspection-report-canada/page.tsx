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
  title: "Move-In Inspection Reports in Canada: Protect Your Deposit | LeasePlain",
  description:
    "Moving into a rental in January? How move-in condition inspection reports work in BC, Alberta, Manitoba, and New Brunswick, what happens to your deposit if one isn't done, and a move-in checklist.",
  path: "/blog/move-in-inspection-report-canada",
  ogDescription:
    "Move-in condition inspection reports in Canada: BC and Alberta rules, deposit consequences, and a room-by-room checklist for your first day in a new rental.",
  type: "article",
  publishedTime: "2026-12-27T00:00:00Z",
  modifiedTime: "2026-12-27T00:00:00Z",
  image: "/blog/move-in-inspection-report-canada/opengraph-image.png",
  keywords: [
    "move in inspection report canada",
    "condition inspection report bc",
    "alberta move in inspection report",
    "rental unit condition report manitoba",
    "protect security deposit move in checklist",
  ],
});

const faqItems = [
  {
    q: "Is a move-in inspection report mandatory in Canada?",
    a: "It depends on the province. Alberta.ca says it is mandatory for landlords and tenants to complete both a move-in and a move-out inspection report. In BC, the landlord is responsible for booking the move-in inspection, and a landlord who doesn't follow the inspection rules can lose the right to claim against the deposits. In Manitoba, a condition report must be completed when either the landlord or the tenant asks for one. Rules differ elsewhere, so check your provincial tenancy office.",
  },
  {
    q: "What happens in BC if my landlord doesn't do a move-in inspection?",
    a: "According to the Province of BC, the landlord loses the right to claim against the tenant's security and pet deposits if they do not give the tenant 2 chances to schedule the condition inspection, take part in the inspection, complete the condition inspection report, or give the tenant their copy of the report within 7 days. If the landlord doesn't schedule it, BC suggests the tenant ask in writing, then do the inspection alone, complete the report, and take photos or videos.",
  },
  {
    q: "Can an Alberta landlord deduct damages without inspection reports?",
    a: "Alberta's inspection report guidance says it is an offence for a landlord to make a deduction for damages from the security deposit when the tenant moves out if the inspection reports are not completed, the reports do not contain all the correct statements and signatures, or a copy of the reports is not provided to the tenant or the tenant's agent. Alberta.ca also says landlords cannot deduct for damages or cleaning costs from the security deposit if the inspection report requirements have not been met.",
  },
  {
    q: "Should I sign an inspection report I disagree with?",
    a: "Don't sign a statement saying you agree if you don't. In Alberta, the report must include a tenant statement that you either agree or disagree that the report fairly represents the condition of the premises, and if you disagree you can give your reasons. In BC, the landlord must give the tenant an opportunity to record any disagreement. Write down what you disagree with and keep a copy.",
  },
  {
    q: "What if I find damage after the inspection?",
    a: "Tell your landlord in writing as soon as possible, with photos. BC notes that damage found after the condition inspection might lead to a disagreement about who should pay for repairs, so early written notice helps show when you discovered it.",
  },
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Move-In Inspection Reports in Canada: How to Protect Your Deposit"}
        description={
          "Moving into a rental in January? How move-in condition inspection reports work in BC, Alberta, Manitoba, and New Brunswick, what happens to your deposit if one isn't done, and a move-in checklist."
        }
        url="https://leaseplain.com/blog/move-in-inspection-report-canada"
        datePublished="2026-12-27"
        dateModified="2026-12-27"
        keywords={[
          "move in inspection report canada",
          "condition inspection report bc",
          "alberta move in inspection report",
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "Blog", href: "https://leaseplain.com/blog" },
          { name: "Move-In Inspection Reports — Canada", href: "https://leaseplain.com/blog/move-in-inspection-report-canada" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/move-in-inspection-report-canada",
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
                <span>Move-In Inspection Reports — Canada</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Canada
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
                Move-In Inspection Reports in Canada: How to Protect Your Deposit
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                The day you get the keys is the best chance you&apos;ll have to prove what condition the unit was
                in before you lived there. In some provinces, a missing or incomplete inspection report can decide
                whether your landlord can keep part of your deposit when you move out.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways
                  items={[
                    "<strong>Alberta:</strong> move-in and move-out inspection reports are mandatory, and a landlord cannot deduct for damages or cleaning from the deposit if the inspection report requirements aren&apos;t met.",
                    "<strong>BC:</strong> the landlord must book the inspection, and loses the right to claim against the deposits if they don&apos;t give 2 chances to schedule it, take part, complete the report, or give you a copy within 7 days.",
                    "<strong>Manitoba:</strong> if either the landlord or tenant asks for a rental unit condition report, both must inspect the unit and complete one.",
                    "<strong>Everywhere:</strong> walk through together, write down existing damage, take dated photos and video, and keep your copy.",
                    "If a deposit is withheld over damage that was there when you moved in, a <a href='/tenant-lawyer' class='text-blue-700 underline'>tenant lawyer, paralegal, or legal clinic</a> can help you challenge it.",
                  ]}
                />
                <ContextCta variant="lease-check" ctaId="blog_move_in_inspection_canada_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="BC, Alberta, Manitoba & New Brunswick tenancy guidance" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Why the Move-In Inspection Matters</h2>
                  <p className="text-slate-700 leading-relaxed">
                    A condition inspection report records the state of the rental when you move in, and again when
                    you move out. BC&apos;s government explains that the record can be used as proof if there is a
                    dispute about who should pay for repairs, and is used to decide whether the landlord can keep
                    some or all of the security and pet deposits. Alberta.ca says tenants can use the inspection
                    report to prove they are not responsible for damage that occurred before they moved in. Without
                    a record, it can be your word against your landlord&apos;s. See also{" "}
                    <Link href="/blog/normal-wear-and-tear-vs-damage-canada" className="text-blue-600 hover:underline">
                      normal wear and tear vs. damage
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">British Columbia: Condition Inspection Reports</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li><strong>Who books it:</strong> the landlord is responsible for booking the inspection. It should happen on the day the tenant gets the keys, unless both agree on another time.</li>
                    <li><strong>Two chances:</strong> the tenant has a right to be given 2 opportunities to complete the inspection, and notice of the last opportunity must be given in writing. If you want someone to attend for you, tell the landlord their name in writing beforehand.</li>
                    <li><strong>Form:</strong> the Residential Tenancy Branch provides a Condition Inspection Report (form RTB-27), but landlords can use their own form.</li>
                    <li><strong>Disagreements:</strong> the landlord must let the tenant record their own assessment of anything they disagree about, and should give the tenant the opportunity to sign.</li>
                    <li><strong>Copy:</strong> the landlord must give the tenant a copy of the report within 7 days of the inspection.</li>
                    <li>
                      <strong>Deposit consequences:</strong> the landlord loses the right to claim against the
                      security and pet deposits if they do not give the tenant 2 chances to schedule the
                      inspection, take part, complete the report, or give the tenant their copy within 7 days. A
                      tenant who does not attend may lose their right to get their deposits back at the end of the
                      tenancy.
                    </li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    At move-out, BC says the process is the same, and the landlord should propose 2 meeting times.
                    More in our{" "}
                    <Link href="/blog/bc-security-deposit-rules" className="text-blue-600 hover:underline">
                      BC security deposit rules
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Alberta: Mandatory Move-In and Move-Out Reports</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>Alberta.ca says it is mandatory for landlords and tenants to complete both a move-in and a move-out inspection report.</li>
                    <li>The report must be in writing, and the inspection must happen within one week before or after the tenant takes or gives up possession.</li>
                    <li>The landlord must give the tenant a copy of the report immediately after the inspection.</li>
                    <li>
                      A landlord can inspect without the tenant only if the landlord offered two inspection times,
                      on two different days that are not holidays, between 8 a.m. and 8 p.m., and the tenant
                      refused or did not attend.
                    </li>
                    <li>
                      The report must contain specific signed statements, including a statement the tenant signs
                      saying they either agree or disagree that the report fairly represents the condition of the
                      premises (with reasons if they disagree).
                    </li>
                    <li>The landlord must keep copies of the reports for three years after the tenancy ends.</li>
                    <li>
                      It is an offence for a landlord to deduct for damages from the security deposit if the
                      reports are not completed, don&apos;t contain all the correct statements and signatures, or
                      a copy was not provided to the tenant.
                    </li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    See{" "}
                    <Link href="/blog/alberta-security-deposit-rules" className="text-blue-600 hover:underline">
                      Alberta security deposit rules
                    </Link>{" "}
                    for deposit limits and refunds.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Manitoba and New Brunswick</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    <strong>Manitoba:</strong> The Residential Tenancies Branch describes a rental unit condition
                    report as a form the landlord and tenant complete and sign to show the condition of the unit at
                    the beginning and end of a tenancy. Either the landlord or the tenant may ask for one, and when
                    there is a request, both must inspect the unit and complete a report. Once it is signed, the
                    landlord must give the tenant a copy. If one side refuses, the other can ask the Branch for
                    help. The report can be used as evidence for a claim against a deposit or a claim for damage or
                    cleaning.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    <strong>New Brunswick:</strong> The province says landlords and tenants should do an initial
                    inspection together, make two copies of the Accommodation Inspection Report, note any damage,
                    and both sign and date both copies. If the landlord agrees during the inspection to fix
                    something, that should be put in writing, including the date repairs will be completed.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Province-by-Province Snapshot</h2>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4">Province</th>
                          <th className="py-3 px-4">What the government says</th>
                          <th className="py-3 px-4">Deposit link</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-3 px-4 font-medium">British Columbia</td>
                          <td className="py-3 px-4">Landlord books; tenant gets 2 opportunities; copy within 7 days</td>
                          <td className="py-3 px-4">Landlord can lose right to claim against deposits</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">Alberta</td>
                          <td className="py-3 px-4">Move-in and move-out reports mandatory; within one week before or after possession</td>
                          <td className="py-3 px-4">No deduction for damages or cleaning if requirements not met</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">Manitoba</td>
                          <td className="py-3 px-4">Required when landlord or tenant asks for one</td>
                          <td className="py-3 px-4">Can be used as evidence in deposit claims</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">New Brunswick</td>
                          <td className="py-3 px-4">Recommended: inspect together, sign Accommodation Inspection Report</td>
                          <td className="py-3 px-4">Record helps compare condition at move-out</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    Other provinces have their own rules. Even where a report isn&apos;t required, a written,
                    photo-documented walkthrough is useful evidence.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Move-In Inspection Checklist</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>Try to inspect before your belongings arrive, when the unit is empty.</li>
                    <li>Check walls, ceilings, and floors for stains, holes, cracks, mould, or water damage.</li>
                    <li>Test taps, toilets, showers, and drains for leaks and water pressure.</li>
                    <li>Turn on every appliance, fan, light, and heater.</li>
                    <li>Test smoke and carbon monoxide alarms, locks, windows, and doors.</li>
                    <li>Look at balconies, storage, parking, and any outdoor space included in your tenancy.</li>
                    <li>Write down every existing problem, even small ones, and ask for promised repairs in writing with a date.</li>
                    <li>Take dated photos and video, sign only what you agree with, and keep your copy.</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    Before move-in day, run your lease through{" "}
                    <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain&apos;s free lease review</Link>{" "}
                    to check deposit amounts, repair clauses, and anything else you should raise before you sign.
                    Our{" "}
                    <Link href="/blog/first-apartment-checklist-canada" className="text-blue-600 hover:underline">
                      first apartment checklist
                    </Link>{" "}
                    covers the rest of the move.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Get Legal Help</h2>
                  <p className="text-slate-700 leading-relaxed">
                    If your landlord keeps your deposit for damage that was there when you moved in, or never did
                    a required inspection, you can usually dispute it through your provincial tenancy office or
                    tribunal. A tenant lawyer, licensed paralegal, or legal clinic can help if the amount is large
                    or the facts are disputed — find options in our{" "}
                    <Link href="/tenant-lawyer" className="text-blue-600 hover:underline">Canadian tenant lawyer directory</Link>.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    Are You a Canadian Tenant-Rights Lawyer or Licensed Paralegal?
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Deposit disputes over move-in condition are common, and renters often need help gathering
                    evidence. Claim a free verified profile in our directory to connect with tenants who already
                    have their lease and facts organized.
                  </p>
                  <Link
                    href="/for-lawyers"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    List Your Practice on LeasePlain (Free)
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <ContextCta variant="lease-check" ctaId="blog_move_in_inspection_canada_before_faq" />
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
                      { label: "Security Deposit Rules by Province", href: "/blog/security-deposit-rules-canada" },
                      { label: "BC Security Deposit Rules", href: "/blog/bc-security-deposit-rules" },
                      { label: "Alberta Security Deposit Rules", href: "/blog/alberta-security-deposit-rules" },
                      { label: "Wear and Tear vs. Damage", href: "/blog/normal-wear-and-tear-vs-damage-canada" },
                      { label: "First Apartment Checklist", href: "/blog/first-apartment-checklist-canada" },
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
          <ReviewedBy path="/blog/move-in-inspection-report-canada" />
        </main>
        <Footer />
      </div>
    </>
  );
}
