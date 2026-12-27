"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import PixelIcon from "@/components/os/PixelIcons";

type TabId = "web" | "ia" | "iot" | "infra";

const TABS: {
  id: TabId;
  contactType: string;
  stack: { icon: string; name: string }[];
}[] = [
  {
    id: "web",
    contactType: "web",
    stack: [
      { icon: "nextdotjs", name: "Next.js" },
      { icon: "typescript", name: "TypeScript" },
      { icon: "angular", name: "Angular" },
      { icon: "wordpress", name: "WordPress" },
      { icon: "sql", name: "SQL" },
      { icon: "powerbi", name: "Power BI" },
    ],
  },
  {
    id: "ia",
    contactType: "ia",
    stack: [
      { icon: "python", name: "Python" },
      { icon: "devin", name: "Devin AI" },
      { icon: "claude", name: "Claude Code" },
      { icon: "cursor", name: "Cursor" },
      { icon: "nodedotjs", name: "Node.js" },
    ],
  },
  {
    id: "iot",
    contactType: "domotica",
    stack: [
      { icon: "homeassistant", name: "Home Assistant" },
      { icon: "homey", name: "Homey" },
      { icon: "zigbee", name: "Zigbee" },
      { icon: "matter", name: "Matter" },
      { icon: "apple", name: "Apple Home" },
      { icon: "tuya", name: "Tuya" },
    ],
  },
  {
    id: "infra",
    contactType: "apps",
    stack: [
      { icon: "ubuntu", name: "Ubuntu" },
      { icon: "docker", name: "Docker" },
      { icon: "homeassistant", name: "Home Assistant" },
      { icon: "truenas", name: "TrueNAS" },
      { icon: "nginx", name: "Nginx" },
    ],
  },
];

export default function ServicesShowcase() {
  const t = useTranslations("services_showcase");
  const [active, setActive] = useState<TabId>("web");
  const [pulse, setPulse] = useState(false);
  const current = TABS.find((tab) => tab.id === active)!;

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const handler = (e: Event) => {
      const id = (e as CustomEvent<string>).detail as TabId;
      if (TABS.some((tab) => tab.id === id)) {
        setActive(id);
        setPulse(true);
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => setPulse(false), 1100);
      }
    };
    window.addEventListener("ensor:select-service-tab", handler);
    return () => {
      window.removeEventListener("ensor:select-service-tab", handler);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const requestService = () => {
    window.dispatchEvent(
      new CustomEvent("ensor:select-service", { detail: current.contactType })
    );
    const el = document.getElementById("contacto");
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section
      id="servicios"
      className="relative mx-auto w-full max-w-6xl scroll-mt-16 px-4 py-10 sm:py-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
      >
        <p className="font-term text-phosphor">{t("kicker")}</p>
        <div className="mt-2">
          <h2 className="font-pixel text-sm text-amber sm:text-lg">
            {t("title")}
          </h2>
          <p className="font-term mt-2 max-w-2xl text-xl text-dim">
            {t("subtitle")}
          </p>
        </div>

        {/* Service Tab Bar: Web & Apps first, then AI & Agents, Domotics, Servers */}
        <div
          role="tablist"
          aria-label={t("title")}
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {TABS.map((tab, idx) => {
            const isActive = tab.id === active;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActive(tab.id)}
                className={`group flex cursor-pointer flex-col items-center justify-center gap-2 border-2 border-[#18181b] px-4 py-4 text-center transition-all sm:flex-row sm:gap-2.5 sm:px-4 sm:py-4 ${
                  isActive
                    ? "-translate-y-0.5 bg-[#ffb000] text-[#111114] shadow-[4px_4px_0_0_#18181b]"
                    : "bg-[#ffffff] text-[#111114] shadow-[2px_2px_0_0_#18181b] hover:-translate-y-0.5 hover:bg-[#f6f3eb] hover:shadow-[4px_4px_0_0_#18181b]"
                }`}
              >
                <PixelIcon name={tab.id} className="h-6 w-6 shrink-0" />
                <span className="flex flex-col items-center sm:items-start">
                  <span
                    className={`font-term text-xs leading-none ${
                      isActive ? "text-[#111114]/75" : "text-[#6b6860]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-pixel mt-1 text-[0.58rem] leading-snug sm:text-[0.64rem]">
                    {t(`tabs.${tab.id}.short`)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean, focused Service Window */}
        <div
          className={`pixel-border-amber mt-5 bg-panel/95 transition-shadow duration-500 ${
            pulse ? "shadow-[0_0_28px_rgba(255,176,0,0.45)]" : ""
          }`}
        >
          <div className="retro-titlebar flex items-center justify-between px-4 py-2">
            <span>{t(`tabs.${active}.window_title`)}</span>
            <span className="text-[0.46rem]">● ENSOR.OS</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="p-5 sm:p-7"
            >
              <h3 className="font-pixel text-xs leading-relaxed text-amber sm:text-sm">
                {t(`tabs.${active}.heading`)}
              </h3>
              <p className="font-term mt-3 max-w-3xl text-xl leading-snug text-fg/90">
                {t(`tabs.${active}.desc`)}
              </p>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {[1, 2, 3, 4].map((n) => (
                  <li
                    key={n}
                    className="font-term flex items-start gap-2.5 border border-line bg-ink-2/75 px-3.5 py-2.5 text-lg text-fg"
                  >
                    <span className="text-phosphor">▸</span>
                    <span>{t(`tabs.${active}.b${n}`)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <div className="flex flex-wrap gap-2">
                  {current.stack.map((s) => (
                    <span
                      key={s.name}
                      className="pixel-border flex items-center gap-2 bg-ink-2 px-2.5 py-1"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/stack/${s.icon}.svg`}
                        alt=""
                        className="h-4 w-4"
                      />
                      <span className="font-term text-sm text-fg">
                        {s.name}
                      </span>
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={requestService}
                  className="font-pixel pixel-border-amber cursor-pointer bg-amber px-4 py-3 text-[0.52rem] text-ink transition-transform hover:-translate-y-0.5"
                >
                  {t("cta")}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
