"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { DESKTOP_ZONES, MOBILE_ZONES, type Zone } from "./room-zones";
import RoomAmbient, { AMBIENT_DESKTOP, AMBIENT_MOBILE } from "./room-ambient";
import { HOTSPOT_IDS, type HotspotId } from "./hotspots";
import {
  playWoof,
  playPour,
  playNintendo,
  playXbox,
  playBulb,
  playPlug,
  playBoot,
  playTiger,
  playLock,
} from "@/lib/sfx";

type RoomSceneProps = {
  onHotspot: (id: HotspotId) => void;
  labels: Record<HotspotId, string>;
};

function ZoneButton({
  zone,
  zoneKey,
  label,
  floatLabel,
  ctaHint,
  active,
  burst,
  onActivate,
  onHotspot,
  onBurst,
}: {
  zone: Zone;
  zoneKey: string;
  label?: string;
  floatLabel?: string;
  ctaHint?: string;
  active: boolean;
  burst: boolean;
  onActivate: (key: string | null, name?: string) => void;
  onHotspot: (id: HotspotId) => void;
  onBurst: (name: string) => void;
}) {
  const router = useRouter();
  const isEgg = Boolean(zone.egg);
  const name = zone.id ?? zone.egg;

  // keep the tooltip chip inside the scene: anchor to the nearest side and
  // drop below zones that sit near the top edge
  const cx = zone.x + zone.w / 2;
  const hPos =
    cx < 25 ? "left-0" : cx > 75 ? "right-0" : "left-1/2 -translate-x-1/2";
  const vPos = zone.y < 15 ? "top-full mt-2" : "bottom-full mb-2";

  return (
    <button
      type="button"
      aria-label={label}
      className="group absolute cursor-pointer rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-amber focus-visible:outline-offset-4"
      style={{
        left: `${zone.x}%`,
        top: `${zone.y}%`,
        width: `${zone.w}%`,
        height: `${zone.h}%`,
      }}
      onMouseEnter={() => onActivate(zoneKey, name)}
      onMouseLeave={() => onActivate(null)}
      onFocus={() => onActivate(zoneKey, name)}
      onBlur={() => onActivate(null)}
      onClick={() => {
        if (zone.sfx === "woof") playWoof();
        if (zone.sfx === "coffee") playPour();
        if (zone.sfx === "nintendo") playNintendo();
        if (zone.sfx === "xbox") playXbox();
        if (zone.sfx === "bulb") playBulb();
        if (zone.sfx === "plug") playPlug();
        if (zone.sfx === "boot") playBoot();
        if (zone.sfx === "tiger") playTiger();
        if (zone.sfx === "lock") playLock();
        if (name) onBurst(name);
        if (zone.id) onHotspot(zone.id);
        else if (zone.cta) onHotspot(zone.cta);
        else if (zone.link) router.push(zone.link);
        else onActivate(active ? null : zoneKey, name);
      }}
    >
      {/* marching-ants pixel border while the zone is hot */}
      {active && <span className="zone-ants" />}
      {/* click flash reaction */}
      {burst && <span className="zone-burst" />}
      {/* centered dot highlight — same language as the pulsing markers */}
      <span
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ${
          active ? "opacity-100" : "opacity-0"
        }`}
      >
        <span
          className={`block h-4 w-4 rounded-full border-2 ${
            isEgg
              ? "border-phosphor bg-phosphor/60 shadow-[0_0_14px_3px_rgba(51,255,51,0.5)]"
              : "border-amber bg-amber/60 shadow-[0_0_14px_3px_rgba(255,176,0,0.5)]"
          }`}
        />
      </span>
      {/* floating CTA chip — always visible, gently bobbing */}
      {floatLabel && (
        <span
          className={`font-pixel animate-float-bob pointer-events-none absolute left-1/2 z-10 w-max -translate-x-1/2 whitespace-nowrap border-2 border-amber bg-ink px-2 py-1 text-[0.45rem] text-amber shadow-[0_0_10px_1px_rgba(255,176,0,0.35)] sm:text-[0.5rem] ${
            zone.floatIn ? "top-1" : "bottom-full mb-1"
          }`}
        >
          {floatLabel}
        </span>
      )}
      {/* label / tooltip chip — anchored so it never clips the scene edge */}
      {label && (
        <span
          className={`font-term pointer-events-none absolute z-10 w-max max-w-[85vw] whitespace-normal border-2 px-2 py-0.5 text-base transition-all duration-150 ${hPos} ${vPos} ${
            isEgg
              ? "border-phosphor bg-ink text-phosphor"
              : "border-amber bg-ink text-amber"
          } ${active ? "opacity-100" : "opacity-0"}`}
        >
          {label}
          {ctaHint && (
            <span className="font-term block text-sm text-amber">
              {ctaHint}
            </span>
          )}
        </span>
      )}
    </button>
  );
}

function Markers({ zones }: { zones: Zone[] }) {
  return (
    <>
      {zones
        .filter((z) => z.marker)
        .map((z, i) => (
          <div
            key={i}
            className="pointer-events-none absolute"
            style={{ left: `${z.marker!.x}%`, top: `${z.marker!.y}%` }}
          >
            <span className="animate-pulse-dot block h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber bg-amber/60 shadow-[0_0_12px_2px_rgba(255,176,0,0.6)]" />
          </div>
        ))}
    </>
  );
}

/** Quick-nav list: every meaningful zone as a labeled 8-bit button —
 *  the keyboard / touch fallback for hunting hotspots in the scene. */
function ZoneList({
  labels,
  onPick,
  onClose,
}: {
  labels: Record<HotspotId, string>;
  onPick: (zone: Zone) => void;
  onClose: () => void;
}) {
  const t = useTranslations();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    ref.current?.querySelector("button")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  // unique, ordered picks: hotspot zones + the project trunk + the dog
  const items: Zone[] = [
    ...HOTSPOT_IDS.filter((id) => id !== "newsletter").map(
      (id) => ({ id }) as Zone
    ),
    { egg: "baul", link: "/proyectos", x: 0, y: 0, w: 0, h: 0 },
    { egg: "schnauzer", sfx: "woof", x: 0, y: 0, w: 0, h: 0 },
  ];

  const labelFor = (z: Zone) =>
    z.id ? labels[z.id] : z.egg ? t(`eggs.${z.egg}`) : "";

  return (
    <div
      ref={ref}
      role="menu"
      aria-label={t("hero.zones")}
      className="pixel-border absolute right-3 bottom-16 z-30 max-h-[60dvh] w-56 overflow-y-auto bg-panel"
    >
      <p className="font-pixel border-line border-b-2 px-3 py-2 text-[0.5rem] text-amber">
        {t("hero.zones")}
      </p>
      <ul>
        {items.map((z, i) => (
          <li key={i}>
            <button
              type="button"
              role="menuitem"
              onClick={() => onPick(z)}
              className="font-term block w-full px-3 py-1.5 text-left text-lg text-fg outline-none hover:bg-panel-2 hover:text-amber focus-visible:bg-panel-2 focus-visible:text-amber"
            >
              <span className="text-phosphor">▸</span> {labelFor(z)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function RoomScene({ onHotspot, labels }: RoomSceneProps) {
  const t = useTranslations();
  const router = useRouter();
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const [hotName, setHotName] = useState<string | null>(null);
  const [burstName, setBurstName] = useState<string | null>(null);
  const [anims, setAnims] = useState(
    () =>
      typeof window === "undefined" ||
      !localStorage.getItem("ensor:anim-off")
  );
  const [listOpen, setListOpen] = useState(false);
  // viewport shape: null = SSR/unknown, true = wide
  const [wide, setWide] = useState<boolean | null>(null);
  // ambient video plays once on load, then the static art takes over;
  // a localStorage flag keeps it from replaying on later visits
  const [videoDone, setVideoDone] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(localStorage.getItem("ensor:hero-seen"))
  );
  const sceneRef = useRef<HTMLDivElement>(null);
  const parallaxOk = useRef(false);
  const burstTimer = useRef<ReturnType<typeof setTimeout>>(null);

  const markVideoDone = () => {
    localStorage.setItem("ensor:hero-seen", "1");
    setVideoDone(true);
  };

  useEffect(() => {
    const mq = window.matchMedia("(min-aspect-ratio: 4/3)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    parallaxOk.current = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)"
    ).matches;
    return () => {
      mq.removeEventListener("change", update);
      if (burstTimer.current) clearTimeout(burstTimer.current);
    };
  }, []);

  const activate = (key: string | null, name?: string) => {
    setActiveZone(key);
    setHotName(key ? (name ?? null) : null);
  };

  const burst = (name: string) => {
    setBurstName(name);
    if (burstTimer.current) clearTimeout(burstTimer.current);
    burstTimer.current = setTimeout(() => setBurstName(null), 900);
  };

  // subtle parallax — translate the whole scene a few px toward the cursor;
  // zones + ambient live inside so everything stays aligned
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!parallaxOk.current || !anims || !sceneRef.current) return;
    const r = sceneRef.current.getBoundingClientRect();
    const dx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const dy = ((e.clientY - r.top) / r.height - 0.5) * 2;
    sceneRef.current.style.setProperty("--par-x", `${(-dx * 8).toFixed(1)}px`);
    sceneRef.current.style.setProperty("--par-y", `${(-dy * 6).toFixed(1)}px`);
  };

  const resetParallax = () => {
    sceneRef.current?.style.setProperty("--par-x", "0px");
    sceneRef.current?.style.setProperty("--par-y", "0px");
  };

  const resetAll = () => {
    resetParallax();
    activate(null);
    setBurstName(null);
    setListOpen(false);
    // replay the intro video once, like a first visit
    localStorage.removeItem("ensor:hero-seen");
    setVideoDone(false);
  };

  const toggleAnims = () => {
    const next = !anims;
    setAnims(next);
    if (next) localStorage.removeItem("ensor:anim-off");
    else localStorage.setItem("ensor:anim-off", "1");
    if (!next) resetParallax();
  };

  const pickFromList = (z: Zone) => {
    setListOpen(false);
    const name = z.id ?? z.egg;
    if (name) burst(name);
    if (z.sfx === "woof") playWoof();
    if (z.id) onHotspot(z.id);
    else if (z.cta) onHotspot(z.cta);
    else if (z.link) router.push(z.link);
  };

  const zoneLabel = (z: Zone) =>
    z.egg ? t(`eggs.${z.egg}`) : z.id ? labels[z.id] : undefined;

  const renderZones = (zones: Zone[], prefix: string) =>
    zones.map((z, i) => {
      const key = `${prefix}-${i}`;
      return (
        <ZoneButton
          key={key}
          zone={z}
          zoneKey={key}
          label={zoneLabel(z)}
          floatLabel={
            z.float && (z.id ?? z.egg) ? t(`float.${z.id ?? z.egg}`) : undefined
          }
          ctaHint={z.link ? t("eggs.go_projects") : z.cta ? t("eggs.cta") : undefined}
          active={activeZone === key}
          burst={burstName !== null && burstName === (z.id ?? z.egg)}
          onActivate={activate}
          onHotspot={onHotspot}
          onBurst={burst}
        />
      );
    });

  const parallaxStyle = {
    transform:
      "translate(calc(-50% + var(--par-x, 0px)), calc(-50% + var(--par-y, 0px))) scale(1.03)",
    transition: "transform 0.35s ease-out",
  } as const;

  return (
    <div
      ref={sceneRef}
      data-anim={anims ? "on" : "paused"}
      suppressHydrationWarning
      onPointerMove={onPointerMove}
      className="relative h-dvh w-full overflow-hidden"
    >
      {/* desktop scene — shown on landscape-ish viewports; the inner box
          covers the screen at the image's aspect ratio (crops, never
          stretches) so %-positioned zones stay aligned */}
      <div
        className="absolute top-1/2 left-1/2 hidden aspect-[16/9] w-[max(100vw,177.78dvh)] [@media(min-aspect-ratio:4/3)]:block"
        style={parallaxStyle}
      >
        <Image
          src="/room-desktop-4x.jpg"
          alt="La habitación de Ensor: escritorio con doble monitor, rack de servidor, dispositivos de domótica y su Schnauzer"
          fill
          priority
          unoptimized
          className="object-cover"
        />
        {/* ambient video plays once over the still image, then unmounts —
            the last frame ≈ the artwork so the handoff is invisible.
            object-fill keeps %-based hotspot zones aligned; hidden for
            reduced-motion users. Only mounted on wide viewports */}
        {wide === true && !videoDone && (
          <video
            autoPlay
            muted
            playsInline
            disablePictureInPicture
            onEnded={markVideoDone}
            onError={markVideoDone}
            className="absolute inset-0 h-full w-full object-fill motion-reduce:hidden"
          >
            <source src="/room-loop.mp4" type="video/mp4" />
          </video>
        )}
        {anims && <RoomAmbient items={AMBIENT_DESKTOP} hotKey={hotName} burstKey={burstName} />}
        {renderZones(DESKTOP_ZONES, "d")}
        <Markers zones={DESKTOP_ZONES} />
      </div>

      {/* mobile scene — portrait-ish viewports */}
      <div
        className="absolute top-1/2 left-1/2 aspect-[9/16] w-[max(100vw,56.25dvh)] [@media(min-aspect-ratio:4/3)]:hidden"
        style={parallaxStyle}
      >
        <Image
          src="/room-mobile-4x.jpg"
          alt="La habitación de Ensor en versión vertical"
          fill
          priority
          unoptimized
          className="object-cover"
        />
        {wide === false && !videoDone && (
          <video
            autoPlay
            muted
            playsInline
            disablePictureInPicture
            onEnded={markVideoDone}
            onError={markVideoDone}
            className="absolute inset-0 h-full w-full object-fill motion-reduce:hidden"
          >
            <source src="/room-loop-mobile.mp4" type="video/mp4" />
          </video>
        )}
        {anims && <RoomAmbient items={AMBIENT_MOBILE} hotKey={hotName} burstKey={burstName} />}
        {renderZones(MOBILE_ZONES, "m")}
        <Markers zones={MOBILE_ZONES} />
      </div>

      {/* 8-bit scene controls */}
      <div className="absolute right-3 bottom-4 z-30 flex gap-1.5">
        <button
          type="button"
          onClick={() => setListOpen((v) => !v)}
          aria-expanded={listOpen}
          className="font-pixel pixel-border bg-ink px-2 py-1.5 text-[0.42rem] text-amber transition-colors hover:bg-panel-2 focus-visible:outline-2 focus-visible:outline-amber sm:text-[0.5rem]"
        >
          {t("hero.zones")}
        </button>
        <button
          type="button"
          onClick={toggleAnims}
          className="font-pixel pixel-border bg-ink px-2 py-1.5 text-[0.42rem] text-amber transition-colors hover:bg-panel-2 focus-visible:outline-2 focus-visible:outline-amber sm:text-[0.5rem]"
        >
          {anims ? t("hero.anim_on") : t("hero.anim_off")}
        </button>
        <button
          type="button"
          onClick={resetAll}
          className="font-pixel pixel-border bg-ink px-2 py-1.5 text-[0.42rem] text-amber transition-colors hover:bg-panel-2 focus-visible:outline-2 focus-visible:outline-amber sm:text-[0.5rem]"
        >
          {t("hero.reset")}
        </button>
      </div>

      {listOpen && (
        <ZoneList
          labels={labels}
          onPick={pickFromList}
          onClose={() => setListOpen(false)}
        />
      )}
    </div>
  );
}
