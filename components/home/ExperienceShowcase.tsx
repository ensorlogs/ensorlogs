"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { events } from "@/data/experience";
import type { Locale } from "@/lib/types";

export default function ExperienceShowcase({ locale }: { locale: Locale }) {
  const t = useTranslations("experience_showcase");
  const featuredEvents = events
    .filter((e) => e.img && !e.name.toLowerCase().includes("wordcamp"))
    .slice(0, 6);

  return (
    <section
      id="experiencia"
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
            href="/experiencia"
            className="font-term text-lg text-amber underline decoration-dotted underline-offset-4 hover:text-amber-soft"
          >
            {t("cta_all")} →
          </Link>
        </div>

        {/* Highlight metrics strip */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { val: "10+", label: t("stat_years") },
            { val: "VE · DO", label: t("stat_places") },
            { val: `${events.length}+`, label: t("stat_events") },
          ].map((s) => (
            <div
              key={s.label}
              className="pixel-border overflow-hidden bg-panel text-center"
            >
              <div className="h-1.5 w-full bg-[#ffb000]" />
              <div className="px-3 py-3 sm:px-4">
                <p className="font-pixel text-xs text-[#111114] sm:text-sm">
                  {s.val}
                </p>
                <p className="font-term mt-1 text-sm text-dim sm:text-base">
                  {s.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Real event & community photo gallery */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((ev, idx) => (
            <motion.article
              key={ev.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="pixel-border group overflow-hidden bg-panel/95 transition-colors hover:border-amber"
            >
              {ev.img && (
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={ev.img}
                    alt={ev.name}
                    fill
                    unoptimized
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-4">
                <h3 className="font-term text-lg text-amber">{ev.name}</h3>
                <p className="font-term mt-1 line-clamp-2 text-base leading-snug text-dim">
                  {ev.desc[locale]}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Action links */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/experiencia"
            className="font-pixel pixel-border-amber bg-amber px-4 py-2.5 text-[0.48rem] text-ink hover:opacity-90"
          >
            {t("cta_all")} →
          </Link>
          <Link
            href="/eventos"
            className="font-pixel border-2 border-line-2 bg-panel px-4 py-2.5 text-[0.48rem] text-fg transition-colors hover:border-amber hover:text-amber"
          >
            {t("cta_invite")} →
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
