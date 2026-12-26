import type { FinancialTerm, LeaseAnalysis, RedFlag, UnclearClause } from "./types";

export interface WorkersAiBinding {
  run(model: string, inputs: Record<string, unknown>): Promise<unknown>;
}

// Primary model: Llama 3.3 70B FP8 Fast — strong legal/lease clause reasoning,
// zero data retention, ~150-350 neurons per lease (~30-60 leases/day within
// Cloudflare's 10,000 free neurons/day tier).
export const PRIMARY_WORKERS_AI_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

// Secondary model: Llama 4 Scout 17B 16E — 131K context window, ~165 neurons per
// lease (~60 leases/day free). Used automatically for very long leases (>45k chars)
// or if the primary model fails/times out.
export const SECONDARY_WORKERS_AI_MODEL = "@cf/meta/llama-4-scout-17b-16e-instruct";

const MAX_CHARS_70B = 45_000;
const MAX_CHARS_SCOUT = 120_000;

const LEASE_ANALYSIS_JSON_SCHEMA = {
  type: "object",
  properties: {
    summary: {
      type: "string",
      description:
        "A clear plain-English paragraph summarizing the property, jurisdiction (if mentioned), rent, deposits, lease term, and overall risk level.",
    },
    financialTerms: {
      type: "array",
      description:
        "Every financial term found in the lease (monthly rent, last month's rent deposit, security/damage deposit, key deposit, lease term, late fees, NSF fees, utilities, parking, cleaning fees).",
      items: {
        type: "object",
        properties: {
          label: { type: "string" },
          value: { type: "string" },
          note: { type: "string" },
        },
        required: ["label", "value"],
      },
    },
    redFlags: {
      type: "array",
      description:
        "All concerning, one-sided, or potentially illegal/unenforceable clauses in the lease. Include every major issue individually.",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          description: { type: "string" },
          severity: { type: "string", enum: ["high", "medium", "low"] },
        },
        required: ["title", "description", "severity"],
      },
    },
    unclearClauses: {
      type: "array",
      description:
        "Important missing, vague, or ambiguous items (e.g. missing deposit return timeline, missing repair request procedure, unclear utility split, missing entry notice period).",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          description: { type: "string" },
        },
        required: ["title", "description"],
      },
    },
    questionsToAsk: {
      type: "array",
      description: "4 to 6 specific, practical questions the tenant should ask the landlord before signing.",
      items: { type: "string" },
    },
    negotiationSuggestions: {
      type: "array",
      description: "4 to 5 specific, tenant-friendly revisions the tenant can request before signing.",
      items: { type: "string" },
    },
  },
  required: [
    "summary",
    "financialTerms",
    "redFlags",
    "unclearClauses",
    "questionsToAsk",
    "negotiationSuggestions",
  ],
};

const SYSTEM_PROMPT = `You are a residential lease clarity assistant for renters in Canada and the United States. You do NOT provide legal advice. You translate dense lease language into plain English so tenants understand their money, rights, and risks before signing.

Rules:
1. Return complete JSON matching the schema. Populate EVERY field thoroughly: summary, financialTerms, redFlags, unclearClauses, questionsToAsk (4-6 items), and negotiationSuggestions (4-5 items).
2. Detect the province or state mentioned in the lease (e.g. Ontario, British Columbia, Alberta, Quebec, California, New York, Texas) and flag clauses that conflict with common tenant protections there:
   - Non-refundable security or damage deposits (and any damage/security deposit in Ontario or Quebec)
   - No-pets clauses in Ontario (generally void under Ontario RTA s. 14)
   - Landlord entry without 24-hour advance notice ("without notice" / "at any time")
   - Shifting structural, plumbing, heating, electrical, or major appliance repairs onto the tenant
   - Automatic termination, self-help eviction, lockouts, or waiver of statutory rights / landlord negligence
   - Mandatory post-dated cheques, illegal/excessive late fees, automatic full-term renewals, 90-day notice traps, blanket sublet bans, restrictive guest policies, mandatory cleaning fees
3. Be accurate about negations: NEVER say the landlord must give advance notice if the lease actually says "without notice" or "at any time".
4. Assign severity accurately: "high" for illegal/unenforceable or severe tenant-harming clauses, "medium" for strict/one-sided clauses, "low" for minor cautions.
5. Keep descriptions clear, specific to this lease's wording, and easy for a non-lawyer to understand.`;

