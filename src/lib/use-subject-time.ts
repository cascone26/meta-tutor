"use client";

import { useEffect, useRef } from "react";

// Cross-subject time-on-page tracking (Jacob, 2026-12-10: "track what I use or spend
// most time on"). Drop useSubjectTime("chess") into any subject's top-level page —
// counts only genuinely active time (pauses while the tab is hidden/backgrounded,
// same reasoning as chess-prefs's "don't count a blurred tab as study time"), flushes
// periodically plus once on unmount/pagehide so a closed tab doesn't lose its last
// minute of real usage.

const FLUSH_INTERVAL_MS = 30_000;

function postUsage(subjectId: string, minutes: number, isNewVisit: boolean) {
  const payload = JSON.stringify({ subjectId, minutes, isNewVisit });
  // sendBeacon survives page unload; fetch keepalive is the fallback for environments
  // (or payload sizes) where sendBeacon isn't available.
  if (typeof navigator !== "undefined" && navigator.sendBeacon) {
    const blob = new Blob([payload], { type: "application/json" });
    const ok = navigator.sendBeacon("/api/subject-usage", blob);
    if (ok) return;
  }
  fetch("/api/subject-usage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  }).catch(() => {}); // best-effort — a dropped usage ping must never surface as a user-facing error
}

export function useSubjectTime(subjectId: string) {
  const activeMsRef = useRef(0);
  const lastTickRef = useRef<number | null>(null);
  const firstFlushRef = useRef(true);

  useEffect(() => {
    function tick() {
      if (document.visibilityState !== "visible") return;
      const now = Date.now();
      if (lastTickRef.current !== null) {
        activeMsRef.current += now - lastTickRef.current;
      }
      lastTickRef.current = now;
    }

    function flush(isUnload: boolean) {
      tick();
      const minutes = activeMsRef.current / 60_000;
      if (minutes <= 0 && !firstFlushRef.current) return;
      postUsage(subjectId, minutes, firstFlushRef.current);
      firstFlushRef.current = false;
      activeMsRef.current = 0;
      if (!isUnload) lastTickRef.current = document.visibilityState === "visible" ? Date.now() : null;
    }

    function onVisibilityChange() {
      if (document.visibilityState === "hidden") {
        tick();
        lastTickRef.current = null;
      } else {
        lastTickRef.current = Date.now();
      }
    }

    lastTickRef.current = document.visibilityState === "visible" ? Date.now() : null;
    const interval = window.setInterval(() => flush(false), FLUSH_INTERVAL_MS);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", () => flush(true));

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      flush(true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectId]);
}
