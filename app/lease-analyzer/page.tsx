import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import {
  FileText, AlertTriangle, DollarSign, Lightbulb, HelpCircle, Handshake,
  ShieldCheck, Zap, ChevronRight, CheckCircle, XCircle, Lock, Scale, MapPin,
} from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import LeaseUploadForm from "@/components/LeaseUploadForm";
import TrackedCtaLink from "@/components/TrackedCtaLink";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

/*
 * Canonical page for the "AI lease review / AI lease analyzer / free lease
 * review" cluster (SEO plan P7). /resources/ai-lease-review and
 * /resources/what-is-ai-lease-analyzer 301 here (next.config.ts).
 *
 * Keep product claims matched to the code:
 *  - lib/claude.ts: one general prompt (no per-province rules engine); report
 *    sections = summary, financialTerms, redFlags (high/medium/low),
 *    unclearClauses, questionsToAsk, negotiationSuggestions.
 *  - app/api/analyze/route.ts saves the lease text with the analysis, so do
 *    NOT say "never stored" (see lib/cta.ts).
 */

const DESCRIPTION =
  "Free AI lease review and analysis for renters in Canada and the U.S. Upload or paste your lease for a plain-English report of red flags, fees, and questions.";

const schema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "LeasePlain AI Lease Review",
  applicationCategory: "LegalApplication",
  operatingSystem: "Web",
  url: "https://leaseplain.com/lease-analyzer",
  image: "https://leaseplain.com/opengraph-image.png",
  isAccessibleForFree: true,
  description: DESCRIPTION,
  offers: { "@type": "Offer", price: "0", priceCurrency: "CAD" },
  provider: { "@type": "Organization", name: "LeasePlain", url: "https://leaseplain.com" },
  featureList: [
    "Plain-English lease summary",
    "Key financial terms",
    "Red flags rated high, medium or low",
    "Unclear or missing clauses",
    "Questions to ask your landlord",
    "Negotiation suggestions",
  ],
};

export const metadata: Metadata = buildMetadata({
  title: "AI Lease Review & Analysis Free in 60 Seconds | LeasePlain",
  description: DESCRIPTION,
  keywords: [
    "ai lease review", "ai lease analysis", "ai lease analyzer", "free lease review",
    "ai lease agreement review free", "lease review online", "tenant lease checker",
  ],
  path: "/lease-analyzer",
});

const reportSections = [
  { icon: FileText, title: "Plain-English summary", description: "The property, rent, term, deposit and your main responsibilities, in a few sentences you can actually read." },
  { icon: DollarSign, title: "Key financial terms", description: "Rent, deposits, fees, utilities, parking and other costs pulled out of the fine print and listed in one place." },
  { icon: AlertTriangle, title: "Red flags, rated by severity", description: "One-sided penalties, clauses that may conflict with tenancy law, and unusual restrictions, each marked high, medium or low, with an overall lease risk score." },
  { icon: HelpCircle, title: "Unclear or missing clauses", description: "Vague wording and gaps, such as who pays for which repairs or what happens at the end of the term." },
  { icon: Lightbulb, title: "Questions to ask your landlord", description: "Specific questions based on your lease, so you can clear things up in writing before you sign." },
  { icon: Handshake, title: "Negotiation suggestions", description: "Points you could reasonably ask to change, and how to raise them." },
];

const canDo = [
  "Read and summarize every clause in plain English, however long the lease is",
  "Flag common red flags: one-sided penalties, unusual restrictions, clauses that may not be enforceable",
  "Pull out and explain the money terms: rent, deposits, fees, utilities",
  "Point out vague or missing terms worth clarifying",
  "Suggest targeted questions to ask your landlord before signing",
];

const cannotDo = [
  "Give legal advice or tell you whether to sign",
  "Guarantee its reading is correct for your situation or your province or state",
  "Know about verbal promises or side deals that aren't written in the lease",
  "Predict how a tribunal or court would rule on a disputed clause",
  "Represent you at the Landlord and Tenant Board, another tribunal, or in court",
];

