"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import { track, trackCtaClick } from "@/lib/analytics";

const STORAGE_KEY = "leaseplain-smb-banner-dismissed";
const HIDDEN_CLASS = "smb-banner-dismissed";
const DESTINATION =
  "https://leaseplainsmb.com/?utm_source=leaseplain&utm_medium=banner&utm_campaign=smb";
const EXCLUDED = [
  "/upload",
  "/lease-analyzer",
  "/login",
  "/dashboard",
  "/analysis",
  "/for-lawyers",
  "/for-attorneys",
];

let dismissedThisSession = false;

export default function SmbBanner() {
  const pathname = usePathname() ?? "";
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const excluded = EXCLUDED.some((route) => path === route || path.startsWith(route + "/"));

  useEffect(() => {
    const sync = () => {
      let dismissed = dismissedThisSession;
      try {
        dismissed = dismissed || localStorage.getItem(STORAGE_KEY) === "1";
      } catch {
        /* Keep the in-memory dismissal when storage is unavailable. */
      }
      if (dismissed) document.documentElement.classList.add(HIDDEN_CLASS);
    };
    sync();
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) sync();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  if (excluded) return null;

  const pageType = path.split("/").filter(Boolean)[0] ?? "home";

  const recordClick = () => {
    try {
      trackCtaClick({ cta_id: "smb_banner_review_commercial_lease", page_type: pageType });
    } catch {
      /* Analytics must not prevent navigation. */
    }
  };

  const dismiss = () => {
    dismissedThisSession = true;
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* Dismiss for this session even when storage is unavailable. */
    }
    document.documentElement.classList.add(HIDDEN_CLASS);

    const main = document.getElementById("main-content");
    if (main) {
      const addedTabIndex = !main.hasAttribute("tabindex");
      if (addedTabIndex) main.setAttribute("tabindex", "-1");
      main.setAttribute("data-smb-dismiss-focus", "");
      main.addEventListener("blur", () => {
        if (addedTabIndex) main.removeAttribute("tabindex");
        main.removeAttribute("data-smb-dismiss-focus");
      }, { once: true });
      main.focus({ preventScroll: true });
    }

    try {
      track("smb_banner_dismiss", {
        page_type: pageType,
        page_path: window.location.pathname,
      });
    } catch {
      /* Analytics must not prevent dismissal. */
    }
  };

  return (
    <aside className="smb-banner" aria-label="Commercial leases in Canada">
      <div className="smb-banner-inner">
        <p>
          <strong>Leasing space for your business in Canada?</strong>
        </p>
        <a
          className="smb-banner-link"
          href={DESTINATION}
          onClick={recordClick}
          onAuxClick={(e) => {
            if (e.button === 1) recordClick();
          }}
        >
          Get a free commercial lease review
          <ArrowRight size={15} aria-hidden="true" />
        </a>
        <button
          type="button"
          className="smb-banner-close"
          onClick={dismiss}
          aria-label="Dismiss commercial lease banner"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
