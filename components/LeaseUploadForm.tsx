"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Upload,
  FileText,
  Type,
  Loader2,
  AlertCircle,
  X,
  CheckCircle,
  Lock,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LEASE_CHECK_PRIVACY } from "@/lib/cta";
import { track, trackCtaClick, setPendingAnalysisCompleted } from "@/lib/analytics";

type InputMode = "upload" | "paste";

const SAMPLE_LEASE_EXCERPT = `RESIDENTIAL TENANCY AGREEMENT (ONTARIO)
Property: 412 King Street West, Unit 804, Toronto, ON
Term: 12 months starting May 1, 2026 to April 30, 2027
Monthly Rent: $2,450.00 due on the 1st of each month.

1. DEPOSITS: Tenant shall pay a last month's rent deposit of $2,450.00 plus a non-refundable $500.00 damage and cleaning deposit prior to move-in.
2. PETS: No pets of any kind are permitted on the premises. Any breach results in automatic termination of this lease.
3. LANDLORD ENTRY: Landlord or agent may enter the unit at any time without prior notice for inspections or showings.
4. REPAIRS: Tenant is responsible for all interior and structural repairs up to $500 per incident, including plumbing and heating.`;

interface ExtractResult {
  text: string | null;
  pageCount: number | null;
  usedOcr: boolean;
}

const MAX_OCR_PAGES = 10;

async function extractTextFromPDF(
  file: File,
  onStatus?: (msg: string) => void
): Promise<ExtractResult> {
  try {
    onStatus?.("Reading PDF…");
    const pdfjsLib = await import("pdfjs-dist");
    pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const pages: string[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items
        .map((item) => ("str" in item ? item.str : ""))
        .join(" ");
      pages.push(pageText);
    }

    const combined = pages.join("\n\n").trim();
    if (combined.length >= 100) {
      return { text: combined, pageCount: pdf.numPages, usedOcr: false };
    }

    // Scanned / image-only PDF: run browser-side OCR (loaded lazily so normal PDFs stay fast)
    const pagesToOcr = Math.min(pdf.numPages, MAX_OCR_PAGES);
    onStatus?.(`Scanned PDF detected — running OCR (page 1/${pagesToOcr})…`);
    const { createWorker } = await import("tesseract.js");
    const worker = await createWorker("eng");
    const ocrPages: string[] = [];

    try {
      for (let i = 1; i <= pagesToOcr; i++) {
        onStatus?.(`Reading scanned PDF (page ${i}/${pagesToOcr})…`);
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 1.8 });
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const ctx = canvas.getContext("2d");
        if (!ctx) continue;
        await page.render({ canvas, canvasContext: ctx, viewport }).promise;
        const {
          data: { text },
        } = await worker.recognize(canvas);
        if (text?.trim()) ocrPages.push(text.trim());
      }
    } finally {
      await worker.terminate();
    }

    const ocrCombined = ocrPages.join("\n\n").trim();
    if (ocrCombined.length >= 100) {
      return { text: ocrCombined, pageCount: pdf.numPages, usedOcr: true };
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
  /** Initial active tab. Defaults to "upload" (PDF dropzone). */
  defaultMode?: InputMode;
}

/**
 * The upload/paste lease form (card only, no page chrome). Used on /upload and
 * embedded above the fold on /lease-analyzer. Posts to /api/analyze and
 * redirects to /analysis/<id>.
 */
