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
import ToolsHubCard from "@/components/ToolsHubCard";

import TenantHelpCities from "@/components/TenantHelpCities";
import ReviewedBy from "@/components/ReviewedBy";
export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Manitoba Eviction Process 2026: Notices & How to Dispute | LeasePlain",
  description: "In Manitoba only an RTB order of possession, enforced through the court, can remove you. Unpaid-rent notices come after 3 days; paying in full stops them. Appeal within 14 days.",
  path: "/blog/manitoba-eviction-process",
  ogDescription: "How the Manitoba eviction process works: notice types, RTB orders of possession, paying to stop a notice, and the 14-day appeal.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-12-14T00:00:00Z",
  image: "/blog/manitoba-eviction-process/opengraph-image.png",
  keywords: ["manitoba eviction process", "eviction notice manitoba", "how to fight eviction manitoba", "residential tenancies branch manitoba", "5 day notice manitoba"],
});

const faqItems = [
  {
    q: "Can my landlord evict me without the Residential Tenancies Branch in Manitoba?",
    a: "No. A landlord can serve a notice, but unless you've left or abandoned the unit they can only regain possession under a writ of possession (Residential Tenancies Act, s. 80(2)). That follows an order of possession from the RTB being filed in the Court of King's Bench (s. 157(2)).",
  },
  {
    q: "How long is an eviction notice for unpaid rent in Manitoba?",
    a: "The Act doesn't set a minimum number of days. If rent is unpaid three days after it's due, the landlord can give a notice on the prescribed form that states the amount owed and the date you must vacate (s. 95.1). Paying the full amount owing before that date avoids termination. If you can't pay, contact the RTB right away.",
  },
  {
    q: "How do I fight an eviction in Manitoba?",
    a: "Contact the Residential Tenancies Branch as soon as you get the notice. Gather your lease, payment records and any evidence. For unpaid rent, paying the full amount in the notice before the move-out date stops it. If the RTB issues an order you disagree with, you can appeal to the Residential Tenancies Commission within 14 days after receiving it (s. 161).",
  },
  {
    q: "How much notice does a Manitoba landlord need for own use?",
    a: "3 months where the local vacancy rate is 3% or higher, 4 months at 2% to 2.9%, and 5 months below 2% (Residential Tenancies Regulation, s. 13). A tenant living with a school-aged child attending a school reasonably accessible to the unit can't be required to leave before the end of the school year (June 30).",
  },
  {
    q: "What happens after the RTB grants an order of possession in Manitoba?",
    a: "The landlord must file a certified copy in the Court of King's Bench before the RTB's deadline — 90 days from the move-out date for non-payment of rent, 30 days for other reasons, according to the RTB's guide — and the court registrar can then issue a writ of possession (s. 157(2)).",
  },
];

