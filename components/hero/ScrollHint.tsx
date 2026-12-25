"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const SHOW_AFTER_MS = 1000;

export default function ScrollHint({ targetId }: { targetId: string }) {
  const t = useTranslations("hero");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), SHOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  const go = () => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={go}
      aria-label={t("scroll_hint")}
      className={`group absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-0.5 rounded-full border border-amber/55 bg-ink/75 px-3 py-2 text-amber shadow-[0_0_18px_rgba(255,176,0,0.28)] backdrop-blur-md transition-all duration-500 hover:border-amber hover:bg-amber/15 hover:shadow-[0_0_24px_rgba(255,176,0,0.5)] sm:bottom-4 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <span className="hint-chev leading-none text-amber/60 group-hover:text-amber">
        ▼
      </span>
      <span className="hint-chev hint-chev-2 leading-none text-amber">▼</span>
      <span
        className="hint-chev leading-none text-amber-soft"
        style={{ animationDelay: "0.85s", marginTop: "-2px" }}
      >
        ▼
      </span>
    </button>
  );
}
