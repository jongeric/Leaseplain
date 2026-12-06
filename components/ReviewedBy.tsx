import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { getReview } from "@/lib/reviewers";
import { getPageSources } from "@/lib/pageSources";

/**
 * SEO plan P16: end-of-guide trust block. Shows "Reviewed by" only when a real
 * reviewer is on file for this page, and the official sources list when there is
 * one. Renders nothing when there is neither.
 */
export default function ReviewedBy({ path }: { path: string }) {
  const review = getReview(path);
  const sources = getPageSources(path);
  if (!review && !sources?.length) return null;
  return (
    <section className="px-4 pb-10">
      <div className="max-w-4xl mx-auto rounded-2xl border border-slate-200 bg-white p-6">
        {review && (
          <p className="text-sm text-slate-700 mb-3">
            Reviewed by{" "}
            <Link href="/about/reviewers" className="font-semibold hover:underline">{review.reviewer.name}</Link>,{" "}
            {review.reviewer.credential} · Last reviewed {review.lastReviewed}
          </p>
        )}
        {sources && sources.length > 0 && (
          <>
            <h2 className="text-base font-bold text-slate-900 mb-2">Sources</h2>
            <ul className="space-y-1.5 text-sm">
              {sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline inline-flex items-center gap-1">
                    {s.label} <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-500 mt-3">
              Official statutes and tribunal pages this guide is based on. General information, not legal advice. See our{" "}
              <Link href="/editorial-policy" className="hover:underline">editorial policy</Link>.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