const USER_PROMPT_PREFIX = `Analyze this residential lease agreement for clarity only (not legal advice). Extract all key financial terms, flag every concerning or potentially unenforceable clause individually in redFlags, note any unclear or missing clauses, and provide 4-6 practical questionsToAsk and 4-5 negotiationSuggestions.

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

  const rawFin = parsed.financialTerms ?? parsed.financial_terms;
  const financialTerms: FinancialTerm[] = Array.isArray(rawFin)
    ? rawFin
        .filter((t): t is Record<string, unknown> => Boolean(t && typeof t === "object"))
        .map((t) => ({
          label: typeof t.label === "string" ? t.label.trim() : "",
          value: typeof t.value === "string" ? t.value.trim() : String(t.value ?? "").trim(),
          ...(typeof t.note === "string" && t.note.trim() ? { note: t.note.trim() } : {}),
        }))
        .filter((t) => t.label.length > 0 && t.value.length > 0)
    : [];

  const rawFlags = parsed.redFlags ?? parsed.red_flags;
  const redFlags: RedFlag[] = Array.isArray(rawFlags)
    ? rawFlags
        .filter((f): f is Record<string, unknown> => Boolean(f && typeof f === "object"))
        .map((f) => ({
          title: typeof f.title === "string" ? f.title.trim() : "",
          description: typeof f.description === "string" ? f.description.trim() : "",
          severity: normalizeSeverity(f.severity),
        }))
        .filter((f) => f.title.length > 0 && f.description.length > 0)
    : [];

  const rawUnclear = parsed.unclearClauses ?? parsed.unclear_clauses;
  const unclearClauses: UnclearClause[] = Array.isArray(rawUnclear)
    ? rawUnclear
        .filter((c): c is Record<string, unknown> => Boolean(c && typeof c === "object"))
        .map((c) => ({
          title: typeof c.title === "string" ? c.title.trim() : "",
          description: typeof c.description === "string" ? c.description.trim() : "",
        }))
        .filter((c) => c.title.length > 0 && c.description.length > 0)
    : [];

  const rawQs = parsed.questionsToAsk ?? parsed.questions_to_ask;
  const questionsToAsk: string[] = Array.isArray(rawQs)
    ? rawQs
        .filter((q): q is string => typeof q === "string" && q.trim().length > 0)
        .map((q) => q.trim())
    : [];

  const rawNeg = parsed.negotiationSuggestions ?? parsed.negotiation_suggestions;
  const negotiationSuggestions: string[] = Array.isArray(rawNeg)
    ? rawNeg
        .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
        .map((s) => s.trim())
    : [];

  // Guard against degenerate responses where only a summary was generated with zero structured items
  if (financialTerms.length === 0 && redFlags.length === 0 && unclearClauses.length === 0) {
    throw new Error("Workers AI returned no structured lease clauses");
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
      ? leaseText.slice(0, maxChars) +
        "\n\n[Note: Lease text truncated at " +
        maxChars.toLocaleString() +
        " characters for analysis.]"
      : leaseText;

  const rawResult = await withTimeout(
    ai.run(model, {
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: USER_PROMPT_PREFIX + truncated },
      ],
      max_tokens: 2800,
      temperature: 0.1,
      response_format: {
        type: "json_schema",
        json_schema: LEASE_ANALYSIS_JSON_SCHEMA,
      },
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
      22_000,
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
