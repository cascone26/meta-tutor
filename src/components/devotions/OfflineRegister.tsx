"use client";

import { useEffect } from "react";

// Registers the Devotions-scoped service worker (see public/devotions-sw.js
// for why this is safe here when the rest of the app deliberately skips one).
export default function OfflineRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/devotions-sw.js", { scope: "/devotions/" }).catch(() => {});
    }
  }, []);
  return null;
}
