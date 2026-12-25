import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import FAQAccordion from "@/components/FAQAccordion";
import LeaseUploadForm from "@/components/LeaseUploadForm";
import {
  CheckCircle,
  AlertTriangle,
  DollarSign,
  FileSearch,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Analyze Your Lease | LeasePlain",
  description:
    "Upload your residential lease PDF or paste the text. LeasePlain's AI translates it into plain English — highlighting red flags, financial terms, and questions to ask your landlord.",
  path: "/upload",
  ogDescription:
    "Get a plain-English breakdown of your lease in seconds. Upload a PDF or paste text — free, no account required.",
});

/*
 * Keep this copy FACTUAL (see lib/cta.ts). Do not claim the lease is "never
 * stored": app/api/analyze/route.ts saves the lease text with the analysis.
 * PDF text extraction (and OCR for scanned PDFs) happens in the browser.
 */
const whatHappens = [
  {
    title: "Extract in your browser",
    body: "When you upload a PDF, your browser extracts the text locally (including OCR for scanned pages) before sending the lease text over encrypted HTTPS.",
  },
  {
    title: "Structured AI review",
    body: "Our servers run your lease through our Cloudflare Workers AI analyzer (with an automatic in-site rule-based fallback) to read every clause and spot tenant risks.",
  },
  {
    title: "Plain-English report",
    body: "You're taken straight to your report: a plain-English summary, key financial terms, severity-rated red flags, unclear clauses, and questions to ask your landlord.",
  },
];

const reportHighlights = [
  {
    icon: AlertTriangle,
    title: "Red flags by severity",
    desc: "Spots illegal deposits, entry-without-notice, and one-sided repair clauses.",
  },
  {
    icon: DollarSign,
    title: "Financial terms",
    desc: "Pulls out rent, deposits, utilities, fees, and renewal terms in one place.",
  },
  {
    icon: FileSearch,
    title: "Plain-English summary",
    desc: "Translates dense legalese into clear bullet points you can read in minutes.",
  },
  {
    icon: MessageSquare,
    title: "Questions to ask",
    desc: "Gives you specific questions and negotiation points before you sign.",
  },
];

const trustBullets = [
  "Free, with no account needed",
  "We don't sell your lease or use it to train AI models",
  "Plain-English information, not legal advice",
];

const uploadFaqs = [
  {
    q: "What file size limit does LeasePlain accept?",
    a: "LeasePlain accepts PDF files up to 10MB. Most residential lease PDFs are well under 5MB. If your file is larger, try compressing the PDF before uploading.",
  },
  {
    q: "Can I paste my lease text instead of uploading a PDF?",
    a: "Yes. Use the Paste Lease Text tab to paste your lease directly. This works well for leases you receive as Word documents, emails, or online forms. Copy the full text, including any addenda, for the most complete analysis.",
  },
  {
    q: "What happens after I upload my lease?",
    a: "LeasePlain reads the full document and generates a structured analysis in about 10–25 seconds. You'll see a summary, financial terms, red flags, unclear clauses, questions to ask, and negotiation suggestions.",
  },
  {
    q: "Is my uploaded lease kept private?",
    a: "Your lease is processed securely to generate your analysis. LeasePlain does not sell your lease data or use it to train AI models. Create an account to save and access your analysis history. See our privacy policy for full details.",
  },
  {
    q: "Can I analyze more than one lease?",
    a: "Yes. LeasePlain is free, with no paid plan: you can analyze as many leases as you like and every report includes all sections, including financial terms. If you're comparing apartments, run each lease separately.",
  },
];