export default function ManitobaEvictionProcessPage() {
  return (
    <>
      <ArticleSchema
        headline={"The Manitoba Eviction Process: Notices & Your Rights"}
        description={"In Manitoba a landlord can serve a termination notice but only an order of possession from the Residential Tenancies Branch, enforced through the court, can remove a tenant. Notice types, how to dispute a notice, and the 14-day appeal to the Residential Tenancies Commission."}
        url="https://leaseplain.com/blog/manitoba-eviction-process"
        datePublished="2026-09-11"
        dateModified="2026-12-14"
        keywords={["manitoba eviction process", "eviction notice manitoba", "how to fight eviction manitoba"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "Manitoba Eviction Process", href: "https://leaseplain.com/blog/manitoba-eviction-process" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/manitoba-eviction-process",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
          }).replace(/</g, "\\u003c"),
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
                <span>Manitoba Eviction Process</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Manitoba
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  September 11, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  5 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                The Manitoba Eviction Process: Notices &amp; Your Rights
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                A Manitoba landlord can serve a termination notice, but only an order of possession from the Residential Tenancies Branch, enforced through the court, can actually remove you. For unpaid rent a notice can be given once rent is three days overdue, and paying the full amount before the move-out date stops it.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "A notice isn't an eviction: a landlord can't regain possession without an <strong>order of possession</strong> and a court writ (s. 80(2), s. 157(2)).",
                  "Unpaid rent: a notice can be given once rent is <strong>three days overdue</strong>; paying the full amount before the move-out date stops it (s. 95.1).",
                  "Own use, demolition or renovation needs <strong>3 to 5 months' notice</strong> by vacancy rate, and tenants with school-aged children can stay until June 30.",
                  "Contact the <strong>RTB</strong> as soon as you get a notice — don't ignore it or move out.",
                  "An RTB order can be appealed to the <strong>Residential Tenancies Commission within 14 days</strong> of receiving it (s. 161).",
                ]} />
                <ContextCta variant="notice-check" province="MB" ctaId="blog_manitoba_eviction_process_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Manitoba's Residential Tenancies Act and Regulation" />
                <TableOfContents />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Is a notice the same as an eviction in Manitoba?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">No. A termination notice starts the process; it doesn&apos;t remove you. A tenancy can only be ended in the ways the Act sets out (s. 80(1)), and unless you&apos;ve left or abandoned the unit, a landlord can&apos;t regain possession except under a <strong>writ of possession</strong> (s. 80(2)). In practice that means the landlord applies to the Residential Tenancies Branch (RTB) for an <strong>order of possession</strong>; if you don&apos;t leave by the date in it, the landlord files a certified copy in the Court of King&apos;s Bench and the court registrar can issue the writ (s. 157(2)).</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Neither a landlord nor a tenant may change a lock, door or other security device without the other&apos;s consent (s. 53(2)), so changing your locks to shut you out isn&apos;t a lawful shortcut.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What types of eviction notice can a Manitoba landlord give?</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3"><li><strong>Unpaid rent:</strong> once rent is three days overdue, a notice on the prescribed form stating the total owed and the date you must vacate (s. 95.1).</li><li><strong>Breach of the Act or agreement:</strong> at least one rental payment period, after a written notice to fix the problem that you didn&apos;t fix within a reasonable time (s. 96(1)–(2)).</li><li><strong>Serious cases:</strong> a significant risk to health or safety, extraordinary damage, or an extraordinary disturbance can take effect after as little as five days (s. 96(3)).</li><li><strong>Landlord&apos;s own use, demolition, renovation or non-residential use:</strong> 3, 4 or 5 months depending on the vacancy rate (3% or higher, 2% to 2.9%, below 2%) under Regulation s. 13. A tenant living with a school-aged child can&apos;t be required to leave before the end of the school year (June 30) (s. 98(2), s. 99(2)).</li></ul>
                  <p className="text-slate-700 leading-relaxed mb-3">Our <Link href="/blog/manitoba-notice-to-end-tenancy" className="text-blue-600 hover:underline">Manitoba notice guide</Link> has the full tenant and landlord notice periods.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How do you dispute an eviction notice in Manitoba?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Contact the RTB as soon as you receive a notice — don&apos;t ignore it and don&apos;t just move out. A notice has to be on the prescribed form and state its reason, and the RTB guide says a notice that isn&apos;t on the form may not be valid and enforceable.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">For <strong>unpaid rent</strong>, the notice itself says you can avoid termination by paying what it lists before the move-out date (s. 95.1(2)). The RTB guide says that if you offer to pay after a notice, the landlord can take the money and let you stay, or take it and tell you immediately in writing that they still consider the tenancy ended because you&apos;ve been habitually late. If the landlord applies for an order of possession, the director can void the notice if you pay in full before the order is made, unless you&apos;ve been habitually late without reasonable cause (s. 95.1(5)).</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Keep the notice, your rent receipts or bank records, texts and emails, and photos. If a landlord claims a breach you dispute, or an own-use reason you doubt, your records are your evidence at the hearing.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What happens after the RTB grants an order of possession?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The landlord can&apos;t simply use it to remove you. The RTB sets a deadline for filing a certified copy in court: the RTB&apos;s guide says <strong>90 days</strong> from the move-out date for an order based on non-payment of rent and <strong>30 days</strong> for any other reason, after which the landlord has to reapply. Only then can the landlord ask the court for a writ of possession.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">If you disagree with an order, anyone directly affected can appeal it to the <strong>Residential Tenancies Commission</strong> by filing a written notice of appeal within <strong>14 days</strong> after receiving a copy of the order (s. 161).</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Where can Manitoba tenants get help?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Call the Residential Tenancies Branch at <strong>1-800-782-8403</strong>. From January 1, 2027 the RTB is retiring its separate Winnipeg, Brandon and Thompson phone numbers and using that one toll-free number for every office. Tenant advocacy organizations and legal clinics can also help if the stakes are high — see the local help pages linked at the bottom of this page.</p>
                </div>

                <ContextCta variant="lawyer" province="MB" ctaId="blog_manitoba_eviction_process_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Is your notice valid?</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Check the notice type and days given against the rules with our free checker.
                  </p>
                  <Link href="/tools/eviction-notice-checker" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center">
                    Eviction Notice Checker
                  </Link>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Articles</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "Notice to End a Tenancy in Manitoba", href: "/blog/manitoba-notice-to-end-tenancy" },
                      { label: "Manitoba Rent Increase Rules", href: "/blog/manitoba-rent-increase-rules" },
                      { label: "Manitoba Security Deposit Rules", href: "/blog/manitoba-security-deposit-rules" },
                      { label: "Manitoba Tenant Rights", href: "/canada/manitoba" },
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
                <ToolsHubCard />
              </aside>
            </div>
          </section>
          <TenantHelpCities province="MB" />
          <ReviewedBy path="/blog/manitoba-eviction-process" />
        </main>

        <Footer />
      </div>
    </>
  );
}
