import Link from "next/link";
import { getCityNearby } from "@/lib/usCityNearby";

/** Contextual body links from a US city guide back to its state hub and to neighbouring city guides. */
export default function UsCityNearbyLinks({ stateSlug, citySlug }: { stateSlug: string; citySlug: string }) {
  const data = getCityNearby(stateSlug, citySlug);
  if (!data) return null;
  return (
    <div data-nearby-cities>
      <h2 className="text-2xl font-bold text-slate-900 mb-4">
        {data.city} and Nearby {data.state} City Guides
      </h2>
      <p className="text-slate-700 leading-relaxed mb-3">
        Renting in {data.city}? Statewide landlord-tenant law applies across {data.state}, but local ordinances, rent programs, courts, and legal aid can differ from one city to the next. Start with the{" "}
        <Link href={data.stateHref} className="text-blue-600 hover:underline">
          {data.state} tenant rights guide
        </Link>
        {data.nearby.length > 0 ? ", or compare the rules in these nearby city guides:" : "."}
      </p>
      {data.nearby.length > 0 && (
        <ul className="flex flex-col gap-2">
          {data.nearby.map((n) => (
            <li key={n.href} className="text-slate-700 leading-relaxed">
              <Link href={n.href} className="text-blue-600 hover:underline font-medium">
                {n.name} tenant rights
              </Link>{" "}
              — {n.note}.
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
