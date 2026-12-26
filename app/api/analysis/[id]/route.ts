import { NextRequest, NextResponse } from "next/server";
import { getAnalysisById } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const analysis = await getAnalysisById(id);
  if (!analysis) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const safe = { ...(analysis as unknown as Record<string, unknown>) };
  delete safe.rawText;
  delete safe.userId;
  delete safe.pdfKey;
  return NextResponse.json(safe);
}