const useCases = [
  { title: "Before signing a new lease", body: "Get a plain-English breakdown of every clause before you commit, without needing a law degree." },
  { title: "When renewing", body: "Landlords sometimes add new clauses at renewal. A fresh review helps you spot what changed." },
  { title: "Before seeing a lawyer", body: "A summary of the key terms and flagged clauses helps you get to the point faster in a paid consultation." },
  { title: "When legal help isn't in reach", body: "Not everyone can see a lawyer. AI review is a useful first filter for clauses worth questioning." },
];

const provinces = [
  { name: "Ontario", href: "/canada/ontario" },
  { name: "British Columbia", href: "/canada/british-columbia" },
  { name: "Alberta", href: "/canada/alberta" },
  { name: "Quebec", href: "/canada/quebec" },
  { name: "Manitoba", href: "/canada/manitoba" },
  { name: "Saskatchewan", href: "/canada/saskatchewan" },
  { name: "Nova Scotia", href: "/canada/nova-scotia" },
  { name: "New Brunswick", href: "/canada/new-brunswick" },
  { name: "Prince Edward Island", href: "/canada/prince-edward-island" },
  { name: "Newfoundland & Labrador", href: "/canada/newfoundland-and-labrador" },
];

const states = [
  { name: "California", href: "/united-states/california" },
  { name: "New York", href: "/united-states/new-york" },
  { name: "Texas", href: "/united-states/texas" },
  { name: "Florida", href: "/united-states/florida" },
  { name: "Illinois", href: "/united-states/illinois" },
  { name: "Washington", href: "/united-states/washington" },
  { name: "Georgia", href: "/united-states/georgia" },
  { name: "Pennsylvania", href: "/united-states/pennsylvania" },
];

const comparison = [
  { feature: "Cost", lp: "Free", gpt: "Free and paid plans", lawyer: "Usually paid; free clinics may help if you qualify" },
  { feature: "Effort", lp: "Paste or upload, no prompting", gpt: "You write the prompts; output depends on how you ask", lawyer: "Book a consultation" },
  { feature: "Output", lp: "Same structured report every time", gpt: "Free-form answer that varies", lawyer: "Advice on your specific situation" },
  { feature: "Follow-up questions", lp: "Limited: one report per lease", gpt: "Yes, as many as you like", lawyer: "Yes" },
  { feature: "Legal advice", lp: "No", gpt: "No", lawyer: "Yes" },
  { feature: "Can represent you", lp: "No", gpt: "No", lawyer: "Yes" },
];

const faqs = [
  { q: "What is an AI lease review?", a: "An AI lease review uses a large language model to read your lease and explain it in plain English: the key terms, the money you'll owe, clauses that look unusual, one-sided or possibly unenforceable, and questions worth asking before you sign. It is information, not legal advice." },
  { q: "Is LeasePlain's AI lease review really free?", a: "Yes. The lease review is free and you don't need an account to run one. You can create an account if you want to save your reports." },
  { q: "How accurate is AI lease review?", a: "It is good at reading standard residential lease clauses and explaining them clearly. It is less reliable for unusual or heavily customized clauses, enforceability questions and anything that depends on facts not in the lease. Treat flagged items as things to check, and verify anything important against your province's or state's rules or with a lawyer." },
  { q: "Which AI model does LeasePlain use?", a: "LeasePlain's analysis runs on Cloudflare Workers AI using a structured prompt written for residential lease review, backed by an automatic in-site rule-based analyzer." },
  { q: "Is my lease kept private?", a: "Your lease is sent securely to our servers and to our AI provider to generate your report. We don't sell your lease and we don't use it to train AI models. Our privacy policy has the full details." },
  { q: "What kinds of leases and files can I check?", a: "Residential leases for apartments, houses, condos, basement suites, rooms and student housing in Canada and the U.S. You can paste the text or upload a PDF up to 10MB. LeasePlain works best with English leases; French-language leases (common in Quebec) may work with reduced accuracy." },
  { q: "Does it check my lease against my province's or state's law?", a: "The AI points out clauses that commonly conflict with tenancy law, but it is not a line-by-line legal check against your province's or state's statute. Use our province and state guides to confirm anything it flags, and speak to a lawyer, paralegal or legal clinic for a firm answer." },
];

