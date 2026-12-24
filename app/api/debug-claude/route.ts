import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getCloudflareContext } from "@opennextjs/cloudflare";

// TEMPORARY diagnostic endpoint. Makes one tiny Claude call to surface why the
// live analyzer falls back to rule-based. Returns only error class/status/message
// — never the API key (only its prefix, as /api/debug-env already does).
// Remove after diagnosis.
export const runtime = "nodejs";
export const maxDuration = 30;

export async function GET() {
  let cfApiKey: string | undefined;
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx.env as Record<string, unknown>;
    if (typeof env.ANTHROPIC_API_KEY === "string" && env.ANTHROPIC_API_KEY.length > 0) {
      cfApiKey = env.ANTHROPIC_API_KEY;
    }
  } catch { /* local */ }

  const apiKey = cfApiKey ?? process.env.ANTHROPIC_API_KEY;
  const base: Record<string, unknown> = {
    keyPresent: !!apiKey,
    keyPrefix: apiKey?.slice(0, 7) ?? "n/a",
    keyLength: apiKey?.length ?? 0,
    model: "claude-sonnet-4-6",
  };

  if (!apiKey) return NextResponse.json({ ...base, ok: false, reason: "no_key" });

  try {
    const client = new Anthropic({ apiKey, timeout: 20000, maxRetries: 0 });
    const msg = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 16,
      messages: [{ role: "user", content: "Reply with the single word OK." }],
    });
    const first = msg.content[0];
    return NextResponse.json({
      ...base,
      ok: true,
      stopReason: msg.stop_reason,
      replyType: first?.type,
      reply: first?.type === "text" ? first.text.slice(0, 40) : null,
    });
  } catch (err: unknown) {
    const e = err as { name?: string; status?: number; message?: string; error?: unknown };
    return NextResponse.json({
      ...base,
      ok: false,
      errorName: e?.name ?? "unknown",
      errorStatus: e?.status ?? null,
      errorMessage: (e?.message ?? String(err)).slice(0, 400),
    });
  }
}
