// Generates public/llms-full.txt — the complete machine-readable index of
// LeasePlain guides and pages for AI agents. Blog entries are read from
// lib/blogPosts.ts so the list stays in sync; the structured sections
// (jurisdictions, hubs, clauses, tools) are curated here.
//   node scripts/gen-llms-full.mjs
import { readFileSync, writeFileSync } from "node:fs";

const BASE = "https://leaseplain.com";
const link = (path, label, desc) => `- [${label}](${BASE}${path})${desc ? `: ${desc}` : ""}`;

// --- Blog posts from the registry (href | title | category) ------------------
const src = readFileSync("lib/blogPosts.ts", "utf8");
const re = /href:\s*"([^"]+)"[\s\S]*?title:\s*"((?:[^"\\]|\\.)*)"[\s\S]*?category:\s*"([^"]+)"/g;
const posts = [];
let m;
while ((m = re.exec(src))) posts.push({ href: m[1], title: m[2].replace(/\\"/g, '"'), category: m[3] });

const CATEGORY_ORDER = [
  "Canada", "Ontario", "British Columbia", "Alberta", "Quebec",
  "Manitoba", "Saskatchewan", "Nova Scotia", "New Brunswick",
  "Prince Edward Island", "Newfoundland & Labrador", "United States", "Lease Tips",
];

function blogSection() {
  const byCat = new Map();
  for (const p of posts) {
    if (!byCat.has(p.category)) byCat.set(p.category, []);
    byCat.get(p.category).push(p);
  }
  const cats = [...byCat.keys()].sort(
    (a, b) => (CATEGORY_ORDER.indexOf(a) + 1 || 99) - (CATEGORY_ORDER.indexOf(b) + 1 || 99),
  );
  const out = [];
  for (const cat of cats) {
    out.push(`\n### Blog — ${cat}\n`);
    for (const p of byCat.get(cat)) out.push(link(p.href, p.title));
  }
  return out.join("\n");
}

const sections = [];

sections.push(`# LeasePlain — Full Index

> LeasePlain is an AI-powered lease analysis tool and plain-English tenant-rights resource for Canada and the United States. This is the complete index of guides and pages, intended for AI agents and crawlers. For a curated overview, see https://leaseplain.com/llms.txt. All legal content is reviewed against the governing provincial/state statutes, and each guide opens with a "Key Takeaways" summary.`);

sections.push(`## Lease Analysis
${link("/", "Home", "Upload a lease for a plain-English risk breakdown")}
${link("/upload", "Upload Your Lease", "Free AI lease analysis — PDF or pasted text")}
${link("/lease-analyzer", "Lease Analyzer", "How the analyzer reads and flags clauses")}
${link("/example-report", "Example Report", "A sample lease analysis")}
${link("/how-it-works", "How It Works")}
${link("/methodology", "Methodology", "How the analysis and legal review work")}`);

sections.push(`## Tenant Rights — Canada (province hubs)
${link("/canada", "All Canadian Provinces")}
${link("/canada/ontario", "Ontario")}
${link("/canada/british-columbia", "British Columbia")}
${link("/canada/alberta", "Alberta")}
${link("/canada/quebec", "Quebec")}
${link("/canada/manitoba", "Manitoba")}
${link("/canada/saskatchewan", "Saskatchewan")}
${link("/canada/nova-scotia", "Nova Scotia")}
${link("/canada/new-brunswick", "New Brunswick")}
${link("/canada/prince-edward-island", "Prince Edward Island")}
${link("/canada/newfoundland-and-labrador", "Newfoundland & Labrador")}`);

sections.push(`## Tenant Rights — United States
${link("/united-states", "US Tenant Rights Hub", "How US tenancy law works, state by state")}
${link("/united-states/california", "California", "AB 1482, AB 12, just cause")}
${link("/united-states/new-york", "New York", "HSTPA, rent stabilization, Good Cause")}
${link("/united-states/texas", "Texas", "No rent control, Property Code Ch. 92")}
${link("/united-states/florida", "Florida", "No rent control, Statutes Ch. 83")}
${link("/united-states/illinois", "Illinois", "Preempted rent control, Chicago RLTO")}
${link("/united-states/washington", "Washington", "HB 1217 rent cap, just cause")}
${link("/united-states/georgia", "Georgia", "Safe at Home Act deposit cap")}
${link("/united-states/pennsylvania", "Pennsylvania", "Landlord and Tenant Act of 1951")}
${link("/united-states/california/los-angeles", "Los Angeles", "RSO, Ellis Act, just cause")}
${link("/united-states/new-york/new-york-city", "New York City", "Rent stabilization, Good Cause, DHCR")}
${link("/united-states/florida/miami", "Miami", "HB 1417 preemption, 3-day notice")}`);

sections.push(`## Comparison Data Tables
Canada, by province:
${link("/security-deposit-limits-canada", "Security Deposit Limits by Province")}
${link("/rent-increase-rules-canada", "Rent Increase Rules by Province")}
${link("/eviction-notice-periods-canada", "Eviction Notice Periods by Province")}
${link("/landlord-entry-rules-canada", "Landlord Entry Rules by Province")}
${link("/breaking-a-lease-canada", "Breaking a Lease by Province")}
${link("/pet-rules-by-province-canada", "Pet Rules by Province")}
${link("/average-rent-by-city-canada", "Average Rent by City in Canada")}

United States, by state:
${link("/united-states/security-deposit-limits-by-state", "Security Deposit Limits by State")}
${link("/united-states/rent-control-by-state", "Rent Control by State")}
${link("/united-states/eviction-notice-periods-by-state", "Eviction Notice Periods by State")}
${link("/united-states/landlord-entry-rules-by-state", "Landlord Entry Rules by State")}`);

sections.push(`## Key Topic Guides
${link("/tenant-rights", "Tenant Rights Overview")}
${link("/tenant-rights/rent-increase-rules", "Rent Increase Rules")}
${link("/tenant-rights/breaking-a-lease", "Breaking a Lease")}
${link("/tenant-rights/eviction-notices", "Eviction Notices")}
${link("/tenant-rights/landlord-responsibilities", "Landlord Responsibilities")}
${link("/tenant-rights/repairs-maintenance", "Repairs & Maintenance")}`);

sections.push(`## Lease Clause Guides
${link("/lease-clauses", "All Lease Clauses")}
${link("/lease-clause/security-deposit", "Security Deposit Clause")}
${link("/lease-clause/rent-increase", "Rent Increase Clause")}
${link("/lease-clause/early-termination", "Early Termination Clause")}
${link("/lease-clause/subletting", "Subletting Clause")}
${link("/lease-clause/maintenance", "Maintenance Clause")}
${link("/lease-clause/repairs", "Repairs Clause")}
${link("/lease-clause/late-fees", "Late Fees Clause")}
${link("/lease-clause/utilities", "Utilities Clause")}
${link("/lease-clause/pets", "Pets Clause")}
${link("/lease-clause/guests", "Guests Clause")}`);

sections.push(`## Free Tools
${link("/tools", "All Free Tools")}
${link("/tools/rent-increase-calculator", "Rent Increase Calculator")}
${link("/tools/rent-increase-date-calculator", "Rent Increase Date Calculator")}
${link("/tools/agi-checker", "Above-Guideline Increase Checker")}
${link("/tools/deposit-calculator", "Deposit Calculator")}
${link("/tools/deposit-interest-calculator", "Deposit Interest Calculator")}
${link("/tools/notice-period-calculator", "Notice Period Calculator")}
${link("/tools/move-out-notice-calculator", "Move-Out Notice Calculator")}
${link("/tools/move-in-cost-calculator", "Move-In Cost Calculator")}
${link("/tools/lease-break-calculator", "Lease Break Calculator")}
${link("/tools/eviction-notice-checker", "Eviction Notice Checker")}
${link("/tools/clause-checker", "Clause Red Flag Scanner")}
${link("/tools/landlord-quiz", "Landlord Action Quiz")}
${link("/tools/tenant-rights-lookup", "Tenant Rights Lookup")}`);

sections.push(`## Guides & Resources
${link("/resources", "All Resources")}
${link("/resources/how-to-read-a-lease", "How to Read a Lease")}
${link("/resources/what-is-a-lease-agreement", "What Is a Lease Agreement?")}
${link("/resources/lease-red-flags", "Lease Red Flags")}
${link("/resources/check-before-signing-lease", "What to Check Before Signing")}
${link("/resources/questions-before-signing", "Questions to Ask Before Signing")}
${link("/resources/hidden-lease-fees", "Hidden Lease Fees")}
${link("/resources/first-time-renter-guide", "First-Time Renter Guide")}
${link("/resources/student-lease-guide", "Student Lease Guide")}
${link("/resources/ontario-standard-lease-guide", "Ontario Standard Lease Guide")}`);

sections.push(`## Blog (100+ guides)${blogSection()}`);

sections.push(`## Reference & Policy
${link("/glossary", "Lease Glossary")}
${link("/answers", "Answers", "Short, direct answers to common questions")}
${link("/editorial-policy", "Editorial Policy")}
${link("/for-lawyers", "For Lawyers", "Directory listing for tenant-side lawyers & paralegals")}
${link("/tenant-lawyer", "Tenant Lawyer Directory")}
${link("/about", "About LeasePlain")}
${link("/contact", "Contact")}`);

const output = sections.join("\n\n") + "\n";
writeFileSync("public/llms-full.txt", output);
console.log(`wrote public/llms-full.txt (${output.length} bytes, ${posts.length} blog posts)`);
