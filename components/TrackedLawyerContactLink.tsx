"use client";

import type { AnchorHTMLAttributes } from "react";
import { track } from "@/lib/analytics";

/**
 * Outbound phone / email / website link on /tenant-lawyer/* that pushes a
 * `lawyer_contact_click` dataLayer event. Only the city slug and the contact
 * method are sent — never the phone number, email address or URL.
 */
export default function TrackedLawyerContactLink({
  href,
  city,
  onClick,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; city: string }) {
  const contactMethod = href.startsWith("tel:")
    ? "phone"
    : href.startsWith("mailto:")
    ? "email"
    : "website";

  return (
    <a
      href={href}
      {...rest}
      onClick={(e) => {
        track("lawyer_contact_click", { city, contact_method: contactMethod });
        onClick?.(e);
      }}
    />
  );
}
