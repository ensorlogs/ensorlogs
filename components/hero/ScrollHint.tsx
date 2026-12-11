"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const SHOW_AFTER_MS = 2800;
const NUDGE_AFTER_MS = 5000;
const NUDGE_PX = 160;
const NUDGE_HOLD_MS = 750;

export default function ScrollHint({ targetId }: { targetId: string }) {
  const t = useTranslations("hero");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), SHOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  // gentle auto-nudge: dip the page down and back up once, so the
  // content below reveals itself — cancelled by any user interaction
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let back: ReturnType<typeof setTimeout> | undefined;

    const cancel = () => {
      cancelled = true;
      if (back) clearTimeout(back);
    };

    const nudge = setTimeout(() => {
      if (cancelled || window.scrollY > 10) return;
      window.scrollBy({ top: NUDGE_PX, behavior: "smooth" });
      back = setTimeout(() => {
        if (!cancelled) window.scrollTo({ top: 0, behavior: "smooth" });
      }, NUDGE_HOLD_MS);
    }, NUDGE_AFTER_MS);

    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((e) =>
      window.addEventListener(e, cancel, { once: true, passive: true })
    );
    return () => {
      clearTimeout(nudge);
      cancel();
      events.forEach((e) => window.removeEventListener(e, cancel));
    };
  }, []);

  const go = () => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      onClick={go}
      aria-label={t("scroll_hint")}
      className={`font-pixel absolute bottom-6 left-4 z-10 flex items-center gap-2 border-2 border-amber bg-ink/85 px-4 py-2.5 text-[0.55rem] text-amber transition-opacity duration-500 hover:bg-amber hover:text-ink sm:left-8 ${
        visible ? "hint-bob opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {t("scroll_hint")}
      <span className="flex flex-col leading-none">
        <span className="hint-chev">▼</span>
        <span className="hint-chev hint-chev-2">▼</span>
      </span>
    </button>
  );
}
