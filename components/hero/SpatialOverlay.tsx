"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Log, Locale } from "@/lib/types";
import type { Project } from "@/data/projects";
import { events } from "@/data/experience";
import PixelIcon, { type PixelIconName } from "@/components/os/PixelIcons";
import DeviceMockup from "@/components/projects/DeviceMockup";
import ContactForm from "@/components/contact/ContactForm";
import NewsletterForm from "@/components/newsletter/NewsletterForm";

export type SpatialViewId =
  | "services"
  | "projects"
  | "about"
  | "logs"
  | "contact";

export type ServiceTabId = "web" | "ia" | "iot" | "infra";
export type ContactTopicKey = "web" | "ia" | "domotica" | "infra" | "eventos";

const WA_NUMBER = "584146702915";

const SERVICE_TABS: {
  id: ServiceTabId;
  contactTopic: ContactTopicKey;
  stack: { icon: string; name: string }[];
}[] = [
  {
    id: "web",
    contactTopic: "web",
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
    contactTopic: "ia",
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
    contactTopic: "domotica",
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
    contactTopic: "infra",
    stack: [
      { icon: "ubuntu", name: "Ubuntu" },
      { icon: "docker", name: "Docker" },
      { icon: "homeassistant", name: "Home Assistant" },
      { icon: "truenas", name: "TrueNAS" },
      { icon: "nginx", name: "Nginx" },
    ],
  },
];

const QUICK_TOPICS: { key: ContactTopicKey; icon: PixelIconName }[] = [
  { key: "web", icon: "web" },
  { key: "ia", icon: "ia" },
  { key: "domotica", icon: "iot" },
  { key: "infra", icon: "infra" },
  { key: "eventos", icon: "eventos" },
];

type FilterId = "all" | "proptech" | "web" | "infra" | "arch";
const PROJECT_FILTERS: FilterId[] = ["all", "proptech", "web", "infra", "arch"];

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

