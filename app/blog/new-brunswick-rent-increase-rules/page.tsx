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
import ToolsHubCard from "@/components/ToolsHubCard";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "New Brunswick Rent Increase Rules: Notice & How to Dispute | LeasePlain",
  description: "New Brunswick caps rent increases at 3% every 12 months with six months' notice, and the cap is maintained for 2027. You have 60 days to request a review of an increase.",
  path: "/blog/new-brunswick-rent-increase-rules",
  ogDescription: "New Brunswick's 3% rent cap (maintained for 2027), six months' notice, and how to request a review within 60 days.",
  type: "article",
  publishedTime: "2026-09-11T00:00:00Z",
  modifiedTime: "2026-12-14T00:00:00Z",
  image: "/blog/new-brunswick-rent-increase-rules/opengraph-image.png",
  keywords: ["new brunswick rent increase", "how much can landlord raise rent new brunswick", "rent increase notice new brunswick", "dispute rent increase nb", "nb rent control"],
});

const faqItems = [
  {
    q: "Is there rent control in New Brunswick?",
    a: "Yes. Landlords can't increase rent by more than 3% every 12 months, and must give six months' written notice. The province has maintained the 3% cap for the 2027 calendar year.",
  },
  {
    q: "How often can rent go up in New Brunswick?",
    a: "Only once every 12 months, and not within the first 12 months of a tenancy, according to the Government of New Brunswick.",
  },
  {
    q: "Can I dispute a rent increase in New Brunswick?",
    a: "Yes. You can request a review through the Tenant and Landlord Relations Office by applying within 60 days of receiving the notice, with a copy of the notice attached. There is no fee.",
  },
  {
    q: "Can a New Brunswick landlord raise rent above 3%?",
    a: "Only with permission. Landlords must apply to serve a notice above the 3% cap, up to 9%, for justified capital expenditures for renovations of units, and must provide supporting evidence.",
  },
];

export default function NewBrunswickRentIncreaseRulesPage() {
  return (
    <>
      <ArticleSchema
        headline={"New Brunswick Rent Increase Rules: The 3% Cap, Notice and How to Dispute"}
        description={"New Brunswick landlords can't increase rent by more than 3% every 12 months and must give six months' written notice. The 3% cap is maintained for 2027. Tenants can accept, end the tenancy, or request a review within 60 days."}
        url="https://leaseplain.com/blog/new-brunswick-rent-increase-rules"
        datePublished="2026-09-11"
        dateModified="2026-12-14"
        keywords={["new brunswick rent increase", "how much can landlord raise rent new brunswick", "rent increase notice new brunswick"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Blog", href: "https://leaseplain.com/blog" },
        { name: "New Brunswick Rent Increase Rules", href: "https://leaseplain.com/blog/new-brunswick-rent-increase-rules" },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/new-brunswick-rent-increase-rules",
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
                <span>New Brunswick Rent Increase Rules</span>
              </nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  New Brunswick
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
                New Brunswick Rent Increase Rules: Notice &amp; How to Dispute
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                New Brunswick landlords can&apos;t increase rent by more than 3% every 12 months, and must give six months&apos; written notice. The province has maintained the 3% cap for the 2027 calendar year. If you get a notice, you can accept it, end your tenancy, or ask the Tenant and Landlord Relations Office for a review within 60 days.
              </p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={[
                  "The cap is <strong>3% every 12 months</strong>, and the province has maintained it for 2027.",
                  "A landlord must give <strong>six months' written notice</strong>; no increase in the first 12 months or more than once in 12 months.",
                  "A landlord may apply to go above the cap, <strong>up to 9%</strong>, for justified renovation capital expenditures.",
                  "Tenants can <strong>request a review within 60 days</strong> of the notice; there is no fee.",
                  "To leave instead, give at least <strong>one month's</strong> written notice before the increase starts (monthly or fixed term).",
                ]} />
                <ContextCta variant="rent-increase" province="NB" ctaId="blog_new_brunswick_rent_increase_rules_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="New Brunswick's Residential Tenancies Act" />
                <TableOfContents />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Is there a rent cap in New Brunswick?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Yes. According to the Government of New Brunswick, landlords are not permitted to increase rent by more than <strong>3% every 12 months</strong>. On June 24, 2026 the province announced that the 3% cap is maintained for the <strong>2027 calendar year</strong>, with the next review in May 2027. A landlord can apply for permission to serve an increase above the cap, up to <strong>9%</strong>, for justified capital expenditures on renovations of units; the Tenant and Landlord Relations Office assesses the application and decides.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">See how this compares with other provinces in our <Link href="/rent-increase-rules-canada" className="text-blue-600 hover:underline">rent increase rules by province</Link> table, including 2027 limits.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">How much notice does a New Brunswick landlord have to give?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">Under the <em>Residential Tenancies Act</em>, a landlord must give <strong>six months&apos; written notice</strong> before a rent increase takes effect. Rent can only be increased once every 12 months and not within the first 12 months of a tenancy.</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">What can you do if you get a rent increase notice?</h2>
                  <p className="text-slate-700 leading-relaxed mb-3">The Government of New Brunswick lists three options: <strong>accept</strong> the increase, <strong>end your tenancy</strong>, or <strong>request a review</strong> through the Tenant and Landlord Relations Office. To request a review, you must apply within <strong>60 days</strong> of receiving the notice, using an application for assistance with a copy of the written notice attached. There is no fee.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">If you decide to leave, give written notice with the address of the rental unit, the date the tenancy ends and your signature: at least <strong>one month</strong> before the increase starts for a fixed-term, year-to-year or month-to-month lease (for example, one month&apos;s notice on or before July 1 to end the tenancy July 31 if the increase begins August 1), or one week for a week-to-week lease.</p>
                  <p className="text-slate-700 leading-relaxed mb-3">If you suspect a notice was served because you filed a complaint against the landlord, the Tenant and Landlord Relations Office offers protection against retaliatory rent increases under the Act.</p>
                </div>

                <ContextCta variant="lease-check" province="NB" ctaId="blog_new_brunswick_rent_increase_rules_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Think your increase is unfair?</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Check a proposed increase and your options with our free calculator.
                  </p>
                  <Link href="/tools/rent-increase-calculator" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center">
                    Rent Increase Calculator
                  </Link>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Articles</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "New Brunswick Security Deposit Rules", href: "/blog/new-brunswick-security-deposit-rules" },
                      { label: "Notice to End a Tenancy in New Brunswick", href: "/blog/new-brunswick-notice-to-end-tenancy" },
                      { label: "The New Brunswick Eviction Process", href: "/blog/new-brunswick-eviction-process" },
                      { label: "New Brunswick Tenant Rights", href: "/canada/new-brunswick" },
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
          <ReviewedBy path="/blog/new-brunswick-rent-increase-rules" />
        </main>

        <Footer />
      </div>
    </>
  );
}
