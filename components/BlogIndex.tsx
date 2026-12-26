"use client";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search, X, ChevronDown, BookOpen } from "lucide-react";
import type { BlogPost } from "@/lib/blogPosts";
import { TOPICS, topicsFor, type TopicId } from "@/lib/blogTopics";

export interface BlogIndexPost extends BlogPost {
  minutes?: number | null;
}

type Region = "all" | "canada" | "us";

const PAGE_SIZE = 12;

const CATEGORY_DOT: Record<string, string> = {
  Ontario: "bg-blue-500",
  "British Columbia": "bg-emerald-500",
  Alberta: "bg-orange-500",
  Quebec: "bg-sky-500",
  Canada: "bg-slate-400",
  "United States": "bg-rose-500",
  "Lease Tips": "bg-amber-500",
};

// Provinces west to east, after a Canada-wide option.
const PROVINCES: { category: string; label: string }[] = [
  { category: "Canada", label: "Canada-wide" },
  { category: "British Columbia", label: "British Columbia" },
  { category: "Alberta", label: "Alberta" },
  { category: "Saskatchewan", label: "Saskatchewan" },
  { category: "Manitoba", label: "Manitoba" },
  { category: "Ontario", label: "Ontario" },
  { category: "Quebec", label: "Quebec" },
  { category: "New Brunswick", label: "New Brunswick" },
  { category: "Nova Scotia", label: "Nova Scotia" },
  { category: "Prince Edward Island", label: "PEI" },
  { category: "Newfoundland & Labrador", label: "Newfoundland & Labrador" },
  { category: "Lease Tips", label: "Lease Tips" },
];

const provinceSlug = (category: string) =>
  category.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const QUICK_JUMPS = [
  { href: "/blog/ontario-rent-increase-2027-guideline", label: "Ontario Rent Increase Guideline 2027" },
  { href: "/blog/n4-non-payment-rent-ontario", label: "Got an N4 for Non-Payment of Rent?" },
  { href: "/blog/security-deposit-rules-canada", label: "Security Deposit Rules by Province" },
  { href: "/blog/when-to-hire-a-tenant-lawyer-canada", label: "When Do You Need a Tenant Lawyer?" },
];

const isUS = (p: BlogPost) => p.category === "United States";

const pillBase =
  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors border focus-visible:outline-2 focus-visible:outline-offset-2";
const pillOn = "bg-brand text-brand-fg border-brand dark:bg-accent dark:text-accent-fg dark:border-accent";
const pillOff = "bg-card text-muted border-line hover:border-brand hover:text-ink";

function normalize(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
}

