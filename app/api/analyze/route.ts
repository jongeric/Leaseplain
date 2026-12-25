import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { analyzeLeaseWithWorkersAI, type WorkersAiBinding } from "@/lib/workersAi";
import { analyzeLeaseRuleBased } from "@/lib/ruleBasedAnalysis";
import { saveAnalysis } from "@/lib/db";
import { uploadPDF } from "@/lib/r2";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getSessionCookie } from "better-auth/cookies";

export const runtime = "nodejs";
export const maxDuration = 60;

// Emits a clearly-labeled, greppable log when Workers AI fails or hits its
// free daily neuron quota and we degrade to the in-site rule-based engine.
function logAiUnavailable(path: "text" | "pdf", err: unknown): void {
  const msg = err instanceof Error ? err.message : String(err);
  const status =
    typeof (err as { status?: unknown })?.status === "number"
      ? (err as { status: number }).status
      : undefined;
  const lower = msg.toLowerCase();
  const isQuota =
    lower.includes("quota") ||
    lower.includes("neuron") ||
    lower.includes("daily limit") ||
    lower.includes("429");
  const marker = isQuota
    ? "[analyze][AI_QUOTA_REACHED]"
    : "[analyze][AI_UNAVAILABLE]";
  console.error(
    `${marker} path=${path} status=${status ?? "n/a"} — degraded to rule-based fallback:`,
    msg,
  );
}

// Lightweight session lookup directly from D1 — avoids spinning up full auth instance
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function getUserIdFromSession(req: NextRequest, d1: any): Promise<string | null> {
  if (!d1) return null;
  try {
    const rawCookie = getSessionCookie(req);
    if (!rawCookie) return null;
    const sigIdx = rawCookie.lastIndexOf(".");
    const token = sigIdx > 0 ? rawCookie.slice(0, sigIdx) : rawCookie;
    const row = await d1
      .prepare("SELECT userId FROM session WHERE token = ? AND expiresAt > ? LIMIT 1")
      .bind(token, new Date().toISOString())
      .first() as { userId: string } | null;
    return row?.userId ?? null;
  } catch {
    return null;
  }
}

// Pure-JS lightweight fallback for extracting text from simple uncompressed PDFs
// when pdf-parse cannot run in a Cloudflare Worker isolate.
function extractBasicPdfText(buffer: ArrayBuffer): string | null {
  try {
    const bytes = new Uint8Array(buffer);
    // Decode as Latin-1 so byte offsets stay 1:1
    let raw = "";
    const chunkSize = 16384;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      raw += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    const parts: string[] = [];
    // Extract literal strings inside PDF text blocks (BT ... ET)
    const btRe = /BT([\s\S]{1,12000}?)ET/g;
    let m: RegExpExecArray | null;
    while ((m = btRe.exec(raw)) !== null) {
      const block = m[1];
      const strRe = /\(([^()\\]*(?:\\.[^()\\]*)*)\)/g;
      let sm: RegExpExecArray | null;
      while ((sm = strRe.exec(block)) !== null) {
        const cleaned = sm[1]
          .replace(/\\n/g, " ")
          .replace(/\\r/g, " ")
          .replace(/\\t/g, " ")
          .replace(/\\([()\\])/g, "$1")
          .replace(/[^\x20-\x7E]/g, " ")
          .trim();
        if (cleaned.length > 0) parts.push(cleaned);
      }
    }
    const text = parts.join(" ").replace(/\s+/g, " ").trim();
    return text.length >= 100 ? text : null;
  } catch {
    return null;
  }
}

async function extractPdfTextOnServer(buffer: ArrayBuffer): Promise<string | null> {
  // 1. Try pdf-parse dynamically (works in Node / compatible runtimes)
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { PDFParse } = (await import("pdf-parse")) as any;
    if (typeof PDFParse === "function") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const parser = new PDFParse(new Uint8Array(buffer)) as any;
      const pdfDoc = await parser.load();
      const numPages: number = pdfDoc.numPages ?? 0;
      const pages: string[] = [];
      for (let i = 1; i <= numPages; i++) {
        const page = await pdfDoc.getPage(i);
        const content = await page.getTextContent();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const pageText = content.items.map((item: any) => item.str ?? "").join(" ");
        pages.push(pageText);
      }
      const text = pages.join("\n").trim();
      if (text.length >= 100) return text;
    }
  } catch (err) {
    console.warn("[analyze] server pdf-parse unavailable:", err instanceof Error ? err.message : err);
  }

  // 2. Pure-JS fallback for uncompressed text PDFs
  return extractBasicPdfText(buffer);
}

