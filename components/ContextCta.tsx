import { ArrowRight, FileSearch, CalendarClock, TrendingUp, PiggyBank, Scale } from "lucide-react";
import Link from "next/link";
import TrackedCtaLink from "@/components/TrackedCtaLink";
import { CTA_PRIVACY } from "@/lib/cta";

/**
 * Compact, non-intrusive in-content call to action (P5).
 *
 * Server-rendered card (only the link is a tiny client component that fires
 * `cta_click`), so it adds no layout shift: it renders in the initial HTML
 * with a reserved min-height. No popups, no interstitials.
 *
 * Privacy lines must stay factual — see lib/cta.ts.
 */

export type ContextCtaVariant = "lease-check" | "notice-check" | "rent-increase" | "deposit" | "lawyer";

type Province = "ON" | "BC" | "AB" | "QC" | "MB" | "SK" | "NS" | "NB" | "PE" | "NL";

const PROVINCE_NAME: Record<Province, string> = {
  ON: "Ontario",
  BC: "BC",
  AB: "Alberta",
  QC: "Quebec",
  MB: "Manitoba",
  SK: "Saskatchewan",
  NS: "Nova Scotia",
  NB: "New Brunswick",
  PE: "PEI",
  NL: "Newfoundland and Labrador",
};

interface VariantConfig {
  hook: string;
  button: string;
  href: string;
  privacy: string;
  Icon: typeof FileSearch;
}

function config(
  variant: ContextCtaVariant,
  province?: Province,
  city?: string,
  agi?: boolean,
  interest?: boolean,
): VariantConfig {
  const prov = province ? PROVINCE_NAME[province] : undefined;
  switch (variant) {
    case "notice-check":
      return {
        hook: prov
          ? `Got a notice from your landlord? Check whether it gives you enough notice under ${prov} rules.`
          : "Got a notice from your landlord? Check whether it gives you enough notice where you live.",
        button: "Check my notice",
        href: "/tools/eviction-notice-checker",
        privacy: CTA_PRIVACY.tool,
        Icon: CalendarClock,
      };
    case "rent-increase":
      if (agi) {
        return {
          hook: "Is your Ontario rent increase above the guideline? Check it in seconds.",
          button: "Check my increase",
          href: "/tools/agi-checker",
          privacy: CTA_PRIVACY.tool,
          Icon: TrendingUp,
        };
      }
      return {
        hook: prov
          ? `Got a rent increase notice? Check it against the ${prov} rules.`
          : "Got a rent increase notice? See if it's within the legal limit where you live.",
        button: "Check my increase",
        href: "/tools/rent-increase-calculator",
        privacy: CTA_PRIVACY.tool,
        Icon: TrendingUp,
      };
    case "deposit":
      if (interest) {
        return {
          hook: "Paid a last month's rent deposit in Ontario? See how much interest your landlord owes you.",
          button: "Calculate my interest",
          href: "/tools/deposit-interest-calculator",
          privacy: CTA_PRIVACY.tool,
          Icon: PiggyBank,
        };
      }
      return {
        hook: "Moving out? See how much of your deposit you should get back, and your landlord's deadline.",
        button: "Calculate my deposit",
        href: "/tools/deposit-calculator",
        privacy: CTA_PRIVACY.tool,
        Icon: PiggyBank,
      };
    case "lawyer":
      return {
        hook: "Facing a hearing or a dispute you can't sort out yourself? Find tenant legal help near you.",
        button: "Find legal help",
        href: city ? `/tenant-lawyer/${city}` : "/tenant-lawyer",
        privacy: CTA_PRIVACY.lawyer,
        Icon: Scale,
      };
    case "lease-check":
    default:
      return {
        hook: "Have a lease to sign or review? See its red flags and key terms in plain English.",
        button: "Check my lease",
        href: "/upload",
        privacy: CTA_PRIVACY.lease,
        Icon: FileSearch,
      };
  }
}

export default function ContextCta({
  variant,
  province,
  city,
  agi,
  interest,
  ctaId,
  pageType,
  className = "",
}: {
  variant: ContextCtaVariant;
  /** Two-letter Canadian province code; tailors the hook text. */
  province?: Province;
  /** /tenant-lawyer/[city] slug (lawyer variant). Falls back to the hub. */
  city?: string;
  /** rent-increase variant: link the Ontario AGI checker instead of the calculator. */
  agi?: boolean;
  /** deposit variant: link the Ontario last-month's-rent interest calculator. */
  interest?: boolean;
  /** Stable id sent as `cta_id`, e.g. "blog_n12_after_takeaways". */
  ctaId: string;
  /** Overrides the `page_type` param (defaults to the first path segment). */
  pageType?: string;
  /** Extra classes for spacing in non-`space-y` layouts. */
  className?: string;
}) {
  const c = config(variant, province, city, agi, interest);
  const { Icon } = c;
  return (
    <aside
      aria-label="Free tool"
      className={`not-prose rounded-xl border border-line bg-card px-4 py-3.5 sm:px-5 min-h-[8.5rem] sm:min-h-[5.25rem] flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 ${className}`}
    >
      <div className="flex items-start gap-3 flex-1 min-w-0">
        <Icon className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink leading-snug">{c.hook}</p>
          <p className="text-xs text-muted mt-1">
            {c.privacy}
            {variant === "lawyer" && (
              <>
                {" · "}
                <Link href="/for-lawyers" className="underline hover:text-ink">
                  Tenant lawyer or paralegal? Get listed free
                </Link>
              </>
            )}
          </p>
        </div>
      </div>
      <TrackedCtaLink
        href={c.href}
        ctaId={ctaId}
        pageType={pageType}
        className="inline-flex items-center justify-center gap-1.5 shrink-0 rounded-lg bg-brand hover:bg-brand-hover text-brand-fg text-sm font-semibold px-4 py-2.5 transition-colors"
      >
        {c.button}
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </TrackedCtaLink>
    </aside>
  );
}
