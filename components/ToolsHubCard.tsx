import Link from "next/link";
import { Calculator, ChevronRight } from "lucide-react";

/** Small sidebar card linking to the /tools hub (used on blog posts that involve a calculation). */
export default function ToolsHubCard() {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
      <h3 className="font-semibold text-slate-900 mb-2 text-sm flex items-center gap-2">
        <Calculator className="w-4 h-4 text-blue-600" aria-hidden="true" />
        Free tenant calculators
      </h3>
      <p className="text-sm text-slate-500 mb-3 leading-relaxed">
        Rent increases, deposits, notice dates and move-in costs, worked out for your province.
      </p>
      <Link href="/tools" className="text-sm font-semibold text-blue-600 hover:underline inline-flex items-center gap-1">
        Browse all tools
        <ChevronRight className="w-3 h-3" aria-hidden="true" />
      </Link>
    </div>
  );
}
