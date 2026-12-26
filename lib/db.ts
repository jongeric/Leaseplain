/**
 * Cloudflare D1 database helpers.
 *
 * In production these run inside a Cloudflare Worker/Pages Function
 * where the D1Database binding `DB` is read from the Cloudflare request context.
 *
 * For local Next.js dev, calls fall through to the mock layer.
 */

import { getCloudflareContext } from "@opennextjs/cloudflare";
import { LeaseAnalysis } from "./types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type D1Database = any;

async function getDB(): Promise<D1Database | null> {
  // On Cloudflare (OpenNext) bindings such as D1 live on the request context's
  // env; only string vars are copied into process.env, so process.env.DB is
  // always undefined in production. Resolve it the same way lib/auth.ts does.
  try {
    const ctx = await getCloudflareContext({ async: true });
    const db = (ctx.env as Record<string, unknown>).DB;
    if (db) return db;
  } catch { /* local dev — no CF context */ }
  // Local Next.js dev: bindings are undefined.
  return (process.env as Record<string, unknown>).DB ?? null;
}

function sanitizePublicAnalysis(raw: Record<string, unknown>): LeaseAnalysis {
  // Strip private / internal fields that may exist on older stored rows.
  const rest = { ...raw };
  delete rest.rawText;
  delete rest.userId;
  delete rest.pdfKey;
  return rest as unknown as LeaseAnalysis;
}

export async function saveAnalysis(
  analysis: Omit<LeaseAnalysis, "id"> & { id: string; userId?: string; rawText?: string; pdfKey?: string }
): Promise<void> {
  const db = await getDB();
  if (!db) return; // no-op in local dev

  const { userId, rawText, pdfKey: _pdfKey, ...publicAnalysis } = analysis;
  void _pdfKey;

  await db
    .prepare(
      `INSERT INTO analyses (id, user_id, filename, raw_text, result_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .bind(
      analysis.id,
      userId ?? null,
      analysis.filename ?? null,
      rawText ?? null,
      JSON.stringify(publicAnalysis),
      analysis.createdAt
    )
    .run();
}

export async function getAnalysisById(id: string): Promise<LeaseAnalysis | null> {
  const db = await getDB();
  if (!db) return null;

  const row = await db
    .prepare("SELECT result_json FROM analyses WHERE id = ?")
    .bind(id)
    .first() as { result_json: string } | null;

  if (!row) return null;
  return sanitizePublicAnalysis(JSON.parse(row.result_json) as Record<string, unknown>);
}

export async function countAnalysesThisMonth(userId: string): Promise<number> {
  const db = await getDB();
  if (!db) return 0;

  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const row = await db
    .prepare(
      "SELECT COUNT(*) as count FROM analyses WHERE user_id = ? AND created_at >= ?"
    )
    .bind(userId, startOfMonth.toISOString())
    .first() as { count: number } | null;

  return row?.count ?? 0;
}

export async function listAnalysesByUser(userId: string): Promise<LeaseAnalysis[]> {
  const db = await getDB();
  if (!db) return [];

  const { results } = await db
    .prepare(
      "SELECT result_json FROM analyses WHERE user_id = ? ORDER BY created_at DESC LIMIT 50"
    )
    .bind(userId)
    .all() as { results: { result_json: string }[] };

  return results.map((r: { result_json: string }) =>
    sanitizePublicAnalysis(JSON.parse(r.result_json) as Record<string, unknown>)
  );
}
