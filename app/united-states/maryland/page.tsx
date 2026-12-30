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
  title: "Maryland Tenant Rights (2026): Rent Stabilization & Deposit Cap | LeasePlain",
  description: "Maryland's new one-month deposit cap, the 45-day return rule, and local rent stabilization in Montgomery County (5.2%), Prince George's County (5.7%), and Takoma Park (3%). A plain-English guide.",
  path: "/united-states/maryland",
  ogDescription: "Maryland's one-month deposit cap, 45-day return, and rent stabilization in Montgomery County, Prince George's County, and Takoma Park.",
});

const protections = [
  "Security deposits are capped at one month's rent — reduced from two months by the Renters' Rights and Stabilization Act of 2024 (HB 693), effective October 1, 2024, under Real Property § 8-203. A narrow exception up to two months can apply for a tenant who qualifies for utility assistance and pays utilities directly to the landlord.",
  "A deposit must be returned within 45 days of the tenancy ending, with interest (the greater of the 1-year Treasury yield or 1.5% per year) and an itemized statement of any deductions.",
  "A landlord who wrongfully withholds a deposit can be liable for up to three times the amount wrongfully withheld, plus attorney's fees (Real Property § 8-203).",
  "No statewide rent control, but three jurisdictions have local rent stabilization: Montgomery County (5.2% for July 2026–June 2027), Prince George's County (5.7%), and Takoma Park (3.0%).",
  "Montgomery County and Prince George's County cap increases at the lower of CPI-U plus 3% or 6%; Takoma Park ties its cap to regional CPI and runs its own program.",
  "The 2024 Renters' Rights and Stabilization Act also created a statewide Office of Tenant and Landlord Affairs and a tenant right of first refusal in some sales.",
  "Retaliation against a tenant for asserting legal rights is prohibited (Real Property § 8-208.1), and only a court can evict — self-help lockouts are illegal.",
  "Tenants can use the rent-escrow process in District Court to force repairs of serious habitability problems.",
];

const cities = [
  { name: "Montgomery County", desc: "Rent stabilization caps increases at 5.2% for July 2026–June 2027 (CPI-U + 3%, max 6%)" },
  { name: "Prince George's County", desc: "Rent stabilization caps increases at 5.7% (2.7% for age-restricted senior housing)" },
  { name: "Takoma Park", desc: "Runs its own rent stabilization program; 3.0% cap for 2026–27" },
  { name: "Baltimore", desc: "No rent control, but strong lead-paint, habitability, and deposit rules" },
];

const faqItems = [
  { q: "What is the security deposit limit in Maryland?", a: "As of October 1, 2024, Maryland caps the security deposit at one month's rent — down from two months — under the Renters' Rights and Stabilization Act of 2024 (Real Property § 8-203). A narrow exception up to two months can apply for a tenant who qualifies for utility assistance and pays utilities directly to the landlord. The deposit must be returned within 45 days with interest and an itemized statement; wrongful withholding can cost the landlord up to three times the amount plus fees." },
  { q: "Is there rent control in Maryland?", a: "There is no statewide rent cap, but three jurisdictions have local rent stabilization. For July 2026 through June 2027, Montgomery County caps most increases at 5.2%, Prince George's County at 5.7% (2.7% for age-restricted senior housing), and Takoma Park at 3.0%. Montgomery County and Prince George's County use a formula of CPI-U plus 3%, capped at 6%. Confirm the current figure and your unit's coverage with the local program." },
  { q: "Does Montgomery County rent stabilization cover my city?", a: "Not everywhere. Montgomery County's rent stabilization does not apply in the Cities of Rockville, Gaithersburg, or Takoma Park, or the Towns of Barnesville and Laytonsville — these run their own rules (Takoma Park has its own rent stabilization). Unincorporated areas like Silver Spring and Bethesda are covered. The law also generally applies only to licensed units at least 23 years old, so newer buildings may be exempt." },
  { q: "How much notice to raise rent in Maryland?", a: "It depends on the jurisdiction. Montgomery County requires at least 90 days' written notice for a rent increase; many areas require about 60 days for a month-to-month tenancy. In a rent-stabilized jurisdiction the increase also cannot exceed the local cap. Confirm the notice period that applies where you live." },
  { q: "Can my landlord evict me without cause in Maryland?", a: "Maryland does not have a statewide just-cause eviction law, so outside a rent-stabilized jurisdiction a landlord can often decline to renew a periodic tenancy with proper notice. But retaliation is prohibited, only a court can evict (no lockouts), and Montgomery County and Prince George's County add tenant protections through their rent stabilization laws." },
];

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/united-states/maryland",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
  url: "https://leaseplain.com/united-states/maryland",
};

