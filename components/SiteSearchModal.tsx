"use client";

import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, X, CornerDownLeft } from "lucide-react";
import { searchDocs, type SearchDoc, type SearchType } from "@/lib/searchIndex";
const TYPE_ORDER: SearchType[] = ["Answer", "LTB form", "Guide", "Tool", "Letter", "Checklist", "Legal help", "Glossary", "Page"];

const TYPE_STYLE: Record<SearchType, string> = {
  Answer: "bg-indigo-100 text-indigo-700",
  Guide: "bg-blue-100 text-blue-700",
  Tool: "bg-emerald-100 text-emerald-700",
  Letter: "bg-amber-100 text-amber-700",
  Checklist: "bg-teal-100 text-teal-700",
  "Legal help": "bg-violet-100 text-violet-700",
  "LTB form": "bg-rose-100 text-rose-700",
  Glossary: "bg-slate-100 text-slate-600",
  Page: "bg-slate-100 text-slate-600",
};

export default function SiteSearchModal({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  // OS-aware shortcut hint (⌘K on Apple devices, Ctrl K elsewhere).
  const [shortcut, setShortcut] = useState("Ctrl K");
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const results = useMemo(() => searchDocs(q), [q]);
  const flat = results; // already ranked & flat; we group only for display

  useEffect(() => {
    const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
    const platform = nav.userAgentData?.platform || navigator.platform || navigator.userAgent;
    setShortcut(/mac|iphone|ipad|ipod/i.test(platform) ? "⌘K" : "Ctrl K");
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    document.body.style.overflow = "hidden";
    // Escape closes the dialog from anywhere inside it.
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onCloseRef.current(); };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, []);

  const go = useCallback((doc: SearchDoc) => {
    onClose();
    router.push(doc.url);
  }, [router, onClose]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, flat.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" && flat[active]) { e.preventDefault(); go(flat[active]); }
    else if (e.key === "Escape") { onClose(); }
  };

  // Group results by type in display order, preserving rank within group.
  const grouped = useMemo(() => {
    const map = new Map<SearchType, SearchDoc[]>();
    for (const d of flat) { (map.get(d.type) ?? map.set(d.type, []).get(d.type)!).push(d); }
    return TYPE_ORDER.filter((t) => map.has(t)).map((t) => ({ type: t, docs: map.get(t)! }));
  }, [flat]);

  // Index within the flat list, for keyboard highlighting
  const indexOf = (doc: SearchDoc) => flat.indexOf(doc);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center p-4 sm:pt-24 bg-slate-900/40 backdrop-blur-sm"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search LeasePlain"
        className="w-full max-w-xl rounded-2xl bg-card border border-line shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 border-b border-line">
          <Search className="w-5 h-5 text-subtle flex-shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => { setQ(e.target.value); setActive(0); }}
            onKeyDown={onKeyDown}
            placeholder="Search guides, answers, tools, lawyers…"
            className="flex-1 py-4 bg-transparent text-ink placeholder:text-subtle outline-none text-[15px]"
            aria-label="Search LeasePlain"
          />
          <kbd className="hidden sm:inline-flex shrink-0 text-[10px] font-semibold border border-line rounded px-1.5 py-0.5 text-subtle" aria-hidden="true">{shortcut}</kbd>
          <button type="button" onClick={() => onClose()} className="p-1.5 text-subtle hover:text-ink" aria-label="Close search">
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {q && flat.length === 0 && (
            <p className="px-4 py-10 text-center text-sm text-muted">No results for &ldquo;{q}&rdquo;.</p>
          )}
          {!q && (
            <p className="px-4 py-8 text-center text-sm text-subtle">
              Try &ldquo;rent increase&rdquo;, &ldquo;N12&rdquo;, &ldquo;deposit&rdquo;, or &ldquo;lawyer&rdquo;.
            </p>
          )}
          {grouped.map((group) => (
            <div key={group.type} className="py-2">
              <p className="px-4 py-1 text-[11px] font-bold uppercase tracking-wide text-subtle">{group.type}</p>
              {group.docs.map((doc) => {
                const i = indexOf(doc);
                const isActive = i === active;
                return (
                  <button
                    key={doc.url}
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(doc)}
                    className={`w-full text-left px-4 py-2.5 flex items-start gap-3 ${isActive ? "bg-brand-soft" : ""}`}
                  >
                    <span className={`mt-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded ${TYPE_STYLE[doc.type]}`}>{doc.type}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-ink truncate">{doc.title}</span>
                      {doc.description && <span className="block text-xs text-muted line-clamp-1">{doc.description}</span>}
                    </span>
                    {isActive && <CornerDownLeft className="w-3.5 h-3.5 text-subtle flex-shrink-0 mt-1" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
