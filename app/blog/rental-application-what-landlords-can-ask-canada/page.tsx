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
  title: "Can a Landlord Ask for Bank Statements or a Notice of Assessment? | LeasePlain",
  description: "You don't have to give a landlord your SIN to rent. Credit checks need consent, income can't be judged by a 30% rule in Ontario, and protected grounds can't be used to screen you.",
  path: "/blog/rental-application-what-landlords-can-ask-canada",
  ogDescription: "What a Canadian landlord can and can't ask on a rental application: SIN, credit checks, income proof, fees, guarantors and human-rights limits.",
  type: "article",
  publishedTime: "2026-10-03T00:00:00Z",
  modifiedTime: "2026-12-14T00:00:00Z",
  image: "/blog/rental-application-what-landlords-can-ask-canada/opengraph-image.png",
  keywords: ["rental application canada", "can a landlord ask for sin", "credit check rental application", "what can a landlord ask for", "rental application rights canada"],
});

const faqItems = [
  {
    q: "Can a landlord ask for a notice of assessment?",
    a: "A landlord can ask about your income to confirm you can pay the rent, and a notice of assessment is one way to show income. In Ontario, income information can only be considered on its own when no other information is available (Ontario Human Rights Commission), and privacy guidance says only necessary information should be collected. You can offer a notice of assessment, pay stub or employment letter as proof of income.",
  },
  {
    q: "Can a landlord ask for my SIN on a rental application?",
    a: "A landlord can ask, but you don't have to give it. Service Canada says you do not have to provide your SIN to rent a property, and the Office of the Privacy Commissioner of Canada says an organization that asks for a SIN outside a legal requirement must clearly mark it as optional. If a landlord insists, explain that it isn't required by law and offer another form of ID.",
  },
  {
    q: "Can a landlord run a credit check without my permission?",
    a: "The Office of the Privacy Commissioner of Canada advises that landlords should get consent before obtaining reference or background checks. Landlords are allowed to ask for credit references or checks, but you can offer alternatives such as past-landlord references or proof of income, and a lack of credit history shouldn't be held against you (Ontario Human Rights Commission).",
  },
  {
    q: "Can a landlord ask for bank statements or pay stubs?",
    a: "A landlord can ask about your income to confirm you can pay the rent. In Ontario, income information can only be considered on its own when no other information is available, and a rent-to-income cut-off such as 30% is illegal outside subsidized housing (Ontario Human Rights Commission). Privacy guidance says only necessary information should be collected, so you can offer a pay stub, employment letter or notice of assessment and ask why more is needed.",
  },
  {
    q: "Can a landlord charge a fee or deposit just to apply?",
    a: "In Ontario, the standard lease provides only for a rent deposit and a limited key deposit, and the Landlord and Tenant Board's T1 instructions list fees, key money, premiums, bonuses, commissions and penalties as illegal charges that can be ordered refunded. Rules differ by province, so check your province's rules before paying anything to apply.",
  },
  {
    q: "What can a landlord not ask or screen on in a rental application?",
    a: "Landlords can't refuse you or treat you worse because of protected grounds. In Ontario these include race, colour, ancestry, place of origin, citizenship, creed, sex (including pregnancy and gender identity), family and marital status, disability, sexual orientation, age and receipt of public assistance. Other provinces have their own lists.",
  },
];

