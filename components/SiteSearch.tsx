"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Search } from "lucide-react";

// The search modal pulls in the whole site search index (blog posts, answers,
// letters, checklists, lawyers, forms). Load it only when someone opens search.
const loadModal = () => import("@/components/SiteSearchModal");
const SiteSearchModal = dynamic(loadModal, { ssr: false });

export default function SiteSearch({ variant = "bar" }: { variant?: "bar" | "icon" }) {
  const [open, setOpen] = useState(false);

  // Global ⌘K / Ctrl+K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {variant === "bar" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          onPointerEnter={() => { void loadModal(); }}
          onFocus={() => { void loadModal(); }}
          className="inline-flex items-center gap-2 w-full max-w-56 rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-subtle hover:border-brand/40 transition-colors"
          aria-label="Search the site"
        >
          <Search className="w-4 h-4" aria-hidden="true" />
          <span className="flex-1 text-left">Search…</span>
          <kbd className="hidden sm:inline text-[10px] font-semibold border border-line rounded px-1.5 py-0.5 text-subtle">⌘K</kbd>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          onPointerEnter={() => { void loadModal(); }}
          onFocus={() => { void loadModal(); }}
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-line text-muted hover:text-ink hover:bg-surface-3 transition-colors"
          aria-label="Search the site"
        >
          <Search className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>
      )}

      {open && <SiteSearchModal onClose={() => setOpen(false)} />}
    </>
  );
}
