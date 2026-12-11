"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const VID_KEY = "ensor_vid";

function visitorId() {
  try {
    let v = localStorage.getItem(VID_KEY);
    if (!v) {
      v = crypto.randomUUID();
      localStorage.setItem(VID_KEY, v);
    }
    return v;
  } catch {
    return null;
  }
}

export default function TrackPageview() {
  const pathname = usePathname();

  useEffect(() => {
    const payload = JSON.stringify({
      p: pathname,
      r: document.referrer || null,
      v: visitorId(),
      d: innerWidth < 768 ? "movil" : "desktop",
    });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(
        "/api/track",
        new Blob([payload], { type: "application/json" })
      );
    } else {
      fetch("/api/track", { method: "POST", body: payload }).catch(() => {});
    }
  }, [pathname]);

  return null;
}
