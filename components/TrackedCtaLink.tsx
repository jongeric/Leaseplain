"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { trackCtaClick } from "@/lib/analytics";

/**
 * next/link that pushes a `cta_click` dataLayer event on click.
 * `page_type` defaults to the first path segment ("blog", "tenant-rights", …,
 * or "home"); `page_path` defaults to location.pathname (no query string).
 */
export default function TrackedCtaLink({
  ctaId,
  pageType,
  onClick,
  ...rest
}: ComponentProps<typeof Link> & { ctaId: string; pageType?: string }) {
  return (
    <Link
      {...rest}
      onClick={(e) => {
        const seg = window.location.pathname.split("/").filter(Boolean)[0];
        trackCtaClick({ cta_id: ctaId, page_type: pageType ?? seg ?? "home" });
        onClick?.(e);
      }}
    />
  );
}
