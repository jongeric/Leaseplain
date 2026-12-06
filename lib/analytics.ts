/**
 * Tiny analytics helper — pushes events onto the GTM dataLayer
 * (container GTM-WMMH9S7S, loaded in app/layout.tsx). A single GA4 Event tag
 * in GTM forwards these to GA4. See docs/analytics-events.md.
 *
 * NEVER pass lease text, names, emails, phone numbers or any other PII.
 * Only send coarse, enumerable values (ids, slugs, provinces, counts).
 */

export type TrackParams = Record<string, string | number | boolean>;

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function track(event: string, params: TrackParams = {}): void {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

// Keys already sent during this page lifecycle. Module-level so it survives
// React StrictMode's double-invoked effects and component remounts.
const sentKeys = new Set<string>();

/**
 * Push an event at most once per `key` for the lifetime of the page
 * (i.e. until a full reload). Use for effect-driven events or anywhere a
 * render-driven trigger might fire repeatedly for the same action.
 */
export function trackOnce(key: string, event: string, params: TrackParams = {}): void {
  if (typeof window === "undefined") return;
  if (sentKeys.has(key)) return;
  sentKeys.add(key);
  track(event, params);
}

/** Tool result produced (any /tools/* calculator). */
export function trackToolUsed(toolName: string, params: TrackParams = {}): void {
  track("tool_used", { tool_name: toolName, ...params });
}

/**
 * For in-content CTA links/buttons (P5 CTA component). Call from the click
 * handler. `page_path` defaults to the current pathname (no query string, so
 * nothing user-entered leaks through URLs).
 */
export function trackCtaClick({
  cta_id,
  page_type,
  page_path,
}: {
  cta_id: string;
  page_type: string;
  page_path?: string;
}): void {
  if (typeof window === "undefined") return;
  track("cta_click", {
    cta_id,
    page_type,
    page_path: page_path ?? window.location.pathname,
  });
}

/* ---- Upload → analysis hand-off -------------------------------------------
 * The upload page and the analysis page are different routes, so the upload
 * page stores a small (PII-free) record in sessionStorage keyed by analysis id;
 * the analysis page consumes and deletes it when the result renders. This
 * makes lease_analysis_completed fire once per real analysis, not on revisits
 * or reloads of /analysis/[id].
 */

const PENDING_PREFIX = "lp_track_pending_";

export function setPendingAnalysisCompleted(id: string, params: TrackParams): void {
  try {
    sessionStorage.setItem(PENDING_PREFIX + id, JSON.stringify(params));
  } catch {
    /* storage unavailable — skip */
  }
}

export function consumePendingAnalysisCompleted(id: string): void {
  if (typeof window === "undefined") return;
  let params: TrackParams | null = null;
  try {
    const raw = sessionStorage.getItem(PENDING_PREFIX + id);
    if (!raw) return;
    sessionStorage.removeItem(PENDING_PREFIX + id);
    params = JSON.parse(raw) as TrackParams;
  } catch {
    return;
  }
  trackOnce(`lease_analysis_completed:${id}`, "lease_analysis_completed", params ?? {});
}
