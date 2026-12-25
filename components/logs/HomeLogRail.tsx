"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Log } from "@/lib/types";
import LogTile from "./LogTile";

export default function HomeLogRail({ logs }: { logs: Log[] }) {
  const t = useTranslations("logs");
  const railRef = useRef<HTMLDivElement>(null);

  if (logs.length === 0) return null;

  const slide = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.72);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      id="home-logs"
      className="mx-auto w-full max-w-6xl scroll-mt-16 px-4 py-10 sm:py-12"
    >
      <p className="font-term text-phosphor">{t("home_kicker")}</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-pixel text-sm text-fg sm:text-lg">
            {t("home_title")}
          </h2>
          <p className="font-term mt-1.5 max-w-2xl text-xl text-dim">
            {t("subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {logs.length > 2 && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => slide(-1)}
                aria-label={t("prev")}
                className="font-pixel pixel-border cursor-pointer bg-panel px-2.5 py-2 text-[0.5rem] text-fg transition-colors hover:bg-amber hover:text-ink"
              >
                ◀
              </button>
              <button
                type="button"
                onClick={() => slide(1)}
                aria-label={t("next")}
                className="font-pixel pixel-border cursor-pointer bg-panel px-2.5 py-2 text-[0.5rem] text-fg transition-colors hover:bg-amber hover:text-ink"
              >
                ▶
              </button>
            </div>
          )}
          <Link
            href="/logs"
            className="font-term ml-1 text-lg text-fg underline decoration-dotted underline-offset-4 hover:text-amber"
          >
            {t("all")} →
          </Link>
        </div>
      </div>

      {/* Horizontal snap carousel — swipe or use arrows to browse logs side-to-side */}
      <div
        ref={railRef}
        className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
      >
        {logs.map((log) => (
          <div
            key={log.id}
            className="w-[68vw] shrink-0 snap-start sm:w-[240px] md:w-[260px]"
          >
            <LogTile log={log} videoLabel={t("video")} />
          </div>
        ))}
      </div>
    </section>
  );
}
