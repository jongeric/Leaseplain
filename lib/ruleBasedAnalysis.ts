import type { FinancialTerm, RedFlag, UnclearClause, LeaseAnalysis } from "./types";

// ── Helpers ───────────────────────────────────────────────────────────────────

function first(text: string, ...patterns: RegExp[]): string | null {
  for (const re of patterns) {
    const m = text.match(re);
    if (m) return m[1]?.trim() ?? null;
  }
  return null;
}

function normalize(text: string): string {
  return text.replace(/\s+/g, " ").toLowerCase();
}

function parseMoney(str: string | null): number | null {
  if (!str) return null;
  const num = parseFloat(str.replace(/,/g, ""));
  return Number.isFinite(num) ? num : null;
}

// ── Jurisdiction detection ────────────────────────────────────────────────────

export interface JurisdictionInfo {
  code: string;
  label: string;
  country: "CA" | "US" | "UNKNOWN";
}

function detectJurisdiction(text: string): JurisdictionInfo {
  const n = normalize(text);
  const checks: Array<{ re: RegExp; info: JurisdictionInfo }> = [
    { re: /\b(?:ontario|toronto|ottawa|mississauga|brampton|hamilton|waterloo|kitchener|london,\s*on|residential tenancies act,?\s*2006|landlord and tenant board|\bltb\b)\b/, info: { code: "ON", label: "Ontario", country: "CA" } },
    { re: /\b(?:british columbia|vancouver|victoria|surrey|burnaby|kelowna|residential tenancy branch|\brtb\b|\bb\.c\.\b)\b/, info: { code: "BC", label: "British Columbia", country: "CA" } },
    { re: /\b(?:alberta|calgary|edmonton|red deer|lethbridge|rtdrs)\b/, info: { code: "AB", label: "Alberta", country: "CA" } },
    { re: /\b(?:quebec|québec|montreal|montréal|laval|gatineau|tribunal administratif du logement|régie du logement|\btal\b)\b/, info: { code: "QC", label: "Quebec", country: "CA" } },
    { re: /\b(?:nova scotia|halifax|dartmouth)\b/, info: { code: "NS", label: "Nova Scotia", country: "CA" } },
    { re: /\b(?:manitoba|winnipeg|brandon)\b/, info: { code: "MB", label: "Manitoba", country: "CA" } },
    { re: /\b(?:saskatchewan|saskatoon|regina)\b/, info: { code: "SK", label: "Saskatchewan", country: "CA" } },
    { re: /\b(?:new brunswick|moncton|fredericton|saint john)\b/, info: { code: "NB", label: "New Brunswick", country: "CA" } },
    { re: /\b(?:california|los angeles|san francisco|san diego|san jose|sacramento|oakland)\b/, info: { code: "CA-US", label: "California", country: "US" } },
    { re: /\b(?:new york|brooklyn|manhattan|queens|bronx|buffalo|albany)\b/, info: { code: "NY", label: "New York", country: "US" } },
    { re: /\b(?:texas|austin|dallas|houston|san antonio|fort worth)\b/, info: { code: "TX", label: "Texas", country: "US" } },
    { re: /\b(?:florida|miami|orlando|tampa|jacksonville)\b/, info: { code: "FL", label: "Florida", country: "US" } },
    { re: /\b(?:illinois|chicago)\b/, info: { code: "IL", label: "Illinois", country: "US" } },
    { re: /\b(?:washington state|seattle|tacoma|spokane|bellevue)\b/, info: { code: "WA", label: "Washington", country: "US" } },
    { re: /\b(?:massachusetts|boston|cambridge)\b/, info: { code: "MA", label: "Massachusetts", country: "US" } },
    { re: /\b(?:colorado|denver|boulder)\b/, info: { code: "CO", label: "Colorado", country: "US" } },
    { re: /\b(?:georgia|atlanta)\b/, info: { code: "GA", label: "Georgia", country: "US" } },
    { re: /\b(?:pennsylvania|philadelphia|pittsburgh)\b/, info: { code: "PA", label: "Pennsylvania", country: "US" } },
    { re: /\b(?:new jersey|newark|jersey city|hoboken)\b/, info: { code: "NJ", label: "New Jersey", country: "US" } },
    { re: /\b(?:oregon|portland|eugene)\b/, info: { code: "OR", label: "Oregon", country: "US" } },
  ];
  for (const c of checks) {
    if (c.re.test(n)) return c.info;
  }
  return { code: "GENERAL", label: "Unspecified jurisdiction", country: "UNKNOWN" };
}

// ── Financial term extractors ─────────────────────────────────────────────────

