import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import FAQAccordion from "@/components/FAQAccordion";
import LeaseUploadForm from "@/components/LeaseUploadForm";
import { CheckCircle } from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Analyze Your Lease | LeasePlain",
  description: "Upload your residential lease PDF or paste the text. LeasePlain's AI translates it into plain English — highlighting red flags, financial terms, and questions to ask your landlord.",
  path: "/upload",
  ogDescription: "Get a plain-English breakdown of your lease in seconds. Upload a PDF or paste text — free, no account required.",
});

/*
 * Keep this copy FACTUAL (see lib/cta.ts). Do not claim the lease is "never
 * stored": app/api/analyze/route.ts saves the lease text with the analysis.
 * PDF text extraction happens in the browser (pdfjs in LeaseUploadForm); only
 * image-only PDFs are uploaded as files.
 */
const whatHappens = [
  "If you upload a text-based PDF, your browser pulls the text out of it and only the text is sent. Scanned, image-only PDFs are uploaded as the file itself.",
  "The text is sent securely to our server, then to our AI provider (Anthropic's Claude), which reads the whole lease.",
  "You're taken to your report: a plain-English summary, key financial terms, red flags rated by severity, unclear clauses, questions to ask your landlord and negotiation suggestions.",
];

const trustBullets = [
  "Free, with no account needed",
  "We don't sell your lease or use it to train AI models",
  "Plain-English information, not legal advice",
];

export default function UploadPage() {
  return (
    <div className="flex flex-col min-h-full">
      <Navbar />

      <main id="main-content" className="flex-1 py-8 sm:py-12 px-4 bg-slate-50">
        <div className="max-w-2xl mx-auto">
          <BreadcrumbNav className="mb-5" items={[{ label: "Home", href: "/" }, { label: "Analyze Your Lease" }]} />
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Analyze Your Lease
            </h1>
            <p className="text-slate-500">
              Paste your lease text or upload a PDF — we&apos;ll translate it
              into plain English.
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Not sure what you&apos;ll get?{" "}
              <Link href="/example-report" className="font-medium text-indigo-600 hover:text-indigo-700 underline underline-offset-2">
                See a sample report
              </Link>
            </p>
          </div>

          {/* The input is the first thing on the page; the disclaimer sits below the card. */}
          <LeaseUploadForm />

          <ul className="mt-5 grid sm:grid-cols-3 gap-3">
            {trustBullets.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <section className="mt-6 bg-white rounded-2xl border border-slate-100 p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-3">What happens to my lease?</h2>
            <ol className="flex flex-col gap-3">
              {whatHappens.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-slate-500">
              Details are in our{" "}
              <Link href="/privacy" className="underline hover:text-slate-700">privacy policy</Link>.{" "}
              <Link href="/lease-analyzer" className="underline hover:text-slate-700">How the AI review works</Link>.
            </p>
          </section>

          <div className="mt-6">
            <DisclaimerBanner />
          </div>
        </div>

        <div className="max-w-2xl mx-auto mt-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <FAQAccordion items={[
            { q: "What file size limit does LeasePlain accept?", a: "LeasePlain accepts PDF files up to 10MB. Most residential lease PDFs are well under 5MB. If your file is larger, try compressing the PDF before uploading." },
            { q: "Can I paste my lease text instead of uploading a PDF?", a: "Yes. Use the text tab to paste your lease text directly. This works well for leases you receive as Word documents, emails, or online forms. Copy the full text, including any addenda, for the most complete analysis." },
            { q: "What happens after I upload my lease?", a: "LeasePlain's AI reads the full document and generates a structured analysis within 30–60 seconds. You'll see a summary, financial terms, red flags, unclear clauses, questions to ask, and negotiation suggestions." },
            { q: "Is my uploaded lease kept private?", a: "Your lease is processed securely to generate your analysis. LeasePlain does not sell your lease data; it is sent to our AI provider only to generate your analysis. Create an account to save and access your analysis history. See our privacy policy for full details." },
            { q: "Can I analyze more than one lease?", a: "Yes. LeasePlain is free, with no paid plan: you can analyze as many leases as you like and every report includes all sections, including financial terms. If you're comparing apartments, run each lease separately." }
          ]} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
