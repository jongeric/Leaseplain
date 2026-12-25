"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Upload, FileText, Type, AlertCircle, Loader2, X, CheckCircle, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { track, trackCtaClick, setPendingAnalysisCompleted } from "@/lib/analytics";
import { LEASE_CHECK_PRIVACY } from "@/lib/cta";

type InputMode = "paste" | "upload";

const MAX_OCR_PAGES = 6;

async function ocrPdfPages(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pdf: any,
  onProgress: (status: string) => void,
): Promise<string | null> {
  const totalToScan = Math.min(pdf.numPages ?? 0, MAX_OCR_PAGES);
  if (totalToScan <= 0) return null;

  onProgress(`Scanning PDF pages (1 of ${totalToScan})…`);
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("eng");
  try {
    const ocrPages: string[] = [];
    for (let i = 1; i <= totalToScan; i++) {
      onProgress(`Scanning PDF page ${i} of ${totalToScan}…`);
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 1.5 });
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      const ctx = canvas.getContext("2d");
      if (!ctx) continue;
      await page.render({ canvasContext: ctx, viewport }).promise;
      const { data } = await worker.recognize(canvas);
      if (data?.text?.trim()) {
        ocrPages.push(data.text.trim());
      }
      // Free canvas memory promptly on mobile browsers
      canvas.width = 0;
      canvas.height = 0;
    }
    const combined = ocrPages.join("\n\n").trim();
    return combined.length >= 100 ? combined : null;
  } finally {
    await worker.terminate();
  }
}

async function extractTextFromPDF(
  file: File,
  onProgress: (status: string) => void,
): Promise<{ text: string | null; pageCount: number | null; usedOcr: boolean }> {
  try {
    onProgress("Reading PDF…");
    const pdfjsLib = await import("pdfjs-dist");
    // Use the local worker copied to /public — avoids CDN version mismatches
    pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
    const pages: string[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((item: any) => item.str ?? "")
        .join(" ");
      pages.push(pageText);
    }

    const text = pages.join("\n").trim();
    if (text.length >= 100) {
      return { text, pageCount: pdf.numPages, usedOcr: false };
    }

    // Scanned / image-only PDF: run lazy-loaded browser OCR (100% free, client-side)
    try {
      const ocrText = await ocrPdfPages(pdf, onProgress);
      if (ocrText) {
        return { text: ocrText, pageCount: pdf.numPages, usedOcr: true };
      }
    } catch (ocrErr) {
      console.warn("[upload] Client-side OCR failed:", ocrErr);
    }

    return { text: null, pageCount: pdf.numPages, usedOcr: false };
  } catch (err) {
    console.warn("[upload] PDF text extraction failed:", err);
    return { text: null, pageCount: null, usedOcr: false };
  }
}

interface LeaseUploadFormProps {
  /** `page_type` sent with the submit cta_click event. */
  pageType?: string;
  /** `cta_id` sent with the submit cta_click event. */
  submitCtaId?: string;
  /** Height of the paste box. */
  textareaRows?: number;
}

/**
 * The paste/upload lease form (card only, no page chrome). Used on /upload and
 * embedded above the fold on /lease-analyzer. Posts to /api/analyze and
 * redirects to /analysis/<id>.
 */
