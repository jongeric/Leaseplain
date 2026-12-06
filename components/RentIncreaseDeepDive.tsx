import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { DEEP_DIVES, RENT_INCREASE_POSTS, type DeepDiveKey } from "@/lib/rentIncreaseDeepDive";

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-3">{title}</h2>
      <div className="space-y-3">
        {items.map((t, i) => (
          <p key={i} className="text-slate-700 leading-relaxed">{t}</p>
        ))}
      </div>
    </div>
  );
}

/** SEO plan P14: verified deep-dive sections shared by the province rent-increase posts. */
export default function RentIncreaseDeepDive({ id }: { id: DeepDiveKey }) {
  const d = DEEP_DIVES[id];
  const others = RENT_INCREASE_POSTS.filter((p) => p.key !== id);
  return (
    <>
      <Section title={d.noticeTitle} items={d.notice} />
      <Section title={d.exemptionsTitle} items={d.exemptions} />
      <Section title={d.disputeTitle} items={d.dispute} />

      <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-3">{d.example.title}</h2>
        <ul className="list-disc pl-5 space-y-2 text-slate-700 leading-relaxed">
          {d.example.lines.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ul>
        <p className="text-sm text-slate-600 mt-4">
          Check your own numbers with the{" "}
          <Link href="/tools/rent-increase-calculator" className="text-blue-600 hover:underline">rent increase calculator</Link>{" "}
          and find your earliest increase date with the{" "}
          <Link href="/tools/rent-increase-date-calculator" className="text-blue-600 hover:underline">rent increase date calculator</Link>.
        </p>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-3">{d.table.title}</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-sm">
            <caption className="text-left text-xs text-slate-500 px-4 py-2 caption-bottom">{d.table.caption}</caption>
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th scope="col" className="text-left font-semibold px-4 py-2">{d.table.head[0]}</th>
                <th scope="col" className="text-left font-semibold px-4 py-2">{d.table.head[1]}</th>
              </tr>
            </thead>
            <tbody>
              {d.table.rows.map(([a, b]) => (
                <tr key={a} className="border-t border-slate-100">
                  <td className="px-4 py-2 text-slate-900">{a}</td>
                  <td className="px-4 py-2 text-slate-700">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {d.table.more && (
          <p className="text-sm mt-3">
            <Link href={d.table.more.href} className="text-blue-600 hover:underline">{d.table.more.label}</Link>
          </p>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-3">Compare Other Provinces</h2>
        <p className="text-slate-700 leading-relaxed mb-3">
          Rent rules vary a lot across Canada. See every province side by side in our{" "}
          <Link href="/rent-increase-rules-canada" className="text-blue-600 hover:underline">rent increase rules by province</Link>{" "}
          table, or read the detailed guides:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          {others.map((o) => (
            <li key={o.href}>
              <Link href={o.href} className="text-blue-600 hover:underline">{o.label}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-slate-200 p-5">
        <h2 className="text-base font-bold text-slate-900 mb-2">Official Sources</h2>
        <ul className="space-y-1.5 text-sm">
          {d.sources.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline inline-flex items-center gap-1">
                {s.label} <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <p className="text-xs text-slate-500 mt-3">General information, not legal advice. Figures checked against these sources in December 2026.</p>
      </div>
    </>
  );
}
