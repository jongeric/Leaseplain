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
  title: "Smoke & CO Alarms in Ontario Rentals: Who's Responsible? | LeasePlain",
  description:
    "Smoke and carbon monoxide alarms in an Ontario rental: where they're required, what landlords must test, tenant duties, and what to do if an alarm is missing.",
  path: "/blog/smoke-carbon-monoxide-alarms-ontario-rentals",
  ogDescription:
    "Ontario landlords must install and maintain smoke alarms, and CO alarms where required. Where alarms go, testing duties, tenant responsibilities, and winter CO safety.",
  type: "article",
  publishedTime: "2026-12-28T00:00:00Z",
  modifiedTime: "2026-12-28T00:00:00Z",
  image: "/blog/smoke-carbon-monoxide-alarms-ontario-rentals/opengraph-image.png",
  keywords: [
    "carbon monoxide alarm rental ontario",
    "landlord smoke alarm responsibility ontario",
    "smoke detector landlord tenant ontario",
    "co alarm requirements ontario 2026",
    "missing smoke alarm apartment ontario",
  ],
});

const faqItems = [
  {
    q: "Does my landlord have to provide smoke alarms in Ontario?",
    a: "Yes. Ontario.ca says landlords must install smoke alarms on every storey and outside all sleeping areas of the home, and are legally responsible for ensuring working smoke alarms are installed in locations according to the Fire Code and maintained in their rental properties.",
  },
  {
    q: "Is my landlord required to install a carbon monoxide alarm?",
    a: "Where one is required. Ontario.ca says landlords must install CO alarms on every storey and outside all sleeping areas if the home contains a fuel-burning appliance, a fireplace, an attached garage, or is served by a forced-air fuel-burning appliance not contained within the building. In apartment buildings, CO alarms are also required in units directly above, below, or beside a service room with a fuel-burning appliance or a parking garage.",
  },
  {
    q: "Who has to test the alarms in a rental?",
    a: "The landlord. Ontario.ca says landlords in rental suites are responsible for testing CO alarms annually, when the battery is replaced, when changes are made to the electrical circuit, or when a change of tenancy occurs, and lists similar testing points for smoke alarms. Tenants are encouraged to test alarms monthly using the test button.",
  },
  {
    q: "Can I remove the battery from a chirping smoke or CO alarm?",
    a: "No. Ontario.ca says it is against the law for tenants to remove the batteries or tamper with smoke and CO alarms in any way, and that any person found disabling an alarm is guilty of a provincial offence and may receive a ticket for $360 or be fined up to $50,000. Tell your landlord in writing instead.",
  },
  {
    q: "What should I do if my CO alarm goes off?",
    a: "Ontario.ca says that if your CO alarm sounds, you or other occupants may be experiencing symptoms of CO poisoning. Get everyone out of the home immediately and call 9-1-1 or your local emergency number from outside the building.",
  },
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Smoke and Carbon Monoxide Alarms in Ontario Rentals: Who's Responsible?"}
        description={
          "Smoke and carbon monoxide alarms in an Ontario rental: where they're required, what landlords must test, tenant duties, and what to do if an alarm is missing."
        }
        url="https://leaseplain.com/blog/smoke-carbon-monoxide-alarms-ontario-rentals"
        datePublished="2026-12-28"
        dateModified="2026-12-28"
        keywords={[
          "carbon monoxide alarm rental ontario",
          "landlord smoke alarm responsibility ontario",
          "co alarm requirements ontario 2026",
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "Blog", href: "https://leaseplain.com/blog" },
          { name: "Smoke & CO Alarms in Ontario Rentals", href: "https://leaseplain.com/blog/smoke-carbon-monoxide-alarms-ontario-rentals" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/smoke-carbon-monoxide-alarms-ontario-rentals",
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
                <span>Smoke &amp; CO Alarms in Ontario Rentals</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Canada
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  December 28, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  7 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Smoke and Carbon Monoxide Alarms in Ontario Rentals: Who&apos;s Responsible?
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Winter means furnaces, fireplaces, and closed windows — and more risk from carbon monoxide, the
                odourless gas Ontario calls the &quot;silent killer.&quot; If you rent in Ontario, working smoke and
                CO alarms are largely your landlord&apos;s legal responsibility. Here&apos;s where alarms must go,
                who tests them, what tenants must do, and how to get a missing or broken alarm fixed.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways
                  items={[
                    "<strong>Landlords are responsible.</strong> Ontario.ca says landlords are legally responsible for ensuring working smoke alarms and CO alarms are installed in locations according to the Fire Code and maintained in their rental properties.",
                    "<strong>Smoke alarms:</strong> required on every storey and outside all sleeping areas.",
                    "<strong>CO alarms:</strong> required where there is a fuel-burning appliance, a fireplace, an attached garage, or heat from a forced-air fuel-burning appliance outside the home — and, in apartment buildings, in certain units near service rooms or parking garages.",
                    "<strong>Tenants must tell the landlord</strong> if an alarm isn&apos;t working, and must never remove batteries or tamper with an alarm.",
                    "<strong>New CO rules</strong> in the Ontario Fire Code came into effect on January 1, 2026.",
                  ]}
                />
                <ContextCta variant="lease-check" ctaId="blog_smoke_co_alarms_ontario_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Ontario Fire Code guidance on ontario.ca and the Residential Tenancies Act, 2006" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Who Is Responsible for Alarms in an Ontario Rental?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    Ontario.ca&apos;s rental home fire safety guide says landlords are legally required under the
                    Ontario Fire Code to keep their rental home and tenants fire safe, whether the rental is
                    short-term or long-term. On smoke and CO alarms, it says landlords are legally responsible for:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>Ensuring working smoke alarms and carbon monoxide alarms are installed in locations according to the Fire Code and maintained in their rental properties</li>
                    <li>Testing smoke alarms using the test button when the battery is replaced annually or when the low-battery warning sounds, when changes are made to the electric circuit, and when a change in tenancy occurs</li>
                    <li>Providing smoke and CO alarm manufacturer&apos;s maintenance instructions to tenants</li>
                    <li>Replacing alarms in accordance with the manufacturer&apos;s instructions or when the &quot;end-of-life&quot; warning sounds</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    Ontario&apos;s carbon monoxide safety page adds that, in rental suites, landlords are responsible
                    for installing and maintaining CO alarms, testing them annually, when the battery is replaced,
                    when changes are made to the electrical circuit, or when a change of tenancy occurs, and giving
                    the tenant a copy of the CO alarm&apos;s maintenance instructions.
                  </p>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    Separately, the Residential Tenancies Act, 2006 (s. 20) makes a landlord responsible for
                    providing and maintaining the residential complex and rental units in a good state of repair and
                    fit for habitation, and for complying with health, safety, housing and maintenance standards —
                    even if the tenant knew about the problem before moving in.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Where Smoke and CO Alarms Must Be Installed</h2>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4">Alarm</th>
                          <th className="py-3 px-4">When it&apos;s required</th>
                          <th className="py-3 px-4">Where it goes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-3 px-4 font-medium">Smoke alarm</td>
                          <td className="py-3 px-4">In rental homes (ontario.ca: landlords must install them)</td>
                          <td className="py-3 px-4">On every storey and outside all sleeping areas</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">CO alarm — house</td>
                          <td className="py-3 px-4">If the home has a fuel-burning appliance, a fireplace, an attached garage, or is heated by air from a fuel-burning appliance not contained within the home</td>
                          <td className="py-3 px-4">Adjacent to each sleeping area and on every storey, including storeys without sleeping areas</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">CO alarm — apartment or condo unit</td>
                          <td className="py-3 px-4">If the unit has a fuel-burning appliance or fireplace; the unit is directly above, below, or beside a service room or a garage; or the unit is heated by air from a fuel-burning appliance not contained within the unit</td>
                          <td className="py-3 px-4">Adjacent to each sleeping area and on every storey of the unit</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    &quot;Adjacent to each sleeping area&quot; generally means the hallway or area immediately outside
                    the bedrooms. If one hallway serves several bedrooms, one alarm in that hallway is sufficient.
                    Fuel-burning appliances include furnaces and hot water heaters, gas or wood fireplaces, stoves
                    and barbecues, portable fuel-burning heaters and generators, and vehicles.
                  </p>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    Ontario.ca notes that changes to the Ontario Fire Code related to carbon monoxide came into
                    effect on January 1, 2026. If you moved into an older building before then, it&apos;s worth
                    checking whether CO alarms have been added where they are now required.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Tenants Must (and Must Not) Do</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li><strong>Report problems:</strong> tenants are required by law to notify the landlord if the smoke or CO alarm is inoperable.</li>
                    <li><strong>Don&apos;t disable alarms:</strong> it is against the law for tenants to remove the batteries or tamper with smoke and CO alarms in any way. Ontario.ca says any person found disabling an alarm is guilty of a provincial offence and may receive a ticket for $360 or be fined up to $50,000.</li>
                    <li><strong>Cooperate with testing:</strong> ontario.ca says tenants play a vital role by keeping alarms functional and cooperating with landlords during required testing and maintenance.</li>
                    <li><strong>Test monthly:</strong> ontario.ca suggests testing CO alarms every month by pressing the test button, and knowing the difference between the low-battery warning, the end-of-life warning, and an emergency alarm.</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    If an alarm keeps chirping, don&apos;t pull the battery and forget about it. Tell your landlord
                    in writing, note the date, and keep a copy.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Missing or Broken Alarm? Steps to Take</h2>
                  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>Check every storey and the area outside each sleeping area for smoke alarms, and for CO alarms if your home or building has any of the features listed above.</li>
                    <li>Press the test button on each alarm. Note any that don&apos;t sound, chirp, or show an end-of-life warning.</li>
                    <li>Write to your landlord or property manager describing what&apos;s missing or not working, and ask for it to be installed, repaired, or replaced. Keep a copy and any reply.</li>
                    <li>If nothing happens, contact your local fire department. Ontario.ca says questions about CO alarm requirements for a specific home or building can be directed to the local fire department.</li>
                    <li>If the problem continues, you can look into a maintenance application at the Landlord and Tenant Board, or get advice from a legal clinic, licensed paralegal, or tenant lawyer.</li>
                  </ol>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Winter Carbon Monoxide Safety for Renters</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    Ontario.ca says over 65% of CO-related injuries and deaths in Ontario occur in the home. Its
                    prevention tips include:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>Have fuel-burning appliances, chimneys, and vents cleaned and inspected by professionals every year before cold weather sets in</li>
                    <li>Keep outside vents and chimneys for the dryer, furnace, stove, fireplace, and other fuel-burning appliances clear of snow and debris</li>
                    <li>Never use a stove or oven to heat your home</li>
                    <li>Never run a vehicle or fuelled engine inside a garage, even with the garage door open</li>
                    <li>Use portable fuel-burning generators outdoors, away from windows, doors, and vents</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    Symptoms of CO exposure can include headaches, nausea, dizziness, confusion, drowsiness, and loss
                    of consciousness. If the alarm sounds, get everyone outside and call 9-1-1 from outside the
                    building. For heating problems, see{" "}
                    <Link href="/blog/landlord-must-provide-heat-canada" className="text-blue-600 hover:underline">
                      whether your landlord must provide heat
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist Before You Sign a Lease in Ontario</h2>
                  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>At the viewing, look for smoke alarms on every storey and outside the sleeping areas, and press the test buttons.</li>
                    <li>Ask whether the unit or building has a fuel-burning appliance, fireplace, or attached or underground garage, and look for CO alarms where required.</li>
                    <li>Ask who tests the alarms and when they were last tested or replaced.</li>
                    <li>Check whether the lease tries to shift alarm maintenance or battery replacement onto you, and ask for clarification in writing.</li>
                    <li>
                      Upload your lease to{" "}
                      <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain&apos;s free lease review</Link>{" "}
                      to see maintenance, safety, and repair clauses explained in plain English before you sign.
                    </li>
                  </ol>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Get Legal Help</h2>
                  <p className="text-slate-700 leading-relaxed">
                    Consider talking to a legal clinic, licensed paralegal, or tenant lawyer if your landlord
                    ignores written requests to fix or install alarms, retaliates after you complain, or you&apos;ve
                    been harmed by a fire or CO incident. You can find legal aid, clinics, and tenant-rights
                    professionals in our{" "}
                    <Link href="/tenant-lawyer" className="text-blue-600 hover:underline">Canadian tenant lawyer directory</Link>.
                    This guide is general information, not legal advice.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    Are You a Canadian Tenant-Rights Lawyer or Licensed Paralegal?
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Renters researching safety, repairs, and maintenance duties often need advice on next steps.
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

                <ContextCta variant="lease-check" ctaId="blog_smoke_co_alarms_ontario_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your lease before you sign</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your PDF or paste a clause to flag maintenance, safety, and repair terms in seconds.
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
                      { label: "Frozen or Burst Pipes: Who Pays?", href: "/blog/frozen-pipes-rental-who-pays-canada" },
                      { label: "Tenant Maintenance Duties in Ontario", href: "/blog/tenant-maintenance-duties-ontario" },
                      { label: "Illegal Basement Apartments in Ontario", href: "/blog/illegal-basement-apartment-ontario" },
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
          <ReviewedBy path="/blog/smoke-carbon-monoxide-alarms-ontario-rentals" />
        </main>
        <Footer />
      </div>
    </>
  );
}