export default function LeaseUploadForm({
  pageType = "upload",
  submitCtaId = "upload_analyze_submit",
  textareaRows = 9,
  defaultMode = "upload",
}: LeaseUploadFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadTabRef = useRef<HTMLButtonElement>(null);
  const pasteTabRef = useRef<HTMLButtonElement>(null);

  const [mode, setMode] = useState<InputMode>(defaultMode);
  const [leaseText, setLeaseText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState<string | null>(null);
  const [pageCount, setPageCount] = useState<number | null>(null);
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

  const clearFile = () => {
    setFile(null);
    setExtractedText(null);
    setPageCount(null);
    pageCountRef.current = null;
    setUsedOcr(false);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const switchMode = (next: InputMode) => {
    if (next === mode) return;
    setMode(next);
    setError(null);
    if (next === "paste") {
      clearFile();
    } else {
      setLeaseText("");
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, current: InputMode) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next: InputMode = current === "upload" ? "paste" : "upload";
      switchMode(next);
      (next === "upload" ? uploadTabRef : pasteTabRef).current?.focus();
    }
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
    setPageCount(null);
    setFile(selected);
    setError(null);
    setExtractedText(null);
    setUsedOcr(false);
    setExtractStatus("Reading PDF…");
    setExtracting(true);
    const { text, pageCount: pages, usedOcr: didOcr } = await extractTextFromPDF(
      selected,
      setExtractStatus
    );
    pageCountRef.current = pages;
    setPageCount(pages);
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

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    trackCtaClick({ cta_id: submitCtaId, page_type: pageType });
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
          res.status === 504 || res.status === 524
            ? "timeout"
            : res.status === 429
            ? "rate_limited"
            : res.status >= 500
            ? "server_error"
            : "bad_request";
        const data = await res.json().catch(() => null);
        const msg =
          data?.error ||
          (res.status === 524 || res.status === 504
            ? "Analysis timed out. Please try again — it's usually faster on the second attempt."
            : null) ||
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
        if (method === "pdf" && pageCountRef.current)
          completedParams.page_count = pageCountRef.current;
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

  const trimmedLen = leaseText.trim().length;
  const pasteReady = trimmedLen >= 100;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface rounded-2xl border border-line shadow-sm p-5 sm:p-7"
    >
      {/* Mode switcher */}
      <div
        role="tablist"
        aria-label="Choose how to provide your lease"
        className="grid grid-cols-2 gap-1.5 p-1.5 bg-surface-3/80 border border-line/80 rounded-xl mb-5"
      >
        <button
          ref={uploadTabRef}
          type="button"
          role="tab"
          id="tab-upload-pdf"
          aria-selected={mode === "upload"}
          aria-controls="panel-upload-pdf"
          tabIndex={mode === "upload" ? 0 : -1}
          onClick={() => switchMode("upload")}
          onKeyDown={(e) => handleTabKeyDown(e, "upload")}
          className={cn(
            "flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
            mode === "upload"
              ? "bg-surface text-ink shadow-sm ring-1 ring-line"
              : "text-muted hover:text-ink"
          )}
        >
          <Upload className="w-4 h-4" aria-hidden="true" />
          Upload PDF
        </button>
        <button
          ref={pasteTabRef}
          type="button"
          role="tab"
          id="tab-paste-text"
          aria-selected={mode === "paste"}
          aria-controls="panel-paste-text"
          tabIndex={mode === "paste" ? 0 : -1}
          onClick={() => switchMode("paste")}
          onKeyDown={(e) => handleTabKeyDown(e, "paste")}
          className={cn(
            "flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
            mode === "paste"
              ? "bg-surface text-ink shadow-sm ring-1 ring-line"
              : "text-muted hover:text-ink"
          )}
        >
          <Type className="w-4 h-4" aria-hidden="true" />
          Paste Lease Text
        </button>
      </div>

      {/* Upload PDF mode */}
      {mode === "upload" && (
        <div role="tabpanel" id="panel-upload-pdf" aria-labelledby="tab-upload-pdf">
          <div
            role={file ? undefined : "button"}
            tabIndex={file ? undefined : 0}
            aria-label={file ? undefined : "Upload PDF lease file"}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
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
              "min-h-[216px] sm:min-h-[232px] flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-6 sm:p-8 text-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              file ? "cursor-default" : "cursor-pointer",
              dragOver
                ? "border-accent bg-accent-soft/60 ring-2 ring-accent/30"
                : file
                ? "border-emerald-300 dark:border-emerald-700/70 bg-emerald-50/60 dark:bg-emerald-950/25"
                : "border-line bg-surface-2/50 hover:border-accent hover:bg-accent-soft/30"
            )}
          >
            {file ? (
              <div className="w-full max-w-md flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                  <FileText className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="min-w-0 w-full">
                  <p className="font-semibold text-ink text-sm truncate" title={file.name}>
                    {file.name}
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    {(file.size / 1024).toFixed(1)} KB
                    {pageCount ? ` · ${pageCount} ${pageCount === 1 ? "page" : "pages"}` : ""}
                  </p>
                </div>

                {extracting && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-brand dark:text-accent bg-surface px-3 py-1.5 rounded-full border border-line">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    {extractStatus}
                  </p>
                )}
                {!extracting && extractedText && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 bg-surface px-3 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                    <CheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    {usedOcr
                      ? `Scanned PDF read · ${Math.max(1, Math.round(extractedText.length / 1000))}k chars recognized`
                      : `Ready · ${Math.max(1, Math.round(extractedText.length / 1000))}k chars extracted`}
                  </p>
                )}
                {!extracting && !extractedText && file && (
                  <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-2">
                    Could not read text from this PDF — try a clearer scan or paste your lease text.
                  </p>
                )}

                <div className="flex items-center gap-3 mt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-ink bg-surface hover:bg-surface-3 border border-line px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <RefreshCw className="w-3 h-3" aria-hidden="true" />
                    Replace PDF
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      clearFile();
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400 hover:underline px-2 py-1.5"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 max-w-sm">
                <div className="w-12 h-12 rounded-xl bg-accent-soft text-accent-fg dark:text-accent flex items-center justify-center">
                  <Upload className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-ink text-base">
                    Drop your lease PDF here
                  </p>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    Text-based &amp; scanned PDFs supported · Max 10 MB
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink bg-surface border border-line px-3.5 py-2 rounded-lg shadow-2xs">
                  Choose PDF file
                </span>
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

      {/* Paste Text mode */}
      {mode === "paste" && (
        <div role="tabpanel" id="panel-paste-text" aria-labelledby="tab-paste-text">
          <div className="flex items-center justify-between gap-2 mb-2">
            <label htmlFor="lease-text-input" className="text-sm font-semibold text-ink">
              Paste your lease text
            </label>
            {leaseText.length > 0 ? (
              <button
                type="button"
                onClick={() => {
                  setLeaseText("");
                  setError(null);
                }}
                className="text-xs font-medium text-muted hover:text-ink underline underline-offset-2"
              >
                Clear text
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setLeaseText(SAMPLE_LEASE_EXCERPT);
                  setError(null);
                  trackTextStarted();
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--link)] hover:underline underline-offset-2"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Try a sample clause
              </button>
            )}
          </div>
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
            placeholder="Paste the full text of your residential lease agreement here — including addenda and house rules for the most complete review..."
            rows={textareaRows}
            className="w-full bg-surface-2/60 border border-line rounded-xl px-4 py-3 text-sm text-ink placeholder:text-subtle focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent resize-y leading-relaxed transition-colors"
          />
          <div className="flex items-center justify-between gap-2 text-xs mt-1.5">
            <span className="text-muted">
              {leaseText.length.toLocaleString()} characters
            </span>
            {trimmedLen === 0 ? (
              <span className="text-subtle">Minimum 100 characters</span>
            ) : pasteReady ? (
              <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-300">
                <CheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Ready to analyze
              </span>
            ) : (
              <span className="font-medium text-amber-700 dark:text-amber-300">
                {100 - trimmedLen} more characters needed
              </span>
            )}
          </div>
        </div>
      )}

      {/* Privacy line */}
      <p className="mt-4 flex items-start gap-2 text-xs text-muted leading-relaxed">
        <Lock className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-subtle" aria-hidden="true" />
        <span>
          {LEASE_CHECK_PRIVACY}. Your lease is sent securely to our servers to generate your report.{" "}
          <Link href="/privacy" className="text-[var(--link)] underline underline-offset-2 hover:opacity-80">
            Privacy policy
          </Link>
        </span>
      </p>

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl p-3.5"
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p>{error}</p>
            {mode === "upload" && (
              <p className="mt-1.5 text-xs text-red-800 dark:text-red-200">
                No report was created. You can try again, choose a different PDF, or{" "}
                <button
                  type="button"
                  className="underline font-semibold"
                  onClick={() => switchMode("paste")}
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
        type="submit"
        disabled={loading || extracting}
        className="mt-5 w-full flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-brand-fg dark:bg-accent dark:text-accent-fg dark:hover:opacity-95 font-semibold text-sm sm:text-base py-3.5 px-5 rounded-xl shadow-xs transition-all disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Analyzing your lease…
          </>
        ) : extracting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            {extractStatus}
          </>
        ) : (
          <>
            <FileText className="w-4 h-4" aria-hidden="true" />
            Analyze My Lease
          </>
        )}
      </button>

      <p className="text-center text-xs text-subtle mt-3">
        Usually takes 10–25 seconds · Plain-English information, not legal advice.
      </p>
    </form>
  );
}
