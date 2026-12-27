"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import type { Log, Locale } from "@/lib/types";
import type { Project } from "@/data/projects";
import RoomScene from "./RoomScene";
import { HOTSPOT_IDS, type HotspotId } from "./hotspots";
import RetroWindow from "@/components/os/RetroWindow";
import SpatialOverlay, {
  type ContactTopicKey,
  type ServiceTabId,
  type SpatialViewId,
} from "./SpatialOverlay";
import PixelIcon from "@/components/os/PixelIcons";

export default function HeroSection({
  projects,
  logs,
  locale,
}: {
  projects: Project[];
  logs: Log[];
  locale: Locale;
}) {
  const t = useTranslations();

  const [zoomView, setZoomView] = useState<SpatialViewId | null>(null);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [serviceTab, setServiceTab] = useState<ServiceTabId>("web");
  const [contactTopic, setContactTopic] = useState<ContactTopicKey>("web");
  const [aboutTab, setAboutTab] = useState<"bio" | "talks">("bio");
  const [funModal, setFunModal] = useState(false);

  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openSpatial = useCallback(
    (
      next: SpatialViewId,
      opts?: {
        serviceTab?: ServiceTabId;
        contactTopic?: ContactTopicKey;
        aboutTab?: "bio" | "talks";
      }
    ) => {
      if (opts?.serviceTab) setServiceTab(opts.serviceTab);
      if (opts?.contactTopic) setContactTopic(opts.contactTopic);
      if (opts?.aboutTab) setAboutTab(opts.aboutTab);

      if (openTimerRef.current) clearTimeout(openTimerRef.current);

      // If switching directly between two open spatial views, briefly hide overlay
      // so the visitor sees Ensor switch pose + camera pan to the new object!
      const switching = zoomView !== null && zoomView !== next;
      if (switching) {
        setOverlayVisible(false);
      }

      setZoomView(next);
      openTimerRef.current = setTimeout(
        () => setOverlayVisible(true),
        switching ? 360 : 320
      );
    },
    [zoomView]
  );

  const closeSpatial = useCallback(() => {
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    setOverlayVisible(false);
    setZoomView(null);
  }, []);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
    };
  }, []);

  const navigateToZone = useCallback(
    (id: HotspotId | "projects") => {
      switch (id) {
        case "fun":
          setFunModal(true);
          break;
        case "me":
          openSpatial("about", { aboutTab: "bio" });
          break;
        case "about":
          openSpatial("about", { aboutTab: "bio" });
          break;
        case "dev":
          openSpatial("services", { serviceTab: "web" });
          break;
        case "iot":
          openSpatial("services", { serviceTab: "iot" });
          break;
        case "server":
          openSpatial("services", { serviceTab: "infra" });
          break;
        case "projects":
          openSpatial("projects");
          break;
        case "logs":
          openSpatial("logs");
          break;
        case "contact":
        case "newsletter":
          openSpatial("contact");
          break;
      }
    },
    [openSpatial]
  );

  // Header menu or deep links (/?z=...) trigger the exact spatial camera zoom
  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id === "projects") {
        navigateToZone("projects");
      } else if (id === "experience") {
        openSpatial("about", { aboutTab: "talks" });
      } else if ((HOTSPOT_IDS as readonly string[]).includes(id)) {
        navigateToZone(id as HotspotId);
      }
    };
    window.addEventListener("ensor:open-zone", handler);

    const z = new URLSearchParams(window.location.search).get("z");
    if (z === "projects") {
      setTimeout(() => navigateToZone("projects"), 240);
    } else if (z === "experience") {
      setTimeout(() => openSpatial("about", { aboutTab: "talks" }), 240);
    } else if (z && (HOTSPOT_IDS as readonly string[]).includes(z)) {
      setTimeout(() => navigateToZone(z as HotspotId), 240);
    }

    return () => window.removeEventListener("ensor:open-zone", handler);
  }, [navigateToZone, openSpatial]);

  const labels = Object.fromEntries(
    HOTSPOT_IDS.map((id) => [id, t(`hotspots.${id}.label`)])
  ) as Record<HotspotId, string>;

  const dockItems: {
    id: SpatialViewId;
    label: string;
    icon: "web" | "ia" | "eventos" | "book" | "phone";
    accent?: boolean;
  }[] = [
    {
      id: "services",
      label: locale === "en" ? "SERVICES" : "SERVICIOS",
      icon: "web",
    },
    {
      id: "projects",
      label: locale === "en" ? "PROJECTS" : "PROYECTOS",
      icon: "ia",
    },
    {
      id: "about",
      label: locale === "en" ? "ABOUT ME" : "QUIÉN SOY",
      icon: "eventos",
    },
    {
      id: "logs",
      label: "LOGS",
      icon: "book",
    },
    {
      id: "contact",
      label: locale === "en" ? "CONTACT" : "ESCRÍBEME",
      icon: "phone",
      accent: true,
    },
  ];

  const funBody = t("hotspots.fun.body");
  const funTags = t.has("hotspots.fun.tags")
    ? (t.raw("hotspots.fun.tags") as string[])
    : [];

  return (
    <section
      id="habitacion"
      className="room-dark relative h-dvh w-full overflow-hidden"
    >
      <RoomScene
        onHotspot={(id) => navigateToZone(id)}
        onScrollProjects={() => navigateToZone("projects")}
        labels={labels}
        zoomView={zoomView}
      />

      {/* Bottom Spatial Dock — 1-click access to every zoomed object without scrolling */}
      {!zoomView && (
        <nav
          aria-label={t("section_nav.aria")}
          className="fixed bottom-3 left-1/2 z-30 flex max-w-[calc(100vw-1rem)] -translate-x-1/2 items-center gap-1.5 border-2 border-[#ffb000]/75 bg-[#111114]/92 px-2 py-1.5 shadow-[4px_4px_0_0_#000] backdrop-blur-md sm:gap-2 sm:px-3 sm:py-2"
        >
          {dockItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openSpatial(item.id)}
              className={`font-pixel flex shrink-0 cursor-pointer items-center gap-1.5 border-2 px-2.5 py-2 text-[0.38rem] tracking-wider transition-all sm:px-3 sm:text-[0.44rem] ${
                item.accent
                  ? "border-[#18181b] bg-[#ffb000] text-[#111114] shadow-[2px_2px_0_0_#000] hover:-translate-y-0.5 hover:bg-[#ffc436]"
                  : "border-[#2e2f38] bg-[#1a1b22] text-[#f5f3ec] hover:-translate-y-0.5 hover:border-[#ffb000] hover:text-[#ffb000]"
              }`}
            >
              <PixelIcon
                name={item.icon}
                className="hidden h-3.5 w-3.5 shrink-0 sm:block"
              />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      )}

      {/* Cinematic Object-Framed Overlays (Monitor, MacBook, Book, Bio, Smartphone) */}
      <SpatialOverlay
        view={zoomView}
        visible={overlayVisible}
        onClose={closeSpatial}
        onSwitchView={openSpatial}
        initialServiceTab={serviceTab}
        initialContactTopic={contactTopic}
        initialAboutTab={aboutTab}
        projects={projects}
        logs={logs}
        locale={locale}
      />

      {/* Compact retro modal for Nintendo Switch Easter Egg (OFFLINE.MODE) */}
      <RetroWindow
        open={funModal}
        onClose={() => setFunModal(false)}
        title={t("hotspots.fun.title")}
      >
        <div>
          <h2 className="font-pixel mb-4 text-xs text-[#111114]">
            {t("hotspots.fun.heading")}
          </h2>
          {funBody.split("\n").map((line, i) =>
            line.trim() === "" ? (
              <div key={i} className="h-3" />
            ) : (
              <p key={i} className="font-term mb-1 text-lg text-[#141418]">
                {line}
              </p>
            )
          )}
          {funTags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {funTags.map((tag) => (
                <span
                  key={tag}
                  className="font-term border border-[#18181b] bg-[#ece7db] px-2 py-0.5 text-sm text-[#111114]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </RetroWindow>
    </section>
  );
}
