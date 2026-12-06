import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { GLOSSARY_DATA, GLOSSARY_MENTIONS } from "@/lib/glossary";

/**
 * SEO plan P13: glossary auto-linker for plain-text article copy.
 * Links the first mention of a glossary term to /glossary/<term>, at most
 * `max` links across all texts sharing the same `state` object (one per page),
 * never twice for the same term, and never the term page linking to itself.
 */
export type GlossaryLinkState = { used: Set<string>; count: number; max: number; exclude?: string };

export function glossaryState(max = 3, exclude?: string): GlossaryLinkState {
  return { used: new Set(), count: 0, max, exclude };
}

const ENTRIES = Object.entries(GLOSSARY_MENTIONS)
  .filter(([slug]) => GLOSSARY_DATA[slug])
  .flatMap(([slug, phrases]) => phrases.map((p) => ({ slug, phrase: p })))
  .sort((a, b) => b.phrase.length - a.phrase.length);

/** Call directly (not as <Component/>) so links are assigned in reading order. */
export function linkGlossary(text: string, state: GlossaryLinkState): ReactNode {
  if (state.count >= state.max) return text;
  const lower = text.toLowerCase();
  // Find the earliest eligible match.
  let best: { i: number; len: number; slug: string } | null = null;
  for (const { slug, phrase } of ENTRIES) {
    if (state.used.has(slug) || slug === state.exclude) continue;
    let from = 0;
    while (from < lower.length) {
      const i = lower.indexOf(phrase, from);
      if (i < 0) break;
      const before = i === 0 ? " " : lower[i - 1];
      const after = lower[i + phrase.length] ?? " ";
      if (!/[a-z0-9]/.test(before) && !/[a-z0-9]/.test(after === "s" ? lower[i + phrase.length + 1] ?? " " : after)) {
        const len = after === "s" ? phrase.length + 1 : phrase.length;
        if (!best || i < best.i) best = { i, len, slug };
        break;
      }
      from = i + 1;
    }
  }
  if (!best) return text;
  state.used.add(best.slug);
  state.count += 1;
  const head = text.slice(0, best.i);
  const match = text.slice(best.i, best.i + best.len);
  const tail = text.slice(best.i + best.len);
  return (
    <Fragment key={`${best.slug}-${best.i}`}>
      {head}
      <Link href={`/glossary/${best.slug}`} className="text-blue-600 underline decoration-dotted underline-offset-2 hover:decoration-solid">
        {match}
      </Link>
      {linkGlossary(tail, state)}
    </Fragment>
  );
}
