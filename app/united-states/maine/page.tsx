import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Globe, ChevronRight, Upload, CheckCircle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import ReviewedByline from "@/components/ReviewedByline";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import KeyTakeaways from "@/components/KeyTakeaways";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";
import { UsStateQuickLinks } from "@/components/UsQuickLinks";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Maine Tenant Rights (2026): Portland Rent Control & Deposits | LeasePlain",
  description: "Portland's rent control (2.2% cap for 2026), Maine's two-month deposit cap, the 45-day rent-increase notice, and the 4% late-fee cap. A plain-English guide for Maine renters.",
  path: "/united-states/maine",
  ogDescription: "Portland's rent control (2.2% for 2026), Maine's two-month deposit cap, the 45-day rent-increase notice, and the 4% late-fee cap.",
});

const protections = [
  "Portland and South Portland have local rent control; no other Maine city does. Portland's Rent Board sets the annual cap at 70% of the Greater Boston CPI — 2.2% for 2026 and 2.6% for 2027.",
  "Statewide, there is no rent cap, but a landlord must give at least 45 days' written notice before raising rent or ending an at-will tenancy (14 M.R.S. § 6015).",
  "Security deposits are capped at two months' rent (14 M.R.S. § 6032); pet deposits count toward that limit.",
  "A deposit must be returned within 30 days under a written lease (21 days for a tenancy at will); a landlord who wrongfully withholds it can owe twice the amount plus attorney's fees.",
  "Late fees are capped at 4% of the monthly rent and can only be charged after a 15-day grace period, and must be disclosed in writing (14 M.R.S. § 6028).",
  "Maine has an implied warranty of habitability; tenants can report code violations and, in some cases, repair-and-deduct or withhold rent.",
  "A nonpayment eviction requires a 7-day notice; only a court can evict, and self-help lockouts are illegal.",
  "A landlord cannot retaliate against a tenant for asserting legal rights, including complaining to a code-enforcement office.",
];

const cities = [
  { name: "Portland", desc: "Voter-enacted rent control — 2.2% cap for 2026 — with a Rent Board and just cause" },
  { name: "South Portland", desc: "Has its own local rent control ordinance" },
  { name: "Lewiston", desc: "Statewide protections in Maine's second-largest city" },
  { name: "Bangor", desc: "Statewide protections in the Penobscot Valley" },
];

