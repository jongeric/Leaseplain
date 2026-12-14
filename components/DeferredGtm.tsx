"use client";

import { useEffect } from "react";

/**
 * Loads Google Tag Manager (container GTM-WMMH9S7S, which in turn loads GA4
 * G-K6W8RZJW1T) off the critical path.
 *
 * The dataLayer is created, and the usual `gtm.start` / `gtm.js` event queued,
 * by an inline script in <head> (app/layout.tsx), so every `track()` call made
 * before gtm.js arrives is queued in order and replayed by GTM on load: no
 * event is dropped. Only the download and execution of gtm.js is deferred, to
 * whichever comes first of:
 *   - the visitor's first interaction (scroll, tap, click, key press), or
 *   - GTM_FALLBACK_MS after the window `load` event.
 */
const GTM_ID = "GTM-WMMH9S7S";
const GTM_FALLBACK_MS = 3500;
const INTERACTION_EVENTS = ["pointerdown", "keydown", "scroll", "touchstart", "mousemove"] as const;

export default function DeferredGtm() {
  useEffect(() => {
    const w = window as Window & { __gtmRequested?: boolean };
    if (w.__gtmRequested) return;

    let timer: ReturnType<typeof setTimeout> | undefined;

    const loadGtm = () => {
      if (w.__gtmRequested) return;
      w.__gtmRequested = true;
      cleanup();
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(s);
    };

    const cleanup = () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("load", onLoad);
      for (const ev of INTERACTION_EVENTS) window.removeEventListener(ev, loadGtm);
    };

    const onLoad = () => {
      timer = setTimeout(loadGtm, GTM_FALLBACK_MS);
    };

    for (const ev of INTERACTION_EVENTS) window.addEventListener(ev, loadGtm, { passive: true, once: true });
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    return cleanup;
  }, []);

  return null;
}