export default function MarylandPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
        <BreadcrumbSchema items={[
          { name: "Home", href: "https://leaseplain.com" },
          { name: "United States", href: "https://leaseplain.com/united-states" },
          { name: "Maryland", href: "https://leaseplain.com/united-states/maryland" },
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
                <span>Maryland</span>
              </nav>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                Plain-English State Guide
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                Maryland Tenant Rights &amp; Lease Help
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
                Maryland tightened its renter protections in 2024: the security deposit cap dropped
                from two months to one. There is no statewide rent control, but Montgomery County,
                Prince George&apos;s County, and Takoma Park all cap annual rent increases. Here&apos;s
                what Maryland law provides.
              </p>
              <UsStateQuickLinks cities={[
                { label: "Montgomery County tenant rights", href: "/united-states/maryland/montgomery-county" },
                { label: "Prince George's County tenant rights", href: "/united-states/maryland/prince-georges-county" },
                { label: "Takoma Park tenant rights", href: "/united-states/maryland/takoma-park" },
                { label: "Silver Spring tenant rights", href: "/united-states/maryland/silver-spring" },
                { label: "Bethesda tenant rights", href: "/united-states/maryland/bethesda" },
                { label: "Rockville tenant rights", href: "/united-states/maryland/rockville" },
                { label: "Hyattsville tenant rights", href: "/united-states/maryland/hyattsville" },
                { label: "Baltimore tenant rights", href: "/united-states/maryland/baltimore" },
                { label: "Annapolis tenant rights", href: "/united-states/maryland/annapolis" },
              ]} />
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <KeyTakeaways items={[
                  "Security deposits are capped at <strong>one month's rent</strong> (down from two) since October 1, 2024, under the Renters' Rights and Stabilization Act.",
                  "Deposits return within <strong>45 days</strong> with interest; wrongful withholding can cost the landlord <strong>treble damages</strong>.",
                  "<strong>No statewide rent cap</strong>, but local rent stabilization applies in <strong>Montgomery County (5.2%)</strong>, <strong>Prince George's County (5.7%)</strong>, and <strong>Takoma Park (3.0%)</strong>.",
                  "Montgomery County's cap does <strong>not</strong> reach Rockville, Gaithersburg, or Takoma Park, which set their own rules.",
                  "Maryland has <strong>no statewide just-cause</strong> law, but retaliation is barred and only a court can evict.",
                ]} />
                <ContextCta variant="lease-check" ctaId="united_states_maryland_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction="Maryland Real Property Article, Title 8" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Maryland Tenancy Law Overview</h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Maryland residential tenancies are governed by the <em>Real Property Article,
                    Title 8</em>. The big recent change is the <strong>Renters&apos; Rights and
                    Stabilization Act of 2024</strong>, which cut the security deposit cap from two
                    months to <strong>one month</strong>, created a statewide Office of Tenant and
                    Landlord Affairs, and added a tenant right of first refusal in some sales.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    There is no statewide rent control, but <strong>Montgomery County</strong>,
                    <strong> Prince George&apos;s County</strong>, and <strong>Takoma Park</strong> each
                    cap annual rent increases. Coverage rules differ — notably, the county caps do not
                    reach every city — so always confirm with the local program.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Maryland Tenant Protections</h2>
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
                  <h2 className="text-2xl font-bold text-slate-900 mb-5">Maryland Cities &amp; Counties</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cities.map((c) => (
                      <div key={c.name} className="block bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="font-bold text-slate-900 mb-2">{c.name}</h3>
                        <p className="text-sm text-slate-600">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ContextCta variant="lease-check" ctaId="united_states_maryland_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Analyze My Lease</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your Maryland lease for a free plain-English review of its key terms and red flags.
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
                      { label: "Pennsylvania Tenant Rights", href: "/united-states/pennsylvania" },
                      { label: "New Jersey Tenant Rights", href: "/united-states/new-jersey" },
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
                  <strong>General information, not legal advice.</strong> Confirm with the Real Property Article, the local program, or a Maryland attorney.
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
