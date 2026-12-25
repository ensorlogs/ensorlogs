"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/data/projects";
import type { Locale } from "@/lib/types";

type FilterId = "all" | "proptech" | "web" | "infra" | "arch";

function matchesFilter(p: Project, filter: FilterId): boolean {
  if (filter === "all") return true;
  const hay = `${p.tag.es} ${p.tag.en} ${p.stack.join(" ")} ${p.name}`.toLowerCase();
  if (filter === "proptech")
    return (
      hay.includes("proptech") ||
      hay.includes("resid") ||
      hay.includes("punta cana")
    );
  if (filter === "web")
    return (
      hay.includes("web") ||
      hay.includes("cotizador") ||
      hay.includes("app") ||
      hay.includes("ia")
    );
  if (filter === "infra")
    return (
      hay.includes("it") ||
      hay.includes("servidor") ||
      hay.includes("linux") ||
      hay.includes("operaciones")
    );
  if (filter === "arch")
    return (
      hay.includes("arquitect") ||
      hay.includes("estudio") ||
      hay.includes("nina")
    );
  return true;
}

const FILTERS: FilterId[] = ["all", "proptech", "web", "infra", "arch"];

export default function PortfolioShowcase({
  projects,
  locale,
}: {
  projects: Project[];
  locale: Locale;
}) {
  const t = useTranslations("portfolio_showcase");
  const tp = useTranslations("projects");
  const [filter, setFilter] = useState<FilterId>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const visible = useMemo(() => {
    return projects.filter((p) => matchesFilter(p, filter)).slice(0, 6);
  }, [projects, filter]);

  const openSpotlight = (p: Project) => {
    setSelected((cur) => (cur?.slug === p.slug ? null : p));
    setTimeout(() => {
      const el = spotlightRef.current;
      if (!el) return;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "center",
      });
    }, 90);
  };

  return (
    <section
      id="proyectos"
      className="relative mx-auto w-full max-w-6xl scroll-mt-16 px-4 py-10 sm:py-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4 }}
      >
        <p className="font-term text-phosphor">{t("kicker")}</p>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="font-pixel text-sm text-amber sm:text-lg">
              {t("title")}
            </h2>
            <p className="font-term mt-2 max-w-2xl text-xl text-dim">
              {t("subtitle")}
            </p>
          </div>
          <Link
            href="/proyectos"
            className="font-term text-lg text-amber underline decoration-dotted underline-offset-4 hover:text-amber-soft"
          >
            {t("view_all", { count: projects.length })} →
          </Link>
        </div>

        {/* Category filter pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`font-pixel border-2 px-3 py-1.5 text-[0.44rem] tracking-wider transition-colors ${
                  active
                    ? "border-amber bg-amber text-ink"
                    : "border-line bg-ink-2 text-dim hover:border-amber hover:text-fg"
                }`}
              >
                {t(`filters.${f}`)}
              </button>
            );
          })}
        </div>

        {/* Inline expandable Case Spotlight (no modal popup) */}
        <div ref={spotlightRef} className="scroll-mt-20">
          <AnimatePresence mode="wait">
            {selected && (
              <motion.div
                key={selected.slug}
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -6 }}
                transition={{ duration: 0.28 }}
                className="overflow-hidden"
              >
                <div className="pixel-border-amber mt-6 bg-panel/95">
                  <div className="retro-titlebar flex items-center justify-between px-4 py-2">
                    <span className="truncate">{selected.name}.CASE</span>
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      aria-label="Close"
                      className="ml-3 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink bg-ink text-amber hover:bg-panel-2"
                    >
                      ×
                    </button>
                  </div>
                  <div className="grid gap-6 p-5 lg:grid-cols-12">
                    <div className="space-y-4 lg:col-span-5">
                      <div className="relative aspect-video w-full overflow-hidden border-2 border-line">
                        <Image
                          src={selected.image}
                          alt={selected.name}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                      {selected.metric && (
                        <div className="border-2 border-phosphor/70 bg-ink-2 px-3 py-2.5">
                          <span className="font-pixel phosphor-glow text-sm text-phosphor">
                            {selected.metric.value}
                          </span>
                          <span className="font-term ml-2.5 text-lg text-fg">
                            {selected.metric[locale]}
                          </span>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-1.5">
                        {selected.stack.map((s) => (
                          <span
                            key={s}
                            className="font-term border border-line bg-ink-2 px-2 py-0.5 text-sm text-dim"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
                      <div className="space-y-3">
                        <div>
                          <p className="font-pixel text-[0.46rem] text-amber">
                            {tp("context")}
                          </p>
                          <p className="font-term mt-1 text-lg leading-snug text-fg/90">
                            {selected.detail[locale].context}
                          </p>
                        </div>
                        <div>
                          <p className="font-pixel text-[0.46rem] text-amber">
                            {tp("solution")}
                          </p>
                          <p className="font-term mt-1 text-lg leading-snug text-fg/90">
                            {selected.detail[locale].solution}
                          </p>
                        </div>
                        {selected.detail[locale].results && (
                          <div>
                            <p className="font-pixel text-[0.46rem] text-phosphor">
                              {tp("results")}
                            </p>
                            <p className="font-term mt-1 text-lg leading-snug text-fg">
                              {selected.detail[locale].results}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
                        <Link
                          href={`/proyectos/${selected.slug}`}
                          className="font-pixel bg-amber px-4 py-2.5 text-[0.48rem] text-ink hover:opacity-90"
                        >
                          {t("open_case")}
                        </Link>
                        {selected.url && (
                          <a
                            href={selected.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-term text-lg text-sky underline decoration-dotted underline-offset-4"
                          >
                            {tp("site")}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Project cards grid */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, idx) => {
            const isSelected = selected?.slug === p.slug;
            return (
              <motion.article
                key={p.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`pixel-border group flex flex-col overflow-hidden bg-panel/95 transition-colors ${
                  isSelected ? "border-amber" : "hover:border-amber"
                }`}
              >
                <button
                  type="button"
                  onClick={() => openSpotlight(p)}
                  className="relative block aspect-video w-full cursor-pointer overflow-hidden text-left"
                >
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {p.metric && (
                    <span className="font-pixel phosphor-glow absolute top-2 right-2 border-2 border-phosphor bg-ink/90 px-2 py-1 text-[0.52rem] text-phosphor">
                      {p.metric.value}
                    </span>
                  )}
                </button>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-pixel text-[0.58rem] leading-relaxed text-fg group-hover:text-amber">
                    {p.name}
                  </h3>
                  <p className="font-term mt-1 text-base text-amber">
                    {p.tag[locale]}
                  </p>
                  <p className="font-term mt-2.5 line-clamp-3 flex-1 text-lg leading-snug text-fg/85">
                    {p.summary[locale]}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="font-term border border-line px-1.5 py-0.5 text-xs text-dim"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3">
                    <button
                      type="button"
                      onClick={() => openSpotlight(p)}
                      aria-expanded={isSelected}
                      className={`font-pixel border px-2.5 py-1.5 text-[0.42rem] transition-colors ${
                        isSelected
                          ? "border-phosphor bg-phosphor text-ink"
                          : "border-phosphor/80 bg-ink-2 text-phosphor hover:bg-phosphor hover:text-ink"
                      }`}
                    >
                      {isSelected ? t("hide_detail") : t("quick_view")}
                    </button>
                    <Link
                      href={`/proyectos/${p.slug}`}
                      className="font-term text-base text-amber underline decoration-dotted underline-offset-4 hover:text-amber-soft"
                    >
                      {tp("visit")}
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom view-all link */}
        <div className="mt-7 flex justify-end">
          <Link
            href="/proyectos"
            className="font-pixel border-2 border-amber bg-ink-2 px-4 py-2.5 text-[0.46rem] text-amber transition-colors hover:bg-amber hover:text-ink"
          >
            {t("view_all", { count: projects.length })} →
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