async function runAnalysisPipeline(
  leaseText: string,
  ai: WorkersAiBinding | null,
  path: "text" | "pdf",
) {
  if (ai) {
    try {
      const { analysis, model } = await analyzeLeaseWithWorkersAI(leaseText, ai);
      console.log(`[analyze] Workers AI succeeded path=${path} model=${model}`);
      return {
        analysisData: analysis,
        usedRealAnalysis: true,
        ruleBasedFallback: false,
        analysisSource: "workers-ai" as const,
      };
    } catch (err) {
      logAiUnavailable(path, err);
    }
  }
  // Local dev (no AI binding) or Workers AI unavailable/quota reached:
  // use the upgraded in-site rule-based engine silently without 500s.
  return {
    analysisData: analyzeLeaseRuleBased(leaseText),
    usedRealAnalysis: false,
    ruleBasedFallback: true,
    analysisSource: "rule-based" as const,
  };
}

async function handlePOST(req: NextRequest): Promise<NextResponse> {
  // ── 1. Resolve Cloudflare env bindings (D1 + Workers AI) ────────────────────
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let d1: any = undefined;
  let ai: WorkersAiBinding | null = null;
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx.env as Record<string, unknown>;
    d1 = env.DB;
    if (env.AI && typeof (env.AI as WorkersAiBinding).run === "function") {
      ai = env.AI as WorkersAiBinding;
    }
  } catch { /* local dev — no CF context */ }

  // ── 2. Session ──────────────────────────────────────────────────────────────
  const userId = (await getUserIdFromSession(req, d1)) ?? undefined;

  // ── 3. Parse form data ──────────────────────────────────────────────────────
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch (err) {
    console.error("[analyze] formData parse error:", err);
    return NextResponse.json(
      { error: "Could not read the uploaded file. Please try again." },
      { status: 400 },
    );
  }

  const textField = formData.get("text");
  const fileField = formData.get("file");
  const filenameField = formData.get("filename");

  const id = randomUUID();
  const createdAt = new Date().toISOString();
  let filename: string | undefined =
    typeof filenameField === "string" && filenameField.trim().length > 0
      ? filenameField.trim().slice(0, 200)
      : undefined;
  let pdfKey: string | undefined;
  let leaseTextToSave: string | undefined;
  let result: Awaited<ReturnType<typeof runAnalysisPipeline>>;

  // ── 4a. Text path (paste or browser-extracted/OCR'd PDF text) ───────────────
  if (textField && typeof textField === "string") {
    const leaseText = textField.trim();

    if (leaseText.length < 100) {
      return NextResponse.json(
        { error: "Lease text is too short. Please provide more complete lease content (at least 100 characters)." },
        { status: 400 },
      );
    }

    leaseTextToSave = leaseText;
    result = await runAnalysisPipeline(leaseText, ai, "text");

  // ── 4b. Direct PDF upload path ──────────────────────────────────────────────
  } else if (fileField && fileField instanceof Blob) {
    const file = fileField as File;
    filename = filename ?? file.name;

    if (file.type && file.type !== "application/pdf") {
      return NextResponse.json({ error: "Only PDF files are supported." }, { status: 400 });
    }
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "File too large. Maximum size is 10MB." }, { status: 400 });
    }

    let buffer: ArrayBuffer;
    try {
      buffer = await file.arrayBuffer();
    } catch (err) {
      console.error("[analyze] arrayBuffer error:", err);
      return NextResponse.json({ error: "Could not read the PDF file. Please try again." }, { status: 400 });
    }

    // Upload to R2 (best-effort — never blocks analysis)
    try {
      const key = `leases/${randomUUID()}.pdf`;
      pdfKey = (await uploadPDF(key, buffer)) ?? undefined;
    } catch (err) {
      console.warn("[analyze] R2 upload failed (non-fatal):", err);
    }

    const extractedText = await extractPdfTextOnServer(buffer);
    if (!extractedText) {
      // Never return a 500 for an image-only / unreadable PDF.
      return NextResponse.json(
        {
          error:
            "We couldn't extract readable text from this PDF (it looks like a scan or photo). Please upload it on the upload page so your browser can run text recognition, use a text-searchable PDF, or paste your lease text directly.",
        },
        { status: 422 },
      );
    }

    leaseTextToSave = extractedText;
    result = await runAnalysisPipeline(extractedText, ai, "pdf");

  } else {
    return NextResponse.json(
      { error: "Please provide lease text or a PDF file." },
      { status: 400 },
    );
  }

  // ── 5. Persist report to D1 (including ruleBasedFallback & analysisSource) ──
  try {
    await saveAnalysis({
      id,
      createdAt,
      filename,
      pdfKey,
      userId,
      rawText: leaseTextToSave,
      teaser: false,
      ruleBasedFallback: result.ruleBasedFallback,
      analysisSource: result.analysisSource,
      ...result.analysisData,
    });
  } catch (err) {
    console.error("[analyze] saveAnalysis error:", err);
    // non-fatal — still return analysis to user
  }

  return NextResponse.json({
    id,
    teaser: false,
    usedRealAnalysis: result.usedRealAnalysis,
    ruleBasedFallback: result.ruleBasedFallback,
    analysisSource: result.analysisSource,
    analysis: result.analysisData,
  });
}

export async function POST(req: NextRequest) {
  try {
    return await handlePOST(req);
  } catch (err) {
    console.error("[analyze] Unhandled route error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 },
    );
  }
}
