import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CLUSTERS, type ClusterKey } from "@/lib/clusters";

const ROLE_LABEL: Record<string, string> = {
  hub: "Overview",
  guide: "Guide",
  province: "By province",
  tool: "Tool",
  clause: "Lease clause",
};

/**
 * SEO plan P8: "Related" block that cross-links every page in a topic cluster
 * (hub <-> province pages <-> tool <-> clause page) with descriptive anchors.
 * Server component; renders plain links only.
 */
export default function ClusterRelated({ cluster, current }: { cluster: ClusterKey; current: string }) {
  const def = CLUSTERS[cluster];
  const links = def.links.filter((l) => l.href !== current);
  if (links.length === 0) return null;

  return (
    <nav aria-label={def.title} className="rounded-2xl bg-slate-50 border border-slate-100 p-6">
      <h2 className="text-lg font-bold text-slate-900 mb-4">{def.title}</h2>
      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
        {links.map((l) => (
          <li key={l.href} className="flex items-start gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-blue-500 mt-1 flex-shrink-0" aria-hidden="true" />
            <span className="text-sm leading-snug">
              <Link href={l.href} className="text-blue-600 hover:underline">
                {l.label}
              </Link>
              <span className="block text-xs text-slate-400">{ROLE_LABEL[l.role]}</span>
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
}
