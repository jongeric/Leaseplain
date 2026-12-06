"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
  /** Optional anchor id. A URL ending in #<id> scrolls to and opens this item
   *  (used by 301s from merged /answers pages, SEO plan P8). */
  id?: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  /**
   * FAQAccordion is the single FAQPage JSON-LD emitter for a page. Do not add a
   * separate inline FAQPage script to pages that render this component (that
   * produces duplicate FAQPage blocks; `npm run check:jsonld` fails on it).
   */
  includeSchema?: boolean;
}

export default function FAQAccordion({ items, includeSchema = true }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Open the item whose id matches the URL hash (on load and on hash change).
  useEffect(() => {
    if (!items.some((item) => item.id)) return;
    const openFromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const index = hash ? items.findIndex((item) => item.id === hash) : -1;
      if (index >= 0) setOpenIndex(index);
    };
    const frame = window.requestAnimationFrame(openFromHash);
    window.addEventListener("hashchange", openFromHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, [items]);

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      {includeSchema && items.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      )}
      <div className="divide-y divide-slate-100">
        {items.map((item, index) => (
          <div key={index} id={item.id} className={item.id ? "scroll-mt-24" : undefined}>
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between gap-4 py-4 text-left"
              aria-expanded={openIndex === index}
            >
              <span className="font-medium text-slate-900 text-sm leading-snug">{item.q}</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {/* Always in the server HTML (crawlable); hidden until opened. */}
            <div className="pb-4 text-sm text-slate-600 leading-relaxed" hidden={openIndex !== index}>
              {item.a}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
