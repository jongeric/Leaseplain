// Topic tags for the blog index filters. Derived from each post's slug and title
// with keyword rules, so new posts are tagged automatically.
import type { BlogPost } from "@/lib/blogPosts";

export const TOPICS = [
  { id: "eviction", label: "Eviction" },
  { id: "rent-increases", label: "Rent Increases" },
  { id: "deposits", label: "Deposits" },
  { id: "repairs", label: "Repairs & Maintenance" },
  { id: "lease-clauses", label: "Lease Clauses" },
  { id: "legal-help", label: "Legal Help" },
] as const;

export type TopicId = (typeof TOPICS)[number]["id"];

const RULES: Record<TopicId, RegExp> = {
  eviction:
    /evict|\bn12\b|\bn4\b|notice to end|ending your lease|renoviction|repossession|cash for keys|move out|moving out|winter in canada|pay rent|arrears|bad faith|selling property/i,
  "rent-increases": /rent increase|rent control|guideline/i,
  deposits: /deposit|wear and tear|moving out/i,
  repairs: /repair|maintenance|mould|mold|bed bug|pest|heat|air conditioning|snow removal/i,
  "lease-clauses":
    /lease|clause|sublet|assignment|subletting|roommate|co tenant|cosigner|guarantor|\bpets?\b|guest|visitor|month to month|fixed term|red flag|written lease|rooming|insurance|basement/i,
  "legal-help":
    /lawyer|attorney|paralegal|\bltb\b|tribunal|scam|application|harassment|right to rent|credit history|entry notice|quiet enjoyment/i,
};

export function topicsFor(post: Pick<BlogPost, "href" | "title" | "excerpt">): TopicId[] {
  const hay = post.href.replace("/blog/", "").replace(/-/g, " ") + " " + post.title;
  return TOPICS.filter((t) => RULES[t.id].test(hay)).map((t) => t.id);
}
