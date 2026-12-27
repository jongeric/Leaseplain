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
  title: "Frozen or Burst Pipes in a Rental: Who Pays in Canada? | LeasePlain",
  description:
    "No water, a frozen pipe, or a burst pipe in your rental this winter? Who pays for repairs and damage in Ontario, BC, Alberta, and Quebec, what to do right away, and when a tenant can be charged.",
  path: "/blog/frozen-pipes-rental-who-pays-canada",
  ogDescription:
    "Frozen or burst pipes in a Canadian rental: who is responsible for repairs, what to do in the first hour, and when a tenant can be held responsible for the damage.",
  type: "article",
  publishedTime: "2026-12-27T00:00:00Z",
  modifiedTime: "2026-12-27T00:00:00Z",
  image: "/blog/frozen-pipes-rental-who-pays-canada/opengraph-image.png",
  keywords: [
    "frozen pipes rental who pays",
    "burst pipe apartment landlord responsibility canada",
    "no water rental winter tenant rights",
    "tenant liable frozen pipes negligence",
    "emergency repairs burst pipe bc",
  ],
});

const faqItems = [
  {
    q: "Is my landlord responsible for fixing frozen pipes?",
    a: "Generally yes. Landlords must keep the rental in a good state of repair — in Ontario, Residential Tenancies Act s. 20 requires the landlord to maintain the complex and unit in a good state of repair and fit for habitation, and BC's government lists heating and plumbing issues as major repairs the landlord is responsible for. The repair itself is the landlord's job even if there is later a dispute about who pays.",
  },
  {
    q: "Can my landlord charge me if a pipe froze while I was away?",
    a: "Only if the damage was caused by your conduct. In Ontario, RTA s. 34 makes a tenant responsible for repairing undue damage caused by the wilful or negligent conduct of the tenant, another occupant, or a guest. In Alberta, tenants must prevent damage to the rental premises. If the pipe froze because of poor insulation, a failed furnace, or a problem with the building, that points to the landlord. Keep records of the thermostat setting and your communications.",
  },
  {
    q: "What if I have no water in winter?",
    a: "Tell your landlord or property manager right away, in writing if you can, and follow up by phone. No running water is a serious problem. If the landlord does not respond, contact your provincial tenancy office or municipal property standards or bylaw office, and consider speaking with a tenant lawyer, licensed paralegal, or legal clinic.",
  },
  {
    q: "Can I hire a plumber myself and deduct the cost from rent?",
    a: "Don't assume you can. In BC, a tenant may arrange an emergency repair only after contacting the landlord or emergency contact, making two attempts to phone them, and allowing a reasonable time to pass; the landlord must then reimburse reasonable costs, and if not, the tenant can deduct them from rent. Outside that process, get the landlord's written agreement or advice before paying for repairs yourself.",
  },
  {
    q: "Who pays for my belongings damaged by a burst pipe?",
    a: "The landlord's building insurance generally covers the building, not your belongings. Whether you can recover the value of damaged belongings from the landlord depends on whether the landlord failed to meet their obligations, which is fact-specific. Tenant insurance may cover your belongings — check your policy, and speak with a tenant lawyer or paralegal if the loss is significant.",
  },
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Frozen or Burst Pipes in a Rental: Who Pays in Canada?"}
        description={
          "No water, a frozen pipe, or a burst pipe in your rental this winter? Who pays for repairs and damage in Ontario, BC, Alberta, and Quebec, what to do right away, and when a tenant can be charged."
        }
        url="https://leaseplain.com/blog/frozen-pipes-rental-who-pays-canada"
        datePublished="2026-12-27"
        dateModified="2026-12-27"
        keywords={[
          "frozen pipes rental who pays",
          "burst pipe apartment landlord responsibility canada",
          "tenant liable frozen pipes negligence",
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "Blog", href: "https://leaseplain.com/blog" },
          { name: "Frozen Pipes in a Rental — Canada", href: "https://leaseplain.com/blog/frozen-pipes-rental-who-pays-canada" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/frozen-pipes-rental-who-pays-canada",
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
                <span>Frozen Pipes in a Rental — Canada</span>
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
                Frozen or Burst Pipes in a Rental: Who Pays in Canada?
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                The tap runs dry on a cold morning, or a pipe bursts and water pours through the ceiling. Fixing
                the plumbing is the landlord&apos;s job — but if a landlord says the freeze was your fault, who
                pays can depend on what caused it. Here&apos;s what to do right away and how responsibility works
                in Ontario, BC, Alberta, and Quebec.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways
                  items={[
                    "<strong>Repairs are the landlord&apos;s responsibility.</strong> Landlords must keep the rental in good repair — Ontario RTA s. 20, and BC lists heating and plumbing issues as major repairs for the landlord.",
                    "<strong>A tenant can be responsible for damage they caused.</strong> In Ontario (RTA s. 34), a tenant must repair undue damage caused by their own wilful or negligent conduct, or that of occupants or guests.",
                    "<strong>Report it immediately.</strong> In Quebec, a tenant must inform the landlord of a serious defect or deterioration (Civil Code art. 1866). Put it in writing and keep a copy.",
                    "<strong>BC emergency repairs:</strong> major leaks and blocked water pipes can qualify. A tenant may arrange the repair only after contacting the emergency contact and making two phone attempts.",
                    "If a landlord bills you for a burst pipe or refuses to fix it, get advice from a <a href='/tenant-lawyer' class='text-blue-700 underline'>tenant lawyer, licensed paralegal, or legal clinic</a>.",
                  ]}
                />
                <ContextCta variant="lease-check" ctaId="blog_frozen_pipes_canada_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Ontario, BC, Alberta & Quebec residential tenancy law" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What to Do in the First Hour</h2>
                  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>
                      <strong>Contact your landlord or the emergency contact right away.</strong> Use the number in
                      your lease if there is one. Follow up with a text or email so there is a written record of
                      when you reported it.
                    </li>
                    <li>
                      <strong>If water is flowing, limit the damage.</strong> If you can safely reach the shut-off
                      valve, turn off the water. Move belongings away from the water and put down towels or buckets.
                    </li>
                    <li>
                      <strong>Don&apos;t use an open flame</strong> to thaw a pipe, and don&apos;t try to repair
                      plumbing yourself unless your landlord asks you to or the emergency-repair rules in your
                      province allow it.
                    </li>
                    <li>
                      <strong>Document everything.</strong> Take photos and video of the frozen pipe, leaks, and
                      damaged belongings. Note the indoor temperature and thermostat setting.
                    </li>
                    <li>
                      <strong>Keep receipts</strong> for anything you reasonably spend because of the problem, such
                      as temporary accommodation or replacing damaged items, in case you later make a claim.
                    </li>
                  </ol>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Who Is Responsible for the Repair?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    Across Canada, keeping the building&apos;s plumbing and heating working is part of the
                    landlord&apos;s duty to maintain the rental:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>
                      <strong>Ontario:</strong> Under RTA s. 20(1), the landlord must provide and maintain the
                      residential complex, including the rental units, in a good state of repair and fit for
                      habitation, and comply with health, safety, housing, and maintenance standards. Under s. 21,
                      a landlord must not withhold a vital service it is obliged to supply.
                    </li>
                    <li>
                      <strong>British Columbia:</strong> The provincial government says landlords are responsible
                      for most repairs, including major repairs such as heating and plumbing issues, and are not
                      responsible for damage caused by tenants, their pets, or guests.
                    </li>
                    <li>
                      <strong>Alberta:</strong> Landlords must ensure the rental premises are habitable at the
                      beginning and throughout the tenancy — Alberta.ca gives &ldquo;the heat is working&rdquo; as
                      an example.
                    </li>
                    <li>
                      <strong>Quebec:</strong> The tenant must inform the landlord of a serious defect or
                      deterioration (Civil Code art. 1866), and must use the dwelling with prudence and diligence
                      (art. 1855).
                    </li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    If your heat has failed, see our guides on{" "}
                    <Link href="/blog/landlord-must-provide-heat-canada" className="text-blue-600 hover:underline">
                      whether your landlord must provide heat
                    </Link>{" "}
                    and{" "}
                    <Link href="/blog/landlord-repair-obligations-canada" className="text-blue-600 hover:underline">
                      landlord repair obligations across Canada
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When Can a Tenant Be Charged for Frozen or Burst Pipes?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    The repair is still the landlord&apos;s to arrange, but a landlord may try to recover the cost
                    if the tenant caused the damage:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>
                      <strong>Ontario — RTA s. 34:</strong> The tenant is responsible for the repair of undue
                      damage to the rental unit or complex caused by the wilful or negligent conduct of the
                      tenant, another occupant, or a person the tenant permitted in the complex.
                    </li>
                    <li>
                      <strong>Alberta:</strong> Tenants must keep the premises reasonably clean and prevent damage
                      to the rental premises.
                    </li>
                    <li>
                      <strong>BC:</strong> Tenants are responsible for repairing damage caused by people and pets
                      living in or visiting their unit. Both landlords and tenants also have a duty to take
                      reasonable steps to prevent damage and lessen its impact.
                    </li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    In practice, disputes often turn on the cause: a pipe in a poorly insulated wall, a furnace
                    that stopped working, or a building problem points toward the landlord, while damage caused by
                    the tenant&apos;s own actions may be treated differently. If your landlord sends you a bill,
                    ask in writing for an explanation of the cause and don&apos;t agree to pay until you understand
                    it. Read more in{" "}
                    <Link href="/blog/tenant-repair-responsibilities-canada" className="text-blue-600 hover:underline">
                      what repairs tenants are responsible for
                    </Link>{" "}
                    and{" "}
                    <Link href="/blog/normal-wear-and-tear-vs-damage-canada" className="text-blue-600 hover:underline">
                      normal wear and tear vs. damage
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Emergency Repairs in BC: The Two-Call Rule</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    BC treats some plumbing failures as emergencies. According to the Province, a repair is an
                    emergency only if it is urgent, necessary for the health or safety of people or property, and
                    relates to issues such as major leaks in pipes or the roof, or damaged or blocked water or
                    sewer pipes or plumbing fixtures.
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>The tenant must contact the landlord or the landlord&apos;s contact person to report the emergency.</li>
                    <li>
                      If they don&apos;t respond, the tenant must make two attempts to phone them at the emergency
                      contact number and allow a reasonable amount of time to pass.
                    </li>
                    <li>After that, the tenant can arrange the repairs at a reasonable cost.</li>
                    <li>
                      The landlord must reimburse the tenant. To request reimbursement, the tenant sends all
                      receipts and a written summary; if the landlord still doesn&apos;t pay, the tenant can deduct
                      the cost from rent and should include a note explaining why.
                    </li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    See{" "}
                    <Link href="/blog/bc-landlord-repairs-maintenance" className="text-blue-600 hover:underline">
                      landlord repairs and maintenance in BC
                    </Link>{" "}
                    for more.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Before You Sign: Winter Questions to Ask</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>Who is the emergency contact for nights and weekends, and is the number in the lease?</li>
                    <li>Who controls the heat, and is heat included in the rent?</li>
                    <li>Are there pipes on exterior walls, in a crawl space, or in an unheated garage?</li>
                    <li>
                      Does the lease make you responsible for plumbing repairs or frozen pipes? A clause that
                      shifts the landlord&apos;s repair duties onto you may not be enforceable — see{" "}
                      <Link href="/blog/illegal-lease-clauses-canada" className="text-blue-600 hover:underline">
                        illegal lease clauses in Canada
                      </Link>.
                    </li>
                    <li>Does the lease require tenant insurance, and does your policy cover water damage to your belongings?</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    Upload your lease to{" "}
                    <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain&apos;s free lease review</Link>{" "}
                    to see repair, utility, and insurance clauses explained in plain English before you sign.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Get Legal Help</h2>
                  <p className="text-slate-700 leading-relaxed">
                    Consider talking to a tenant lawyer, licensed paralegal (in Ontario), or legal clinic if your
                    landlord won&apos;t restore water or heat, bills you for damage you didn&apos;t cause, threatens
                    eviction, or your belongings were seriously damaged. You can find legal aid, clinics, and
                    tenant-rights professionals in our{" "}
                    <Link href="/tenant-lawyer" className="text-blue-600 hover:underline">Canadian tenant lawyer directory</Link>.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    Are You a Canadian Tenant-Rights Lawyer or Licensed Paralegal?
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Winter emergencies like frozen pipes and no heat often send renters looking for advice fast.
                    Claim a free verified profile in our directory to connect with tenants who already have their
                    lease and facts organized.
                  </p>
                  <Link
                    href="/for-lawyers"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    List Your Practice on LeasePlain (Free)
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <ContextCta variant="lease-check" ctaId="blog_frozen_pipes_canada_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your lease before you sign</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your PDF or paste a clause to flag repair, utility, and insurance terms in seconds.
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
                      { label: "Is My Landlord Required to Provide Heat?", href: "/blog/landlord-must-provide-heat-canada" },
                      { label: "Landlord Repair Obligations in Canada", href: "/blog/landlord-repair-obligations-canada" },
                      { label: "Tenant Repair Responsibilities", href: "/blog/tenant-repair-responsibilities-canada" },
                      { label: "Illegal Lease Clauses in Canada", href: "/blog/illegal-lease-clauses-canada" },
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
          <ReviewedBy path="/blog/frozen-pipes-rental-who-pays-canada" />
        </main>
        <Footer />
      </div>
    </>
  );
}
