import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EmailCapture from "@/components/EmailCapture";
import { buildMetadata } from "@/lib/seo";
import HeroClauseScanner from "@/components/HeroClauseScanner";
import Reveal from "@/components/Reveal";
import {
  FileText, ShieldCheck, Zap, AlertTriangle, DollarSign,
  Lightbulb, ChevronRight, Star, CheckCircle, Lock, MapPin,
  Clock, Eye, Users, TrendingUp, XCircle, HelpCircle,
  Scale, Check,
} from "lucide-react";

export const dynamic = "force-static";

const homeMetadata = buildMetadata({
  title: "Free AI Lease Review & Tenant Rights Guide | LeasePlain",
  description:
    "Upload your lease for a free AI plain-English breakdown of hidden fees, red flags, and tenant rights across every Canadian province and major U.S. states.",
  path: "/",
  keywords: [
    "lease risk score", "hidden lease fees", "illegal lease clause Canada", "tenant protection tool",
    "is my lease legal", "landlord red flags", "tenant rights Ontario", "rental agreement review Canada",
    "tenant rights by state", "US lease review", "security deposit limits by state",
  ],
});

export const metadata: Metadata = {
  ...homeMetadata,
  twitter: {
    ...homeMetadata.twitter,
    description: "Upload your lease for a free AI plain-English breakdown of hidden fees, red flags, and tenant rights across Canada and major U.S. states.",
  },
};

const faqs = [
  {
    q: "What is LeasePlain?",
    a: "LeasePlain is a free AI lease analysis tool and plain-English tenant-rights resource for residential renters across Canada and the United States. Upload or paste a lease to get a structured breakdown of financial terms, red-flag clauses, unclear terms, and questions to ask your landlord. LeasePlain provides general information, not legal advice.",
  },
  {
    q: "What is a lease agreement?",
    a: "A lease agreement is a legally binding contract between a landlord and tenant that outlines the terms of renting a property. It covers rent, duration, rules, and both parties' rights and responsibilities.",
  },
  {
    q: "What should I look for before signing a lease?",
    a: "Look for the rent amount and due date, security deposit terms, lease duration, early termination penalties, maintenance responsibilities, pet policies, and any clauses about rent increases. Red flags include vague language, one-sided penalties, and missing move-in inspection requirements.",
  },
  {
    q: "How does LeasePlain analyze my lease?",
    a: "LeasePlain uses AI to read every clause in your lease and produce a plain-English breakdown. It identifies key financial terms, red flags, unclear clauses, and gives you specific questions to ask your landlord before signing.",
  },
  {
    q: "Is my lease document private?",
    a: "Your lease is sent securely to our servers and to our AI provider, Cloudflare Workers AI, to generate your report. Your lease text and the report are saved in our database, and an uploaded PDF may be kept in our file storage. We don't sell your lease. See our privacy policy for details.",
  },
  {
    q: "Can LeasePlain replace a lawyer?",
    a: "No. LeasePlain is an informational tool, not legal advice. It helps you understand your lease faster and identify areas worth discussing with a legal professional, but it does not constitute legal counsel.",
  },
  {
    q: "What types of leases can I analyze?",
    a: "LeasePlain works with standard residential lease agreements including fixed-term leases, month-to-month agreements, and sublease agreements. It currently supports PDF uploads and plain-text paste.",
  },
  {
    q: "How long does it take to get my analysis?",
    a: "Most leases are fully analyzed in 30–60 seconds. Longer documents may take slightly more time, but you will typically have your report in under a minute.",
  },
  {
    q: "What is a security deposit clause?",
    a: "A security deposit clause outlines how much you must pay upfront, the conditions under which it can be withheld, and the timeframe for its return. Deposit rules vary sharply by province. Ontario and Quebec don't allow a damage or security deposit at all — Ontario permits only a last month's rent (LMR) deposit, applied to your final month. Other provinces cap deposits at half to one month's rent, with return deadlines from 7 to 15 days after move-out.",
  },
  {
    q: "What is an early termination clause?",
    a: "An early termination clause specifies the penalties and notice requirements if you need to end your lease before the agreed end date. Some leases require you to pay 2–3 months of rent as a penalty, which LeasePlain will flag clearly.",
  },
  {
    q: "What is a rent increase clause?",
    a: "A rent increase clause defines when and by how much your landlord can raise your rent. In Ontario, rent increases are governed by the Rent Increase Guideline, and LeasePlain will highlight any clauses that appear to exceed legal limits.",
  },
  {
    q: "What are common red flags in a lease?",
    a: "Common red flags include: excessive security deposits, no move-in inspection clause, vague maintenance responsibilities, unreasonable early termination penalties, clauses allowing landlord entry without notice, and terms that waive your statutory rights as a tenant.",
  },
  {
    q: "What does 'joint and several liability' mean in a lease?",
    a: "Joint and several liability means that if you are co-signing a lease with others, each tenant is individually responsible for the entire rent — not just their share. If a roommate stops paying, the landlord can pursue you for the full amount.",
  },
  {
    q: "Can a landlord change the terms of my lease?",
    a: "Generally no — once a lease is signed, the terms are fixed for its duration. However, landlords can propose changes at renewal. Always review any addendums or renewal agreements carefully before signing.",
  },
  {
    q: "What is a subletting clause?",
    a: "A subletting clause defines whether you can rent your unit to someone else during your lease. In Ontario, tenants generally have the right to sublet with the landlord's consent, and a landlord cannot unreasonably withhold that consent.",
  },
  {
    q: "What is a lease renewal clause?",
    a: "A lease renewal clause specifies the process and terms for continuing your tenancy after the original lease expires. Pay attention to whether it automatically converts to month-to-month or requires a signed renewal.",
  },
  {
    q: "What are tenant rights in Ontario?",
    a: "In Ontario, tenant rights are protected under the Residential Tenancies Act. Key rights include: rent increase limits, right to a written lease, protection from illegal eviction, and the right to a safe and habitable unit. LeasePlain can flag clauses in your lease that may conflict with these rights.",
  },
  {
    q: "What is a 'last month's rent' deposit?",
    a: "In Ontario, landlords are permitted to collect a last month's rent deposit equal to one month's rent. This is held and applied to your final month — it is not a damage deposit and cannot be used for repairs.",
  },
  {
    q: "What happens if a clause in my lease violates tenant law?",
    a: "Illegal clauses are generally unenforceable, even if you signed the lease. For example, a clause waiving your right to repairs is void in Ontario. LeasePlain will flag potentially illegal clauses, but you should consult a tenant rights organization to confirm.",
  },
  {
    q: "Should I negotiate my lease?",
    a: "Yes. Many lease terms are negotiable, especially in a renter's market. LeasePlain provides specific negotiation suggestions based on your lease, including talking points around deposits, early termination penalties, and maintenance responsibilities.",
  },
  {
    q: "What is a standard lease in Ontario?",
    a: "Ontario requires most landlords to use the government's Standard Lease form. If your landlord uses a non-standard agreement, some clauses may be unenforceable. LeasePlain helps you identify terms that deviate from the Ontario Standard Lease.",
  },
  {
    q: "What formats does LeasePlain support?",
    a: "LeasePlain supports PDF uploads and direct text paste. Most leases shared digitally by landlords are compatible. Scanned image-only PDFs may have reduced accuracy.",
  },
  {
    q: "How much does LeasePlain cost?",
    a: "LeasePlain is completely free. You can analyze your lease, use every tool, generate letters, and read every guide at no cost — no account required and no paywall.",
  },
];

