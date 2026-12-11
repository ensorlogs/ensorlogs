"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import type { Log } from "@/lib/types";
import LogTile from "./LogTile";

export default function LogExplorer({ logs }: { logs: Log[] }) {
  const t = useTranslations("logs");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const categories = useMemo(
    () => [...new Set(logs.map((l) => l.category))],
    [logs]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return logs.filter(
      (l) =>
        (!category || l.category === category) &&
        (!q ||
          l.title.toLowerCase().includes(q) ||
          (l.excerpt ?? "").toLowerCase().includes(q))
    );
  }, [logs, query, category]);

  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t("search")}
        aria-label={t("search")}
        className="font-term w-full border-2 border-line bg-ink-2 px-3 py-2 text-lg text-fg outline-none placeholder:text-dim/60 focus:border-amber"
      />

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          onClick={() => setCategory(null)}
          className={`font-term border-2 px-3 py-1 text-base transition-colors ${
            category === null
              ? "border-amber bg-panel text-amber"
              : "border-line bg-ink-2 text-fg hover:border-line-2"
          }`}
        >
          {t("allcats")}
        </button>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c === category ? null : c)}
            className={`font-term border-2 px-3 py-1 text-base transition-colors ${
              category === c
                ? "border-amber bg-panel text-amber"
                : "border-line bg-ink-2 text-fg hover:border-line-2"
            }`}
          >
            #{c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="font-term mt-6 text-lg text-dim">{t("no_results")}</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((log) => (
            <LogTile key={log.id} log={log} videoLabel={t("video")} />
          ))}
        </div>
      )}
    </div>
  );
}
