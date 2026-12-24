import Link from "next/link";
import { Scale } from "lucide-react";
import { DIRECTORY_CITIES, PROVINCE_META, type Province } from "@/lib/legalHelp";

/** SEO plan P15: links to the /tenant-lawyer city pages for a province (or one city). */
export default function TenantHelpCities({ province, city }: { province: Province; city?: string }) {
  const cities = DIRECTORY_CITIES.filter((c) => c.province === province && (!city || c.slug === city));
  if (cities.length === 0) return null;
  const p = PROVINCE_META[province];
  return (
    <section className="px-4 pb-12">
      <div className="max-w-4xl mx-auto rounded-2xl border border-indigo-100 bg-indigo-50/40 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
          <Scale className="w-5 h-5 text-indigo-600" aria-hidden="true" />
          {city ? `Tenant legal help in ${cities[0].name}` : `Find tenant legal help in ${p.name}`}
        </h2>
        <p className="text-sm text-slate-700 mb-3">
          Free clinics, tenant groups, where to file with the {p.tribunal} and the filing fee
          {city ? "." : ", city by city:"}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {cities.map((c) => (
            <li key={c.slug}>
              <Link href={`/tenant-lawyer/${c.slug}`} className="text-sm font-medium text-indigo-700 hover:underline">
                Tenant help in {c.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-xs text-slate-600 mt-3">
          Tenant lawyer or paralegal?{" "}
          <Link href="/for-lawyers" className="font-medium text-indigo-700 hover:underline">
            Get listed free in our directory
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