const redFlags = [
  { icon: XCircle, flag: "No move-in inspection clause", why: "Leaves you liable for pre-existing damage you didn't cause." },
  { icon: XCircle, flag: "Excessive early termination penalty", why: "Some leases charge 3+ months rent to break early — LeasePlain surfaces the exact amount." },
  { icon: XCircle, flag: "Vague maintenance responsibilities", why: "Unclear wording can make you responsible for repairs your landlord should legally cover." },
  { icon: XCircle, flag: "No notice required for landlord entry", why: "In Ontario, landlords must give 24 hours written notice before entering. Any clause waiving this is illegal." },
  { icon: XCircle, flag: "Automatic rent increases above guideline", why: "Ontario caps annual rent increases. Any clause promising higher increases may be unenforceable." },
  { icon: XCircle, flag: "Clause waiving tenant rights", why: "Tenants cannot legally sign away rights protected under the Residential Tenancies Act — but many leases try anyway." },
];

const analyzeFeatures = [
  { icon: DollarSign, title: "Rent & Financial Terms", bullets: ["Base rent and due date", "Late payment penalties", "Utility responsibilities", "Parking and storage fees", "Security and last-month's deposit"] },
  { icon: AlertTriangle, title: "Red Flags & Risks", bullets: ["Illegal or unenforceable clauses", "One-sided penalty structures", "Entry-without-notice provisions", "Clauses waiving your rights", "Unusual restrictions on guests or subletting"] },
  { icon: FileText, title: "Key Dates & Durations", bullets: ["Lease start and end date", "Notice period to vacate", "Renewal terms and conditions", "Move-in inspection deadlines", "Rent increase schedule"] },
  { icon: HelpCircle, title: "Unclear & Missing Terms", bullets: ["Vague maintenance language", "Undefined shared costs", "Missing pet policy details", "Ambiguous repair timelines", "Gaps in dispute resolution process"] },
  { icon: Lightbulb, title: "Negotiation Opportunities", bullets: ["Deposit reduction talking points", "Early termination flexibility", "Repair and maintenance commitments", "Lease break conditions", "Subletting permission language"] },
  { icon: ShieldCheck, title: "Legal Compliance Check", bullets: ["Ontario Standard Lease alignment", "Rent Increase Guideline compliance", "Entry notice requirements", "Deposit limits under provincial law", "Repair obligation standards"] },
];

const riskCategories = [
  { icon: TrendingUp, title: "Lease Risk Score", desc: "Every lease gets an overall risk score from 0–100, so you know at a glance whether you're looking at a clean lease or one stacked against you." },
  { icon: DollarSign, title: "Hidden Fees", desc: "We surface fees buried in dense clauses — admin charges, non-refundable deposits, key replacement costs — before they catch you off guard." },
  { icon: AlertTriangle, title: "Unusual Clauses", desc: "Terms that fall outside what's typical for your province or state get flagged immediately, with plain-English context on why they're unusual." },
  { icon: ShieldCheck, title: "Potential Legal Issues", desc: "Clauses that may conflict with your province's or state's tenancy laws are flagged so you can raise them before signing, not after." },
];

const provinceProtections = [
  { province: "Ontario", href: "/lease-review/ontario", note: "Residential Tenancies Act — rent increase guideline, LTB process, N4/N12/N13 notices." },
  { province: "British Columbia", href: "/lease-review/vancouver", note: "Residential Tenancy Act — RTB dispute resolution, annual rent cap, Four Month Notice rules." },
  { province: "Alberta", href: "/lease-review/alberta", note: "Residential Tenancies Act — RTDRS process, no rent cap, security deposit interest rules." },
  { province: "Quebec", href: "/lease-review/quebec", note: "Civil Code & TAL — rent increase grid, right to maintain occupancy, lease assignment rights." },
];

const comparisonRows = [
  { feature: "Province-specific tenancy law", leaseplain: true, generic: false },
  { feature: "Lease risk scoring", leaseplain: true, generic: false },
  { feature: "Illegal clause detection", leaseplain: true, generic: false },
  { feature: "Negotiation suggestions tailored to your lease", leaseplain: true, generic: false },
  { feature: "Built for tenant protection, not general Q&A", leaseplain: true, generic: false },
  { feature: "General explanation of lease language", leaseplain: true, generic: true },
];