export default function BlogIndex({ posts }: { posts: BlogIndexPost[] }) {
  const [region, setRegion] = useState<Region>("all");
  const [province, setProvince] = useState<string | null>(null); // category name
  const [topic, setTopic] = useState<TopicId | null>(null);
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const hydrated = useRef(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const enriched = useMemo(
    () =>
      posts
        .map((p, i) => ({ ...p, topics: topicsFor(p), order: i }))
        .sort((a, b) => {
          const d = Date.parse(b.date) - Date.parse(a.date);
          return d !== 0 ? d : a.order - b.order;
        }),
    [posts]
  );

  // Read filters from the URL after mount (keeps the page statically generated).
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const r = sp.get("region");
    if (r === "canada" || r === "us") setRegion(r);
    const pv = sp.get("province");
    if (pv && r !== "us") {
      const match = PROVINCES.find((x) => provinceSlug(x.category) === pv);
      if (match) {
        setProvince(match.category);
        setRegion("canada");
      }
    }
    const t = sp.get("topic");
    if (t && TOPICS.some((x) => x.id === t)) setTopic(t as TopicId);
    const q = sp.get("q");
    if (q) setQuery(q);
    hydrated.current = true;
  }, []);

  // Keep the URL in sync so filtered views can be shared or bookmarked.
  useEffect(() => {
    if (!hydrated.current) return;
    const sp = new URLSearchParams(window.location.search);
    const set = (k: string, v: string | null) => (v ? sp.set(k, v) : sp.delete(k));
    set("region", region === "all" ? null : region);
    set("province", province ? provinceSlug(province) : null);
    set("topic", topic);
    set("q", query.trim() ? query.trim() : null);
    const qs = sp.toString();
    const current = window.location.pathname + window.location.search + window.location.hash;
    const next = window.location.pathname + (qs ? `?${qs}` : "") + window.location.hash;
    if (next !== current) window.history.replaceState(window.history.state, "", next);
  }, [region, province, topic, query]);

  const provinceCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of enriched) counts[p.category] = (counts[p.category] ?? 0) + 1;
    return counts;
  }, [enriched]);

  const regionCounts = useMemo(
    () => ({
      all: enriched.length,
      canada: enriched.filter((p) => !isUS(p)).length,
      us: enriched.filter(isUS).length,
    }),
    [enriched]
  );

  const matches = useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    return enriched.filter((p) => {
      if (region === "canada" && isUS(p)) return false;
      if (region === "us" && !isUS(p)) return false;
      if (province && p.category !== province) return false;
      if (topic && !p.topics.includes(topic)) return false;
      if (terms.length) {
        const topicLabels = p.topics.map((id) => TOPICS.find((t) => t.id === id)?.label ?? "").join(" ");
        const hay = normalize(
          `${p.title} ${p.excerpt} ${p.category} ${topicLabels} ${isUS(p) ? "united states us" : "canada"}`
        );
        if (!terms.every((t) => hay.includes(t))) return false;
      }
      return true;
    });
  }, [enriched, region, province, topic, query]);

  const filtersActive = region !== "all" || province !== null || topic !== null || query.trim() !== "";
  const featured = !filtersActive ? matches[0] : undefined;
  const grid = featured ? matches.slice(1) : matches;

  // Reset the "show more" window whenever filters change.
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [region, province, topic, query]);

  const clearAll = useCallback(() => {
    setRegion("all");
    setProvince(null);
    setTopic(null);
    setQuery("");
    searchRef.current?.focus();
  }, []);

  const quickJumps = QUICK_JUMPS.filter((q) => enriched.some((p) => p.href === q.href) && q.href !== featured?.href);

  const chooseRegion = (r: Region) => {
    setRegion(r);
    if (r !== "canada") setProvince(null);
  };

  const resultLabel = `${matches.length} ${matches.length === 1 ? "guide" : "guides"}${filtersActive ? " match your filters" : ""}`;

  return (
    <div className="space-y-10">
      {/* Search + filters */}
      <div className="rounded-3xl border border-line bg-card p-4 sm:p-6 shadow-sm space-y-5">
        <div role="search" className="relative">
          <label htmlFor="blog-search" className="sr-only">
            Search blog guides
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-subtle" aria-hidden="true" />
          <input
            ref={searchRef}
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides, e.g. eviction, deposit, rent increase…"
            autoComplete="off"
            className="w-full rounded-2xl border border-line bg-surface-2 py-3 pl-12 pr-12 text-base text-ink placeholder:text-subtle focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/25 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                searchRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted hover:bg-surface-3 hover:text-ink"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div role="group" aria-label="Filter guides by region" className="flex flex-wrap gap-2">
          {(
            [
              ["all", "All", regionCounts.all],
              ["canada", "Canada", regionCounts.canada],
              ["us", "United States", regionCounts.us],
            ] as [Region, string, number][]
          ).map(([id, label, count]) => (
            <button
              key={id}
              type="button"
              aria-pressed={region === id}
              onClick={() => chooseRegion(id)}
              className={`${pillBase} ${region === id ? pillOn : pillOff}`}
            >
              {label}
              <span className={`text-xs ${region === id ? "opacity-80" : "text-subtle"}`}>{count}</span>
            </button>
          ))}
        </div>

        {region !== "us" && (
          <div role="group" aria-label="Filter guides by province" className="flex flex-wrap gap-2">
            {PROVINCES.filter((p) => (provinceCounts[p.category] ?? 0) > 0).map((p) => {
              const on = province === p.category;
              return (
                <button
                  key={p.category}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setProvince(on ? null : p.category);
                    if (!on) setRegion("canada");
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors border ${
                    on ? pillOn : pillOff
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${CATEGORY_DOT[p.category] ?? "bg-slate-400"}`} aria-hidden="true" />
                  {p.label}
                  <span className={on ? "opacity-80" : "text-subtle"}>{provinceCounts[p.category]}</span>
                </button>
              );
            })}
          </div>
        )}

        <div role="group" aria-label="Filter guides by topic" className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-subtle mr-1">Topic</span>
          {TOPICS.map((t) => {
            const on = topic === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => setTopic(on ? null : t.id)}
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors border ${
                  on ? pillOn : pillOff
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-2 pt-4">
          <p aria-live="polite" className="text-sm text-muted">
            {resultLabel}
          </p>
          {filtersActive && (
            <button type="button" onClick={clearAll} className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
              <X className="w-3.5 h-3.5" aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Featured "Start reading" spotlight */}
      {featured && (
        <div className="rounded-3xl border border-line bg-card overflow-hidden shadow-sm">
          <div className="grid md:grid-cols-5">
            <article className="group relative md:col-span-3 p-7 sm:p-10 flex flex-col justify-center has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-[-3px] has-[a:focus-visible]:outline-accent">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-ink">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" /> Start reading · Latest
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <span className={`w-2 h-2 rounded-full ${CATEGORY_DOT[featured.category] ?? "bg-slate-400"}`} aria-hidden="true" />
                  {featured.category}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-ink leading-tight mb-3">
                <Link
                  href={featured.href}
                  className="group-hover:text-brand transition-colors after:absolute after:inset-0 focus:outline-none focus-visible:outline-none"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="text-muted leading-relaxed mb-5 line-clamp-3">{featured.excerpt}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-subtle mb-5">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" aria-hidden="true" /> {featured.date}
                </span>
                {featured.minutes ? (
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" aria-hidden="true" /> {featured.minutes} min read
                  </span>
                ) : null}
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand" aria-hidden="true">
                Read the guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </article>
            {quickJumps.length > 0 && (
              <nav aria-label="Popular guides" className="md:col-span-2 bg-surface-3 border-t md:border-t-0 md:border-l border-line p-7 sm:p-8 flex flex-col justify-center">
                <p className="text-xs font-bold uppercase tracking-wide text-subtle mb-4">Popular guides</p>
                <ul className="flex flex-col gap-2">
                  {quickJumps.map((q) => (
                    <li key={q.href}>
                      <Link
                        href={q.href}
                        className="group/q flex items-center justify-between gap-3 rounded-xl border border-line bg-card px-4 py-3 text-sm font-semibold text-ink hover:border-accent transition-colors"
                      >
                        <span className="group-hover/q:text-brand transition-colors">{q.label}</span>
                        <ArrowRight className="w-4 h-4 flex-shrink-0 text-brand group-hover/q:translate-x-0.5 transition-transform" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>
      )}

      {/* Grid: every card stays in the HTML; cards past the limit use the hidden attribute until "Show more". */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {grid.map((post, i) => (
          <article
            key={post.href}
            hidden={i >= visible}
            className="group relative rounded-2xl border border-line bg-card p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col gap-3 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted">
                <span className={`w-2 h-2 rounded-full ${CATEGORY_DOT[post.category] ?? "bg-slate-400"}`} aria-hidden="true" />
                {post.category}
              </span>
              <span className="text-subtle" aria-hidden="true">·</span>
              <span className="text-[11px] text-subtle">{post.date}</span>
              {post.minutes ? (
                <>
                  <span className="text-subtle" aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-subtle">
                    <Clock className="w-3 h-3" aria-hidden="true" /> {post.minutes} min read
                  </span>
                </>
              ) : null}
            </div>
            <h3 className="text-base font-bold text-ink leading-snug">
              <Link
                href={post.href}
                className="group-hover:text-brand transition-colors after:absolute after:inset-0 focus:outline-none focus-visible:outline-none"
              >
                {post.title}
              </Link>
            </h3>
            <p className="text-sm text-muted leading-relaxed line-clamp-3 flex-1">{post.excerpt}</p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand mt-auto" aria-hidden="true">
              Read more <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </article>
        ))}
      </div>

      {grid.length > visible && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold text-ink hover:border-accent transition-colors"
          >
            Show more guides <span className="text-subtle font-medium">({grid.length - visible} more)</span>
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {matches.length === 0 && (
        <div className="text-center py-10">
          <p className="text-muted mb-4">No guides match your search. Try a different word or clear the filters.</p>
          <button type="button" onClick={clearAll} className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