export default function LeaseUploadForm({
  pageType = "upload",
  submitCtaId = "upload_analyze_submit",
  textareaRows = 14,
}: LeaseUploadFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<InputMode>("paste");
  const [leaseText, setLeaseText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState<string | null>(null);
  const [usedOcr, setUsedOcr] = useState(false);
  const [extractStatus, setExtractStatus] = useState("Reading PDF…");
  const [dragOver, setDragOver] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pageCountRef = useRef<number | null>(null);
  const textStartTrackedRef = useRef(false);

  const trackTextStarted = () => {
    if (textStartTrackedRef.current) return;
    textStartTrackedRef.current = true;
    track("lease_upload_started", { method: "text" });
  };

  const processFile = async (selected: File) => {
    if (selected.type !== "application/pdf") {
      setError("Only PDF files are supported.");
      track("lease_analysis_failed", { error_type: "invalid_file_type" });
      return;
    }
    if (selected.size > 10 * 1024 * 1024) {
      setError("File too large. Maximum size is 10MB.");
      track("lease_analysis_failed", { error_type: "file_too_large" });
      return;
    }
    track("lease_upload_started", { method: "pdf" });
    pageCountRef.current = null;
    setFile(selected);
    setError(null);
    setExtractedText(null);
    setUsedOcr(false);
    setExtractStatus("Reading PDF…");
    setExtracting(true);
    const { text, pageCount, usedOcr: didOcr } = await extractTextFromPDF(selected, setExtractStatus);
    pageCountRef.current = pageCount;
    setExtractedText(text);
    setUsedOcr(didOcr);
    setExtracting(false);
    if (!text) {
      console.warn("[upload] No readable text extracted from PDF");
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) processFile(dropped);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) processFile(selected);
  };

  const handleSubmit = async () => {
    setError(null);

    if (mode === "paste" && leaseText.trim().length < 100) {
      setError("Please paste at least 100 characters of your lease text.");
      return;
    }
    if (mode === "upload" && !file) {
      setError("Please select a PDF file to upload.");
      return;
    }
    if (extracting) {
      setError("Still reading the PDF — please wait a moment.");
      return;
    }

    setLoading(true);
    const startedAt = Date.now();
    const method = mode === "paste" ? "text" : "pdf";
    let errorType = "network_error";

    try {
      const formData = new FormData();

      if (mode === "paste") {
        formData.append("text", leaseText);
      } else if (file) {
        if (extractedText) {
          formData.append("text", extractedText);
          formData.append("filename", file.name);
        } else {
          formData.append("file", file);
        }
      }

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        errorType =
          res.status === 504 || res.status === 524 ? "timeout"
          : res.status === 429 ? "rate_limited"
          : res.status >= 500 ? "server_error"
          : "bad_request";
        const data = await res.json().catch(() => null);
        const msg = data?.error ||
          (res.status === 524 || res.status === 504 ? "Analysis timed out. Please try again — it's usually faster on the second attempt." : null) ||
          `Analysis failed (${res.status}). Please try again.`;
        throw new Error(msg);
      }

      errorType = "invalid_response";
      const data = await res.json();
      if (data?.id) {
        const completedParams: Record<string, string | number> = {
          method,
          duration_ms: Date.now() - startedAt,
        };
        if (method === "pdf" && pageCountRef.current) completedParams.page_count = pageCountRef.current;
        setPendingAnalysisCompleted(data.id, completedParams);
      }
      if (data.analysis) {
        sessionStorage.setItem(
          `lp_analysis_${data.id}`,
          JSON.stringify({
            teaser: data.teaser,
            ruleBasedFallback: data.ruleBasedFallback ?? false,
            analysisSource: data.analysisSource,
            ...data.analysis,
          })
        );
      }
      router.push(`/analysis/${data.id}${data.teaser ? "?teaser=1" : ""}`);
    } catch (err) {
      track("lease_analysis_failed", { error_type: errorType, method });
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      {/* Mode toggle */}
      <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-6">
        <button
          type="button"
          aria-pressed={mode === "paste"}
          onClick={() => { setMode("paste"); setFile(null); setExtractedText(null); setUsedOcr(false); setError(null); }}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-colors",
            mode === "paste"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-700"
          )}
        >
          <Type className="w-4 h-4" />
          Paste Text
        </button>
        <button
          type="button"
          aria-pressed={mode === "upload"}
          onClick={() => { setMode("upload"); setLeaseText(""); setError(null); }}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-colors",
            mode === "upload"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-700"
          )}
        >
          <Upload className="w-4 h-4" />
          Upload PDF
        </button>
      </div>

      {/* Paste mode */}
      {mode === "paste" && (
        <div>
          <label htmlFor="lease-text-input" className="block text-sm font-medium text-slate-700 mb-2">
            Paste your lease text
          </label>
          <textarea
            id="lease-text-input"
            value={leaseText}
            onChange={(e) => {
              setLeaseText(e.target.value);
              setError(null);
              if (e.target.value.trim().length >= 100) trackTextStarted();
            }}
            onPaste={(e) => {
              if (e.clipboardData.getData("text").trim().length > 0) trackTextStarted();
            }}
            placeholder="Paste the full text of your residential lease agreement here. The more complete the text, the better the analysis..."
            rows={textareaRows}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 resize-none leading-relaxed"
          />
          <p className="text-xs text-slate-400 mt-1.5">
            {leaseText.length} characters
            {leaseText.length > 0 && leaseText.length < 100 && (
              <span className="text-amber-500 ml-1">— minimum 100 required</span>
            )}
          </p>
        </div>
      )}

      {/* Upload mode */}
      {mode === "upload" && (
        <div>
          <div
            role={file ? undefined : "button"}
            tabIndex={file ? undefined : 0}
            aria-label={file ? undefined : "Upload PDF lease file"}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => !file && fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (!file && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={cn(
              "border-2 border-dashed rounded-xl p-10 text-center transition-colors",
              file ? "cursor-default" : "cursor-pointer",
              dragOver
                ? "border-indigo-400 bg-indigo-50"
                : file
                ? "border-green-300 bg-green-50"
                : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
            )}
          >
            {file ? (
              <div className="flex flex-col items-center gap-2">
                <FileText className="w-8 h-8 text-green-500" />
                <p className="font-medium text-slate-800 text-sm">{file.name}</p>
                <p className="text-xs text-slate-400">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
                {extracting && (
                  <p className="text-xs text-indigo-600 flex items-center gap-1">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    {extractStatus}
                  </p>
                )}
                {!extracting && extractedText && (
                  <p className="text-xs text-green-600 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    {usedOcr
                      ? `Scanned PDF read — ${Math.max(1, Math.round(extractedText.length / 1000))}k characters recognized`
                      : `Ready — ${Math.max(1, Math.round(extractedText.length / 1000))}k characters extracted`}
                  </p>
                )}
                {!extracting && !extractedText && file && (
                  <p className="text-xs text-amber-600">
                    Could not read text from this PDF — try a clearer scan or paste text
                  </p>
                )}
                <button
                  onClick={(e) => { e.stopPropagation(); setFile(null); setExtractedText(null); setUsedOcr(false); }}
                  className="mt-1 text-xs text-red-500 hover:underline flex items-center gap-1"
                >
                  <X className="w-3 h-3" /> Remove
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <Upload className="w-8 h-8 text-slate-400" />
                <div>
                  <p className="font-medium text-slate-700 text-sm">
                    Drop your PDF here
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    or click to browse — PDF only, max 10MB (text &amp; scanned PDFs supported)
                  </p>
                </div>
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      )}

      {/* Privacy line */}
      <p className="mt-3 flex items-start gap-1.5 text-xs text-slate-500">
        <Lock className="w-3.5 h-3.5 mt-px flex-shrink-0" aria-hidden="true" />
        <span>
          {LEASE_CHECK_PRIVACY}. Your lease is sent securely to our servers to generate your report.{" "}
          <Link href="/privacy" className="underline hover:text-slate-700">Privacy policy</Link>
        </span>
      </p>

      {/* Error message */}
      {error && (
        <div role="alert" className="mt-4 flex items-start gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <div>
            <p>{error}</p>
            {mode === "upload" && (
              <p className="mt-2 text-red-800">
                No report was created. You can press <strong>Analyze My Lease</strong> to try again, choose a different PDF, or{" "}
                <button
                  type="button"
                  className="underline font-semibold hover:text-red-900"
                  onClick={() => { setMode("paste"); setFile(null); setExtractedText(null); setUsedOcr(false); setError(null); }}
                >
                  paste your lease text instead
                </button>
                .
              </p>
            )}
          </div>
        </div>
      )}

      {/* Submit */}
      <button
        onClick={() => {
          trackCtaClick({ cta_id: submitCtaId, page_type: pageType });
          handleSubmit();
        }}
        disabled={loading || extracting}
        className="mt-6 w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-3.5 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Analyzing your lease…
          </>
        ) : extracting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            {extractStatus}
          </>
        ) : (
          <>
            <FileText className="w-4 h-4" />
            Analyze My Lease
          </>
        )}
      </button>

      <p className="text-center text-xs text-slate-400 mt-4">
        Analysis usually takes 10–25 seconds. Not legal advice.
      </p>
    </div>
  );
}