const howToSteps = [
  { step: "1", title: "Upload Your Lease", desc: "Drop in your PDF or paste your lease text. Supports standard Canadian and U.S. residential lease formats." },
  { step: "2", title: "AI Reads Every Clause", desc: "Our AI analyzes every paragraph, identifies key terms, flags risks, and structures a full plain-English report." },
  { step: "3", title: "Review & Sign with Confidence", desc: "See exactly what you're agreeing to — red flags, costs, and negotiation tips — before you put pen to paper." },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Read a Lease Agreement",
  description: "A step-by-step guide to understanding your residential lease before signing.",
  step: [
    { "@type": "HowToStep", name: "Read the entire lease", text: "Never sign a lease you haven't read in full. Set aside at least 30 minutes to review every page." },
    { "@type": "HowToStep", name: "Identify all financial obligations", text: "Note rent amount, due date, late fees, deposits, utilities, and any additional charges." },
    { "@type": "HowToStep", name: "Check the lease duration and renewal terms", text: "Understand when the lease ends and what happens if you want to stay or leave." },
    { "@type": "HowToStep", name: "Look for red flag clauses", text: "Flag any clause that seems one-sided, vague, or that waives a right you're entitled to by law." },
    { "@type": "HowToStep", name: "Use LeasePlain to analyze your lease", text: "Upload your lease to LeasePlain for an instant AI-powered plain-English breakdown of every clause." },
    { "@type": "HowToStep", name: "Negotiate before signing", text: "Use the negotiation suggestions from your LeasePlain report to discuss improvements with your landlord." },
  ],
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "LeasePlain",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: "AI-powered lease analysis tool that explains residential lease agreements in plain English.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CAD" },
  image: "https://leaseplain.com/opengraph-image.png",
  isAccessibleForFree: true,
  url: "https://leaseplain.com",
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema).replace(/</g, "\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema).replace(/</g, "\u003c") }} />

      <div className="flex flex-col min-h-full">
        <Navbar />
        <main id="main-content" className="flex-1">

        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden text-brand-fg" style={{ background: "linear-gradient(155deg, var(--brand), var(--brand-hover))" }}>
          {/* soft decorative glow */}
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-30 blur-3xl" style={{ background: "radial-gradient(circle, var(--accent), transparent 70%)" }} />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-2 gap-12 lg:gap-10 items-center">
            {/* Left: copy */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 text-accent text-xs font-semibold px-3.5 py-1.5 rounded-full mb-6 border border-white/15">
                <Zap className="w-3.5 h-3.5" />
                Lease risk analysis — results in under a minute
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] text-balance">
                Understand Your Lease{" "}
                <span className="text-accent">Before You Sign It</span>
              </h1>

              <p className="mt-6 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed text-pretty" style={{ color: "color-mix(in srgb, var(--brand-fg) 82%, transparent)" }}>
                Upload your lease and get a plain-English breakdown of hidden fees, red-flag clauses, and the rights your province or state gives you — in minutes.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Link
                  href="/upload"
                  className="inline-flex items-center justify-center gap-2 bg-accent text-accent-fg font-semibold px-7 py-3.5 rounded-xl hover:opacity-90 transition-opacity shadow-lg text-base"
                >
                  Check My Lease for Hidden Risks <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/example-report"
                  className="inline-flex items-center justify-center gap-2 font-semibold px-7 py-3.5 rounded-xl border border-white/25 text-brand-fg hover:bg-white/10 transition-colors text-base"
                >
                  See a Sample Report
                </Link>
              </div>

              <p className="mt-4 text-sm" style={{ color: "color-mix(in srgb, var(--brand-fg) 75%, transparent)" }}>
                New to LeasePlain?{" "}
                <Link href="/lease-analyzer" className="font-semibold underline underline-offset-2 hover:text-accent transition-colors">
                  How the AI review works
                </Link>
              </p>

              <div className="mt-8 flex flex-wrap gap-3 sm:gap-6 items-center justify-center lg:justify-start text-xs" style={{ color: "color-mix(in srgb, var(--brand-fg) 68%, transparent)" }}>
                <span className="flex items-center gap-1.5"><Lock className="w-3.5 h-3.5" /> Encrypted upload &amp; not sold</span>
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Built for renters in Canada &amp; the U.S.</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5" /> No legal knowledge required</span>
              </div>
            </div>

            {/* Right: live scanner */}
            <div className="w-full max-w-md mx-auto lg:mx-0 lg:justify-self-end">
              <HeroClauseScanner />
            </div>
          </div>
        </section>

        {/* ── SOCIAL PROOF STRIP ───────────────────────────────────────────── */}
        <section className="py-5 px-4 bg-surface-2 border-b border-line">
          <div className="max-w-4xl mx-auto flex flex-wrap justify-center items-center gap-x-0 gap-y-3 divide-x divide-line">
            {[
              { icon: MapPin, stat: "Canada + U.S.", label: "provinces and states covered" },
              { icon: Lock, stat: "Private", label: "your lease is never sold" },
              { icon: Clock, stat: "Under 30s", label: "to a full risk breakdown" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 px-6 first:pl-0 last:pr-0">
                <item.icon className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                <span className="text-ink text-xs font-semibold">{item.stat}</span>
                <span className="text-muted text-xs">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── TRUST STRIP ──────────────────────────────────────────────────── */}
        <section className="py-8 px-4 bg-white border-y border-line">
          <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-x-10 gap-y-4">
            {[
              { icon: ShieldCheck, label: "Encrypted upload — your lease is never sold" },
              { icon: Clock, label: "Analysis in 30–60 seconds" },
              { icon: Eye, label: "Plain English, zero legal jargon" },
              { icon: MapPin, label: "Checked against province- and state-specific rules" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-muted text-sm">
                <item.icon className="w-4 h-4 text-brand shrink-0" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── WHAT IS LEASEPLAIN (AEO definition block) ───────────────────── */}
        <section className="py-10 px-4 bg-surface-2 border-b border-line" aria-labelledby="what-is-leaseplain">
          <div className="max-w-4xl mx-auto rounded-2xl bg-white border border-line p-6 sm:p-8 shadow-sm">
            <h2 id="what-is-leaseplain" className="text-xl sm:text-2xl font-bold text-ink mb-3">
              What is LeasePlain?
            </h2>
            <p className="text-slate-700 leading-relaxed text-base speakable-summary">
              <strong>LeasePlain</strong> is a free AI-powered lease review tool and plain-English tenant-rights
              library built for residential renters across every Canadian province and major U.S. states.
              Renters can upload a PDF or paste lease text to receive a structured breakdown of rent and
              deposit obligations, red-flag clauses, unclear terms, and questions to ask before signing,
              alongside jurisdiction-specific calculators and letter templates. LeasePlain provides general
              educational information and is not a law firm or legal advice.
            </p>
          </div>
        </section>

        {/* ── WHAT WE CATCH (zig-zag) ──────────────────────────────────────── */}
        <section className="py-20 px-4 bg-white" id="risk-detection">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <div className="text-center mb-14">
                <h2 className="text-3xl font-bold text-ink mb-3">Built to Catch What You&apos;d Miss</h2>
                <p className="text-muted max-w-xl mx-auto">
                  LeasePlain doesn&apos;t just summarize your lease — it actively looks for the things that cost renters money and rights.
                </p>
              </div>
            </Reveal>

            <div className="flex flex-col gap-16">
              {/* Row 1 — Red flags */}
              <Reveal>
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 mb-3">
                      <AlertTriangle className="w-4 h-4" aria-hidden="true" /> Red flags &amp; risks
                    </div>
                    <h3 className="text-2xl font-bold text-ink mb-3">Spot the clauses stacked against you</h3>
                    <p className="text-muted leading-relaxed mb-5">
                      Illegal entry terms, one-sided penalties, and clauses that quietly waive your rights — flagged with plain-English context on why each one matters.
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                      {analyzeFeatures[1].bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-muted">
                          <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" aria-hidden="true" />{b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-line bg-surface-2 p-5 shadow-sm">
                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center gap-2.5 bg-white border-l-4 border-red-400 rounded-r-lg px-3.5 py-2.5">
                        <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" /><span className="text-sm text-ink font-medium">Entry without notice</span><span className="ml-auto text-[10px] font-semibold bg-red-100 text-red-700 px-2 py-0.5 rounded-full">High</span>
                      </div>
                      <div className="flex items-center gap-2.5 bg-white border-l-4 border-red-400 rounded-r-lg px-3.5 py-2.5">
                        <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" /><span className="text-sm text-ink font-medium">3 months&apos; rent to break early</span><span className="ml-auto text-[10px] font-semibold bg-red-100 text-red-700 px-2 py-0.5 rounded-full">High</span>
                      </div>
                      <div className="flex items-center gap-2.5 bg-white border-l-4 border-amber-400 rounded-r-lg px-3.5 py-2.5">
                        <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" /><span className="text-sm text-ink font-medium">Vague &ldquo;general upkeep&rdquo;</span><span className="ml-auto text-[10px] font-semibold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Medium</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Row 2 — Money (visual first on desktop) */}
              <Reveal>
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                  <div className="lg:order-last">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent mb-3">
                      <DollarSign className="w-4 h-4" aria-hidden="true" /> Rent &amp; financial terms
                    </div>
                    <h3 className="text-2xl font-bold text-ink mb-3">Every dollar, surfaced before you sign</h3>
                    <p className="text-muted leading-relaxed mb-5">
                      Base rent, deposits, late fees, utilities, and the charges buried in dense clauses — pulled out and totalled so there are no surprises on move-in day.
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                      {analyzeFeatures[0].bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-muted">
                          <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" aria-hidden="true" />{b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-line bg-surface-2 p-5 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-subtle mb-3">Upfront cost breakdown</p>
                    <dl className="flex flex-col gap-2 text-sm" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {[["First month&apos;s rent", "$2,200"], ["Last month&apos;s rent (LMR)", "$2,200"], ["Key deposit", "$100"], ["Parking", "$150/mo"]].map(([k, v]) => (
                        <div key={k} className="flex items-center justify-between border-b border-line pb-1.5 last:border-0">
                          <dt className="text-muted" dangerouslySetInnerHTML={{ __html: k }} /><dd className="font-semibold text-ink">{v}</dd>
                        </div>
                      ))}
                      <div className="flex items-center justify-between pt-1">
                        <dt className="font-bold text-ink">Due at signing</dt><dd className="font-bold text-accent">$4,500</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </Reveal>

              {/* Row 3 — Legal */}
              <Reveal>
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 mb-3">
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" /> Legal compliance check
                    </div>
                    <h3 className="text-2xl font-bold text-ink mb-3">Checked against your province or state law</h3>
                    <p className="text-muted leading-relaxed mb-5">
                      Your lease is measured against the tenancy rules that actually apply where you live — in any Canadian province or major U.S. state — deposit limits, rent-control caps, entry notice, and repair standards.
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                      {analyzeFeatures[5].bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-muted">
                          <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" aria-hidden="true" />{b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-line bg-surface-2 p-5 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-subtle mb-3">Ontario · compliance</p>
                    <div className="flex flex-col gap-2.5 text-sm">
                      <div className="flex items-center gap-2.5"><CheckCircle className="w-4 h-4 text-green-500 shrink-0" /><span className="text-muted">Deposit within legal limit (LMR only)</span></div>
                      <div className="flex items-center gap-2.5"><CheckCircle className="w-4 h-4 text-green-500 shrink-0" /><span className="text-muted">24-hour entry notice present</span></div>
                      <div className="flex items-center gap-2.5"><XCircle className="w-4 h-4 text-red-500 shrink-0" /><span className="text-ink font-medium">Rent-increase clause exceeds guideline</span></div>
                      <div className="flex items-center gap-2.5"><CheckCircle className="w-4 h-4 text-green-500 shrink-0" /><span className="text-muted">Repair obligations meet RTA standard</span></div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
        <section className="py-20 px-4 bg-white" id="how-it-works">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-ink text-center mb-3">How It Works</h2>
            <p className="text-muted text-center mb-14 max-w-xl mx-auto">
              Three steps between you and a lease you actually understand. Ready in under a minute.
            </p>
            <Reveal>
              <div className="relative grid md:grid-cols-3 gap-10">
                {/* connecting line (desktop) */}
                <div aria-hidden="true" className="hidden md:block absolute top-7 left-[16.6%] right-[16.6%] h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
                {howToSteps.map((item) => (
                  <div key={item.step} className="relative flex flex-col items-center text-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-brand text-brand-fg font-bold text-xl flex items-center justify-center shadow-md ring-4 ring-white">
                      {item.step}
                    </div>
                    <h3 className="font-semibold text-ink text-lg">{item.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <div className="mt-12 flex justify-center">
              <Link href="/upload" className="inline-flex items-center gap-2 bg-brand text-brand-fg font-semibold px-7 py-3.5 rounded-xl hover:bg-brand-hover transition-colors shadow-sm">
                Analyze My Lease <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── WHAT WE ANALYZE ──────────────────────────────────────────────── */}
        <section className="py-20 px-4 bg-surface-2" id="features">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-ink mb-3">What&apos;s in Your Report</h2>
                <p className="text-muted max-w-xl mx-auto">
                  A structured, plain-English breakdown of every section of your residential lease — not just a summary.
                </p>
              </div>
            </Reveal>

            {/* Scoring highlight row (from riskCategories) */}
            <Reveal>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line rounded-2xl overflow-hidden border border-line mb-8">
                {riskCategories.map((r) => (
                  <div key={r.title} className="bg-white p-5">
                    <r.icon className="w-5 h-5 text-accent mb-2.5" aria-hidden="true" />
                    <h3 className="font-semibold text-ink text-sm mb-1">{r.title}</h3>
                    <p className="text-muted text-xs leading-relaxed">{r.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Report anatomy — three checklists in one panel */}
            <Reveal>
              <div className="bg-white rounded-2xl border border-line shadow-sm grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line">
                {[analyzeFeatures[2], analyzeFeatures[3], analyzeFeatures[4]].map((f) => (
                  <div key={f.title} className="p-6">
                    <div className="flex items-center gap-2.5 mb-4">
                      <span className="w-9 h-9 rounded-xl bg-brand-soft flex items-center justify-center shrink-0">
                        <f.icon className="w-4.5 h-4.5 text-brand" aria-hidden="true" />
                      </span>
                      <h3 className="font-semibold text-ink text-sm">{f.title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {f.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-muted text-sm">
                          <Check className="w-3.5 h-3.5 text-accent mt-0.5 shrink-0" aria-hidden="true" />{b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── PROVINCE-SPECIFIC PROTECTION ─────────────────────────────────── */}
        <section className="py-20 px-4 bg-white" id="provinces">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-ink text-center mb-3">Province &amp; State-Specific Protection</h2>
            <p className="text-muted text-center mb-12 max-w-2xl mx-auto">
              Tenancy law varies significantly from one province — or U.S. state — to the next. LeasePlain checks your lease against the rules that actually apply where you rent.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {provinceProtections.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="bg-white rounded-2xl p-6 border border-line shadow-sm hover:shadow-md hover:border-indigo-200 transition-all"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-brand" />
                    <h3 className="font-semibold text-ink text-sm">{p.province}</h3>
                  </div>
                  <p className="text-muted text-xs leading-relaxed">{p.note}</p>
                </Link>
              ))}
            </div>
            <p className="text-center mt-8 text-muted text-sm flex flex-wrap justify-center gap-x-6 gap-y-2">
              <Link href="/canada" className="text-brand font-semibold hover:underline">
                All 10 Canadian provinces →
              </Link>
              <Link href="/united-states" className="text-brand font-semibold hover:underline">
                Tenant rights by U.S. state →
              </Link>
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="flex items-center gap-1.5 font-semibold text-ink mr-1">
                <MapPin className="w-4 h-4 text-brand" aria-hidden="true" />
                U.S. renters:
              </span>
              {[
                { href: "/united-states", label: "All 8 states" },
                { href: "/united-states/california", label: "California" },
                { href: "/united-states/new-york", label: "New York" },
                { href: "/united-states/florida", label: "Florida" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="px-3 py-1.5 rounded-full border border-line bg-white text-muted hover:border-indigo-200 hover:text-brand hover:bg-brand-soft transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHY LEASEPLAIN VS CHATGPT ────────────────────────────────────── */}
        <section className="py-20 px-4 bg-surface-2" id="comparison">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-ink text-center mb-3">Why Not Just Use ChatGPT?</h2>
            <p className="text-muted text-center mb-10 max-w-xl mx-auto">
              Generic AI can explain language. LeasePlain is built specifically to protect tenants.
            </p>
            <div className="bg-white rounded-2xl border border-line shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <caption className="sr-only">Comparison of LeasePlain and generic AI chatbots for lease review</caption>
                <thead>
                  <tr className="border-b border-line bg-surface-2">
                    <th scope="col" className="text-left px-6 py-3 font-semibold text-muted">Feature</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-brand text-center">LeasePlain</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-muted text-center">Generic AI</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.feature} className="border-b border-slate-50 last:border-0">
                      <td className="px-6 py-3.5 text-muted">{row.feature}</td>
                      <td className="px-4 py-3.5 text-center">
                        {row.leaseplain ? <CheckCircle className="w-4 h-4 text-green-500 mx-auto" /> : <XCircle className="w-4 h-4 text-subtle mx-auto" />}
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        {row.generic ? <CheckCircle className="w-4 h-4 text-green-500 mx-auto" /> : <XCircle className="w-4 h-4 text-subtle mx-auto" />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── RED FLAGS ────────────────────────────────────────────────────── */}
        <section className="py-20 px-4 bg-white" id="red-flags">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-ink mb-3">Common Lease Red Flags</h2>
              <p className="text-muted max-w-xl mx-auto">
                These clauses show up in many Canadian leases. Most renters sign without noticing them.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {redFlags.map((r) => (
                <div key={r.flag} className="flex gap-4 p-5 bg-red-50 border border-red-100 rounded-xl">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-ink text-sm">{r.flag}</p>
                    <p className="text-muted text-xs mt-1 leading-relaxed">{r.why}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center mt-8 text-muted text-sm">
              LeasePlain flags all of these automatically.{" "}
              <Link href="/upload" className="text-brand font-semibold hover:underline">
                Analyze your lease now →
              </Link>
            </p>
          </div>
        </section>

        {/* ── MID-PAGE CTA ─────────────────────────────────────────────────── */}
        <section className="py-14 px-4 bg-indigo-600">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-indigo-200 text-sm mb-2">Results in under a minute</p>
            <h2 className="text-2xl font-bold text-white mb-4">
              Don&apos;t sign until you understand every line.
            </h2>
            <Link href="/upload" className="inline-flex items-center gap-2 bg-white text-indigo-700 font-semibold px-7 py-3 rounded-xl hover:bg-brand-soft transition-colors shadow-sm">
              Check My Lease for Hidden Risks <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* ── INTERACTIVE DEMO ─────────────────────────────────────────────── */}
        <section className="py-20 px-4 bg-surface-2" id="example">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-ink text-center mb-3">See It Work on a Real Clause</h2>
            <p className="text-muted text-center mb-10 max-w-xl mx-auto">
              Original clause in, plain-English risk breakdown out. Here&apos;s a sample from a real Ontario lease.
            </p>
            <div className="bg-white rounded-2xl border border-line shadow-sm overflow-hidden">
              <div className="bg-indigo-600 px-6 py-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-white" />
                <span className="text-white font-semibold text-sm">Sample Lease Report — 123 Main St, Toronto ON</span>
              </div>
              <div className="p-6 space-y-5">
                <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
                  <p className="text-green-800 font-semibold text-xs uppercase tracking-wide mb-1">Risk Level: Low</p>
                  <p className="text-green-800 font-semibold text-sm mb-1">Rent &amp; Financials</p>
                  <p className="text-green-700 text-sm">Rent: $2,200/month due on the 1st. Late fee: $50 after 5 days. Security deposit: $2,200 (1 month — within Ontario legal limit). Last month&apos;s rent: $2,200 collected upfront.</p>
                </div>
                <div className="p-4 bg-red-50 border border-red-100 rounded-xl">
                  <p className="text-red-800 font-semibold text-xs uppercase tracking-wide mb-1">Risk Level: High</p>
                  <p className="text-red-800 font-semibold text-sm mb-1">Original Clause 14b: &ldquo;Tenant shall pay three (3) months&apos; rent as liquidated damages for early termination.&rdquo;</p>
                  <p className="text-red-700 text-sm mb-2">Plain English: You&apos;d owe $6,600 to end this lease early — above what&apos;s typical in Ontario.</p>
                  <p className="text-red-700 text-sm font-medium">Recommended action: Negotiate this down to 1–2 months before signing.</p>
                </div>
                <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl">
                  <p className="text-amber-800 font-semibold text-xs uppercase tracking-wide mb-1">Risk Level: Medium</p>
                  <p className="text-amber-800 font-semibold text-sm mb-1">Original Clause 9: &ldquo;Tenant is responsible for general upkeep.&rdquo;</p>
                  <p className="text-amber-700 text-sm mb-2">Plain English: This doesn&apos;t define what &ldquo;general upkeep&rdquo; covers, which could be used to push landlord repairs onto you.</p>
                  <p className="text-amber-700 text-sm font-medium">Recommended action: Ask your landlord to specify which repairs are tenant vs. landlord responsibility, in writing.</p>
                </div>
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                  <p className="text-blue-800 font-semibold text-sm mb-1">Suggested Question to Ask</p>
                  <p className="text-blue-700 text-sm">&ldquo;Can we define in writing which repairs I am responsible for, and what the landlord will handle within what timeframe?&rdquo;</p>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-line text-center">
                <Link href="/upload" className="text-brand font-semibold text-sm hover:underline">
                  Get this analysis for your lease →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── INTERNAL LINKS ───────────────────────────────────────────────── */}
        <section className="py-12 px-4 bg-white border-y border-line">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-lg font-semibold text-ink mb-6 text-center">Lease Clause Guides</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { href: "/lease-clause/security-deposit", label: "Security Deposit Clause" },
                { href: "/lease-clause/early-termination", label: "Early Termination Clause" },
                { href: "/lease-clause/rent-increase", label: "Rent Increase Clause" },
                { href: "/tenant-rights/ontario", label: "Tenant Rights in Ontario" },
                { href: "/resources/how-to-read-a-lease", label: "How to Read a Lease" },
                { href: "/lease-clause/subletting", label: "Subletting Clause" },
                { href: "/lease-clause/maintenance", label: "Maintenance & Repairs" },
                { href: "/lease-clause/utilities", label: "Utilities Clause" },
                { href: "/lease-clause/guests", label: "Guest Policy Clause" },
                { href: "/lease-clause/pets", label: "Pet Policy Clause" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg border border-line text-muted text-sm hover:border-indigo-200 hover:text-brand hover:bg-brand-soft transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── FREE TOOLS & DATA ────────────────────────────────────────────── */}
        <section className="py-14 px-4 bg-surface-2 border-b border-line" id="tools-data">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-ink mb-2">Free Tools &amp; Cross-Canada Data</h2>
              <p className="text-muted max-w-xl mx-auto text-sm">
                Compare the rules across every province, or run the numbers on your own rent, deposit, and notice dates — all free, no account.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wide text-subtle mb-3">Compare by province</h3>
                <div className="grid gap-2">
                  {[
                    { href: "/rent-increase-rules-canada", label: "Rent increase rules by province" },
                    { href: "/security-deposit-limits-canada", label: "Security deposit limits by province" },
                    { href: "/eviction-notice-periods-canada", label: "Eviction notice periods by province" },
                    { href: "/landlord-entry-rules-canada", label: "Landlord entry rules by province" },
                    { href: "/breaking-a-lease-canada", label: "Breaking a lease by province" },
                    { href: "/pet-rules-by-province-canada", label: "Can a landlord say no pets? By province" },
                    { href: "/average-rent-by-city-canada", label: "Average rent by city in Canada" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-2 px-4 py-3 rounded-lg border border-line bg-white text-muted text-sm hover:border-indigo-200 hover:text-brand hover:bg-brand-soft transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wide text-subtle mb-3">Run the numbers</h3>
                <div className="grid gap-2">
                  {[
                    { href: "/tools/rent-increase-calculator", label: "Rent increase calculator" },
                    { href: "/tools/deposit-calculator", label: "Deposit return calculator" },
                    { href: "/tools/rent-increase-date-calculator", label: "Rent increase date calculator" },
                    { href: "/tools/move-out-notice-calculator", label: "Move-out notice calculator" },
                    { href: "/tools", label: "See all free tools →" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-2 px-4 py-3 rounded-lg border border-line bg-white text-muted text-sm hover:border-indigo-200 hover:text-brand hover:bg-brand-soft transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xs font-bold uppercase tracking-wide text-subtle mb-3 text-center">Tenant rights by province</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  { href: "/canada/ontario", label: "Ontario" },
                  { href: "/canada/british-columbia", label: "British Columbia" },
                  { href: "/canada/alberta", label: "Alberta" },
                  { href: "/canada/quebec", label: "Quebec" },
                  { href: "/canada/manitoba", label: "Manitoba" },
                  { href: "/canada/nova-scotia", label: "Nova Scotia" },
                  { href: "/canada/saskatchewan", label: "Saskatchewan" },
                  { href: "/canada/new-brunswick", label: "New Brunswick" },
                  { href: "/canada/prince-edward-island", label: "PEI" },
                  { href: "/canada/newfoundland-and-labrador", label: "Newfoundland" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-3.5 py-1.5 rounded-full border border-line bg-white text-muted text-xs font-medium hover:border-indigo-200 hover:text-brand hover:bg-brand-soft transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── NOW COVERING THE US ──────────────────────────────────────────── */}
        <section className="py-14 px-4 bg-white border-b border-line" id="united-states">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-brand-soft text-brand rounded-full px-3.5 py-1.5 text-xs font-bold mb-4">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                New — now covering the United States
              </div>
              <h2 className="text-2xl font-bold text-ink mb-2">U.S. Tenant Rights &amp; Rental Law</h2>
              <p className="text-muted max-w-xl mx-auto text-sm">
                Security deposit limits, rent control, eviction notice periods, and landlord entry rules —
                compared state by state, in plain English.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wide text-subtle mb-3">Compare by state</h3>
                <div className="grid gap-2">
                  {[
                    { href: "/united-states/security-deposit-limits-by-state", label: "Security deposit limits by state" },
                    { href: "/united-states/rent-control-by-state", label: "Rent control by state" },
                    { href: "/united-states/eviction-notice-periods-by-state", label: "Eviction notice periods by state" },
                    { href: "/united-states/landlord-entry-rules-by-state", label: "Landlord entry rules by state" },
                    { href: "/united-states", label: "See all U.S. tenant rights guides →" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-2 px-4 py-3 rounded-lg border border-line bg-white text-muted text-sm hover:border-indigo-200 hover:text-brand hover:bg-brand-soft transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wide text-subtle mb-3">Tenant rights by state</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    { href: "/united-states/california", label: "California" },
                    { href: "/united-states/new-york", label: "New York" },
                    { href: "/united-states/texas", label: "Texas" },
                    { href: "/united-states/florida", label: "Florida" },
                    { href: "/united-states/illinois", label: "Illinois" },
                    { href: "/united-states/washington", label: "Washington" },
                    { href: "/united-states/georgia", label: "Georgia" },
                    { href: "/united-states/pennsylvania", label: "Pennsylvania" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="px-3.5 py-1.5 rounded-full border border-line bg-white text-muted text-xs font-medium hover:border-indigo-200 hover:text-brand hover:bg-brand-soft transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <h3 className="text-xs font-bold uppercase tracking-wide text-subtle mb-3 mt-6">By city</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    { href: "/united-states/california/los-angeles", label: "Los Angeles" },
                    { href: "/united-states/new-york/new-york-city", label: "New York City" },
                    { href: "/united-states/florida/miami", label: "Miami" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="px-3.5 py-1.5 rounded-full border border-line bg-white text-muted text-xs font-medium hover:border-indigo-200 hover:text-brand hover:bg-brand-soft transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── LATEST ARTICLES ──────────────────────────────────────────────── */}
        <section className="py-20 px-4 bg-surface-2" id="blog">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-ink mb-3">Latest from the Blog</h2>
              <p className="text-muted max-w-xl mx-auto">
                Guides and resources to help renters in Canada and the U.S. understand their rights, read leases, and navigate rental laws.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  href: "/blog/first-apartment-checklist-canada",
                  title: "First Apartment Checklist: 25 Things Before and After Signing",
                  desc: "Moving into your first apartment in Canada? This complete checklist covers what to verify before signing, what to document at move-in, and your five key tenant rights.",
                },
                {
                  href: "/blog/n12-eviction-ontario",
                  title: "N12 Eviction in Ontario: Your Rights (2026 Guide)",
                  desc: "Received an N12 notice? You're entitled to at least 60 days' notice, usually one month's compensation (not if your landlord gives 120+ days' notice for their own use, for notices given on or after September 21, 2026), and the right to dispute at the LTB. Here's everything you need to know.",
                },
                {
                  href: "/blog/renoviction-canada-tenant-rights",
                  title: "Renoviction in Canada: How to Fight Back",
                  desc: "N13 notices (Ontario) and BC renovation applications can be challenged. Learn your right of first refusal, what makes a renoviction valid, and how to spot bad-faith evictions.",
                },
                {
                  href: "/blog/above-guideline-rent-increase-ontario",
                  title: "Above-Guideline Rent Increases in Ontario",
                  desc: "Ontario landlords can apply to the LTB to raise rent above the 2.1% guideline — but only for specific reasons. Learn how AGIs work and how tenants can dispute them.",
                },
                {
                  href: "/blog/landlord-selling-property-tenant-rights",
                  title: "Landlord Selling the Property? Know Your Rights",
                  desc: "Your lease survives a property sale in almost every Canadian province. Here's what your rights are in Ontario, BC, and Alberta when your landlord sells.",
                },
                {
                  href: "/blog/how-to-fight-an-illegal-eviction-ontario",
                  title: "How to Fight an Illegal Eviction in Ontario",
                  desc: "Not every eviction notice is valid. Learn what makes a notice invalid, your LTB rights, and how to file a T2 application for bad-faith eviction.",
                },
              ].map((post) => (
                <Link
                  key={post.href}
                  href={post.href}
                  className="group bg-white rounded-xl p-6 border border-line shadow-sm hover:shadow-md hover:border-indigo-200 transition-all flex flex-col gap-3"
                >
                  <h3 className="font-semibold text-ink text-base leading-snug group-hover:text-brand transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed flex-1">{post.desc}</p>
                  <span className="text-brand text-sm font-semibold flex items-center gap-1 mt-1">
                    Read <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 bg-white text-muted font-semibold px-7 py-3 rounded-xl border border-line hover:border-indigo-300 hover:text-brand hover:bg-brand-soft transition-colors text-sm"
              >
                View all articles <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── EMAIL CAPTURE ────────────────────────────────────────────────── */}
        <EmailCapture />

        {/* ── WHY RENTERS TRUST LEASEPLAIN ─────────────────────────────────── */}
        <section className="py-12 px-4 bg-white border-y border-line">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-subtle mb-6">
              Why renters trust LeasePlain
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 text-left">
              {[
                { icon: MapPin, title: "Canada & the U.S.", body: "Guidance and data for every Canadian province and major U.S. states, kept jurisdiction-specific." },
                { icon: ShieldCheck, title: "Checked against the law", body: "Content is verified against provincial and state tenancy authorities and dated when reviewed." },
                { icon: DollarSign, title: "Free, no account", body: "Every tool, guide, and letter is free — no paywall, no signup, no upsell." },
                { icon: Lock, title: "Your lease isn't sold", body: "Leases are sent securely to our AI provider to create your report. We save the report and lease content, and we never sell them." },
              ].map((item) => (
                <div key={item.title} className="bg-surface-2 rounded-xl p-5 border border-line">
                  <item.icon className="w-5 h-5 text-brand mb-3" aria-hidden="true" />
                  <p className="font-semibold text-ink text-sm mb-1">{item.title}</p>
                  <p className="text-muted text-xs leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-subtle max-w-lg mx-auto leading-relaxed">
              Read how we research and review our guides in our{" "}
              <Link href="/editorial-policy" className="text-brand font-medium hover:underline">editorial standards</Link>.
            </p>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────────── */}
        <section className="py-20 px-4 bg-surface-2" id="faq">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-ink text-center mb-3">Frequently Asked Questions</h2>
            <p className="text-muted text-center mb-12">
              Everything you need to know about lease agreements and how LeasePlain works.
            </p>
            <div className="space-y-4">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="group bg-white border border-line rounded-xl shadow-sm overflow-hidden"
                >
                  <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer font-semibold text-ink text-sm list-none">
                    {f.q}
                    <ChevronRight className="w-4 h-4 text-subtle shrink-0 transition-transform group-open:rotate-90" />
                  </summary>
                  <div className="px-6 pb-5 text-muted text-sm leading-relaxed border-t border-slate-50 pt-3">
                    {f.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── TRUST & METHODOLOGY ──────────────────────────────────────────── */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-ink text-center mb-3">Built for Privacy, Clarity, and Renter Confidence</h2>
            <p className="text-muted text-center mb-12 max-w-2xl mx-auto text-sm leading-relaxed">
              LeasePlain uses AI to explain your lease in plain English and flag clauses that look unusual or one-sided. The report is based on your lease text; it is not checked against a statute database, so use our tenant rights guides for the rules where you live.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: ShieldCheck, title: "How we review your lease", body: "Your lease text is read by Cloudflare Workers AI with fixed instructions to explain it for clarity only. You get a summary, financial terms, red flags, unclear clauses, questions to ask and negotiation suggestions. Results are informational, not a legal determination." },
                { icon: Lock, title: "What happens to your lease", body: "Your lease text and report are saved in our database, and an uploaded PDF may be kept in our file storage. We don't sell your lease or share it beyond the providers that run the service." },
                { icon: ShieldCheck, title: "Not a law firm", body: "LeasePlain provides lease education and risk information for renters. It is not a law firm and does not provide legal advice. For legal decisions or disputes, consult a qualified legal professional or your provincial or state tenancy authority." },
              ].map((t) => (
                <div key={t.title} className="bg-surface-2 rounded-2xl p-6 border border-line">
                  <div className="w-10 h-10 rounded-xl bg-brand-soft flex items-center justify-center mb-4">
                    <t.icon className="w-5 h-5 text-brand" />
                  </div>
                  <p className="font-semibold text-ink text-sm mb-2">{t.title}</p>
                  <p className="text-muted text-sm leading-relaxed">{t.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FOR LAWYERS ──────────────────────────────────────────────────── */}
        <section className="py-16 px-4 bg-surface-2 border-y border-line">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-brand-soft text-brand rounded-full px-3.5 py-1.5 text-xs font-bold mb-4">
                <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                For tenant-rights lawyers &amp; paralegals
              </div>
              <h2 className="text-3xl font-bold text-ink mb-3">Defend renters&apos; rights? Get in front of the people who need you.</h2>
              <p className="text-muted leading-relaxed mb-6 max-w-xl">
                Every day, Ontario renters come here facing evictions, illegal rent increases, and
                repairs their landlord won&apos;t make. Get listed in our directory and reach clients
                at the moment they&apos;re ready to act — while building your authority defending tenants.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/for-lawyers" className="inline-flex items-center gap-2 bg-brand text-brand-fg font-semibold px-6 py-3 rounded-xl hover:bg-brand-hover transition-colors">
                  List your practice <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link href="/tenant-lawyer" className="inline-flex items-center gap-2 border border-line text-ink font-semibold px-6 py-3 rounded-xl hover:bg-surface-3 transition-colors">
                  Browse the directory
                </Link>
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-card p-6 shadow-sm">
              <ul className="space-y-4">
                {[
                  ["High-intent clients", "Renters find you when they're facing a real problem."],
                  ["Verified & credible", "We confirm LSO licensing before any listing goes live."],
                  ["Authority & reach", "A profile on a trusted, tenant-focused platform."],
                ].map(([t, d]) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-brand-soft flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                    </span>
                    <span><span className="font-semibold text-ink">{t}.</span> <span className="text-muted text-sm">{d}</span></span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
        <section className="py-24 px-4 bg-gradient-to-br from-indigo-600 to-indigo-800">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-indigo-300 text-sm font-medium mb-3">Results in under a minute · 100% free</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Don&apos;t Sign Until You Know What&apos;s Hiding in the Fine Print
            </h2>
            <p className="text-indigo-200 mb-8 max-w-lg mx-auto">
              Don&apos;t let a confusing clause cost you thousands. See your lease risk score now — no legal knowledge required.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/upload" className="inline-flex items-center justify-center gap-2 bg-white text-indigo-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-brand-soft transition-colors shadow-sm text-base">
                See My Lease Risk Score <ChevronRight className="w-4 h-4" />
              </Link>
              <Link href="/tools" className="inline-flex items-center justify-center gap-2 bg-indigo-700 text-white font-semibold px-8 py-3.5 rounded-xl border border-indigo-500 hover:bg-indigo-600 transition-colors text-base">
                Explore Free Tools
              </Link>
            </div>
            <p className="mt-5 text-indigo-300 text-xs">
              Not legal advice. For informational purposes only.
            </p>
          </div>
        </section>

        </main>
        <Footer />
      </div>
    </>
  );
}
