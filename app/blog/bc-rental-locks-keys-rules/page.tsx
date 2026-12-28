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
  title: "Locks and Keys in a BC Rental: Rekeying, Fees & Lockouts | LeasePlain",
  description:
    "BC rental locks and keys: free rekeying for new tenants, key and fob fees, broken locks as emergency repairs, changing locks, and illegal lockouts.",
  path: "/blog/bc-rental-locks-keys-rules",
  ogDescription:
    "What BC tenants and new renters should know about locks and keys: requesting a free rekey, when key fees are allowed, changing locks, and what to do if you're locked out.",
  type: "article",
  publishedTime: "2026-12-28T00:00:00Z",
  modifiedTime: "2026-12-28T00:00:00Z",
  image: "/blog/bc-rental-locks-keys-rules/opengraph-image.png",
  keywords: [
    "bc rental locks and keys",
    "landlord change locks bc tenant",
    "rekey locks new tenant bc",
    "key deposit bc rental",
    "illegal lockout bc tenant",
  ],
});

const faqItems = [
  {
    q: "Can I ask my BC landlord to change the locks when I move in?",
    a: "Yes. The BC government says that if the landlord has not changed the locks after the last tenant moved out, the tenant can request that they be changed, and the landlord can't charge the tenant for changing the locks. New tenants can request rekeying for free to prevent previous tenants' access.",
  },
  {
    q: "Can my landlord charge me for keys in BC?",
    a: "Not if the key or access device is the only way to enter the rental unit. If there are multiple ways to enter, the landlord can charge a refundable deposit for a key or device such as a garage fob, but it can be no more than the cost of the fob and must be paid back when it is returned. Landlords can charge for extra or replacement keys, but not more than the actual cost of the key.",
  },
  {
    q: "Can I change the locks on my BC rental myself?",
    a: "Only with written permission from the landlord or an order from the Residential Tenancy Branch. The BC government says a tenant who replaces the locks without written approval or an order could face eviction. Under Residential Tenancy Act s. 31(3), a tenant must not change a lock giving access to their rental unit unless the landlord agrees in writing or the director has ordered the change.",
  },
  {
    q: "Can my landlord change my locks without my agreement?",
    a: "Not for your rental unit. Residential Tenancy Act s. 31(1.1) says a landlord must not change locks or other means of access to a rental unit unless the tenant agrees to the change and the landlord provides the tenant with new keys or other means of access.",
  },
  {
    q: "What if my landlord locks me out?",
    a: "The BC government says landlords can't lock a tenant out of a rental unit, even during an eviction. If it happens, it points tenants to the Tenant Resource & Advisory Centre (TRAC), the Residential Tenancy Branch, a legal advocate, or a lawyer.",
  },
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Locks and Keys in a BC Rental: Rekeying, Key Fees, Changing Locks & Lockouts"}
        description={
          "BC rental locks and keys: free rekeying for new tenants, key and fob fees, broken locks as emergency repairs, changing locks, and illegal lockouts."
        }
        url="https://leaseplain.com/blog/bc-rental-locks-keys-rules"
        datePublished="2026-12-28"
        dateModified="2026-12-28"
        keywords={[
          "bc rental locks and keys",
          "landlord change locks bc tenant",
          "illegal lockout bc tenant",
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "Blog", href: "https://leaseplain.com/blog" },
          { name: "Locks & Keys in a BC Rental", href: "https://leaseplain.com/blog/bc-rental-locks-keys-rules" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/bc-rental-locks-keys-rules",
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
                <span>Locks &amp; Keys in a BC Rental</span>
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
                  6 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Locks and Keys in a BC Rental: Rekeying, Key Fees, Changing Locks &amp; Lockouts
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Who had keys to your new apartment before you? Can your landlord charge for a fob, or change the
                locks without asking? In British Columbia, the rules on locks and keys protect tenants&apos;
                security — but there are limits on what tenants can do themselves. Here&apos;s what to know before
                you move in and while you live there.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways
                  items={[
                    "<strong>Free rekeying:</strong> if the locks weren&apos;t changed after the last tenant moved out, you can ask the landlord to change them, and they can&apos;t charge you for it.",
                    "<strong>Key fees are limited:</strong> no key fees if the key or fob is the only way into the unit; otherwise a refundable deposit of no more than the cost of the fob. Extra or replacement keys can&apos;t cost more than the key itself.",
                    "<strong>Broken locks are emergency repairs</strong> that the landlord must fix.",
                    "<strong>Don&apos;t change locks yourself</strong> without the landlord&apos;s written permission or an RTB order — it could lead to eviction.",
                    "<strong>Lockouts are illegal,</strong> even during an eviction.",
                  ]}
                />
                <ContextCta variant="lease-check" ctaId="blog_bc_locks_keys_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="BC Residential Tenancy Act and BC government RTB guidance" />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Moving In: Ask for the Locks to Be Rekeyed</h2>
                  <p className="text-slate-700 leading-relaxed">
                    The BC government&apos;s Residential Tenancy Branch guidance says that if the landlord has not
                    changed the locks after the last tenant moved out, the tenant can request that they be changed,
                    and the landlord can&apos;t charge the tenant for changing the locks. New tenants can request
                    that the landlord rekey the locks for free to prevent previous tenants&apos; access. If multiple
                    tenants are moving in, each person has the right to receive their own keys, and the landlord
                    can&apos;t charge a fee for providing these keys.
                  </p>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    Landlords must also provide all tenants with keys to any common areas included in the tenancy,
                    such as laundry facilities, storage lockers, gyms, and mailboxes. If a landlord doesn&apos;t
                    provide keys or blocks access to these areas, tenants can seek dispute resolution.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Key, Fob, and Replacement Fees</h2>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4">Situation</th>
                          <th className="py-3 px-4">What the BC government says</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-3 px-4 font-medium">The key or fob is the only way to enter the unit</td>
                          <td className="py-3 px-4">The landlord can&apos;t charge any key-related fees</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">There are multiple ways to enter the unit</td>
                          <td className="py-3 px-4">The landlord can charge a refundable deposit for the key or device, no more than the cost of the fob, paid back when it is returned</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">Extra keys or lost-key replacement</td>
                          <td className="py-3 px-4">The landlord can charge a fee, but not more than the actual cost of the key itself</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium">Keys for each tenant in the unit</td>
                          <td className="py-3 px-4">The landlord must provide keys to each tenant and can&apos;t charge a fee for them</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    If you&apos;re charged a replacement key fee, the BC government suggests asking the landlord to
                    see the receipt to make sure the charge isn&apos;t more than the cost of the key. For other
                    upfront charges, see our guide to{" "}
                    <Link href="/blog/bc-security-deposit-rules" className="text-blue-600 hover:underline">
                      BC security deposit rules
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Broken Locks Are Emergency Repairs</h2>
                  <p className="text-slate-700 leading-relaxed">
                    The BC government says a broken lock is a safety and security issue, and landlords must treat
                    damaged or defective locks as an emergency repair. If a lock is broken, contact the landlord and
                    request repairs immediately. The Residential Tenancy Act lists &quot;damaged or defective locks
                    that give access to a rental unit&quot; among emergency repairs (s. 33). For how emergency
                    repairs work more generally, see{" "}
                    <Link href="/blog/bc-landlord-repairs-maintenance" className="text-blue-600 hover:underline">
                      landlord repairs and maintenance in BC
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Changing the Locks: What Landlords and Tenants Can Do</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    Section 31 of the Residential Tenancy Act sets the rules:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>
                      <strong>Landlord, rental unit:</strong> a landlord must not change locks or other means of
                      access to a rental unit unless the tenant agrees to the change and the landlord provides the
                      tenant with new keys or other means of access (s. 31(1.1)).
                    </li>
                    <li>
                      <strong>Landlord, residential property:</strong> a landlord must not change locks or other
                      means that give access to residential property unless the landlord provides each tenant with
                      new keys or other means of access (s. 31(1)).
                    </li>
                    <li>
                      <strong>Tenant, rental unit:</strong> a tenant must not change a lock or other means of access
                      to their rental unit unless the landlord agrees in writing to, or the director has ordered,
                      the change (s. 31(3)).
                    </li>
                    <li>
                      <strong>Tenant, common areas:</strong> a tenant must not change locks or access to common
                      areas unless the landlord consents (s. 31(2)).
                    </li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mt-3">
                    The BC government warns that replacing the locks without permission can lead to eviction, and
                    that if a tenant changes the locks without permission and is away during an emergency, the
                    landlord or emergency personnel may remove the door to enter — with the tenant responsible for
                    the repair costs. Tenants can apply to the RTB for an order to change the locks; unlawful
                    landlord entry is a common reason. Even with an RTB order, tenants must return the keys at the
                    end of the tenancy. See also{" "}
                    <Link href="/blog/landlord-entry-notice-canada" className="text-blue-600 hover:underline">
                      landlord entry and notice rules in Canada
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Illegal Lockouts</h2>
                  <p className="text-slate-700 leading-relaxed">
                    The BC government says landlords can&apos;t lock a tenant out of a rental unit, even during an
                    eviction. Being locked out can leave a tenant unable to reach money, medication, work tools, and
                    identification. If a landlord locks you out, the government points tenants to the Tenant
                    Resource &amp; Advisory Centre (TRAC), the Residential Tenancy Branch, a legal advocate, or a
                    lawyer. For the proper eviction process, see{" "}
                    <Link href="/blog/bc-eviction-notices-rtb" className="text-blue-600 hover:underline">
                      BC eviction notices and the RTB
                    </Link>.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist for Locks and Keys in BC</h2>
                  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                    <li>Before or at move-in, ask whether the locks were changed after the previous tenant left. If not, request free rekeying.</li>
                    <li>Make sure every tenant on the lease gets their own keys, plus keys to common areas included in the tenancy.</li>
                    <li>Question any key or fob charge, and confirm in writing that any permitted deposit is refundable.</li>
                    <li>Get the landlord&apos;s emergency repair contact details in case a lock breaks.</li>
                    <li>Never change the locks without written permission or an RTB order.</li>
                    <li>Keep all keys and copies to return at move-out.</li>
                    <li>
                      Upload your lease to{" "}
                      <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain&apos;s free lease review</Link>{" "}
                      to spot key fees, deposits, and access clauses before you sign.
                    </li>
                  </ol>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Get Legal Help</h2>
                  <p className="text-slate-700 leading-relaxed">
                    Consider contacting TRAC, a legal advocate, or a tenant lawyer if you&apos;ve been locked out,
                    your landlord changed the locks without your agreement, you&apos;re being threatened with
                    eviction over locks, or you can&apos;t get a broken lock repaired. You can find tenant-rights
                    professionals and legal help in our{" "}
                    <Link href="/tenant-lawyer" className="text-blue-600 hover:underline">Canadian tenant lawyer directory</Link>.
                    This guide is general information, not legal advice.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    Are You a Canadian Tenant-Rights Lawyer or Licensed Paralegal?
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Lockouts, access disputes, and move-in problems often send renters looking for legal advice.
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

                <ContextCta variant="lease-check" ctaId="blog_bc_locks_keys_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your lease before you sign</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your PDF or paste a clause to flag key fees, deposits, and access terms in seconds.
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
                      { label: "BC Security Deposit Rules", href: "/blog/bc-security-deposit-rules" },
                      { label: "Landlord Repairs & Maintenance in BC", href: "/blog/bc-landlord-repairs-maintenance" },
                      { label: "Can a Landlord Enter Without Notice?", href: "/blog/landlord-entry-notice-canada" },
                      { label: "BC Eviction Notices & the RTB", href: "/blog/bc-eviction-notices-rtb" },
                      { label: "Renting in British Columbia", href: "/canada/british-columbia" },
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
          <ReviewedBy path="/blog/bc-rental-locks-keys-rules" />
        </main>
        <Footer />
      </div>
    </>
  );
}