function extractFinancialTerms(text: string): {
  terms: FinancialTerm[];
  rentNum: number | null;
  depositNum: number | null;
  lateFeeNum: number | null;
} {
  const n = normalize(text);
  const terms: FinancialTerm[] = [];

  // Monthly Rent
  const rentStr = first(
    n,
    /monthly (?:base )?rent[^$\d]{0,40}\$\s*([\d,]+(?:\.\d{2})?)/,
    /rent(?:\s+of|\s+is|:|\s+shall be)?[^$\d]{0,30}\$\s*([\d,]+(?:\.\d{2})?)\s*(?:per month|\/?\s*month|monthly)/,
    /\$\s*([\d,]+(?:\.\d{2})?)\s*(?:per month|\/?\s*month|monthly)\s*(?:as|for|in)?\s*(?:base\s+)?rent/,
    /base rent[^$\d]{0,25}\$\s*([\d,]+(?:\.\d{2})?)/,
  );
  const rentNum = parseMoney(rentStr);
  if (rentStr) {
    const dueMatch = n.match(/(?:due|payable)\s+(?:on\s+)?(?:the\s+)?(\d{1,2})(?:st|nd|rd|th)?\s+(?:day\s+)?(?:of\s+each|every)\s+month/);
    terms.push({
      label: "Monthly Rent",
      value: `$${rentStr}/month`,
      ...(dueMatch ? { note: `Due on day ${dueMatch[1]} of each month` } : {}),
    });
  }

  // Last Month's Rent Deposit
  const lmrStr = first(
    n,
    /last month(?:'s|s)?\s+rent(?:\s+deposit)?[^$\d]{0,30}\$\s*([\d,]+(?:\.\d{2})?)/,
  );
  if (lmrStr) {
    terms.push({ label: "Last Month's Rent Deposit", value: `$${lmrStr}` });
  }

  // Security / Damage Deposit
  const depositStr = first(
    n,
    /(?:non[- ]refundable\s+)?(?:security|damage)\s+deposit[^$\d]{0,40}\$\s*([\d,]+(?:\.\d{2})?)/,
    /\$\s*([\d,]+(?:\.\d{2})?)\s*(?:non[- ]refundable\s+)?(?:security|damage)\s+deposit/,
    /deposit\s+of\s+\$\s*([\d,]+(?:\.\d{2})?)/,
  );
  const depositNum = parseMoney(depositStr);
  if (depositStr) {
    const isNonRefundable = /non[- ]?refundable[^.]{0,50}(?:security|damage)?\s*deposit|(?:security|damage)\s*deposit[^.]{0,50}non[- ]?refundable/i.test(n);
    terms.push({
      label: /damage\s+deposit/i.test(n) ? "Damage Deposit" : "Security Deposit",
      value: `$${depositStr}`,
      ...(isNonRefundable ? { note: "Marked as non-refundable in the lease" } : {}),
    });
  }

  // Key Deposit
  const keyStr = first(n, /key\s+(?:deposit|fee)[^$\d]{0,30}\$\s*([\d,]+(?:\.\d{2})?)/);
  if (keyStr) {
    terms.push({ label: "Key Deposit", value: `$${keyStr}` });
  }

  // Lease Term & Dates
  const monthsMatch = n.match(/(\d+)[- ]month\s+(?:fixed[- ]term\s+)?(?:lease|term|tenancy)/);
  const yearsMatch = n.match(/\b(one|two|1|2)[- ]year\s+(?:fixed[- ]term\s+)?(?:lease|term|tenancy)/);
  const months = monthsMatch ? monthsMatch[1] : yearsMatch ? (yearsMatch[1] === "two" || yearsMatch[1] === "2" ? "24" : "12") : null;
  const dateRe = /(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2},?\s+\d{4}|\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{4}/gi;
  const dates = text.match(dateRe);
  if (months && dates && dates.length >= 2) {
    terms.push({ label: "Lease Term", value: `${months} months (${dates[0]} – ${dates[1]})` });
  } else if (months) {
    terms.push({ label: "Lease Term", value: `${months} months` });
  } else if (dates && dates.length >= 2) {
    terms.push({ label: "Lease Term", value: `${dates[0]} – ${dates[1]}` });
  } else if (/month[- ]to[- ]month/.test(n)) {
    terms.push({ label: "Lease Term", value: "Month-to-month" });
  }

  // Late Fee
  const lateFeeStr = first(
    n,
    /late\s+(?:payment\s+)?(?:charge|fee|penalty)[^$\d]{0,35}\$\s*([\d,]+(?:\.\d{2})?)/,
    /\$\s*([\d,]+(?:\.\d{2})?)\s*(?:per\s+day\s+)?late\s+(?:fee|charge|penalty)/,
    /late[^$\d]{0,20}\$\s*([\d,]+(?:\.\d{2})?)\s*(?:per\s+day|\/day|daily)/,
  );
  const lateFeeNum = parseMoney(lateFeeStr);
  if (lateFeeStr) {
    const isDaily = new RegExp(`\\$\\s*${lateFeeStr.replace(".", "\\.")}[^.]{0,20}(?:per day|\\/day|daily)`, "i").test(n);
    const graceMatch = n.match(/(?:after|following)\s+(?:the\s+)?(\d+)(?:st|nd|rd|th)?\s*day|(\d+)[- ]day\s+grace\s+period/);
    const grace = graceMatch ? (graceMatch[1] || graceMatch[2]) : null;
    terms.push({
      label: "Late Fee",
      value: isDaily ? `$${lateFeeStr}/day` : `$${lateFeeStr}`,
      ...(grace ? { note: `Applied after ${grace} days` } : {}),
    });
  }

  // Pet Deposit / Policy
  const petStr = first(n, /pet\s+(?:deposit|fee|rent)[^$\d]{0,30}\$\s*([\d,]+(?:\.\d{2})?)/);
  if (petStr) {
    terms.push({ label: "Pet Fee / Deposit", value: `$${petStr}` });
  } else if (/no\s+pets?(?:\s+(?:are\s+)?(?:allowed|permitted))|pets?\s+(?:are\s+)?(?:strictly\s+)?(?:prohibited|forbidden|not\s+(?:allowed|permitted))/.test(n)) {
    terms.push({ label: "Pet Policy", value: "No pets permitted" });
  } else if (/pets?\s+(?:are\s+)?(?:allowed|permitted|welcome)/.test(n)) {
    terms.push({ label: "Pet Policy", value: "Pets allowed (see conditions)" });
  }

  // Parking
  const parkingStr = first(n, /parking[^$\d]{0,30}\$\s*([\d,]+(?:\.\d{2})?)/);
  if (parkingStr) {
    terms.push({ label: "Parking", value: `$${parkingStr}/month` });
  } else if (/parking\s+(?:is\s+|space\s+)?included/.test(n)) {
    terms.push({ label: "Parking", value: "Included" });
  }

  // Utilities
  const tenantPays: string[] = [];
  const utilList = ["electricity", "hydro", "gas", "water", "sewer", "trash", "garbage", "internet", "cable", "heat", "heating"];
  for (const u of utilList) {
    const re = new RegExp(`tenant(?:[^.]{0,80})\\b${u}\\b|\\b${u}\\b(?:[^.]{0,80})tenant(?:[^.]{0,30})(?:pay|responsible|liable|account)`, "i");
    if (re.test(n)) tenantPays.push(u);
  }
  if (tenantPays.length > 0) {
    terms.push({ label: "Utilities", value: `Tenant pays: ${tenantPays.join(", ")}` });
  } else if (/(?:all\s+)?utilities\s+(?:are\s+)?included/.test(n)) {
    terms.push({ label: "Utilities", value: "Utilities included in rent" });
  }

  // NSF / Bounced Check Fee
  const nsfStr = first(n, /(?:nsf|returned\s+che?que|dishonoured|bounced)[^$\d]{0,30}\$\s*([\d,]+(?:\.\d{2})?)/);
  if (nsfStr) {
    terms.push({ label: "NSF / Returned Payment Fee", value: `$${nsfStr}` });
  }

  // Early Termination Fee
  const breakStr = first(n, /(?:early\s+termination|lease\s+break|break\s+lease)[^$\d]{0,40}\$\s*([\d,]+(?:\.\d{2})?)/);
  if (breakStr) {
    terms.push({ label: "Early Termination Fee", value: `$${breakStr}` });
  }

  return { terms, rentNum, depositNum, lateFeeNum };
}

// ── 40+ Context-Aware Clause Checks ───────────────────────────────────────────

function detectRedFlags(
  text: string,
  jurisdiction: JurisdictionInfo,
  rentNum: number | null,
  depositNum: number | null,
  lateFeeNum: number | null,
): RedFlag[] {
  const n = normalize(text);
  const flags: RedFlag[] = [];
  const add = (title: string, description: string, severity: RedFlag["severity"]) => {
    if (!flags.some((f) => f.title === title)) {
      flags.push({ title, description, severity });
    }
  };

  // 1. Landlord Entry Without Proper Notice (carefully distinguishes negation!)
  const entryWithoutNotice =
    /(?:enter|access|inspect)[^.]{0,90}(?:without\s+(?:prior\s+|advance\s+|written\s+)?notice|at\s+any\s+time|without\s+(?:the\s+)?tenant(?:'s)?\s+consent|no\s+notice\s+required|for\s+any\s+reason\s+without)/i.test(n) ||
    /(?:without\s+(?:prior\s+|advance\s+|written\s+)?notice|at\s+any\s+time)[^.]{0,70}(?:enter|access|inspect)\s+(?:the\s+)?(?:premises|unit|property|apartment)/i.test(n);
  if (entryWithoutNotice) {
    add(
      "Landlord Entry Without Proper Notice",
      "This lease claims the landlord can enter the rental unit without advance notice or at any time. Most Canadian provinces (including Ontario, BC, Alberta, and Quebec) and US states legally require at least 24 hours' written notice before non-emergency entry.",
      "high",
    );
  } else if (/(?:enter|access|inspect)[^.]{0,60}(?:less than 24|12\s*hours?|6\s*hours?|reasonable\s+notice\s+only)/i.test(n)) {
    add(
      "Short or Vague Landlord Entry Notice",
      "The lease allows entry with less than 24 hours' notice or only vague 'reasonable notice'. Standard tenant protections typically require at least 24 hours' written notice with a specific reason and time window.",
      "medium",
    );
  }

  // 2. Non-Refundable Security / Damage Deposit
  if (/non[- ]?refundable[^.]{0,60}(?:security|damage|pet|key)?\s*deposit|(?:security|damage)\s*deposit[^.]{0,60}non[- ]?refundable/i.test(n)) {
    add(
      "Non-Refundable Security or Damage Deposit",
      "The lease labels a security or damage deposit as non-refundable. In Ontario, BC, Alberta, Quebec, and most US states, landlords cannot keep a security deposit automatically — deposits must be refundable (or in Ontario/Quebec, damage deposits are prohibited altogether).",
      "high",
    );
  }

  // 3. Damage / Security Deposit in Ontario or Quebec
  if ((jurisdiction.code === "ON" || jurisdiction.code === "QC") && /(?:damage\s+deposit|security\s+deposit)/i.test(n)) {
    add(
      `Illegal Security/Damage Deposit in ${jurisdiction.label}`,
      jurisdiction.code === "ON"
        ? "Under Ontario's Residential Tenancies Act, landlords may only collect a rent deposit (up to one month's rent for the last month) and a refundable key deposit. Security or damage deposits are illegal in Ontario."
        : "Under Quebec's Civil Code, landlords cannot require a security or damage deposit at lease signing — only the first month's rent may be requested in advance.",
      "high",
    );
  }

  // 4. Excessive Security Deposit
  if (rentNum && depositNum) {
    if (jurisdiction.code === "BC" && depositNum > rentNum * 0.55) {
      add(
        "Security Deposit Exceeds BC Half-Month Limit",
        `The requested deposit ($${depositNum.toLocaleString()}) exceeds half of one month's rent ($${(rentNum / 2).toLocaleString()}), which is the legal cap for security deposits in British Columbia.`,
        "high",
      );
    } else if (depositNum > rentNum * 1.05) {
      add(
        "High Security Deposit (Over One Month's Rent)",
        `The deposit ($${depositNum.toLocaleString()}) is higher than one month's rent ($${rentNum.toLocaleString()}). Several jurisdictions (including Ontario, Alberta, New York, and California for unfurnished units) cap deposits at one month's rent.`,
        depositNum >= rentNum * 2 ? "high" : "medium",
      );
    }
  }

  // 5. No-Pets Clause (High in Ontario, Low/Medium elsewhere)
  if (/\bno\s+pets?\b|pets?\s+(?:are\s+)?(?:strictly\s+)?(?:prohibited|forbidden|not\s+(?:allowed|permitted))/i.test(n)) {
    if (jurisdiction.code === "ON") {
      add(
        "Blanket No-Pets Clause (Void Under Ontario Law)",
        "Under Section 14 of Ontario's Residential Tenancies Act, 'no pets' clauses in residential leases are generally void and unenforceable (unless a condominium corporation's bylaws prohibit pets or a pet causes severe allergies/damage).",
        "high",
      );
    } else {
      add(
        "Strict No-Pets Policy",
        "The lease prohibits pets on the premises. Note that service animals and assistance animals are generally protected under human rights and fair housing laws regardless of a no-pets clause.",
        "low",
      );
    }
  }

  // 6. Blanket Tenant Responsibility for Repairs / Structural / Major Maintenance
  if (
    /tenant(?:\s+is|\s+shall\s+be|\s+will\s+be)?\s+(?:solely\s+)?responsible\s+for\s+(?:all\s+)?(?:repairs|maintenance|structural|plumbing|heating|electrical|roof|appliance)/i.test(n) ||
    /tenant\s+shall\s+(?:pay\s+for|cover|bear\s+the\s+cost\s+of)\s+(?:all\s+)?(?:repairs|structural|major\s+repairs|maintenance|appliance\s+repairs)/i.test(n) ||
    /premises\s+(?:are\s+)?accepted\s+["']?as[- ]is["']?[^.]{0,80}(?:no\s+obligation\s+to\s+repair|tenant\s+(?:assumes|responsible)\s+(?:all\s+)?repairs)/i.test(n)
  ) {
    add(
      "Tenant Shifted Responsibility for Major or Structural Repairs",
      "The lease shifts responsibility for all repairs, structural work, plumbing, heating, or major maintenance onto the tenant. Landlords are legally obligated to keep rental properties habitable and maintain structural systems and provided appliances.",
      "high",
    );
  }

  // 7. Automatic Termination / Eviction Without Board or Court Order / Lockout
  if (
    /(?:automatically\s+terminat|automatic\s+termination|immediate(?:ly)?\s+terminat|terminate\s+(?:this\s+lease\s+)?immediately\s+without\s+notice|evict\s+(?:the\s+)?tenant\s+without|forfeit\s+(?:this\s+)?lease\s+immediately)/i.test(n) ||
    /(?:change\s+the\s+locks|lock\s+out\s+the\s+tenant|shut\s+off\s+utilities|seize\s+(?:the\s+)?tenant(?:'s)?\s+(?:property|belongings))/i.test(n)
  ) {
    add(
      "Automatic Termination or Self-Help Eviction Clause",
      "This lease claims the landlord can automatically terminate the tenancy, change the locks, shut off utilities, or evict without statutory notice or a court/tribunal order. Self-help evictions and automatic forfeiture clauses are illegal across Canada and the US.",
      "high",
    );
  }

  // 8. Waiver of Statutory Rights / Habitability / Legal Remedies
  if (
    /waive(?:s|d)?[^.]{0,70}(?:statutory\s+rights|tenant\s+rights|warranty\s+of\s+habitability|right\s+to\s+(?:sue|a\s+hearing|jury\s+trial|notice|tribunal|court)|all\s+claims)/i.test(n)
  ) {
    add(
      "Waiver of Statutory Tenant Rights or Habitability",
      "The lease attempts to have the tenant waive statutory rights, habitability protections, or the right to seek legal remedies. In most jurisdictions, lease clauses that waive statutory tenant protections are void.",
      "high",
    );
  }

  // 9. Blanket Liability Waiver / Indemnification for Landlord's Own Negligence
  if (
    /landlord\s+(?:shall\s+)?not\s+be\s+liable\s+for\s+any\s+(?:injury|damage|loss)[^.]{0,80}(?:whatsoever|including\s+landlord(?:'s)?\s+(?:own\s+)?negligence|even\s+if\s+caused\s+by\s+landlord)/i.test(n) ||
    /indemnify\s+(?:and\s+hold\s+harmless\s+)?(?:the\s+)?landlord[^.]{0,80}(?:own\s+negligence|any\s+and\s+all\s+claims)/i.test(n)
  ) {
    add(
      "Broad Liability Waiver / Indemnification of Landlord Negligence",
      "The lease attempts to shield the landlord from liability even for their own negligence or failure to maintain the property. Courts routinely strike down clauses excusing a landlord's own negligence.",
      "high",
    );
  }

  // 10. Illegal or Arbitrary Rent Increases
  if (
    /(?:increase|raise)\s+(?:the\s+)?rent\s+(?:at\s+any\s+time|without\s+notice|during\s+the\s+(?:fixed\s+)?term|upon\s+\d+\s+days?\s+notice)/i.test(n) ||
    /rent\s+may\s+be\s+increased\s+at\s+(?:the\s+)?landlord(?:'s)?\s+(?:sole\s+)?discretion/i.test(n)
  ) {
    add(
      "Arbitrary or Mid-Term Rent Increase Clause",
      "The lease gives the landlord broad discretion to raise rent during the lease term or without statutory notice. Fixed-term rent generally cannot be increased mid-term, and most jurisdictions require 60–90 days' written notice (and cap increases in rent-controlled areas).",
      "high",
    );
  }

  // 11. Rent Acceleration Clause
  if (/(?:entire|all)\s+remaining\s+rent[^.]{0,60}(?:immediately\s+due|accelerated|payable\s+at\s+once)|acceleration\s+clause/i.test(n)) {
    add(
      "Rent Acceleration Clause",
      "Upon a default or late payment, this clause claims the entire remaining balance of the lease becomes immediately due at once. Landlords generally have a legal duty to mitigate losses rather than collecting accelerated future rent.",
      "high",
    );
  }

  // 12. Excessive or Illegal Late Fees
  const hasDailyLateFee = /late[^.]{0,50}\$\s*\d+[^.]{0,20}(?:per\s+day|\/day|daily)/i.test(n);
  if (jurisdiction.code === "ON" && lateFeeNum && lateFeeNum > 0) {
    add(
      "Late Rent Fee (Generally Unenforceable in Ontario)",
      `The lease charges a $${lateFeeNum} late fee. Under Ontario's Residential Tenancies Act, landlords generally cannot charge late rent penalties (only actual bank NSF charges up to $20 plus bank fees).`,
      "medium",
    );
  } else if (hasDailyLateFee || (lateFeeNum && (lateFeeNum > 75 || (rentNum && lateFeeNum > rentNum * 0.05)))) {
    add(
      "Excessive or Compounding Late Fee",
      "The lease imposes a high or daily compounding late payment penalty. Many jurisdictions cap late fees (often at 5% of monthly rent or a modest flat fee) and prohibit punitive daily penalties.",
      hasDailyLateFee ? "high" : "medium",
    );
  }

  // 13. Mandatory Post-Dated Cheques or Pre-Authorized Debit Only
  if (/(?:must|shall|required\s+to)\s+(?:provide|submit|deliver)\s+post[- ]dated\s+che?ques|(?:only|exclusively)\s+(?:by|via)\s+(?:post[- ]dated\s+che?ques|pre[- ]authorized\s+debit|automatic\s+withdrawal)/i.test(n)) {
    add(
      "Mandatory Post-Dated Cheques or Auto-Debit",
      jurisdiction.code === "ON" || jurisdiction.code === "QC"
        ? `Requiring post-dated cheques or pre-authorized debit as the sole payment method is prohibited under ${jurisdiction.label} tenancy law.`
        : "The lease requires post-dated cheques or automatic bank withdrawals. Ask for flexibility to pay by e-transfer, check, or portal without mandatory auto-debit.",
      jurisdiction.code === "ON" || jurisdiction.code === "QC" ? "high" : "medium",
    );
  }

  // 14. Blanket Ban on Subletting or Assignment
  if (/(?:no|prohibit(?:ed|s)?|strictly\s+forbidden)[^.]{0,50}(?:sublet|sublease|assign)[^.]{0,60}(?:under\s+any\s+circumstances|without\s+exception|absolutely|strictly)/i.test(n) || /tenant\s+may\s+not\s+(?:sublet|sublease|assign)/i.test(n)) {
    add(
      "Blanket Ban on Subletting or Lease Assignment",
      "The lease flatly prohibits subletting or assigning the lease. In jurisdictions like Ontario, BC, Quebec, and New York, landlords generally cannot unreasonably refuse a qualified subtenant or assignee.",
      "medium",
    );
  }

  // 15. Strict Guest Restrictions or Overnight Guest Fees
  if (/no\s+overnight\s+guests|guests?\s+(?:are\s+)?(?:not\s+permitted|prohibited|forbidden)|(?:extra|additional)\s+(?:fee|charge|rent)[^.]{0,40}guest|guest\s+staying\s+(?:more\s+than|over)\s+[1-7]\s+(?:days?|nights?)/i.test(n)) {
    add(
      "Restrictive Guest Policy or Guest Fees",
      "The lease restricts overnight guests or charges extra fees for visitors. Tenants generally have a right to reasonable use of their home, including having guests, without arbitrary landlord approval or extra rent.",
      "medium",
    );
  }

  // 16. Automatic Renewal / Rollover Trap
  if (/automatically\s+renew(?:s|ed)?\s+for\s+(?:another|an\s+additional)\s+(?:12\s+months|one\s+year|full\s+term|like\s+term)/i.test(n)) {
    add(
      "Automatic Full-Term Renewal Clause",
      "The lease automatically locks you into another full fixed term unless you give advance notice. In many places (including Ontario and BC), fixed-term leases automatically convert to month-to-month instead.",
      "medium",
    );
  }

  // 17. Excessive Notice to Vacate (> 60 days)
  const vacateDays = first(n, /(?:90|120)\s+days?\s+(?:prior\s+|advance\s+)?(?:written\s+)?notice[^.]{0,50}(?:vacate|terminate|not\s+renew|move\s+out)/);
  if (vacateDays || /(?:90|120)[- ]day\s+(?:written\s+)?notice\s+to\s+(?:vacate|terminate)/.test(n)) {
    add(
      "Long Advance Notice Required to Vacate (90+ Days)",
      "The lease requires 90 or more days' written notice before moving out or declining renewal. Standard notice periods are typically 30 to 60 days.",
      "medium",
    );
  }

  // 18. Landlord Early Termination for Convenience / Sale Without Statutory Notice
  if (/landlord\s+may\s+terminate\s+(?:this\s+lease\s+)?(?:at\s+any\s+time|for\s+any\s+reason|upon\s+sale|with\s+(?:7|14|15|30)\s+days?\s+notice\s+during\s+the\s+fixed\s+term)/i.test(n)) {
    add(
      "Landlord Early Termination for Convenience",
      "The lease lets the landlord cancel a fixed-term tenancy early at their convenience or upon selling the property. In most jurisdictions, a buyer must honor an existing fixed-term lease and landlords must follow strict statutory termination rules.",
      "high",
    );
  }

  // 19. Mandatory Professional Cleaning Deduction from Deposit
  if (/(?:mandatory|automatic)[^.]{0,50}(?:cleaning|carpet\s+cleaning)\s+(?:fee|deduction|charge)|deduct[^.]{0,40}professional\s+(?:cleaning|carpet)/i.test(n)) {
    add(
      "Automatic Professional Cleaning Deduction",
      "The lease automatically deducts professional cleaning or carpet-cleaning costs regardless of how clean you leave the unit. Tenants are typically only required to leave a unit reasonably clean ('broom-swept'), not pay for routine turnover cleaning.",
      "medium",
    );
  }

  // 20. Normal Wear and Tear Charged to Tenant
  if (/tenant\s+(?:is\s+|shall\s+be\s+)?(?:responsible|liable|charged)[^.]{0,50}(?:normal|ordinary|reasonable)\s+wear\s+and\s+tear/i.test(n)) {
    add(
      "Normal Wear and Tear Charged to Tenant",
      "The lease tries to charge the tenant for normal wear and tear. Landlords cannot legally bill tenants or withhold deposits for ordinary wear and tear from everyday living.",
      "high",
    );
  }

  // 21. Unilateral Rule Changes by Landlord
  if (/landlord\s+may\s+(?:change|modify|amend|add)\s+(?:building\s+)?(?:rules|regulations|terms)\s+(?:at\s+any\s+time|without\s+notice)/i.test(n)) {
    add(
      "Unilateral Rule-Change Clause",
      "The landlord reserves the right to change rules at any time without notice, and violations may be treated as a lease breach. Ask that rule changes require written notice and cannot alter core lease rights.",
      "medium",
    );
  }

  // 22. One-Sided Attorney's / Legal Fees Shifted to Tenant
  if (/tenant\s+shall\s+pay\s+(?:all\s+)?(?:of\s+)?(?:the\s+)?landlord(?:'s)?\s+(?:attorney|lawyer|legal)\s+fees/i.test(n)) {
    add(
      "One-Sided Legal Fee Shifting",
      "The lease requires the tenant to pay the landlord's legal fees in disputes without a reciprocal right for the tenant. Several jurisdictions restrict one-sided attorney fee clauses or automatically make them mutual.",
      "medium",
    );
  }

  // 23. Mandatory Binding Arbitration
  if (/mandatory\s+(?:binding\s+)?arbitration|binding\s+arbitration[^.]{0,60}waiv/i.test(n)) {
    add(
      "Mandatory Binding Arbitration Clause",
      "Disputes are forced into private binding arbitration rather than public small claims court or a tenancy tribunal, which can be costlier and limit tenant protections.",
      "medium",
    );
  }

  // 24. Holdover Double / Triple Rent Penalty
  if (/holdover[^.]{0,60}(?:double|triple|200%|300%|two\s+times|three\s+times)\s+(?:the\s+)?rent/i.test(n)) {
    add(
      "Steep Holdover Rent Penalty (200%–300%)",
      "Staying past the lease end date triggers double or triple rent. Clarify whether the lease converts to month-to-month automatically and what notice is needed to avoid holdover penalties.",
      "medium",
    );
  }

  // 25. Pest Control / Mold / Bedbug Liability Shifted to Tenant
  if (/tenant\s+(?:is\s+|shall\s+be\s+)?(?:solely\s+)?(?:responsible|liable)[^.]{0,50}(?:pest|bedbug|bed\s+bug|rodent|mold|mould)/i.test(n)) {
    add(
      "Pest Control or Mold Remediation Shifted to Tenant",
      "The lease shifts pest, bedbug, or mold remediation costs automatically to the tenant. Landlords are generally responsible for infestations and mold unless caused by tenant negligence.",
      "medium",
    );
  }

  // 26. Snow Removal / Lawn Care Shifted Without Separate Agreement
  if (/tenant\s+(?:is\s+|shall\s+be\s+)?responsible\s+for\s+(?:all\s+)?(?:snow\s+removal|shoveling|lawn\s+care|yard\s+maintenance)/i.test(n)) {
    add(
      "Snow Removal or Exterior Maintenance Shifted to Tenant",
      jurisdiction.code === "ON"
        ? "In Ontario, landlords are generally responsible for snow removal and exterior maintenance in multi-unit buildings unless there is a separate, compensated agreement with the tenant."
        : "The lease makes the tenant responsible for snow removal or yard maintenance. Confirm who supplies equipment and who bears liability for slip-and-fall injuries.",
      "medium",
    );
  }

  // 27. Confession of Judgment / Cognovit
  if (/confession\s+of\s+judgment|cognovit/i.test(n)) {
    add(
      "Confession of Judgment Clause",
      "This clause allows the landlord to obtain a court judgment against you without a hearing. Confession of judgment clauses in residential leases are illegal in most US states.",
      "high",
    );
  }

  // 28. Uncapped / Unmetered Utility Allocation (RUBS)
  if (/ratio\s+utility\s+billing|\brubs\b|landlord\s+may\s+allocate\s+utilities|utility\s+surcharge/i.test(n)) {
    add(
      "Shared / Allocated Utility Billing (RUBS)",
      "Utilities are billed using an allocation formula rather than an individual meter. Ask to see the exact formula, historical bills, and whether administrative billing fees apply.",
      "medium",
    );
  }

  // 29. Shortened Cure Period (24-48 hours)
  if (/(?:24|48)\s*hours?\s+to\s+(?:cure|remedy|fix)[^.]{0,50}(?:breach|default|violation)/i.test(n)) {
    add(
      "Very Short Cure Period for Lease Violations",
      "The lease gives only 24–48 hours to fix an alleged lease violation before termination proceedings. Most laws provide longer statutory cure windows.",
      "medium",
    );
  }

  // 30. Immediate Disposal of Personal Property Left Behind
  if (/(?:belongings|personal\s+property)\s+left\s+behind[^.]{0,60}(?:immediately\s+(?:disposed|discarded|forfeited)|become\s+the\s+property\s+of\s+(?:the\s+)?landlord)/i.test(n)) {
    add(
      "Immediate Forfeiture of Abandoned Personal Property",
      "The lease allows immediate disposal or seizure of items left behind. Most jurisdictions require landlords to store abandoned property and notify the tenant before disposal.",
      "medium",
    );
  }

  // 31. Joint and Several Liability
  if (/joint(?:ly)?\s+and\s+severally\s+liable/i.test(n)) {
    add(
      "Joint and Several Liability",
      "If you live with roommates, each tenant can be held legally responsible for 100% of the total rent and damages if another roommate stops paying.",
      "low",
    );
  }

  // 32. Non-Refundable Key Deposit / Excessive Key Fee
  if (/non[- ]?refundable\s+key|key\s+(?:deposit|fee)[^$\d]{0,25}\$\s*(?:[1-9]\d{2,}|[6-9]\d)/i.test(n)) {
    add(
      "High or Non-Refundable Key Deposit",
      "Key deposits should be refundable and limited to the actual replacement cost of the keys or fob.",
      "medium",
    );
  }

  // 33. Mandatory Renter's Insurance
  if (/(?:renter(?:'s)?|tenant(?:'s)?|liability)\s+insurance\s+(?:is\s+)?(?:required|mandatory)|tenant\s+(?:must|shall)\s+maintain[^.]{0,40}insurance/i.test(n)) {
    add(
      "Mandatory Tenant / Renter's Insurance",
      "The lease requires you to carry renter's insurance (often $1M–$2M liability). Factor this into your monthly budget and confirm whether proof of coverage is needed before move-in.",
      "low",
    );
  }

  // 34. Non-Refundable Move-In / Admin / Application Fee
  if (/non[- ]?refundable\s+(?:move[- ]in|admin(?:istration)?|application|processing)\s+fee/i.test(n)) {
    add(
      "Non-Refundable Move-In or Administrative Fee",
      "The lease charges a non-refundable administrative or move-in fee. In some jurisdictions (such as Ontario and Quebec), extra fees beyond lawful rent/key deposits are prohibited.",
      jurisdiction.code === "ON" || jurisdiction.code === "QC" ? "high" : "low",
    );
  }

  // 35. Strict Roommate / Occupant Prohibition
  if (/(?:no|prohibit)[^.]{0,40}(?:additional\s+occupants|roommates|partner\s+moving\s+in)/i.test(n)) {
    add(
      "Restrictions on Roommates or Additional Occupants",
      jurisdiction.code === "ON"
        ? "In Ontario, tenants generally have the right to bring in a roommate or partner without landlord permission, provided municipal occupancy limits are respected."
        : "The lease restricts adding roommates or occupants without landlord consent. Clarify how adding a partner or roommate is handled.",
      "medium",
    );
  }

  // 36. Landlord Right to Reduce Amenities / Relocate Without Rent Reduction
  if (/landlord\s+may\s+(?:remove|discontinue|reduce)\s+(?:amenities|parking|storage|services)[^.]{0,60}(?:without\s+(?:any\s+)?rent\s+reduction|at\s+any\s+time)/i.test(n)) {
    add(
      "Unilateral Reduction of Amenities Without Rent Adjustment",
      "The lease lets the landlord remove included amenities or services without reducing your rent. Tenants can typically seek a rent abatement if promised services are withdrawn.",
      "medium",
    );
  }

  // 37. Unrestricted Showing / Photography of Unit
  if (/(?:photograph|take\s+photos|video)[^.]{0,50}(?:unit|premises|belongings)[^.]{0,50}without\s+(?:tenant(?:'s)?\s+)?consent/i.test(n)) {
    add(
      "Unrestricted Photography of Tenant's Belongings",
      "The lease allows photographing the occupied unit without tenant consent, which raises privacy concerns around personal belongings.",
      "low",
    );
  }

  // 38. Deposit Withholding Without Itemized Statement
  if (/retain\s+(?:the\s+)?(?:entire\s+)?deposit\s+without\s+(?:itemized|accounting|notice)/i.test(n)) {
    add(
      "Deposit Withholding Without Itemized Accounting",
      "Most tenancy laws require landlords to provide an itemized list of deductions and receipts within a strict statutory deadline (typically 14–30 days after move-out).",
      "high",
    );
  }

  // 39. Quiet Enjoyment / Construction Noise Waiver
  if (/waive[^.]{0,50}(?:quiet\s+enjoyment|construction\s+noise|nuisance)/i.test(n)) {
    add(
      "Waiver of Quiet Enjoyment",
      "The lease attempts to waive your right to quiet enjoyment due to construction or disturbances. Quiet enjoyment is a core implied legal right in residential tenancies.",
      "medium",
    );
  }

  // 40. Strict Smoking / Vaping / Cannabis Immediate Eviction
  if (/(?:smoking|vaping|cannabis)[^.]{0,60}(?:immediate\s+eviction|\$\s*[2-9]\d{2,}\s+fine|forfeit\s+(?:entire\s+)?deposit)/i.test(n)) {
    add(
      "Steep Financial Penalty or Immediate Eviction for Smoking",
      "The lease imposes a large automatic fine or immediate eviction for smoking/vaping. Confirm where smoking is permitted and whether fines are enforceable in your jurisdiction.",
      "low",
    );
  }

  return flags;
}

// ── Unclear / Missing Clauses ─────────────────────────────────────────────────

function detectUnclearClauses(text: string, hasDeposit: boolean): UnclearClause[] {
  const n = normalize(text);
  const unclear: UnclearClause[] = [];

  const hasLawfulEntryNotice = /(?:24|48)\s*hours?[^.]{0,40}(?:written\s+)?notice[^.]{0,50}(?:enter|entry|access|inspect)|(?:enter|entry|access|inspect)[^.]{0,50}(?:24|48)\s*hours?[^.]{0,30}notice/i.test(n);
  const hasEntryWithoutNotice = /(?:enter|access|inspect)[^.]{0,80}(?:without\s+(?:prior\s+|advance\s+)?notice|at\s+any\s+time)/i.test(n);
  if (!hasLawfulEntryNotice && !hasEntryWithoutNotice) {
    unclear.push({
      title: "Landlord Entry Notice Period Not Specified",
      description: "The lease does not clearly state how much advance written notice (typically 24 hours) the landlord must provide before entering your unit for non-emergencies.",
    });
  }

  if (hasDeposit && !/(?:return|refund)[^.]{0,60}(?:\d+\s+days|within\s+\w+\s+days|end\s+of\s+(?:the\s+)?tenancy)/i.test(n)) {
    unclear.push({
      title: "Deposit Return Timeline Missing",
      description: "A deposit is mentioned, but the lease does not state how quickly it will be returned after move-out or what itemized accounting will be provided.",
    });
  }

  if (!/(?:utilities|electricity|hydro|water|gas|heat|internet)/i.test(n)) {
    unclear.push({
      title: "Utility Responsibilities Not Clearly Assigned",
      description: "The lease text does not clearly specify which utilities (electricity/hydro, heat, water, gas, internet) are included in rent versus paid by the tenant.",
    });
  }

  if (!/(?:renew|renewal|month[- ]to[- ]month|end\s+of\s+(?:the\s+)?(?:lease|term))/i.test(n)) {
    unclear.push({
      title: "End-of-Term & Renewal Terms Missing",
      description: "It is unclear whether the lease automatically converts to month-to-month after the initial term and how much notice is required if you decide to move out.",
    });
  }

  if (!/(?:repair\s+request|maintenance\s+request|emergency\s+contact|notify\s+(?:the\s+)?landlord\s+of\s+(?:repairs|maintenance))/i.test(n)) {
    unclear.push({
      title: "Repair & Emergency Contact Process Unclear",
      description: "The lease does not clearly explain how to submit routine or emergency repair requests or expected landlord response times.",
    });
  }

  return unclear.slice(0, 5);
}

// ── Tailored Questions & Negotiation Suggestions ──────────────────────────────

function buildQuestions(flags: RedFlag[], unclear: UnclearClause[], jurisdiction: JurisdictionInfo): string[] {
  const qs: string[] = [];
  const titles = flags.map((f) => f.title.toLowerCase()).join(" | ");

  if (titles.includes("entry")) {
    qs.push("Will you revise the entry clause to require at least 24 hours' advance written notice for all non-emergency visits?");
  }
  if (titles.includes("deposit")) {
    qs.push(
      jurisdiction.code === "ON"
        ? "Since damage/security deposits are not permitted under Ontario's Residential Tenancies Act, can we remove the damage deposit and use only a standard last month's rent deposit?"
        : "Under what exact conditions can any part of the deposit be withheld, and within how many days of move-out will it be returned with an itemized statement?",
    );
  }
  if (titles.includes("repair")) {
    qs.push("Can we clarify in writing that the landlord remains responsible for structural, plumbing, heating, electrical, and provided appliance repairs?");
  }
  if (titles.includes("pet")) {
    qs.push("Can you clarify the pet policy and confirm whether any condo bylaws apply, or remove the blanket no-pets clause?");
  }
  if (titles.includes("termination") || titles.includes("eviction")) {
    qs.push("Will you remove the automatic termination language and confirm that any termination must follow statutory notice and tribunal/court procedures?");
  }
  if (titles.includes("late fee")) {
    qs.push("Is there a grace period for rent payments, and can the late fee clause be aligned with local legal limits?");
  }
  if (unclear.some((u) => u.title.toLowerCase().includes("utility"))) {
    qs.push("Which exact utilities (hydro/electricity, heat, water, gas, internet) are included in the monthly rent and which are billed to the tenant?");
  }
  if (qs.length < 4) {
    qs.push("Will we complete and sign a written move-in condition inspection report with photos on move-in day?");
  }
  if (qs.length < 5) {
    qs.push("What happens at the end of the initial lease term — does it convert to month-to-month, and how much notice is required to move out?");
  }
  return qs.slice(0, 6);
}

function buildNegotiations(flags: RedFlag[], jurisdiction: JurisdictionInfo): string[] {
  const sugs: string[] = [];
  const titles = flags.map((f) => f.title.toLowerCase()).join(" | ");

  if (titles.includes("entry")) {
    sugs.push("Replace 'without notice' / 'at any time' entry wording with: 'Landlord shall provide at least 24 hours' written notice specifying the date, time window, and reason for entry, except in genuine emergencies.'");
  }
  if (titles.includes("deposit")) {
    sugs.push(
      jurisdiction.code === "ON"
        ? "Remove any non-refundable or damage deposit clause and use the official Ontario Standard Form of Lease."
        : "Strike 'non-refundable' from any security deposit clause and add a clear return deadline (e.g., 14–30 days after move-out) with itemized receipts for any deductions beyond normal wear and tear.",
    );
  }
  if (titles.includes("repair")) {
    sugs.push("Limit tenant maintenance duties to keeping the unit clean and reporting issues promptly; specify that the landlord covers all structural, mechanical, plumbing, heating, and appliance repairs.");
  }
  if (titles.includes("termination") || titles.includes("waiver")) {
    sugs.push("Delete clauses purporting to allow automatic eviction, lockouts, or waivers of statutory tenant rights, and add a line stating that local residential tenancy legislation overrides any conflicting term.");
  }
  if (titles.includes("sublet")) {
    sugs.push("Amend the subletting/assignment ban to state that 'Tenant may sublet or assign the lease with Landlord's prior written consent, which shall not be unreasonably withheld.'");
  }
  if (sugs.length < 3) {
    sugs.push("Attach a signed move-in inspection checklist with timestamped photos so you are protected against unfair damage claims at move-out.");
  }
  if (sugs.length < 4) {
    sugs.push("Confirm all verbal promises (included utilities, parking, storage, planned repairs before move-in) in a written addendum signed by both parties.");
  }
  return sugs.slice(0, 5);
}

// ── Main entry point ──────────────────────────────────────────────────────────

export function analyzeLeaseRuleBased(text: string): Omit<LeaseAnalysis, "id" | "createdAt"> {
  const jurisdiction = detectJurisdiction(text);
  const { terms: financialTerms, rentNum, depositNum, lateFeeNum } = extractFinancialTerms(text);
  const redFlags = detectRedFlags(text, jurisdiction, rentNum, depositNum, lateFeeNum);
  const unclearClauses = detectUnclearClauses(text, depositNum !== null || /deposit/i.test(text));
  const questionsToAsk = buildQuestions(redFlags, unclearClauses, jurisdiction);
  const negotiationSuggestions = buildNegotiations(redFlags, jurisdiction);

  const highCount = redFlags.filter((f) => f.severity === "high").length;
  const rentSummary = rentNum ? `monthly rent of $${rentNum.toLocaleString()}` : "residential tenancy terms";
  const jurisSummary = jurisdiction.country !== "UNKNOWN" ? ` for ${jurisdiction.label}` : "";
  const riskSummary =
    highCount >= 2
      ? `It contains ${highCount} high-severity red flags that may conflict with standard tenant protections and should be revised before signing.`
      : redFlags.length > 0
        ? `It contains ${redFlags.length} flagged clause${redFlags.length === 1 ? "" : "s"} worth reviewing and clarifying before signing.`
        : "No major red flags were detected by our automated clause checks, though you should still verify all blanks and verbal promises in writing.";

  const summary = `This residential lease${jurisSummary} sets out ${rentSummary}. ${riskSummary} This automated scan is for informational purposes only and is not legal advice.`;

  return {
    summary,
    financialTerms,
    redFlags,
    unclearClauses,
    questionsToAsk,
    negotiationSuggestions,
  };
}
