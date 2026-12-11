"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const SHOW_AFTER_MS = 2800;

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
      onClick={go}
      aria-label={t("scroll_hint")}
      className={`font-pixel absolute bottom-6 left-4 z-10 border-2 border-amber bg-ink/85 px-3 py-2 text-[0.5rem] text-amber transition-opacity duration-500 hover:bg-amber hover:text-ink sm:left-8 ${
        visible ? "hint-bob opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {t("scroll_hint")} ▼
    </button>
  );
}