export default function LeaseAnalyzerPage() {
  return (
    <div className="flex flex-col min-h-full">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Navbar />

      <main id="main-content">
        {/* Hero: the upload box is above the fold so the page converts on its own */}
        <section className="bg-surface-2 border-b border-line py-6 sm:py-10 lg:py-12 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <BreadcrumbNav className="mb-5" items={[{ label: "Home", href: "/" }, { label: "AI Lease Analyzer" }]} />
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 lg:pt-1">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-blue-100">
                <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                AI lease analyzer
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-5 leading-tight">
                Free AI Lease Review &amp; Analysis (Canada &amp; U.S.)
              </h1>
              <p className="speakable-summary text-lg text-slate-600 mb-6 leading-relaxed">
                Paste your lease or upload the PDF for an instant AI lease review and analysis.
                LeasePlain reads every clause and gives you a plain-English report: what you&apos;re
                agreeing to, what it will cost, which clauses look risky, and what to ask your landlord
                before you sign.
              </p>
              <ul className="flex flex-col gap-2.5 mb-6">
                {[
                  "Free, no account needed",
                  "Report usually ready in under a minute",
                  "Built for renters in every Canadian province and U.S. state",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-500">
                Want to see the output first?{" "}
                <Link href="/example-report" className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800">
                  See a sample report
                </Link>
                . Not legal advice.
              </p>
            </div>
            <div id="check-your-lease" className="lg:col-span-7">
              <LeaseUploadForm pageType="lease-analyzer" submitCtaId="lease_analyzer_submit" textareaRows={8} />
            </div>
            </div>
          </div>
        </section>

        {/* What you get */}
        <section className="py-16 px-4 bg-white" aria-labelledby="what-you-get">
          <div className="max-w-5xl mx-auto">
            <h2 id="what-you-get" className="text-3xl font-bold text-slate-900 mb-3">What you get in your lease review</h2>
            <p className="text-slate-600 mb-10 max-w-3xl leading-relaxed">
              An AI lease analyzer reads <em>your</em> lease, not a generic checklist, so the report
              is about the actual clauses you were handed. Every report has the same six parts.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
              {reportSections.map((item) => (
                <div key={item.title} className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                  <item.icon className="w-5 h-5 text-blue-600 mb-3" aria-hidden="true" />
                  <h3 className="font-semibold text-slate-900 mb-1.5">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Preview built from the /example-report sample (fictional lease) */}
            <figure className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-slate-50 px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-400">Sample report: fictional lease</p>
                  <p className="font-semibold text-slate-900 text-sm">123 Maple Street, Unit 4B, Toronto, ON · 12-month term · $2,100/month</p>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  3 red flags found
                </span>
              </div>
              <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                <div className="p-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Key financial terms</p>
                  <dl className="grid grid-cols-2 gap-3 text-sm">
                    {[
                      ["Monthly rent", "$2,100.00"],
                      ["Rent due", "1st of each month"],
                      ["Utilities", "Water only included"],
                      ["Parking", "$100/month"],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-xs text-slate-400">{k}</dt>
                        <dd className="font-medium text-slate-900">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <p className="font-semibold text-slate-900 text-sm">Maintenance clause shifts landlord duties to tenant</p>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full border bg-amber-50 text-amber-700 border-amber-100 flex-shrink-0">Medium</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Section 8.1 makes the tenant responsible for &ldquo;all minor repairs up to $200.&rdquo;
                    Under Ontario&apos;s Residential Tenancies Act the landlord must keep the unit in a
                    good state of repair, and that duty applies even when lease terms conflict with the Act.
                  </p>
                </div>
              </div>
              <figcaption className="px-5 py-3 bg-slate-50 border-t border-slate-200 text-sm">
                <Link href="/example-report" className="text-blue-700 font-medium hover:underline inline-flex items-center gap-1">
                  See the full sample report <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Accuracy and limits */}
        <section className="py-16 px-4 bg-slate-50 border-t border-slate-100" aria-labelledby="accuracy">
          <div className="max-w-5xl mx-auto">
            <h2 id="accuracy" className="text-3xl font-bold text-slate-900 mb-4">How accurate is AI lease review?</h2>
            <div className="max-w-3xl space-y-4 text-slate-700 leading-relaxed mb-8">
              <p>
                For standard residential lease clauses (rent, deposits, termination, repairs, entry and
                common add-ons) AI review is a reliable way to understand what the lease says and to
                spot terms worth a closer look. Large language models are good at reading dense
                legal text and restating it plainly.
              </p>
              <p>
                It is less precise with unusual or heavily customized clauses, scanned leases that are
                hard to read, and anything that depends on facts outside the document. If your lease
                has something out of the ordinary, such as unusual payment arrangements or
                commercial-use terms, check it with a tenant rights organization or a lawyer. More
                detail: <Link href="/resources/is-ai-lease-review-accurate" className="text-blue-700 underline underline-offset-2">is AI lease review accurate?</Link>
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-5 mb-10">
              <div className="bg-white border border-green-100 rounded-2xl p-6">
                <h3 className="font-bold text-slate-900 mb-4">What it does well</h3>
                <ul className="flex flex-col gap-3">
                  {canDo.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white border border-red-100 rounded-2xl p-6">
                <h3 className="font-bold text-slate-900 mb-4">What it can&apos;t do</h3>
                <ul className="flex flex-col gap-3">
                  {cannotDo.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">When an AI lease review helps most</h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {useCases.map((u) => (
                <div key={u.title} className="bg-white border border-slate-100 rounded-xl p-5">
                  <p className="font-semibold text-slate-900 text-sm mb-1">{u.title}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{u.body}</p>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 max-w-3xl">
              <p className="font-semibold text-blue-900 mb-2">The right way to think about it</p>
              <p className="text-sm text-blue-800 leading-relaxed">
                Think of AI lease review as a knowledgeable friend who has read a lot of leases: it can
                explain what a clause means, flag what looks unusual and help you form good questions.
                It is not your lawyer. Use it as a first step, and if it turns up serious red flags or
                your situation is complicated, take the report to a lawyer or community legal clinic.
              </p>
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section className="py-16 px-4 bg-white" aria-labelledby="privacy">
          <div className="max-w-3xl mx-auto">
            <h2 id="privacy" className="text-3xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <Lock className="w-7 h-7 text-blue-600" aria-hidden="true" />
              Privacy: what happens to your lease
            </h2>
            <ul className="flex flex-col gap-3 text-slate-700 leading-relaxed">
              <li className="flex items-start gap-2.5"><ShieldCheck className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />If you upload a text-based PDF, your browser extracts the text and only the text is sent. Scanned, image-only PDFs are uploaded as the file.</li>
              <li className="flex items-start gap-2.5"><ShieldCheck className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />The lease is sent securely over HTTPS to our Cloudflare servers only to generate your report.</li>
              <li className="flex items-start gap-2.5"><ShieldCheck className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />We don&apos;t sell your lease, and we don&apos;t use it to train AI models.</li>
              <li className="flex items-start gap-2.5"><ShieldCheck className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />You can remove names and addresses before pasting if you prefer; the review works on the clauses.</li>
            </ul>
            <p className="mt-4 text-sm text-slate-500">
              Full details are in our <Link href="/privacy" className="underline hover:text-slate-700">privacy policy</Link>.
            </p>
          </div>
        </section>

        {/* Coverage */}
        <section className="py-16 px-4 bg-slate-50 border-t border-slate-100" aria-labelledby="coverage">
          <div className="max-w-5xl mx-auto">
            <h2 id="coverage" className="text-3xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <MapPin className="w-7 h-7 text-blue-600" aria-hidden="true" />
              Provinces and states covered
            </h2>
            <p className="text-slate-700 leading-relaxed mb-8 max-w-3xl">
              You can run a review on a residential lease from any Canadian province or U.S. state.
              Tenancy rules differ a lot by place, and the AI&apos;s report is not a line-by-line check
              against your local statute, so confirm anything it flags in our plain-English guide for
              your province or state.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Canada</h3>
                <ul className="flex flex-wrap gap-2">
                  {provinces.map((p) => (
                    <li key={p.href}>
                      <Link href={p.href} className="inline-block text-sm bg-white border border-slate-200 rounded-full px-3 py-1 text-slate-700 hover:border-blue-300 hover:text-blue-700">{p.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">United States</h3>
                <ul className="flex flex-wrap gap-2">
                  {states.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="inline-block text-sm bg-white border border-slate-200 rounded-full px-3 py-1 text-slate-700 hover:border-blue-300 hover:text-blue-700">{s.name}</Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/united-states" className="inline-block text-sm bg-white border border-slate-200 rounded-full px-3 py-1 text-blue-700 hover:border-blue-300">All states →</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section className="py-16 px-4 bg-white" aria-labelledby="compare">
          <div className="max-w-5xl mx-auto">
            <h2 id="compare" className="text-3xl font-bold text-slate-900 mb-4">LeasePlain vs ChatGPT vs a lawyer</h2>
            <p className="text-slate-700 leading-relaxed mb-6 max-w-3xl">
              You can paste a lease into a general chatbot, and a lawyer can give you real advice.
              Here is where each one fits.
            </p>
            <div className="overflow-x-auto border border-slate-200 rounded-2xl">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-900">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold"><span className="sr-only">Feature</span></th>
                    <th scope="col" className="px-4 py-3 font-semibold">LeasePlain</th>
                    <th scope="col" className="px-4 py-3 font-semibold">ChatGPT or another chatbot</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Lawyer or paralegal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comparison.map((row) => (
                    <tr key={row.feature}>
                      <th scope="row" className="px-4 py-3 font-medium text-slate-900">{row.feature}</th>
                      <td className="px-4 py-3 text-slate-700">{row.lp}</td>
                      <td className="px-4 py-3 text-slate-700">{row.gpt}</td>
                      <td className="px-4 py-3 text-slate-700">{row.lawyer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              More detail: <Link href="/resources/leaseplain-vs-chatgpt" className="text-blue-700 underline underline-offset-2">LeasePlain vs ChatGPT</Link>{" · "}
              <Link href="/resources/ai-lease-review-vs-lawyer" className="text-blue-700 underline underline-offset-2">AI lease review vs a lawyer</Link>
            </p>
          </div>
        </section>

        {/* When to get a lawyer */}
        <section className="py-16 px-4 bg-slate-50 border-t border-slate-100" aria-labelledby="lawyer">
          <div className="max-w-3xl mx-auto">
            <h2 id="lawyer" className="text-3xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <Scale className="w-7 h-7 text-blue-600" aria-hidden="true" />
              When to get a lawyer instead
            </h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              An AI lease review is a starting point. Talk to a lawyer, licensed paralegal or community
              legal clinic when:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-700 leading-relaxed mb-6">
              <li>You&apos;ve received an eviction notice or a hearing date</li>
              <li>The landlord is keeping your deposit or demanding money you dispute</li>
              <li>The review flags several high-severity clauses and you&apos;re unsure whether to sign</li>
              <li>The lease is commercial, mixed-use or unusually complex</li>
              <li>You need someone to negotiate or appear for you</li>
            </ul>
            <TrackedCtaLink
              ctaId="lease_analyzer_find_lawyer"
              href="/tenant-lawyer"
              className="inline-flex items-center gap-2 border border-slate-300 bg-white text-slate-800 font-semibold px-5 py-3 rounded-xl hover:border-blue-300 transition-colors text-sm"
            >
              Find a tenant lawyer <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </TrackedCtaLink>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">AI lease review FAQ</h2>
            <FAQAccordion items={faqs} />
            <div className="mt-10 bg-blue-600 rounded-2xl p-7 text-white text-center">
              <p className="text-xl font-bold mb-2">Ready to check your lease?</p>
              <p className="text-blue-100 text-sm mb-5">Free, no account needed. Not legal advice.</p>
              <a
                href="#check-your-lease"
                className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-5 py-3 rounded-xl hover:bg-blue-50 transition-colors text-sm"
              >
                Start my free AI lease review
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
