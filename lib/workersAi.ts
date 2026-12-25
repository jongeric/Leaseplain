import type { FinancialTerm, LeaseAnalysis, RedFlag, UnclearClause } from "./types";

export interface WorkersAiBinding {
  run(model: string, inputs: Record<string, unknown>): Promise<unknown>;
}

// Primary model: Llama 3.3 70B FP8 Fast — strong legal/lease clause reasoning,
// zero data retention, ~325 neurons per lease (~30 leases/day within the 10,000
// free neurons/day tier).
export const PRIMARY_WORKERS_AI_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

// Secondary model: Llama 4 Scout 17B 16E — 131K context window, ~165 neurons per
// lease (~60 leases/day free). Used automatically for very long leases (>45k chars)
// or if the primary model fails/times out.
export const SECONDARY_WORKERS_AI_MODEL = "@cf/meta/llama-4-scout-17b-16e-instruct";

const MAX_CHARS_70B = 45_000;
const MAX_CHARS_SCOUT = 120_000;

const SYSTEM_PROMPT = `You are a residential lease clarity assistant for renters in Canada and the United States. You do NOT provide legal advice. You translate dense lease language into plain English so tenants understand their money, rights, and risks before signing.

Rules:
1. Return ONLY valid JSON matching the exact schema requested. No markdown fences, no commentary outside JSON.
2. Detect the province or state if mentioned in the lease (e.g., Ontario, British Columbia, Alberta, Quebec, California, New York, Texas) and flag clauses that conflict with common tenant protections there (for example: damage/security deposits or no-pets clauses in Ontario, landlord entry without 24-hour notice, non-refundable deposits, tenant responsibility for structural/major repairs, automatic termination or lockout without tribunal/court order, waiver of statutory rights or habitability, illegal late fees, mandatory post-dated cheques).
3. Be accurate about negations: NEVER say a landlord must give advance notice if the lease actually says "without notice" or "at any time".
4. Assign severity accurately:
   - "high": illegal/unenforceable clauses, non-refundable security/damage deposits, entry without proper notice, shifting structural/major repairs to tenant, automatic eviction/lockout, waiving statutory rights/habitability, arbitrary rent increases.
   - "medium": strict penalties, high late fees, blanket sublet bans, automatic renewals, guest restrictions, one-sided legal fee shifting.
   - "low": standard cautions worth clarifying (e.g. mandatory renter\'s insurance, pet rules where lawful).
5. In "unclearClauses", list important missing or vague items (e.g. missing entry notice period, missing deposit return timeline, unclear utility split, missing renewal terms).
6. Keep descriptions concise, specific to this lease\'s wording, and easy for a non-lawyer to understand.`;

const USER_PROMPT_PREFIX = `Analyze this residential lease agreement for clarity only (not legal advice) and return a single valid JSON object with this exact shape:
{
  "summary": "Plain-English paragraph summarizing property, jurisdiction (if stated), rent, deposit, lease term, and main risk level.",
  "financialTerms": [
    { "label": "Term name", "value": "Amount or description", "note": "Optional short clarifying note" }
  ],
  "redFlags": [
    { "title": "Short specific title", "description": "Plain-English explanation of what the lease says and why it is concerning", "severity": "high" | "medium" | "low" }
  ],
  "unclearClauses": [
    { "title": "Missing or unclear item", "description": "What is missing or vague and why it matters" }
  ],
  "questionsToAsk": ["Specific question 1", "Specific question 2"],
  "negotiationSuggestions": ["Specific tenant-friendly revision 1", "Specific tenant-friendly revision 2"]
}

LEASE TEXT:
`;

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
    promise.then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      },
    );
  });
}

function extractRawContent(result: unknown): unknown {
  if (result == null) throw new Error("Empty Workers AI response");
  if (typeof result === "string") return result;
  if (typeof result === "object") {
    const obj = result as Record<string, unknown>;
    if ("response" in obj && obj.response != null) return obj.response;
    if (Array.isArray(obj.choices) && obj.choices.length > 0) {
      const first = obj.choices[0] as Record<string, unknown>;
      const msg = first?.message as Record<string, unknown> | undefined;
      if (msg && msg.content != null) return msg.content;
    }
  }
  return result;
}

function parseJsonObject(raw: unknown): Record<string, unknown> {
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    return raw as Record<string, unknown>;
  }
  if (typeof raw !== "string") {
    throw new Error("Unexpected Workers AI response payload type");
  }
  const trimmed = raw.trim();
  try {
    const direct = JSON.parse(trimmed);
    if (direct && typeof direct === "object" && !Array.isArray(direct)) {
      return direct as Record<string, unknown>;
    }
  } catch { /* fall through to fence/brace extraction */ }

  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  const candidate = fenceMatch ? fenceMatch[1].trim() : (() => {
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    return start >= 0 && end > start ? trimmed.slice(start, end + 1) : "";
  })();

  if (!candidate) {
    throw new Error("Could not locate JSON object in Workers AI output");
  }
  const parsed = JSON.parse(candidate);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Parsed Workers AI JSON is not an object");
  }
  return parsed as Record<string, unknown>;
}

