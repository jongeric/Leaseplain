"use client";

import { useEffect, useRef } from "react";
import { trackToolUsed, type TrackParams } from "@/lib/analytics";

/**
 * For calculators whose result is derived from inputs (no "Calculate" button):
 * pushes `tool_used` once each time a new result appears. `resultKey` should
 * identify the result (e.g. `${province}:${noticeType}`) or be null when no
 * result is shown. The ref guard means React StrictMode's double-run effects
 * and unrelated re-renders don't send duplicates.
 */
export function useTrackToolResult(
  toolName: string,
  resultKey: string | null,
  params: TrackParams = {}
): void {
  const lastKey = useRef<string | null>(null);
  // Serialised so a new params object each render doesn't retrigger the effect
  // (the key guard below already prevents duplicate sends).
  const paramsJson = JSON.stringify(params);

  useEffect(() => {
    if (resultKey === null) {
      lastKey.current = null;
      return;
    }
    if (lastKey.current === resultKey) return;
    lastKey.current = resultKey;
    trackToolUsed(toolName, JSON.parse(paramsJson) as TrackParams);
  }, [toolName, resultKey, paramsJson]);
}