export default function RentalApplicationRightsPage() {
  return (
    <>
      <ArticleSchema
        headline={"What Can a Landlord Legally Ask For on a Rental Application?"}
        description={"A Canadian landlord can ask for rental history, references, a credit check with consent and proof of income, but a tenant doesn't have to give a SIN, and a landlord can't screen on protected grounds. In Ontario, rent-to-income cut-offs like 30% are illegal outside subsidized housing."}
        url="https://leaseplain.com/blog/rental-application-what-landlords-can-ask-canada"
        datePublished="2026-10-03"
        dateModified="2026-12-14"
        keywords={["rental application canada", "can a landlord ask for sin", "credit check rental application"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "Rental Application Rights", href: "https://leaseplain.com/blog/rental-application-what-landlords-can-ask-canada" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/rental-application-what-landlords-can-ask-canada",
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
                <span>Rental Application Rights</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  Canada
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  October 3, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  7 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                What Can a Landlord Legally Ask For on a Rental Application?
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                A landlord can ask for rental history, references, a credit check with your consent and proof of income — but you don&apos;t have to give your SIN to rent, and a landlord can&apos;t screen you out on a protected ground such as family status or receipt of public assistance. In Ontario, a rent-to-income cut-off like 30% is illegal outside subsidized housing.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "You <strong>don't have to give your SIN</strong> to rent — Service Canada says so; asking is discouraged but not illegal.",
                  "Credit references and checks are allowed, but the OPC advises <strong>getting your consent</strong>; a thin credit history shouldn't count against you.",
                  "Income can only be used to confirm you can pay the rent; in Ontario a <strong>30% rent-to-income cut-off is illegal</strong> outside subsidized housing.",
                  "In Ontario, fees and deposits the Act doesn't permit are <strong>illegal charges</strong> you can recover with a T1.",
                  "Landlords can't screen on <strong>protected grounds</strong>, and can require a guarantor only if they require one of everyone.",
                ]} />
                <ContextCta variant="lease-check" ctaId="blog_rental_application_what_landlords_can_ask_canada_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Canadian privacy law and the Ontario Human Rights Code" />
                <TableOfContents />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a landlord ask for my SIN on a rental application?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A landlord can ask, but <strong>you don&apos;t have to give it</strong>. Service Canada says you do not have to provide your SIN to rent a property (application or lease negotiation), that asking for it is strongly discouraged but not illegal, and that you can&apos;t be denied a service for refusing to give it when it isn&apos;t legally required. The Office of the Privacy Commissioner of Canada (OPC) recommends that private-sector organizations not request SINs, and says one that does outside a legal requirement must clearly mark it as optional. A SIN may help tell apart people with the same name when requesting a credit check, the OPC says, but &quot;it is not required.&quot;</p>
                  <p className="text-slate-700 leading-relaxed mb-3">If a landlord insists, politely say it isn&apos;t required by law and offer other identification, such as a driver&apos;s licence or passport. Service Canada lists a complaint to the OPC as an option if you aren&apos;t satisfied.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Does a landlord need my consent to run a credit check?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A landlord is allowed to request credit references and credit checks — the Ontario Human Rights Commission (OHRC) says so directly — but the OPC advises that landlords should <strong>get consent</strong> before obtaining reference or background checks, including informal ones like looking at your social media or asking another landlord about you. You can consent, or offer alternatives such as references from past landlords or proof of income.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">A thin or missing credit history shouldn&apos;t count against you: the OHRC says a lack of rental or credit history should not be viewed negatively, and landlords must consider income alongside any rental-history, reference and credit information that&apos;s available. See our guide on <Link href="/blog/renting-without-credit-history-canada" className="text-blue-600 hover:underline">renting without a credit history</Link>.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What proof of income can a landlord ask for?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">A landlord can ask about your income — but only to confirm you have enough to pay the rent. Under the Ontario Human Rights Code, the OHRC says income information can only be considered on its own when no other information is made available, and that <strong>it is illegal to apply a rent-to-income cut-off such as a 30% rule</strong> unless the housing is subsidized.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Neither the OHRC nor the OPC says tenants must hand over full bank statements. The OPC&apos;s guidance is that a rental application should ask only for information that is necessary and explain why it&apos;s being collected. If you&apos;re asked for more than you&apos;re comfortable sharing, ask what it&apos;s needed for and offer a pay stub, a letter of employment or a notice of assessment instead; blacking out account numbers and unrelated transactions on documents you share is a reasonable precaution.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a landlord charge an application fee or a holding deposit?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">In Ontario, the only deposits the standard lease provides for are a <strong>rent deposit</strong> (last month&apos;s rent) and a limited <strong>key deposit</strong>; Ontario&apos;s Rental Housing Offences guide explicitly lists charging a tenant, sub-tenant, or potential tenant additional fees (such as a damage deposit) as an offence under the Residential Tenancies Act, the standard lease guide says a lease can&apos;t require deposits, fees or penalties the Act doesn&apos;t permit, and the Landlord and Tenant Board&apos;s T1 instructions list <strong>fees</strong>, key money, premiums, bonuses, commissions and penalties as illegal charges you can ask the Board to order refunded (generally within 12 months of paying). So a fee just to be considered, or a non-refundable &quot;holding&quot; fee, is the kind of charge to question before you pay.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">If you paid a deposit to secure a unit and the landlord entered into a tenancy agreement but then didn&apos;t let you move in or return the money, the T1 application covers that situation too. Rules differ by province — check your province&apos;s residential tenancy office before paying anything. See our guide to <Link href="/blog/last-months-rent-deposit-ontario" className="text-blue-600 hover:underline">Ontario&apos;s rent deposit rules</Link>.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What can a landlord not use to screen applicants?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Human-rights law bars refusing an applicant, or treating them worse, on protected grounds. In Ontario, the OHRC lists: race, colour or ethnic background; religious beliefs or practices; ancestry; place of origin; citizenship (including refugee status); sex (including pregnancy and gender identity); family status; marital status; disability; sexual orientation; age (including 16- and 17-year-olds no longer living with their parents); and <strong>receipt of public assistance</strong>. You&apos;re also protected if you face discrimination because you&apos;re a friend or relative of someone with one of those characteristics.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">Every province and territory has its own human-rights law with its own list of grounds, so check your province&apos;s human rights commission if you&apos;re outside Ontario.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Can a landlord require a guarantor?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Yes, but only if the requirement is the same for every applicant. The OHRC says landlords can ask for a guarantor to sign the lease only if they have the same requirement for all tenants — not just for groups protected by the Code, such as recent immigrants or people receiving social assistance. For how guarantor and co-signer obligations work, see our <Link href="/blog/cosigner-guarantor-lease-rights-canada" className="text-blue-600 hover:underline">co-signer and guarantor guide</Link>.</p>
                </div>

                <ContextCta variant="lawyer" ctaId="blog_rental_application_what_landlords_can_ask_canada_lawyer_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">About to sign?</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your lease and get a plain-English breakdown of every clause before you commit.
                  </p>
                  <Link href="/upload" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center">
                    Check My Lease
                  </Link>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Articles</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "Renting Without a Credit History in Canada", href: "/blog/renting-without-credit-history-canada" },
                      { label: "Co-signers & Guarantors: Your Rights", href: "/blog/cosigner-guarantor-lease-rights-canada" },
                      { label: "How to Avoid Rental Scams in Canada", href: "/blog/how-to-avoid-rental-scams-canada" },
                      { label: "Lease Red Flags to Watch For", href: "/blog/lease-red-flags-to-watch-for" },
                      { label: "Can a landlord ask for my SIN?", href: "/answers/can-a-landlord-ask-for-my-sin-canada" },
                      { label: "Can a landlord run a credit check without permission?", href: "/answers/can-a-landlord-run-a-credit-check-without-permission-canada" },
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
          <ReviewedBy path="/blog/rental-application-what-landlords-can-ask-canada" />
        </main>
        <Footer />
      </div>
    </>
  );
}