function normalizeSeverity(val: unknown): RedFlag["severity"] {
  const s = typeof val === "string" ? val.toLowerCase().trim() : "";
  if (s === "high" || s === "critical" || s === "severe") return "high";
  if (s === "medium" || s === "moderate") return "medium";
  return "low";
}

function normalizeAnalysis(parsed: Record<string, unknown>): Omit<LeaseAnalysis, "id" | "createdAt"> {
  const summary = typeof parsed.summary === "string" ? parsed.summary.trim() : "";

  const financialTerms: FinancialTerm[] = Array.isArray(parsed.financialTerms)
    ? parsed.financialTerms
        .filter((t): t is Record<string, unknown> => Boolean(t && typeof t === "object"))
        .map((t) => ({
          label: typeof t.label === "string" ? t.label.trim() : "",
          value: typeof t.value === "string" ? t.value.trim() : String(t.value ?? "").trim(),
          ...(typeof t.note === "string" && t.note.trim() ? { note: t.note.trim() } : {}),
        }))
        .filter((t) => t.label.length > 0 && t.value.length > 0)
    : [];

  const redFlags: RedFlag[] = Array.isArray(parsed.redFlags)
    ? parsed.redFlags
        .filter((f): f is Record<string, unknown> => Boolean(f && typeof f === "object"))
        .map((f) => ({
          title: typeof f.title === "string" ? f.title.trim() : "",
          description: typeof f.description === "string" ? f.description.trim() : "",
          severity: normalizeSeverity(f.severity),
        }))
        .filter((f) => f.title.length > 0 && f.description.length > 0)
    : [];

  const unclearClauses: UnclearClause[] = Array.isArray(parsed.unclearClauses)
    ? parsed.unclearClauses
        .filter((c): c is Record<string, unknown> => Boolean(c && typeof c === "object"))
        .map((c) => ({
          title: typeof c.title === "string" ? c.title.trim() : "",
          description: typeof c.description === "string" ? c.description.trim() : "",
        }))
        .filter((c) => c.title.length > 0 && c.description.length > 0)
    : [];

  const questionsToAsk: string[] = Array.isArray(parsed.questionsToAsk)
    ? parsed.questionsToAsk
        .filter((q): q is string => typeof q === "string" && q.trim().length > 0)
        .map((q) => q.trim())
    : [];

  const negotiationSuggestions: string[] = Array.isArray(parsed.negotiationSuggestions)
    ? parsed.negotiationSuggestions
        .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
        .map((s) => s.trim())
    : [];

  if (!summary && financialTerms.length === 0 && redFlags.length === 0) {
    throw new Error("Workers AI returned an empty analysis payload");
  }

  return {
    summary:
      summary ||
      "This lease was reviewed for key financial terms, potential red flags, and unclear clauses. This analysis is for informational purposes only and is not legal advice.",
    financialTerms,
    redFlags,
    unclearClauses,
    questionsToAsk,
    negotiationSuggestions,
  };
}

async function runModel(
  ai: WorkersAiBinding,
  model: string,
  leaseText: string,
  maxChars: number,
  timeoutMs: number,
): Promise<Omit<LeaseAnalysis, "id" | "createdAt">> {
  const truncated =
    leaseText.length > maxChars
      ? leaseText.slice(0, maxChars) + "\n\n[Note: Lease text truncated at " + maxChars.toLocaleString() + " characters for analysis.]"
      : leaseText;

  const rawResult = await withTimeout(
    ai.run(model, {
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: USER_PROMPT_PREFIX + truncated },
      ],
      max_tokens: 2400,
      temperature: 0.1,
      response_format: { type: "json_object" },
    }),
    timeoutMs,
    `Workers AI (${model})`,
  );

  const rawContent = extractRawContent(rawResult);
  const parsed = parseJsonObject(rawContent);
  return normalizeAnalysis(parsed);
}

export async function analyzeLeaseWithWorkersAI(
  leaseText: string,
  ai: WorkersAiBinding,
): Promise<{ analysis: Omit<LeaseAnalysis, "id" | "createdAt">; model: string }> {
  if (leaseText.length > MAX_CHARS_70B) {
    const analysis = await runModel(
      ai,
      SECONDARY_WORKERS_AI_MODEL,
      leaseText,
      MAX_CHARS_SCOUT,
      22_000,
    );
    return { analysis, model: SECONDARY_WORKERS_AI_MODEL };
  }

  try {
    const analysis = await runModel(
      ai,
      PRIMARY_WORKERS_AI_MODEL,
      leaseText,
      MAX_CHARS_70B,
      20_000,
    );
    return { analysis, model: PRIMARY_WORKERS_AI_MODEL };
  } catch (primaryErr) {
    const msg = primaryErr instanceof Error ? primaryErr.message : String(primaryErr);
    if (/quota|daily limit|neuron|429|rate limit/i.test(msg)) {
      throw primaryErr;
    }
    console.warn(`[analyze] Primary Workers AI model (${PRIMARY_WORKERS_AI_MODEL}) failed, trying fallback model:`, msg);
    const analysis = await runModel(
      ai,
      SECONDARY_WORKERS_AI_MODEL,
      leaseText,
      MAX_CHARS_SCOUT,
      14_000,
    );
    return { analysis, model: SECONDARY_WORKERS_AI_MODEL };
  }
}