export default function UploadPage() {
  return (
    <div className="flex flex-col min-h-full">
      <Navbar />

      <main id="main-content" className="flex-1 bg-surface-2">
        {/* Desktop two-column workspace: intro + report highlights on the left, analyzer card on the right */}
        <section className="border-b border-line py-6 sm:py-10 lg:py-12 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <BreadcrumbNav
              className="mb-5"
              items={[{ label: "Home", href: "/" }, { label: "Analyze Your Lease" }]}
            />

            <div className="grid lg:grid-cols-12 gap-6 lg:gap-x-10 lg:gap-y-6 items-start">
              {/* Header: top-left on desktop, first on mobile */}
              <div className="lg:col-span-5 lg:pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider bg-accent-soft text-accent-fg dark:text-accent px-3 py-1 rounded-full mb-4">
                  Free · No account needed
                </span>
                <h1 className="text-3xl sm:text-4xl font-bold text-ink leading-tight mb-3">
                  Analyze Your Lease
                </h1>
                <p className="text-base text-muted leading-relaxed mb-4">
                  Upload a PDF or paste your lease text — we&apos;ll translate it into plain English
                  and flag risky clauses before you sign.
                </p>
                <p className="text-sm text-muted">
                  Not sure what you&apos;ll get?{" "}
                  <Link
                    href="/example-report"
                    className="inline-flex items-center gap-1 font-semibold text-[var(--link)] hover:underline underline-offset-2"
                  >
                    See a sample report
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </p>
              </div>

              {/* Interactive analyzer card: right column on desktop, immediately below header on mobile */}
              <div className="lg:col-span-7 lg:row-span-2">
                <LeaseUploadForm />
              </div>

              {/* Highlights + trust cues: bottom-left on desktop, below the form on mobile */}
              <div className="lg:col-span-5">
                <div className="grid sm:grid-cols-2 gap-3 mb-5">
                  {reportHighlights.map((item) => (
                    <div
                      key={item.title}
                      className="bg-surface/80 rounded-xl border border-line p-3.5"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <item.icon
                          className="w-4 h-4 text-accent flex-shrink-0"
                          aria-hidden="true"
                        />
                        <h2 className="font-sans text-sm font-semibold text-ink">
                          {item.title}
                        </h2>
                      </div>
                      <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <ul className="flex flex-col gap-2">
                  {trustBullets.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted"
                    >
                      <CheckCircle
                        className="w-4 h-4 text-[var(--link)] mt-0.5 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Below-the-fold: How it works (3-column desktop grid) + Disclaimer + FAQ */}
        <section className="py-10 sm:py-14 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto flex flex-col gap-10">
            <div className="bg-surface rounded-2xl border border-line p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                <h2 className="text-2xl font-bold text-ink">
                  What happens to my lease?
                </h2>
                <div className="flex items-center gap-4 text-xs text-muted">
                  <Link
                    href="/privacy"
                    className="text-[var(--link)] underline underline-offset-2 hover:opacity-80"
                  >
                    Privacy policy
                  </Link>
                  <Link
                    href="/lease-analyzer"
                    className="text-[var(--link)] underline underline-offset-2 hover:opacity-80"
                  >
                    How the AI review works
                  </Link>
                </div>
              </div>

              <ol className="grid md:grid-cols-3 gap-5">
                {whatHappens.map((step, i) => (
                  <li
                    key={step.title}
                    className="bg-surface-2/70 rounded-xl border border-line p-5 flex flex-col gap-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-accent-soft text-accent-fg dark:text-accent text-xs font-bold flex items-center justify-center flex-shrink-0">
                        {i + 1}
                      </span>
                      <h3 className="font-sans text-sm font-semibold text-ink">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>

            <DisclaimerBanner />

            <div className="grid lg:grid-cols-12 gap-8 items-start pt-2">
              <div className="lg:col-span-4">
                <h2 className="text-2xl font-bold text-ink mb-2">
                  Frequently Asked Questions
                </h2>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  Everything you need to know about uploading a PDF, pasting lease text, and how
                  your report is generated.
                </p>
                <Link
                  href="/example-report"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--link)] hover:underline underline-offset-2"
                >
                  Browse a sample report
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="lg:col-span-8">
                <FAQAccordion items={uploadFaqs} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