const faqItems = [
  { q: "Is there rent control in Maine?", a: "Only in Portland and South Portland. Portland voters enacted rent control, and its Rent Board sets the annual allowable increase at 70% of the change in the Greater Boston CPI — 2.2% for 2026 and 2.6% for 2027. Rent can be raised only once every 12 months, a single increase can't exceed 10% (even with banked increases), and just-cause eviction applies. South Portland has its own ordinance. No other Maine city has rent control, and there's no statewide cap." },
  { q: "How much notice to raise rent in Maine?", a: "Statewide, a landlord must give at least 45 days' written notice before raising rent or ending an at-will tenancy (14 M.R.S. § 6015). In Portland, the rent-control ordinance requires longer advance notice and limits the amount of the increase — confirm the current notice period with the city's Rent Board." },
  { q: "What is the security deposit limit in Maine?", a: "Maine caps the security deposit at two months' rent (14 M.R.S. § 6032), and pet deposits count toward that limit. The deposit must be returned within 30 days under a written lease (21 days for a tenancy at will). A landlord who wrongfully withholds it can owe twice the amount plus attorney's fees." },
  { q: "How much can a landlord charge for a late fee in Maine?", a: "Late fees are capped at 4% of the monthly rent and can only be charged after a 15-day grace period, and the fee must be disclosed in writing (14 M.R.S. § 6028). A higher fee, or one charged before the grace period ends, is not allowed." },
  { q: "How much is Portland's rent increase cap for 2026?", a: "Portland's Rent Board set the allowable increase at 2.2% for calendar year 2026 (and 2.6% for 2027), based on 70% of the change in the Greater Boston CPI. A landlord cannot raise covered rent more than once in 12 months, and no single increase can exceed 10%. Some units are exempt, and a landlord can petition the Rent Board for a fair-return increase, so confirm your unit's status with the city." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/maine",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/maine",
};

export default function MainePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Maine", href: "https://leaseplain.com/united-states/maine" },
        ]} />
        <Navbar />
        <main id="main-content">
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
                <Link href="/" className="hover:underline">Home</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <Link href="/united-states" className="hover:underline">United States</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>Maine</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Maine Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Portland and South Portland are the only Maine cities with rent control — Portland&apos;s
                cap is 2.2% for 2026. Statewide, Maine caps deposits at two months, caps late fees at
                4%, and requires 45 days&apos; notice to raise rent. Here&apos;s what Maine law provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Portland tenant rights", href: "/united-states/maine/portland" },
                { label: "South Portland tenant rights", href: "/united-states/maine/south-portland" },
                { label: "Lewiston tenant rights", href: "/united-states/maine/lewiston" },
                { label: "Bangor tenant rights", href: "/united-states/maine/bangor" },
                { label: "Auburn tenant rights", href: "/united-states/maine/auburn" },
                { label: "Biddeford tenant rights", href: "/united-states/maine/biddeford" },
                { label: "Augusta tenant rights", href: "/united-states/maine/augusta" },
                { label: "Sanford tenant rights", href: "/united-states/maine/sanford" },
                { label: "Brunswick tenant rights", href: "/united-states/maine/brunswick" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "<strong>Portland</strong> and <strong>South Portland</strong> have rent control; Portland's cap is <strong>2.2% for 2026</strong> (2.6% for 2027).",
                  "Statewide there's no cap, but a landlord must give <strong>45 days'</strong> written notice to raise rent (14 M.R.S. § 6015).",
                  "Security deposits are capped at <strong>two months' rent</strong>, returned within <strong>30 days</strong> (21 for at-will).",
                  "Late fees are capped at <strong>4%</strong> of the monthly rent, after a <strong>15-day</strong> grace period.",
                  "Wrongful withholding of a deposit can cost the landlord <strong>double</strong> plus attorney's fees.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_maine_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Maine Revised Statutes, Title 14, Chapter 710" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Maine Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Maine residential tenancies are governed by <em>Title 14 of the Maine Revised
                    Statutes</em>. Maine caps security deposits at <strong>two months&apos; rent</strong>,
                    caps late fees at <strong>4%</strong> of the monthly rent after a 15-day grace
                    period, and requires at least <strong>45 days&apos;</strong> written notice to raise
                    rent or end an at-will tenancy.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    There is no statewide rent control, but <strong>Portland</strong> and
                    <strong> South Portland</strong> have local ordinances. Portland&apos;s Rent Board
                    sets the annual cap at 70% of the Greater Boston CPI — <strong>2.2% for 2026</strong>
                    — and adds just-cause eviction and a once-a-year limit on increases.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Maine Tenant Protections</h2>
                  <ul className="flex flex-col gap-3">
                    {protections.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">Maine Cities</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_maine_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your Maine lease for a free plain-English review of its key terms and red flags.
                  </p>
                  <Link href="/upload" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center">
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    Analyze My Lease
                  </Link>
                  <p className="text-xs text-blue-200 mt-3 text-center">Not legal advice</p>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Pages</h3>
                  <ul className="flex flex-col gap-2">
                    {[
                      { label: "Rent Control by State", href: "/united-states/rent-control-by-state" },
                      { label: "Security Deposit Limits by State", href: "/united-states/security-deposit-limits-by-state" },
                      { label: "Eviction Notice Periods by State", href: "/united-states/eviction-notice-periods-by-state" },
                      { label: "United States Overview", href: "/united-states" },
                      { label: "Minnesota Tenant Rights", href: "/united-states/minnesota" },
                      { label: "Connecticut Tenant Rights", href: "/united-states/connecticut" },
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
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800">
                  <strong>General information, not legal advice.</strong> Confirm with Maine Title 14, the Portland Rent Board, or a Maine attorney.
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