function ytThumb(url?: string | null): string | null {
  if (!url) return null;
  const m = url.match(/(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/);
  return m ? `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg` : null;
}

function SlowCounter({ target, suffix = "+" }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVal(target);
      return;
    }
    let raf = 0;
    const duration = 1500; // smooth slow count-up
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      // Smooth ease-out cubic so final numbers settle gently
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setVal(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <span className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

function FlagVE({ className = "h-4 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      aria-label="Venezuela"
      className={`inline-block shrink-0 border border-black/40 ${className}`}
    >
      <rect width="24" height="5.33" y="0" fill="#FFCC00" />
      <rect width="24" height="5.34" y="5.33" fill="#00247D" />
      <rect width="24" height="5.33" y="10.67" fill="#CF142B" />
      {/* 8 white stars arc */}
      <g fill="#FFFFFF">
        <circle cx="7.2" cy="9.2" r="0.55" />
        <circle cx="8.3" cy="8.1" r="0.55" />
        <circle cx="9.7" cy="7.4" r="0.55" />
        <circle cx="11.2" cy="7.0" r="0.55" />
        <circle cx="12.8" cy="7.0" r="0.55" />
        <circle cx="14.3" cy="7.4" r="0.55" />
        <circle cx="15.7" cy="8.1" r="0.55" />
        <circle cx="16.8" cy="9.2" r="0.55" />
      </g>
    </svg>
  );
}

function FlagDO({ className = "h-4 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      aria-label="República Dominicana"
      className={`inline-block shrink-0 border border-black/40 ${className}`}
    >
      <rect width="24" height="16" fill="#FFFFFF" />
      <rect width="10.2" height="6.4" x="0" y="0" fill="#002D62" />
      <rect width="10.2" height="6.4" x="13.8" y="0" fill="#CE1126" />
      <rect width="10.2" height="6.4" x="0" y="9.6" fill="#CE1126" />
      <rect width="10.2" height="6.4" x="13.8" y="9.6" fill="#002D62" />
      {/* Center coat of arms dot */}
      <rect x="11" y="7" width="2" height="2" fill="#007A3D" />
      <rect x="11.5" y="7.5" width="1" height="1" fill="#FCD116" />
    </svg>
  );
}

const CLOSEUP_IMG: Partial<Record<SpatialViewId, string>> = {
  services: "/closeup-services.jpg",
  contact: "/closeup-contact.jpg",
};

const NEXT_CHAPTER: Record<SpatialViewId, { id: SpatialViewId; es: string; en: string }> = {
  services: { id: "projects", es: "Proyectos", en: "Projects" },
  projects: { id: "about", es: "Quién soy", en: "About me" },
  about: { id: "logs", es: "Logs & Bitácora", en: "Logs & Notes" },
  logs: { id: "contact", es: "Escríbeme", en: "Contact" },
  contact: { id: "services", es: "Servicios", en: "Services" },
};

export default function SpatialOverlay({
  view,
  visible,
  onClose,
  onSwitchView,
  initialServiceTab,
  initialContactTopic,
  initialAboutTab,
  projects,
  logs,
  locale,
}: {
  view: SpatialViewId | null;
  visible: boolean;
  onClose: () => void;
  onSwitchView: (
    next: SpatialViewId,
    opts?: {
      serviceTab?: ServiceTabId;
      contactTopic?: ContactTopicKey;
      aboutTab?: "bio" | "talks";
    }
  ) => void;
  initialServiceTab: ServiceTabId;
  initialContactTopic: ContactTopicKey;
  initialAboutTab: "bio" | "talks";
  projects: Project[];
  logs: Log[];
  locale: Locale;
}) {
  const t = useTranslations();
  const ts = useTranslations("services_showcase");
  const tp = useTranslations("portfolio_showcase");
  const tproj = useTranslations("projects");
  const te = useTranslations("experience_showcase");
  const tc = useTranslations("home_contact");
  const tl = useTranslations("logs");

  const [serviceTab, setServiceTab] = useState<ServiceTabId>(initialServiceTab);
  const [projFilter, setProjFilter] = useState<FilterId>("all");
  const [selectedProj, setSelectedProj] = useState<Project | null>(null);
  const [aboutTab, setAboutTab] = useState<"bio" | "talks">(initialAboutTab);
  const [logIndex, setLogIndex] = useState(0);
  const [contactTopic, setContactTopic] =
    useState<ContactTopicKey>(initialContactTopic);
  const [contactNote, setContactNote] = useState("");
  const [contactExtra, setContactExtra] = useState<"none" | "email" | "news">(
    "none"
  );

  useEffect(() => {
    setServiceTab(initialServiceTab);
  }, [initialServiceTab]);

  useEffect(() => {
    setContactTopic(initialContactTopic);
  }, [initialContactTopic]);

  useEffect(() => {
    setAboutTab(initialAboutTab);
  }, [initialAboutTab]);

  // Keyboard navigation: ESC returns to full room, arrows flip logs
  useEffect(() => {
    if (!view || !visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (view === "logs" && logs.length > 1) {
        if (e.key === "ArrowRight") setLogIndex((i) => (i + 1) % logs.length);
        else if (e.key === "ArrowLeft")
          setLogIndex((i) => (i - 1 + logs.length) % logs.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, visible, onClose, logs.length]);

  const filteredProjects = useMemo(
    () => projects.filter((p) => matchesFilter(p, projFilter)),
    [projects, projFilter]
  );

  const featuredEvents = useMemo(
    () =>
      events
        .filter((e) => e.img && !e.name.toLowerCase().includes("wordcamp"))
        .slice(0, 6),
    []
  );

  const currentService = SERVICE_TABS.find((s) => s.id === serviceTab)!;
  const activeLog = logs[Math.min(logIndex, Math.max(0, logs.length - 1))];

  const waBase = tc(`wa_topics.${contactTopic}_msg`);
  const waFinal = contactNote.trim() ? `${waBase} ${contactNote.trim()}` : waBase;
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waFinal)}`;

  const navButtons: { id: SpatialViewId; label: string }[] = [
    { id: "services", label: locale === "en" ? "Services" : "Servicios" },
    { id: "projects", label: locale === "en" ? "Projects" : "Proyectos" },
    { id: "about", label: locale === "en" ? "About" : "Quién soy" },
    { id: "logs", label: "Logs" },
    { id: "contact", label: locale === "en" ? "Contact" : "Escríbeme" },
  ];

  // For `logs`, Ensor is standing on the LEFT bookshelf -> place chapter panel cleanly on the RIGHT!
  // For all other views, Ensor is framed on the RIGHT -> place chapter panel cleanly on the LEFT!
  const alignRight = view === "logs";
  const isOpen = Boolean(view && visible);
  const nextChap = view ? NEXT_CHAPTER[view] : null;
  const closeupSrc = view ? CLOSEUP_IMG[view] : undefined;

  return (
    <AnimatePresence>
      {isOpen && view && (
        <motion.div
          key="spatial-chapter-stage"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none fixed inset-0 z-30"
        >
          {/* Dedicated Native Close-Up Scene when available (0% pixelation, silky subtle settle!) */}
          <AnimatePresence mode="wait">
            {closeupSrc && (
              <motion.div
                key={closeupSrc}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none fixed inset-0 overflow-hidden bg-[#0a0b10]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={closeupSrc}
                  alt=""
                  aria-hidden
                  className="h-full w-full object-cover object-[74%_24%] md:object-right"
                />
              </motion.div>
            )}
          </AnimatePresence>
          {/* Enhanced Directional Gradient Scrim — crisp content focus while keeping Ensor & living room animations alive */}
          <div
            aria-hidden
            className="pointer-events-none fixed inset-0 hidden md:block"
            style={{
              background: alignRight
                ? "linear-gradient(270deg, rgba(8,9,14,0.98) 0%, rgba(8,9,14,0.96) 46%, rgba(8,9,14,0.78) 60%, rgba(8,9,14,0.34) 76%, rgba(8,9,14,0.22) 100%)"
                : "linear-gradient(90deg, rgba(8,9,14,0.98) 0%, rgba(8,9,14,0.96) 48%, rgba(8,9,14,0.78) 62%, rgba(8,9,14,0.34) 78%, rgba(8,9,14,0.22) 100%)",
            }}
          />
          {/* Mobile vertical scrim: top 28% keeps Ensor clear & softly dimmed, bottom 72% rich contrast for reading */}
          <div
            aria-hidden
            className="pointer-events-none fixed inset-0 md:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(8,9,14,0.26) 0%, rgba(8,9,14,0.52) 24%, rgba(8,9,14,0.96) 35%, rgba(8,9,14,0.98) 100%)",
            }}
          />

          {/* Clickable open side of the room -> returns to full room (Desktop right/left + Mobile top room window) */}
          <button
            type="button"
            aria-label={locale === "en" ? "Back to room" : "Volver a la habitación"}
            onClick={onClose}
            className={`pointer-events-auto fixed inset-y-0 hidden cursor-zoom-out md:block ${
              alignRight ? "left-0 w-[42%]" : "right-0 w-[40%]"
            }`}
          />
          <button
            type="button"
            aria-label={locale === "en" ? "Back to room" : "Volver a la habitación"}
            onClick={onClose}
            className="pointer-events-auto fixed inset-x-0 top-14 h-[calc(28dvh-3.5rem)] cursor-zoom-out md:hidden"
          />

          {/* Borderless Editorial Chapter Column (left on desktop, right for logs, bottom 72% on mobile) */}
          <motion.section
            key={view}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-auto fixed inset-x-0 bottom-0 top-[28dvh] flex flex-col overflow-y-auto px-5 pt-0 pb-20 text-[#f5f3ec] md:top-0 md:bottom-0 md:w-[56%] md:max-w-[780px] md:px-10 ${
              alignRight
                ? "md:right-0 md:left-auto md:pt-16 md:pb-28"
                : "md:right-auto md:left-0 md:pt-12 md:pb-12"
            }`}
          >
            {/* Sticky Top Navigation Row inside Chapter — Persistent Home Button always reachable even when scrolled */}
            <div className="sticky top-0 z-20 -mx-5 mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#08090e]/95 px-5 pt-4 pb-3.5 backdrop-blur-sm md:-mx-10 md:px-10">
              <button
                type="button"
                onClick={onClose}
                className="font-pixel flex cursor-pointer items-center gap-2 border-2 border-[#ffb000] bg-[#111114] px-3 py-1.5 text-[0.44rem] text-[#ffb000] shadow-[3px_3px_0_0_#000] transition-colors hover:bg-[#ffb000] hover:text-[#111114]"
              >
                <span aria-hidden>⌂</span>
                <span>{locale === "en" ? "HOME · ROOM" : "INICIO · HABITACIÓN"}</span>
                <span className="hidden opacity-65 sm:inline">[ESC]</span>
              </button>

              <nav className="flex flex-wrap items-center gap-3">
                {navButtons.map((btn) => {
                  const active = btn.id === view;
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => onSwitchView(btn.id)}
                      className={`font-term cursor-pointer border-b-2 pb-0.5 text-lg transition-colors ${
                        active
                          ? "border-[#ffb000] text-[#ffb000]"
                          : "border-transparent text-[#a8a49b] hover:text-[#f5f3ec]"
                      }`}
                    >
                      {btn.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* =======================================================
                1. SERVICES CHAPTER (Monitores)
               ======================================================= */}
            {view === "services" && (
              <div className="flex-1 space-y-5">
                <div>
                  <p className="font-term text-base text-[#4dff88]">
                    {ts("kicker")}
                  </p>
                  <h2 className="font-pixel mt-1.5 text-base leading-snug text-[#f5f3ec] sm:text-xl">
                    {ts("title")}
                  </h2>
                  <p className="font-term mt-2 text-xl leading-snug text-[#c8c4ba]">
                    {ts("subtitle")}
                  </p>
                </div>

                {/* 4 Crisp 8-Bit Service Tabs */}
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {SERVICE_TABS.map((tab, idx) => {
                    const active = tab.id === serviceTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setServiceTab(tab.id)}
                        className={`flex cursor-pointer items-center gap-2 border px-3 py-2.5 text-left transition-all ${
                          active
                            ? "border-[#ffb000] bg-[#ffb000] text-[#111114]"
                            : "border-white/15 bg-white/[0.04] text-[#f5f3ec] hover:border-[#ffb000]/70 hover:bg-white/[0.08]"
                        }`}
                      >
                        <PixelIcon name={tab.id} className="h-4 w-4 shrink-0" />
                        <span className="min-w-0">
                          <span className="font-term block text-[0.68rem] leading-none opacity-70">
                            0{idx + 1}
                          </span>
                          <span className="font-pixel block truncate text-[0.44rem] leading-tight">
                            {ts(`tabs.${tab.id}.short`)}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Service Details */}
                <div className="space-y-4 border-l-2 border-[#ffb000] pl-4 sm:pl-5">
                  <div>
                    <h3 className="spatial-accent font-pixel text-xs text-[#ffb000] sm:text-sm">
                      {ts(`tabs.${serviceTab}.heading`)}
                    </h3>
                    <p className="font-term mt-2 text-xl leading-snug text-[#ece9e0]">
                      {ts(`tabs.${serviceTab}.desc`)}
                    </p>
                  </div>

                  <ul className="grid gap-2 sm:grid-cols-2">
                    {[1, 2, 3, 4].map((n) => (
                      <li
                        key={n}
                        className="font-term flex items-start gap-2 border border-white/10 bg-white/[0.04] px-3 py-2 text-lg text-[#e6e3da]"
                      >
                        <span className="text-[#4dff88]">▸</span>
                        <span>{ts(`tabs.${serviceTab}.b${n}`)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {currentService.stack.map((s) => (
                      <span
                        key={s.name}
                        className="flex items-center gap-1.5 border border-white/15 bg-white/[0.06] px-2.5 py-1"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`/stack/${s.icon}.svg`}
                          alt=""
                          className="h-3.5 w-3.5"
                        />
                        <span className="font-term text-sm text-[#e6e3da]">
                          {s.name}
                        </span>
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onSwitchView("contact", {
                          contactTopic: currentService.contactTopic,
                        })
                      }
                      className="font-pixel cursor-pointer border-2 border-[#ffb000] bg-[#ffb000] px-4 py-2.5 text-[0.46rem] text-[#111114] transition-transform hover:-translate-y-0.5"
                    >
                      {ts("cta")}
                    </button>
                    <Link
                      href="/servicios"
                      className="font-term text-lg text-[#c8c4ba] underline decoration-dotted underline-offset-4 hover:text-[#ffb000]"
                    >
                      {locale === "en" ? "Open full page ↗" : "Ver página completa ↗"}
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* =======================================================
                2. PROJECTS CHAPTER (MacBook)
               ======================================================= */}
            {view === "projects" && (
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="font-term text-base text-[#4dff88]">
                      {tp("kicker")}
                    </p>
                    <h2 className="font-pixel mt-1 text-base text-[#f5f3ec] sm:text-xl">
                      {tp("title")}
                    </h2>
                  </div>
                  <Link
                    href="/proyectos"
                    className="font-term text-lg text-[#ffb000] underline decoration-dotted underline-offset-4 hover:text-[#f5f3ec]"
                  >
                    {tp("view_all", { count: projects.length })} ↗
                  </Link>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-1.5">
                  {PROJECT_FILTERS.map((f) => {
                    const active = projFilter === f;
                    return (
                      <button
                        key={f}
                        type="button"
                        onClick={() => {
                          setProjFilter(f);
                          setSelectedProj(null);
                        }}
                        className={`font-pixel cursor-pointer border px-2.5 py-1 text-[0.4rem] transition-colors ${
                          active
                            ? "border-[#ffb000] bg-[#ffb000] text-[#111114]"
                            : "border-white/15 bg-white/[0.04] text-[#c8c4ba] hover:border-[#ffb000] hover:text-[#f5f3ec]"
                        }`}
                      >
                        {tp(`filters.${f}`)}
                      </button>
                    );
                  })}
                </div>

                {/* Inline Expanded Project Case */}
                {selectedProj && (
                  <div className="space-y-3 border border-[#ffb000]/60 bg-white/[0.06] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="spatial-accent font-pixel text-[0.52rem] text-[#ffb000]">
                        {selectedProj.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setSelectedProj(null)}
                        className="font-pixel cursor-pointer border border-white/25 px-2 py-1 text-[0.38rem] text-[#f5f3ec] hover:border-[#ffb000] hover:text-[#ffb000]"
                      >
                        ×
                      </button>
                    </div>
                    <p className="font-term text-lg leading-snug text-[#ece9e0]">
                      {selectedProj.detail[locale].solution}
                    </p>
                    {selectedProj.detail[locale].results && (
                      <p className="font-term text-lg leading-snug text-[#4dff88]">
                        ▸ {selectedProj.detail[locale].results}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link
                        href={`/proyectos/${selectedProj.slug}`}
                        className="font-pixel border border-[#ffb000] bg-[#ffb000] px-3 py-2 text-[0.42rem] text-[#111114]"
                      >
                        {tp("open_case")}
                      </Link>
                      {selectedProj.url && (
                        <a
                          href={selectedProj.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-term text-lg text-[#5ec8ff] underline decoration-dotted underline-offset-4"
                        >
                          {tproj("site")}
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* 2-Column Crisp Mockup Grid */}
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {filteredProjects.slice(0, 6).map((p, idx) => {
                    const active = selectedProj?.slug === p.slug;
                    return (
                      <article
                        key={p.slug}
                        className={`flex flex-col overflow-hidden border transition-colors ${
                          active
                            ? "border-[#ffb000] bg-white/[0.09]"
                            : "border-white/15 bg-white/[0.04] hover:border-[#ffb000]/70"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedProj(active ? null : p)}
                          className="block w-full cursor-pointer text-left"
                        >
                          <DeviceMockup
                            src={p.image}
                            alt={p.name}
                            variant={idx % 2 === 0 ? "laptop" : "desktop"}
                            metric={p.metric?.value}
                            domain={p.url?.replace(/^https?:\/\//, "")}
                          />
                        </button>
                        <div className="flex flex-1 flex-col p-3">
                          <h3 className="font-pixel text-[0.48rem] leading-snug text-[#f5f3ec]">
                            {p.name}
                          </h3>
                          <p className="font-term mt-0.5 text-sm text-[#ffb000]">
                            {p.tag[locale]}
                          </p>
                          <p className="font-term mt-1 line-clamp-2 text-base leading-snug text-[#c8c4ba]">
                            {p.summary[locale]}
                          </p>
                          <div className="mt-auto flex items-center justify-between pt-2.5">
                            <button
                              type="button"
                              onClick={() => setSelectedProj(active ? null : p)}
                              className="font-pixel cursor-pointer border border-[#4dff88]/60 px-2 py-1 text-[0.36rem] text-[#4dff88] hover:bg-[#4dff88] hover:text-[#111114]"
                            >
                              {active ? tp("hide_detail") : tp("quick_view")}
                            </button>
                            <Link
                              href={`/proyectos/${p.slug}`}
                              className="font-term text-sm text-[#ffb000] underline decoration-dotted"
                            >
                              {tproj("visit")}
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {/* =======================================================
                3. ABOUT & TALKS CHAPTER (Ensor + Familia)
               ======================================================= */}
            {view === "about" && (
              <div className="flex-1 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-term text-base text-[#4dff88]">
                      &gt; cat ~/ensor.bio
                    </p>
                    <h2 className="font-pixel mt-1 text-base text-[#f5f3ec] sm:text-xl">
                      {t("hotspots.me.heading")}
                    </h2>
                  </div>

                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setAboutTab("bio")}
                      className={`font-pixel cursor-pointer border px-3 py-1.5 text-[0.4rem] ${
                        aboutTab === "bio"
                          ? "border-[#ffb000] bg-[#ffb000] text-[#111114]"
                          : "border-white/20 text-[#c8c4ba] hover:border-[#ffb000]"
                      }`}
                    >
                      {locale === "en" ? "BIO" : "QUIÉN SOY"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAboutTab("talks")}
                      className={`font-pixel cursor-pointer border px-3 py-1.5 text-[0.4rem] ${
                        aboutTab === "talks"
                          ? "border-[#ffb000] bg-[#ffb000] text-[#111114]"
                          : "border-white/20 text-[#c8c4ba] hover:border-[#ffb000]"
                      }`}
                    >
                      {locale === "en" ? "TALKS & PHOTOS" : "PONENCIAS & FOTOS"}
                    </button>
                  </div>
                </div>

                {/* 10+ Years Animated Metrics + Crisp VE & DO Flags */}
                <div className="grid grid-cols-3 gap-3">
                  {/* Years counter */}
                  <div className="relative overflow-hidden border border-white/15 bg-white/[0.05] text-center shadow-[0_6px_18px_rgba(0,0,0,0.35)]">
                    <div className="h-1 w-full bg-[#ffb000]" />
                    <div className="px-2.5 py-3">
                      <p className="font-pixel text-sm text-[#ffb000] sm:text-base">
                        <SlowCounter target={10} suffix="+" />
                      </p>
                      <p className="font-term mt-1 text-sm text-[#d6d2c8] sm:text-base">
                        {te("stat_years")}
                      </p>
                    </div>
                  </div>

                  {/* Venezuela & Dominican Republic Flags */}
                  <div className="relative overflow-hidden border border-white/15 bg-white/[0.05] text-center shadow-[0_6px_18px_rgba(0,0,0,0.35)]">
                    <div className="h-1 w-full bg-gradient-to-r from-[#ffcc00] via-[#002d62] to-[#ce1126]" />
                    <div className="px-2.5 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <span className="inline-flex items-center gap-1">
                          <FlagVE className="h-3.5 w-5 sm:h-4 sm:w-6" />
                          <span className="font-pixel text-[0.52rem] text-[#f5f3ec] sm:text-xs">
                            VE
                          </span>
                        </span>
                        <span className="font-pixel text-[0.45rem] text-[#ffb000]">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FlagDO className="h-3.5 w-5 sm:h-4 sm:w-6" />
                          <span className="font-pixel text-[0.52rem] text-[#f5f3ec] sm:text-xs">
                            DO
                          </span>
                        </span>
                      </div>
                      <p className="font-term mt-1 text-sm text-[#d6d2c8] sm:text-base">
                        {te("stat_places")}
                      </p>
                    </div>
                  </div>

                  {/* Events & Workshops counter */}
                  <div className="relative overflow-hidden border border-white/15 bg-white/[0.05] text-center shadow-[0_6px_18px_rgba(0,0,0,0.35)]">
                    <div className="h-1 w-full bg-[#4dff88]" />
                    <div className="px-2.5 py-3">
                      <p className="font-pixel text-sm text-[#4dff88] sm:text-base">
                        <SlowCounter target={events.length} suffix="+" />
                      </p>
                      <p className="font-term mt-1 text-sm text-[#d6d2c8] sm:text-base">
                        {te("stat_events")}
                      </p>
                    </div>
                  </div>
                </div>

                {aboutTab === "bio" ? (
                  <div className="space-y-4">
                    <div className="space-y-2.5">
                      {t("hotspots.me.body")
                        .split("\n")
                        .filter((l) => l.trim())
                        .map((line, i) => (
                          <p
                            key={i}
                            className="font-term text-xl leading-snug text-[#ece9e0]"
                          >
                            {line}
                          </p>
                        ))}
                    </div>

                    <div className="space-y-2 border border-white/12 border-l-2 border-l-[#ffb000] bg-white/[0.04] p-4">
                      <h3 className="spatial-accent font-pixel text-[0.52rem] text-[#ffb000]">
                        {t("hotspots.about.heading")}
                      </h3>
                      {t("hotspots.about.body")
                        .split("\n")
                        .filter((l) => l.trim())
                        .map((line, i) => (
                          <p
                            key={i}
                            className="font-term text-lg leading-relaxed text-[#e6e3da]"
                          >
                            {line.split("Nina Marquina").flatMap((part, j) =>
                              j === 0
                                ? [part]
                                : [
                                    <a
                                      key={j}
                                      href="https://ninamarquina.com"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="font-bold text-[#ffb000] underline decoration-dotted underline-offset-4 hover:text-[#f5f3ec]"
                                    >
                                      Nina Marquina
                                    </a>,
                                    part,
                                  ]
                            )}
                          </p>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setAboutTab("talks")}
                        className="font-pixel cursor-pointer border border-[#ffb000] bg-[#ffb000] px-4 py-2.5 text-[0.44rem] text-[#111114]"
                      >
                        {locale === "en" ? "SEE EVENT PHOTOS →" : "VER FOTOS DE PONENCIAS →"}
                      </button>
                      <Link
                        href="/experiencia"
                        className="font-term text-lg text-[#c8c4ba] underline decoration-dotted underline-offset-4 hover:text-[#ffb000]"
                      >
                        {te("cta_all")} ↗
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="font-term text-lg text-[#c8c4ba]">
                      {te("subtitle")}
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {featuredEvents.map((ev) => (
                        <article
                          key={ev.name}
                          className="overflow-hidden border border-white/15 bg-white/[0.04]"
                        >
                          {ev.img && (
                            <div className="relative aspect-[4/3] w-full overflow-hidden">
                              <Image
                                src={ev.img}
                                alt={ev.name}
                                fill
                                unoptimized
                                className="object-cover object-top"
                              />
                            </div>
                          )}
                          <div className="p-3">
                            <h3 className="spatial-accent font-term text-lg font-bold text-[#ffb000]">
                              {ev.name}
                            </h3>
                            <p className="font-term mt-0.5 line-clamp-2 text-base text-[#c8c4ba]">
                              {ev.desc[locale]}
                            </p>
                          </div>
                        </article>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Link
                        href="/experiencia"
                        className="font-pixel border border-[#ffb000] bg-[#ffb000] px-3.5 py-2 text-[0.42rem] text-[#111114]"
                      >
                        {te("cta_all")} ↗
                      </Link>
                      <Link
                        href="/eventos"
                        className="font-pixel border border-white/25 px-3.5 py-2 text-[0.42rem] text-[#f5f3ec] hover:border-[#ffb000] hover:text-[#ffb000]"
                      >
                        {te("cta_invite")} ↗
                      </Link>
                    </div>
                  </div>
                )}

                {/* Compact Legal Strip */}
                <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-3 font-term text-sm text-[#8a867c]">
                  <span>ENSOR.LOGS © {new Date().getFullYear()}</span>
                  <Link href="/legal#aviso" className="underline decoration-dotted hover:text-[#f5f3ec]">
                    {t("legal.aviso.title")}
                  </Link>
                  <Link href="/legal#privacidad" className="underline decoration-dotted hover:text-[#f5f3ec]">
                    {t("legal.privacidad.title")}
                  </Link>
                  <Link href="/preguntas" className="underline decoration-dotted hover:text-[#f5f3ec]">
                    {tc("link_faq")}
                  </Link>
                </div>
              </div>
            )}

            {/* =======================================================
                4. LOGS / BOOK CHAPTER (Libros Linux — panel a la derecha, Ensor leyendo a la izquierda!)
               ======================================================= */}
            {view === "logs" && (
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="font-term text-base text-[#4dff88]">
                      &gt; tail -f ~/logs/{locale === "en" ? "logbook.md" : "bitacora.md"}
                    </p>
                    <h2 className="font-pixel mt-1 text-base text-[#f5f3ec] sm:text-xl">
                      {tl("title")}
                    </h2>
                  </div>
                  <Link
                    href="/logs"
                    className="font-term text-lg text-[#ffb000] underline decoration-dotted underline-offset-4 hover:text-[#f5f3ec]"
                  >
                    {tl("all")} ↗
                  </Link>
                </div>

                {/* Book Chapter Selector Strip */}
                {logs.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {logs.map((entry, idx) => {
                      const active = idx === logIndex;
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          onClick={() => setLogIndex(idx)}
                          className={`font-term max-w-[240px] cursor-pointer truncate border px-3 py-1.5 text-base transition-colors ${
                            active
                              ? "border-[#ffb000] bg-[#ffb000] font-bold text-[#111114]"
                              : "border-white/15 bg-white/[0.04] text-[#d6d2c8] hover:border-[#ffb000]"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}. {entry.title}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Open Book Page Preview (with crisp 9:16 vertical thumbnail!) */}
                {activeLog ? (
                  <div className="book-paper border-2 border-[#ffb000]/45 bg-[#fbf8f1] p-4 text-[#141418] shadow-[6px_6px_0_0_#000] sm:p-5">
                    <div className="flex items-center justify-between border-b border-[#d4cec0] pb-2">
                      <span className="font-pixel bg-[#1d3557] px-2 py-1 text-[0.38rem] text-[#f5f3ec]">
                        LOG #{String(activeLog.logNumber).padStart(2, "0")} ·{" "}
                        {activeLog.category.toUpperCase()}
                      </span>
                      {activeLog.publishedAt && (
                        <span className="font-term text-sm text-[#5c5952]">
                          {new Date(activeLog.publishedAt).toLocaleDateString(
                            locale === "en" ? "en-US" : "es-VE",
                            { year: "numeric", month: "short", day: "numeric" }
                          )}
                        </span>
                      )}
                    </div>

                    <h3 className="font-pixel mt-3 text-xs leading-relaxed text-[#111114] sm:text-sm">
                      {activeLog.title}
                    </h3>

                    <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start">
                      {(activeLog.thumbnailUrl || ytThumb(activeLog.videoUrl)) && (
                        <Link
                          href={`/logs/${activeLog.slug}`}
                          className="group relative mx-auto aspect-[9/16] w-[148px] shrink-0 overflow-hidden border-2 border-[#18181b] bg-[#111114] shadow-[3px_3px_0_0_#18181b] sm:mx-0 sm:w-[158px]"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={
                              activeLog.thumbnailUrl ??
                              ytThumb(activeLog.videoUrl) ??
                              ""
                            }
                            alt={activeLog.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          {activeLog.videoUrl && (
                            <span className="font-pixel absolute right-1.5 bottom-1.5 bg-[#111114]/90 px-1.5 py-1 text-[0.36rem] text-[#ffb000]">
                              ▶ VIDEO
                            </span>
                          )}
                        </Link>
                      )}

                      <div className="flex min-w-0 flex-1 flex-col">
                        <p className="font-term text-lg leading-relaxed text-[#222226]">
                          {activeLog.excerpt ||
                            activeLog.content.replace(/[#*`>]/g, "").slice(0, 320)}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          <span className="font-term border border-[#c7c1b4] bg-[#ece7db] px-2 py-0.5 text-sm text-[#3d3c38]">
                            #{activeLog.category}
                          </span>
                          {activeLog.platform && (
                            <span className="font-term border border-[#c7c1b4] bg-[#ece7db] px-2 py-0.5 text-sm text-[#3d3c38]">
                              #{activeLog.platform}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#18181b] pt-3">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={logs.length <= 1}
                          onClick={() =>
                            setLogIndex((i) => (i - 1 + logs.length) % logs.length)
                          }
                          className="font-pixel cursor-pointer border-2 border-[#18181b] bg-[#ffffff] px-2.5 py-1.5 text-[0.4rem] text-[#111114] hover:bg-[#ffb000] disabled:opacity-40"
                        >
                          ◀ {tl("prev")}
                        </button>
                        <span className="font-term px-1 text-sm text-[#5c5952]">
                          {logIndex + 1}/{logs.length}
                        </span>
                        <button
                          type="button"
                          disabled={logs.length <= 1}
                          onClick={() => setLogIndex((i) => (i + 1) % logs.length)}
                          className="font-pixel cursor-pointer border-2 border-[#18181b] bg-[#ffffff] px-2.5 py-1.5 text-[0.4rem] text-[#111114] hover:bg-[#ffb000] disabled:opacity-40"
                        >
                          {tl("next")} ▶
                        </button>
                      </div>

                      <Link
                        href={`/logs/${activeLog.slug}`}
                        className="font-pixel border-2 border-[#18181b] bg-[#ffb000] px-3.5 py-2 text-[0.42rem] text-[#111114] shadow-[2px_2px_0_0_#18181b]"
                      >
                        {tl("read")} →
                      </Link>
                    </div>
                  </div>
                ) : (
                  <p className="font-term text-xl text-[#c8c4ba]">
                    {tl("empty")}
                  </p>
                )}
              </div>
            )}

            {/* =======================================================
                5. CONTACT CHAPTER (Ensor con Smartphone a la derecha)
               ======================================================= */}
            {view === "contact" && (
              <div className="flex-1 space-y-5">
                <div>
                  <p className="font-term text-base text-[#4dff88]">
                    {tc("kicker")}
                  </p>
                  <h2 className="font-pixel mt-1.5 text-base text-[#f5f3ec] sm:text-xl">
                    {tc("title")}
                  </h2>
                  <p className="font-term mt-2 text-xl leading-snug text-[#c8c4ba]">
                    {tc("subtitle")}
                  </p>
                </div>

                {/* Selectable Topic Pills */}
                <div>
                  <p className="font-pixel mb-2.5 text-[0.42rem] text-[#ffb000]">
                    {tc("wa_quick_label")}
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {QUICK_TOPICS.map((item) => {
                      const active = contactTopic === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => setContactTopic(item.key)}
                          className={`font-term flex cursor-pointer items-center justify-center gap-1.5 border px-3 py-2 text-lg transition-all ${
                            active
                              ? "border-[#ffb000] bg-[#ffb000] font-bold text-[#111114]"
                              : "border-white/15 bg-white/[0.05] text-[#f5f3ec] hover:border-[#ffb000]"
                          }`}
                        >
                          <PixelIcon
                            name={item.icon}
                            className="h-4 w-4 shrink-0"
                          />
                          <span>{tc(`wa_topics.${item.key}`)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Note + Live WhatsApp Preview Bubble */}
                <div className="space-y-3 border-l-2 border-[#4dff88] pl-4">
                  <input
                    type="text"
                    value={contactNote}
                    onChange={(e) => setContactNote(e.target.value)}
                    placeholder={tc("wa_note_placeholder")}
                    aria-label={tc("wa_note_label")}
                    className="font-term w-full border-b-2 border-white/25 bg-transparent px-1 py-2 text-xl text-[#f5f3ec] outline-none focus:border-[#ffb000] placeholder:text-[#7c7970]"
                  />

                  <div className="rounded-xl rounded-tl-none border border-[#4dff88]/40 bg-[#15803d]/25 px-4 py-3">
                    <p className="font-term text-lg leading-snug text-[#e6ffe9]">
                      {waFinal}
                    </p>
                  </div>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-pixel inline-block border-2 border-[#4dff88] bg-[#16a34a] px-5 py-3.5 text-[0.5rem] text-white shadow-[4px_4px_0_0_#000] transition-transform hover:-translate-y-0.5"
                  >
                    {tc("wa_cta")} →
                  </a>
                </div>

                {/* Secondary Email / Newsletter Toggles */}
                <div className="flex flex-wrap items-center gap-5 border-t border-white/12 pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      setContactExtra((v) => (v === "email" ? "none" : "email"))
                    }
                    className="font-term cursor-pointer text-lg text-[#ffb000] underline decoration-dotted underline-offset-4"
                  >
                    {contactExtra === "email"
                      ? tc("hide_form")
                      : locale === "en"
                        ? "Send by email instead ▾"
                        : "¿Prefieres escribir por correo? ▾"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setContactExtra((v) => (v === "news" ? "none" : "news"))
                    }
                    className="font-term cursor-pointer text-lg text-[#5ec8ff] underline decoration-dotted underline-offset-4"
                  >
                    {contactExtra === "news" ? "× Newsletter" : "Newsletter ▾"}
                  </button>
                </div>

                {contactExtra === "email" && (
                  <div className="landing-light border-2 border-[#18181b] bg-[#f7f4ec] p-4">
                    <ContactForm />
                  </div>
                )}

                {contactExtra === "news" && (
                  <div className="landing-light border-2 border-[#18181b] bg-[#f7f4ec] p-4">
                    <p className="font-term mb-2 text-base text-[#3d3c38]">
                      {t("hotspots.newsletter.body")}
                    </p>
                    <NewsletterForm />
                  </div>
                )}
              </div>
            )}

            {/* Next Chapter Link at Bottom (exact lalban.com flow) */}
            {nextChap && (
              <div className="mt-7 flex items-center justify-between border-t border-white/12 pt-4">
                <button
                  type="button"
                  onClick={() => onSwitchView(nextChap.id)}
                  className="font-term flex cursor-pointer items-center gap-2 text-xl text-[#ffb000] transition-transform hover:translate-x-1"
                >
                  <span>
                    {locale === "en" ? nextChap.en : nextChap.es}
                  </span>
                  <span>→</span>
                </button>
                <span className="font-term text-sm text-[#7c7970]">
                  {locale === "en"
                    ? "Click the room to zoom out"
                    : "Clic en la habitación para volver"}
                </span>
              </div>
            )}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
