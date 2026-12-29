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
  "title": "Washington Smart Lock Tenant Rights 2027 | LeasePlain",
  "description": "Starting January 1, 2027, Washington tenants can request an alternative to phone-app or biometric entry. See the privacy and data rules for smart locks.",
  "path": "/blog/washington-smart-lock-tenant-rights-2027",
  "ogDescription": "Starting January 1, 2027, Washington renters can ask for a key that doesn't rely on a phone app or biometrics. Learn what landlords must disclose and what access data smart locks can collect.",
  "type": "article",
  "publishedTime": "2026-12-29T00:00:00Z",
  "modifiedTime": "2026-12-29T00:00:00Z",
  "image": "/blog/washington-smart-lock-tenant-rights-2027/opengraph-image.png",
  "keywords": [
    "washington smart lock law 2027",
    "essb 5937",
    "washington tenant alternative key",
    "washington apartment biometric entry",
    "washington smart access privacy policy"
  ]
});

const faqItems = [
  {
    "q": "When does Washington's smart lock law take effect?",
    "a": "January 1, 2027. The law is Engrossed Substitute Senate Bill 5937, enacted as chapter 55, Laws of 2026."
  },
  {
    "q": "Can my Washington landlord require me to use a phone app to enter?",
    "a": "The landlord must offer an alternative key if you request one. The alternative cannot use biometric identifier information or a software application on your phone or a similar device."
  },
  {
    "q": "Can my landlord give me a key card instead of a physical key?",
    "a": "Yes. A key card, key fob, physical key, keypad, or other form of physical access can be an alternative key under the law."
  },
  {
    "q": "When should I receive the smart access privacy policy?",
    "a": "When you initially sign the lease, or within five days after a smart access system is installed."
  },
  {
    "q": "Does the law cover a building that only uses a door code?",
    "a": "The definition of a smart access system excludes entry that relies solely on a keypad or similar device where a code is entered manually."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"Washington Smart Lock Law 2027: Alternative Keys & Tenant Privacy"}
        description={"Starting January 1, 2027, Washington tenants can request an alternative to phone-app or biometric entry. See the privacy and data rules for smart locks."}
        url="https://leaseplain.com/blog/washington-smart-lock-tenant-rights-2027"
        datePublished="2026-12-29"
        dateModified="2026-12-29"
        keywords={[
  "washington smart lock law 2027",
  "essb 5937",
  "washington tenant alternative key"
]}
      />
      <BreadcrumbSchema
        items={[
  {
    "name": "Home",
    "href": "https://leaseplain.com"
  },
  {
    "name": "Blog",
    "href": "https://leaseplain.com/blog"
  },
  {
    "name": "Washington Smart Lock Tenant Rights 2027",
    "href": "https://leaseplain.com/blog/washington-smart-lock-tenant-rights-2027"
  }
]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/washington-smart-lock-tenant-rights-2027",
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
                <span>Washington Smart Lock Tenant Rights 2027</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />United States</span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  December 29, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  7 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Washington Smart Lock Law 2027: Alternative Keys &amp; Tenant Privacy
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">More apartment buildings now open with a phone app, a key fob, or a fingerprint or face scan. Starting <strong>January 1, 2027</strong>, Washington's new smart access law gives renters the right to request another way in and limits the data these systems can collect. The rules apply to residential properties covered by Washington's Residential Landlord-Tenant Act, chapter 59.18 RCW.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
  "<strong>Alternative key:</strong> from January 1, 2027, if a tenant asks, the landlord must offer an alternative that doesn't use biometrics or an app on the tenant's phone or similar device.",
  "<strong>Privacy policy:</strong> landlords of smart access buildings must provide written privacy information when the lease is first signed or within five days after installation.",
  "<strong>Limited data:</strong> these systems may collect only the minimum necessary data, within a specific list.",
  "<strong>Keypad-only entry:</strong> a system that relies solely on manually entering a code is excluded from the definition of a smart access system.",
  "<strong>No lockouts:</strong> a landlord cannot remove or exclude a tenant except under a court order."
]} />
                <ContextCta variant="lease-check" ctaId="blog_washington_smart_lock_tenant_rights_2027_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction={"Washington Residential Landlord-Tenant Act, chapter 59.18 RCW, and chapter 55, Laws of 2026"} />
                <TableOfContents />

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Is a Smart Access System Under Washington Law?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The new rules come from <a href="https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bills/Session%20Laws/Senate/5937-S.SL.pdf" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Engrossed Substitute Senate Bill 5937</a>, chapter 55 of the Laws of 2026. It takes effect on January 1, 2027.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">A smart access system uses electronic or computerized technology designed to gather information in order to grant entry to a building, its elevators, its common areas, or an individual dwelling. Examples include radio frequency identification cards, mobile phone apps, and biometric identification.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Biometric identifier information includes retina or iris scans, fingerprints, voiceprints, and scans or records of palm, hand, or face geometry. A building with a dwelling unit that uses a smart access system is a smart access building.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Entry that relies <strong>solely</strong> on a keypad or similar device where you manually enter a code is not a smart access system under this definition.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Your Right to Request an Alternative Key</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">If a tenant requests it, the landlord <strong>must offer</strong> an alternative key that does not use biometric identifier information or a software application on the tenant's mobile phone or other similar electronic device.</p>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl mb-3">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr><th className="py-3 px-4">Examples listed in the law</th><th className="py-3 px-4">What it means in practice</th></tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr><td className="py-3 px-4 font-medium">Key fob</td><td className="py-3 px-4">A small electronic fob for doors or elevators</td></tr>
                        <tr><td className="py-3 px-4 font-medium">Key card</td><td className="py-3 px-4">A separate access card</td></tr>
                        <tr><td className="py-3 px-4 font-medium">Physical key</td><td className="py-3 px-4">A traditional key for the lock</td></tr>
                        <tr><td className="py-3 px-4 font-medium">Keypad</td><td className="py-3 px-4">A code entered manually on a keypad</td></tr>
                        <tr><td className="py-3 px-4 font-medium">Other physical access</td><td className="py-3 px-4">Another form of physical entry</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-slate-700 leading-relaxed mb-3">The list is not exhaustive, and the law does not say the tenant can choose which specific alternative the landlord offers. The right depends on the tenant making a request, so don't assume an alternative will be handed over automatically.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Make the request in writing and keep a copy. For example: "Under chapter 59.18 RCW, I am requesting an alternative key that does not use biometric information or an app on my phone. Please let me know when and where I can pick it up." Note that an electronic fob or card can still collect access data, even though it doesn't require your phone or biometrics.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Washington landlords must also continue to provide reasonably adequate locks and furnish keys to the tenant, and to safeguard master and duplicate keys with reasonable care, under <a href="https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.060" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">RCW 59.18.060</a>.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When the Landlord Must Give You a Privacy Policy</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The landlord of a smart access building must make available to tenants any written privacy policy of the company that developed the system or the company that currently operates it.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">The landlord or its agent must provide tenants with a plain-language written policy <strong>when the lease is initially signed</strong> or <strong>within five days after the smart access system is installed</strong>. If the developer's or operator's policy doesn't already cover them, the landlord's policy must describe:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
                    <li>The data elements collected, including how far they include information about a tenant's guests.</li>
                    <li>The protocols and safeguards used to protect that data.</li>
                    <li>The data retention schedule.</li>
                    <li>How suspected or actual unauthorized access or disclosure will be handled, including notifying users.</li>
                    <li>Guidelines for permanently destroying or anonymizing data or removing it from the system.</li>
                    <li>The process for adding a tenant who has given written consent on a temporary basis.</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mb-3">If the developer provides all the required information and the landlord does not retain or sell any information from the system, the landlord can comply by providing the developer's policy or a link to the developer's website containing it. Save a copy of the policy you receive in case the online version changes.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Data Can a Smart Lock Collect?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A landlord of a smart access building, or a third party, may collect only the minimum amount of authentication and reference data necessary to give a user access to the building, elevators, common areas, or dwelling. The system may collect, generate, or use only:</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
                    <li>The user's name.</li>
                    <li>The dwelling unit number and other doors or common areas the user can access.</li>
                    <li>The user's preferred method of contact.</li>
                    <li>The user's biometric identifier information, if the system uses biometrics.</li>
                    <li>The identification card number or another identifier for the hardware used to enter, such as a radio frequency identification card or Bluetooth.</li>
                    <li>Passwords, passcodes, usernames, and contact information used for entry or to access online account-management tools.</li>
                    <li>Lease information, including move-in and, if available, move-out dates.</li>
                    <li>The time and method of access, solely for security and operational purposes.</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mb-3">The law's definition of authentication data excludes data from a video, audio, or camera system used to monitor entrances but not to grant entry. Don't assume this law removes all security cameras from a building. If cameras concern you, ask the landlord where they are located and what policies apply.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">If the System Fails or You're Locked Out</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Before moving in, find out whom to call if your phone dies, a fob is lost, or the system stops working after hours. If you can't get in, contact the landlord immediately, note the time, and follow up in writing.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">A temporary technical problem and an intentional lockout are different situations. Under <a href="https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.290" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">RCW 59.18.290</a>, it is unlawful for a landlord to remove or exclude a tenant from the premises except under a court order authorizing it. A tenant who is unlawfully removed or excluded may recover possession or terminate the rental agreement, and in either case may recover actual damages. If you believe your access was deliberately disabled to force you out, get legal help right away.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags in a Lease With Smart Access</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
                    <li>A clause saying every tenant must install a particular app or enroll biometric data, with no mention of alternatives.</li>
                    <li>A privacy policy that lists broad categories of data beyond those allowed by the law, or says nothing about guests or retention.</li>
                    <li>An access or fob fee that appears only after you sign.</li>
                    <li>No explanation of how roommates, family members, or caregivers will get in.</li>
                    <li>No after-hours contact for access problems.</li>
                    <li>Consent forms for biometric enrollment presented separately at move-in, after you've signed the lease.</li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mb-3">The new provisions don't set a specific fee for an alternative key, so ask about any charges before signing and get the answer in writing. <Link href="/upload" className="text-blue-600 hover:underline">Upload your lease to LeasePlain</Link> to review access, fee, and privacy clauses.</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist</h2>
                  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
                    <li>Ask at the viewing how residents and guests enter the building and the unit.</li>
                    <li>Read and save the smart access privacy policy.</li>
                    <li>Request an alternative key in writing if you don't want to use an app or biometrics.</li>
                    <li>Test every entry point on move-in day, including elevators, parking, and shared rooms.</li>
                    <li>Save the after-hours contact for access problems.</li>
                    <li>If a system is installed during your tenancy, note the installation date and look for the policy within five days.</li>
                    <li>At move-out, return fobs and cards, and ask how your access data will be removed.</li>
                    <li>Review your lease with <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain's free lease review</Link> before signing or if a dispute comes up.</li>
                  </ol>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Attorney</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Consider contacting a tenant attorney or legal aid if your landlord refuses to offer an alternative key, disables your access, collects data beyond what the law allows, or won't provide the required privacy policy.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Find help through LeasePlain's <Link href="/tenant-lawyer" className="text-blue-600 hover:underline">tenant lawyer directory</Link>. This guide is general information, not legal advice.</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Help Renters Through the LeasePlain Directory</h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Canadian tenant lawyers and licensed paralegals can join our{" "}
                    <Link href="/for-lawyers" className="text-blue-600 hover:underline">Canadian lawyer directory</Link>.
                    U.S. tenant attorneys can join our{" "}
                    <Link href="/for-attorneys" className="text-blue-600 hover:underline">U.S. attorney directory</Link>{" "}
                    to connect with renters looking for legal help.
                  </p>
                  <Link
                    href="/for-attorneys"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Join the U.S. Attorney Directory
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Official Sources</h2>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
                    <li><a href="https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bills/Session%20Laws/Senate/5937-S.SL.pdf" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Washington Legislature: ESSB 5937 (2026), chapter 55, smart access systems</a></li>
                    <li><a href="https://lawfilesext.leg.wa.gov/Biennium/2025-26/Htm/Bill%20Reports/Senate/5937-S.E%20SBR%20FBR%2026.htm" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Washington Legislature: ESSB 5937 final bill report</a></li>
                    <li><a href="https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.060" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">RCW 59.18.060: Landlord duties</a></li>
                    <li><a href="https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.290" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">RCW 59.18.290: Removal or exclusion of tenant from premises</a></li>
                  </ul>
                  <p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of December 29, 2026. It is not legal advice.</p>
                </div>

                <ContextCta variant="lease-check" ctaId="blog_washington_smart_lock_tenant_rights_2027_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your lease before you sign</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your PDF or paste a clause to flag fees, restrictions, and lease terms in seconds.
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
  {
    "label": "Renting in Washington",
    "href": "/united-states/washington"
  },
  {
    "label": "Washington Rent Increase Cap 2027",
    "href": "/blog/washington-rent-increase-cap-2027"
  },
  {
    "label": "Landlord Entry Rules by U.S. State",
    "href": "/united-states/landlord-entry-rules-by-state"
  },
  {
    "label": "Lease Clause Checker",
    "href": "/tools/clause-checker"
  }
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
          <ReviewedBy path="/blog/washington-smart-lock-tenant-rights-2027" />
        </main>
        <Footer />
      </div>
    </>
  );
}
