import Link from "next/link";
import { TOOL_GUIDES } from "@/lib/toolGuides";

/**
 * SEO plan P12: server-rendered explainer under each /tools/* widget.
 * Keep the calculator itself first; this block is static HTML.
 */
export default function ToolGuide({ tool }: { tool: keyof typeof TOOL_GUIDES }) {
  const g = TOOL_GUIDES[tool];
  if (!g) return null;

  return (
    <section className="mt-10 space-y-8 border-t border-slate-100 pt-10" aria-label="How this tool works">
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-3">How this calculator works</h2>
        <p className="text-slate-700 leading-relaxed mb-3">
          Enter the details for your situation above. The calculator applies the published rules for the
          province you pick and shows a plain-English result. It doesn&apos;t send your numbers anywhere and
          isn&apos;t legal advice — check the official sources below for the full rule.
        </p>
        <p className="text-sm text-slate-500">
          Sources:{" "}
          {g.sources.map((s, i) => (
            <span key={s.url}>
              {i > 0 && " · "}
              <a href={s.url} className="text-blue-600 hover:underline" rel="noopener" target="_blank">
                {s.label}
              </a>
            </span>
          ))}
        </p>
      </div>

      <div className="rounded-2xl bg-amber-50/60 border border-amber-100 p-6">
        <h2 className="text-base font-bold text-slate-900 mb-2">{g.example.title}</h2>
        <p className="text-slate-700 leading-relaxed">{g.example.text}</p>
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-3">Related guides</h2>
        <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
          {g.guides.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="text-blue-600 hover:underline">
                {r.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/upload" className="text-blue-600 hover:underline">
              Free AI lease review
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
