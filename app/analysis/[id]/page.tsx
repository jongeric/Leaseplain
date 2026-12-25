import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { getServerSession } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import AnalysisContent from "./AnalysisContent";
import ShareButton from "./ShareButton";
import { getAnalysisById } from "@/lib/db";
import { FileText, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Lease Analysis Report | LeasePlain",
  description: "View your plain-English lease analysis — red flags, financial terms, unclear clauses, and questions to ask your landlord.",
  robots: { index: false, follow: false },
};

export default async function AnalysisPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Check session so logged-out renters aren't sent to a login wall on 'Back to Dashboard'
  const [fromDB, session] = await Promise.all([
    getAnalysisById(id),
    getServerSession(await headers()),
  ]);
  // LeasePlain is free — every analysis is shown in full, no paywall.
  const isTeaser = false;

  const filename = fromDB?.filename;
  const createdAt = fromDB?.createdAt ?? new Date().toISOString();

  return (
    <div className="flex flex-col min-h-full">
      <Navbar />

      <main id="main-content" className="flex-1 py-10 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <Link
            href={session ? "/dashboard" : "/upload"}
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            {session ? "Back to Dashboard" : "Analyze Another Lease"}
          </Link>

          {/* Header */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Lease Analysis Report</h1>
                {filename && <p className="text-sm text-slate-400 mt-0.5">{filename}</p>}
                <p className="text-xs text-slate-400 mt-1">
                  Analyzed{" "}
                  {new Date(createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>

          <DisclaimerBanner />

          <div className="mt-4">
            <AnalysisContent id={id} isTeaser={isTeaser} />
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link href="/upload" className="flex-1 text-center bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition-colors text-sm">
              Analyze Another Lease
            </Link>
            <ShareButton id={id} />
            <Link
              href={session ? "/dashboard" : "/"}
              className="flex-1 text-center bg-white border border-slate-200 text-slate-700 font-semibold py-3 rounded-xl hover:bg-slate-50 transition-colors text-sm"
            >
              {session ? "Back to Dashboard" : "Back to Home"}
            </Link>
          </div>

          <p className="text-center text-xs text-slate-400 mt-6">
            <strong>Disclaimer:</strong> This analysis is for informational purposes only and is not legal advice. Always consult a licensed lawyer or paralegal before signing any lease agreement.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
