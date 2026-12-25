"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import RoomScene from "./RoomScene";
import ScrollHint from "./ScrollHint";
import { HOTSPOT_IDS, type HotspotId } from "./hotspots";
import RetroWindow from "@/components/os/RetroWindow";

type StoryModalId = "me" | "about" | "fun";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

export default function HeroSection() {
  const t = useTranslations();
  const [modal, setModal] = useState<StoryModalId | null>(null);

  const navigateToZone = useCallback((id: HotspotId | "projects") => {
    switch (id) {
      case "me":
      case "about":
      case "fun":
        setModal(id);
        break;
      case "dev":
        window.dispatchEvent(
          new CustomEvent("ensor:select-service-tab", { detail: "web" })
        );
        scrollToId("servicios");
        break;
      case "iot":
        window.dispatchEvent(
          new CustomEvent("ensor:select-service-tab", { detail: "iot" })
        );
        scrollToId("servicios");
        break;
      case "server":
        window.dispatchEvent(
          new CustomEvent("ensor:select-service-tab", { detail: "infra" })
        );
        scrollToId("servicios");
        break;
      case "projects":
        scrollToId("proyectos");
        break;
      case "logs":
        scrollToId("home-logs");
        break;
      case "newsletter":
        scrollToId("newsletter");
        break;
      case "contact":
        scrollToId("contacto");
        break;
    }
  }, []);

  // Header menu or deep links (/?z=...) jump to the matching landing section (or open compact personal note)
  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id === "projects") {
        navigateToZone("projects");
      } else if ((HOTSPOT_IDS as readonly string[]).includes(id)) {
        navigateToZone(id as HotspotId);
      }
    };
    window.addEventListener("ensor:open-zone", handler);

    const z = new URLSearchParams(window.location.search).get("z");
    if (z === "projects") {
      setTimeout(() => navigateToZone("projects"), 180);
    } else if (z && (HOTSPOT_IDS as readonly string[]).includes(z)) {
      setTimeout(() => navigateToZone(z as HotspotId), 180);
    }

    return () => window.removeEventListener("ensor:open-zone", handler);
  }, [navigateToZone]);

  const labels = Object.fromEntries(
    HOTSPOT_IDS.map((id) => [id, t(`hotspots.${id}.label`)])
  ) as Record<HotspotId, string>;

  const modalBody = modal ? t(`hotspots.${modal}.body`) : "";
  const modalTags =
    modal && t.has(`hotspots.${modal}.tags`)
      ? (t.raw(`hotspots.${modal}.tags`) as string[])
      : [];

  const goContact = () => {
    setModal(null);
    setTimeout(() => scrollToId("contacto"), 120);
  };

  return (
    <section id="habitacion" className="room-dark relative h-dvh w-full">
      <RoomScene
        onHotspot={(id) => navigateToZone(id)}
        onScrollProjects={() => navigateToZone("projects")}
        labels={labels}
      />

      <ScrollHint targetId="servicios" />

      {/* Compact retro modal ONLY for personal room stories (ENSOR.BIO, ABOUT.TXT, OFFLINE.MODE) */}
      <RetroWindow
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal ? t(`hotspots.${modal}.title`) : ""}
      >
        {modal && (
          <div>
            <h2 className="font-pixel mb-4 text-xs text-[#111114]">
              {t(`hotspots.${modal}.heading`)}
            </h2>
            {modalBody.split("\n").map((line, i) =>
              line.trim() === "" ? (
                <div key={i} className="h-3" />
              ) : (
                <p key={i} className="font-term mb-1 text-lg text-[#141418]">
                  {line.split("Nina Marquina").flatMap((part, j) =>
                    j === 0
                      ? [part]
                      : [
                          <a
                            key={j}
                            href="https://ninamarquina.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-[#b45309] underline decoration-dotted underline-offset-4 hover:text-[#111114]"
                          >
                            Nina Marquina
                          </a>,
                          part,
                        ]
                  )}
                </p>
              )
            )}
            {modalTags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {modalTags.map((tag) => (
                  <span
                    key={tag}
                    className="font-term border border-[#18181b] bg-[#ece7db] px-2 py-0.5 text-sm text-[#111114]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
            {modal === "me" && (
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#d4cec0] pt-4">
                <Link
                  href="/experiencia"
                  onClick={() => setModal(null)}
                  className="font-pixel border-2 border-[#18181b] bg-[#ece7db] px-3.5 py-2.5 text-[0.48rem] text-[#111114] transition-colors hover:bg-[#ffb000]"
                >
                  {t("hotspots.me.cta_experience")}
                </Link>
                <button
                  type="button"
                  onClick={goContact}
                  className="font-pixel cursor-pointer border-2 border-[#18181b] bg-[#ffb000] px-3.5 py-2.5 text-[0.48rem] text-[#111114] shadow-[3px_3px_0_0_#18181b] hover:opacity-90"
                >
                  {t("hotspots.contact.label")} ↓
                </button>
              </div>
            )}
          </div>
        )}
      </RetroWindow>
    </section>
  );
}
