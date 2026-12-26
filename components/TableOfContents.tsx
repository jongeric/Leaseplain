"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { ArrowLeft, ChevronDown, List } from "lucide-react";

interface Heading {
  id: string;
  text: string;
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 60);
}

// Headings that are page furniture rather than article sections.
const EXCLUDED = /^(frequently asked questions|faqs?|sources?|references|related\b.*|you might also like.*|keep reading.*)$/i;

const DESKTOP = "(min-width: 1024px)";

// Auto-generates an "On this page" list from the article's <h2> headings.
// Assigns ids to headings that don't have them, and highlights the section in
// view. Collapsed on mobile/tablet; on large screens it moves to the top of the
// article sidebar and stays sticky while reading.
export default function TableOfContents() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [isDesktop, setIsDesktop] = useState(false);
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const anchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("main h2")) as HTMLHeadingElement[];
    const hs: Heading[] = [];
    const seen = new Set<string>();
    for (const node of nodes) {
      const text = (node.textContent ?? "").trim().replace(/\s+/g, " ");
      if (!text) continue;
      let id = node.id || slugify(text);
      while (seen.has(id)) id += "-x";
      seen.add(id);
      if (!node.id) node.id = id;
      node.style.scrollMarginTop = "90px";
      // Skip FAQ / Sources / Related headings and anything inside sidebars,
      // navigation, or callout cards.
      if (EXCLUDED.test(text)) continue;
      if (node.closest("aside, nav, footer")) continue;
      // Only article-body sections: skip blocks that sit outside the article
      // column, such as the "Find tenant legal help" city links below it.
      const column = node.closest(".lg\\:col-span-2");
      if (!column && document.querySelector("main .lg\\:col-span-2")) continue;
      hs.push({ id, text });
    }
    setHeadings(hs);

    if (hs.length === 0) return;
    const byId = new Map(hs.map((h) => [h.id, true]));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = (e.target as HTMLElement).id;
          if (e.isIntersecting && byId.has(id)) setActiveId(id);
        }
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  // Track viewport so the TOC can live in the sidebar on large screens.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const update = () => {
      setIsDesktop(mq.matches);
      if (mq.matches) setOpen(true);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // On large screens, place a slot at the top of the article's <aside>.
  useEffect(() => {
    if (!isDesktop || headings.length < 3) {
      setSlot(null);
      return;
    }
    const anchor = anchorRef.current;
    const grid = anchor?.closest(".grid");
    const aside = grid?.querySelector<HTMLElement>(":scope > aside");
    if (!aside) return;
    const el = document.createElement("div");
    el.setAttribute("data-toc-slot", "");
    aside.insertBefore(el, aside.firstChild);
    setSlot(el);
    return () => {
      el.remove();
      setSlot(null);
    };
  }, [isDesktop, headings.length]);

  const show = headings.length >= 3;

  const list = (
    <ul className="flex flex-col gap-1.5">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            aria-current={activeId === h.id ? "location" : undefined}
            className={`block text-sm leading-snug transition-colors ${
              activeId === h.id ? "text-brand font-semibold" : "text-muted hover:text-ink"
            }`}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ul>
  );

  const inSidebar = Boolean(slot && isDesktop);

  const toc = show ? (
    <div className={inSidebar ? "lg:sticky lg:top-24 flex flex-col gap-3" : undefined}>
      {inSidebar && (
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-ink transition-colors w-fit"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Back to Blog
        </Link>
      )}
      <nav aria-label="On this page" className="rounded-2xl border border-line bg-surface-2 p-5">
        {inSidebar ? (
          <>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-subtle mb-3">
              <List className="w-3.5 h-3.5" aria-hidden="true" /> On this page
            </p>
            <div className="lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto">{list}</div>
          </>
        ) : (
          <details
            className="toc-details group/toc"
            open={open}
            onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
          >
            <summary className="toc-summary flex cursor-pointer items-center justify-between gap-2 text-xs font-bold uppercase tracking-wide text-subtle">
              <span className="flex items-center gap-2">
                <List className="w-3.5 h-3.5" aria-hidden="true" /> On this page
                <span className="font-medium normal-case tracking-normal">({headings.length} sections)</span>
              </span>
              <ChevronDown className="toc-chevron w-4 h-4 transition-transform group-open/toc:rotate-180" aria-hidden="true" />
            </summary>
            <div className="toc-body mt-3">{list}</div>
          </details>
        )}
      </nav>
    </div>
  ) : null;

  return (
    <>
      {/* Original position marker; reserves no space once the TOC moves to the sidebar. */}
      <div ref={anchorRef} hidden />
      {toc && (inSidebar && slot ? createPortal(toc, slot) : toc)}
    </>
  );
}
