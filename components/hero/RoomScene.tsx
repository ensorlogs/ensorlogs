"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { DESKTOP_ZONES, MOBILE_ZONES, type Zone } from "./room-zones";
import type { HotspotId } from "./hotspots";
import RoomAmbient from "./RoomAmbient";
import CaracasClock from "./CaracasClock";
import type { CaracasWeatherPayload } from "@/app/api/weather/route";

function getCaracasHour(): number {
  const s = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Caracas",
    hour: "numeric",
    hourCycle: "h23",
  }).format(new Date());
  return Number(s);
}

/** Active automatically from Dec 1 through Jan 10 (Caracas time). */
function isHolidaySeason(): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Caracas",
    month: "numeric",
    day: "numeric",
  }).formatToParts(new Date());
  const month = Number(parts.find((p) => p.type === "month")?.value ?? 0);
  const day = Number(parts.find((p) => p.type === "day")?.value ?? 0);
  return month === 12 || (month === 1 && day <= 10);
}
import {
  playWoof,
  playPour,
  playTyping,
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
  onScrollProjects: () => void;
  labels: Record<HotspotId, string>;
};

type Pose =
  | "idle"
  | "typing"
  | "coffee"
  | "laptop"
  | "toffu"
  | "espresso"
  | "switch"
  | "christmas";
type ActionPose = "coffee" | "laptop" | "toffu" | "espresso" | "switch" | null;

type ToastState = {
  key: number;
  text: string;
  cta?: HotspotId;
};

function ZoneButton({
  zone,
  zoneKey,
  label,
  tagLabel,
  floatLabel,
  ctaHint,
  active,
  bursting,
  onActivate,
  onTrigger,
}: {
  zone: Zone;
  zoneKey: string;
  label?: string;
  tagLabel?: string;
  floatLabel?: string;
  ctaHint?: string;
  active: boolean;
  bursting: boolean;
  onActivate: (key: string | null, tag?: string) => void;
  onTrigger: (zone: Zone, zoneKey: string) => void;
}) {
  const isEgg = Boolean(zone.egg);
  const tag = zone.id ?? zone.egg ?? "";
  const cornerCls = isEgg ? "border-phosphor" : "border-amber";

  const cx = zone.x + zone.w / 2;
  const hPos =
    cx < 28 ? "left-0" : cx > 72 ? "right-0" : "left-1/2 -translate-x-1/2";
  const vPos = zone.y < 18 ? "top-full mt-2.5" : "bottom-full mb-2.5";
  const floatHPos =
    cx > 80
      ? "right-6 sm:right-2"
      : cx < 20
        ? "left-1 sm:left-2"
        : "left-1/2 -translate-x-1/2";

  return (
    <button
      type="button"
      aria-label={label}
      className="group absolute cursor-pointer rounded-sm outline-none"
      style={{
        left: `${zone.x}%`,
        top: `${zone.y}%`,
        width: `${zone.w}%`,
        height: `${zone.h}%`,
      }}
      onMouseEnter={() => onActivate(zoneKey, tag)}
      onMouseLeave={() => onActivate(null)}
      onFocus={() => onActivate(zoneKey, tag)}
      onBlur={() => onActivate(null)}
      onClick={() => onTrigger(zone, zoneKey)}
    >
      {/* minimal 4-corner pixel reticle on hover/focus (keeps artwork 100% clear) */}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-0 transition-opacity duration-150 ${
          active ? "opacity-90" : "opacity-0"
        }`}
      >
        <span className={`absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2 ${cornerCls}`} />
        <span className={`absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 ${cornerCls}`} />
        <span className={`absolute bottom-0 left-0 h-2 w-2 border-b-2 border-l-2 ${cornerCls}`} />
        <span className={`absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 ${cornerCls}`} />
        <span
          className={`absolute inset-0 rounded-[2px] ${
            isEgg ? "bg-phosphor/[0.06]" : "bg-amber/[0.06]"
          }`}
        />
      </span>

      {/* soft glow burst on click */}
      {bursting && (
        <span
          className={`room-burst pointer-events-none absolute inset-0 rounded-[2px] ${
            isEgg ? "bg-phosphor/20 shadow-[0_0_16px_rgba(77,255,136,0.4)]" : "bg-amber/20 shadow-[0_0_16px_rgba(255,176,0,0.4)]"
          }`}
        />
      )}

      {/* refined frosted glass floating pill — fades out on hover so it never collides with Inspector Card */}
      {floatLabel && (
        <span
          className={`font-pixel pointer-events-none absolute z-10 flex w-max items-center gap-1.5 whitespace-nowrap border border-amber/55 bg-ink/80 px-2.5 py-1 text-[0.4rem] text-fg shadow-[0_4px_14px_rgba(0,0,0,0.55)] backdrop-blur-md transition-opacity duration-150 sm:text-[0.44rem] ${floatHPos} ${
            cx <= 80 && cx >= 20 ? "animate-float-bob" : ""
          } ${zone.floatIn ? "top-1.5" : "bottom-full mb-1.5"} ${
            active ? "opacity-0" : "opacity-100"
          }`}
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber shadow-[0_0_6px_rgba(255,176,0,0.85)]" />
          <span>{floatLabel}</span>
        </span>
      )}

      {/* compact frosted Inspector Card tooltip */}
      {label && (
        <span
          className={`pointer-events-none absolute z-30 w-max max-w-[245px] whitespace-normal border border-line-2 border-l-[3px] bg-ink/92 px-3 py-2 text-left shadow-[0_10px_28px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-150 ${hPos} ${vPos} ${
            isEgg ? "border-l-phosphor" : "border-l-amber"
          } ${active ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}
        >
          {tagLabel && (
            <span
              className={`font-pixel mb-1 block text-[0.38rem] tracking-wider uppercase ${
                isEgg ? "text-phosphor" : "text-amber"
              }`}
            >
              ▸ {tagLabel}
            </span>
          )}
          <span className="font-term block text-base leading-snug text-fg">
            {label}
          </span>
          {ctaHint && (
            <span
              className={`font-term mt-1 block text-xs ${
                isEgg && !zone.link && !zone.cta ? "text-phosphor" : "text-amber"
              }`}
            >
              {ctaHint}
            </span>
          )}
        </span>
      )}
    </button>
  );
}

function Markers({
  zones,
  prefix,
  activeZone,
}: {
  zones: Zone[];
  prefix: string;
  activeZone: string | null;
}) {
  return (
    <>
      {zones.map((z, i) => {
        if (!z.marker) return null;
        const isHovered = activeZone === `${prefix}-${i}`;
        return (
          <div
            key={i}
            className={`pointer-events-none absolute transition-opacity duration-150 ${
              isHovered ? "opacity-0" : "opacity-100"
            }`}
            style={{ left: `${z.marker.x}%`, top: `${z.marker.y}%` }}
          >
            <span className="relative flex h-2 w-2 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <span className="animate-pulse-dot absolute h-4 w-4 rounded-full bg-amber/25" />
              <span className="relative h-2 w-2 rounded-full border border-amber-soft bg-amber shadow-[0_0_8px_rgba(255,176,0,0.75)]" />
            </span>
          </div>
        );
      })}
    </>
  );
}

export default function RoomScene({
  onHotspot,
  onScrollProjects,
  labels,
}: RoomSceneProps) {
  const t = useTranslations();
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const [hotTag, setHotTag] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState<string | null>(null);

  // Interactive living room state
  const [night, setNight] = useState(false);
  const [manualLight, setManualLight] = useState(false);
  const [holiday, setHoliday] = useState(false);
  const [tourDone, setTourDone] = useState(false);
  const [tourPausedByClick, setTourPausedByClick] = useState(false);
  const [weather, setWeather] = useState<CaracasWeatherPayload | null>(null);
  const [animPaused, setAnimPaused] = useState(false);
  const [pose, setPose] = useState<Pose>("idle");
  const [actionPose, setActionPose] = useState<ActionPose>(null);
  const [coffeeBurst, setCoffeeBurst] = useState(false);
  const [heartBurst, setHeartBurst] = useState(0);
  const [, setPetCount] = useState(0);
  const [lockUnlocked, setLockUnlocked] = useState(false);
  const [cameraFlash, setCameraFlash] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const actionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cameraTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resumeTourTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tourIdxRef = useRef(0);

  // Restore saved animation preference & detect reduced motion
  useEffect(() => {
    const saved = localStorage.getItem("ensor:anim-paused");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (saved === "1" || (saved === null && reduce)) {
      requestAnimationFrame(() => setAnimPaused(true));
    }
  }, []);

  // Sync initial Day/Night & holiday season with real Caracas clock on mount.
  // Always open on "typing" first so the real Caracas Day or illustrated Night room
  // is the very first scene visitors see before the activity cycle begins.
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const h = getCaracasHour();
      setNight(h < 6 || h >= 18);
      setHoliday(isHolidaySeason());
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // Fetch live El Hatillo weather (initial isDay sync only once before cycle starts)
  useEffect(() => {
    let active = true;
    let syncedInitial = false;
    const load = () => {
      fetch("/api/weather")
        .then((r) => (r.ok ? r.json() : null))
        .then((data: CaracasWeatherPayload | null) => {
          if (!active || !data) return;
          setWeather(data);
          if (!syncedInitial && !manualLight) {
            syncedInitial = true;
            setNight(!data.isDay);
          }
        })
        .catch(() => {});
    };
    load();
    const id = setInterval(load, 15 * 60_000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, [manualLight]);

  // Single-run showcase tour on entry:
  // 1. Opens calmly in real Caracas Day or Night for 5.5s so ambient details shine.
  // 2. Plays every facet ONCE (Christmas if in season, typing, coffee, MacBook, espresso, Switch, Toffu)
  //    plus a brief peek at the opposite Day/Night mood.
  // 3. If the user clicks anything, pauses immediately so they never have to wait for the tour,
  //    and resumes from the next step if they stop clicking for a few seconds.
  // 4. Settles back on the real Caracas Day (native 4K idle) or Night mode and stops auto-cycling.
  useEffect(() => {
    if (animPaused || actionPose || tourPausedByClick || tourDone) return;

    const realCaracasNight = weather?.ok
      ? !weather.isDay
      : getCaracasHour() < 6 || getCaracasHour() >= 18;

    type TourStep = { pose: Pose; night: boolean; ms: number };
    const steps: TourStep[] = [
      // Start in real Caracas Day (native 4K idle) or Night
      { pose: "idle", night: realCaracasNight, ms: 5500 },
      // Show all Day facets once
      ...(holiday ? [{ pose: "christmas" as const, night: false, ms: 3400 }] : []),
      { pose: "typing", night: false, ms: 2600 },
      { pose: "coffee", night: false, ms: 2800 },
      { pose: "laptop", night: false, ms: 3000 },
      { pose: "espresso", night: false, ms: 3200 },
      { pose: "switch", night: false, ms: 3200 },
      { pose: "toffu", night: false, ms: 3000 },
      // If Caracas is currently Day, also showcase Night once before settling
      ...(!realCaracasNight
        ? [{ pose: "typing" as const, night: true, ms: 4200 }]
        : []),
    ];

    let timer: ReturnType<typeof setTimeout>;

    const runStep = () => {
      tourIdxRef.current += 1;
      if (tourIdxRef.current >= steps.length) {
        if (!manualLight) setNight(realCaracasNight);
        setPose("idle");
        setTourDone(true);
        return;
      }
      const next = steps[tourIdxRef.current];
      if (!manualLight) setNight(next.night);
      setPose(next.pose);
      timer = setTimeout(runStep, next.ms);
    };

    const current = steps[Math.min(tourIdxRef.current, steps.length - 1)];
    const initialDelay = tourIdxRef.current === 0 ? current.ms : 1800;
    timer = setTimeout(runStep, initialDelay);
    return () => clearTimeout(timer);
  }, [animPaused, actionPose, tourPausedByClick, holiday, manualLight, tourDone, weather]);

  useEffect(() => {
    return () => {
      if (actionTimerRef.current) clearTimeout(actionTimerRef.current);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (cameraTimerRef.current) clearTimeout(cameraTimerRef.current);
      if (resumeTourTimerRef.current) clearTimeout(resumeTourTimerRef.current);
    };
  }, []);

  const pauseTourTemporarily = useCallback(
    (resumeAfterMs = 7000) => {
      if (tourDone) return;
      setTourPausedByClick(true);
      if (resumeTourTimerRef.current) clearTimeout(resumeTourTimerRef.current);
      resumeTourTimerRef.current = setTimeout(() => {
        setTourPausedByClick(false);
      }, resumeAfterMs);
    },
    [tourDone]
  );

  const pushToast = useCallback((text: string, cta?: HotspotId) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ key: Date.now(), text, cta });
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const toggleNight = useCallback(() => {
    setManualLight(true);
    setNight((prev) => {
      const next = !prev;
      const tempPart =
        weather?.ok && weather.tempC !== null ? ` · ${weather.tempC}°C` : "";
      pushToast(
        `${next ? t("room_hud.toast_night") : t("room_hud.toast_day")}${tempPart}`
      );
      return next;
    });
  }, [pushToast, t, weather]);

  const handleClockClick = useCallback(() => {
    pauseTourTemporarily(7000);
    if (manualLight) {
      setManualLight(false);
      const isDayNow =
        weather?.ok ? weather.isDay : getCaracasHour() >= 6 && getCaracasHour() < 18;
      setNight(!isDayNow);
      pushToast(t("room_hud.toast_auto_sync"));
    } else {
      toggleNight();
    }
  }, [manualLight, weather, pushToast, t, toggleNight, pauseTourTemporarily]);

  const startActionPose = useCallback(
    (nextPose: Exclude<ActionPose, null>, ms: number) => {
      pauseTourTemporarily(ms + 5000);
      setActionPose(nextPose);
      setPose(nextPose);
      if (actionTimerRef.current) clearTimeout(actionTimerRef.current);
      actionTimerRef.current = setTimeout(() => {
        setActionPose(null);
        setCoffeeBurst(false);
        setPose("idle");
      }, ms);
    },
    [pauseTourTemporarily]
  );

  const triggerCoffee = useCallback(
    (kind: "coffee" | "espresso") => {
      setCoffeeBurst(true);
      startActionPose(kind, 4000);
      pushToast(t("room_hud.toast_coffee"));
    },
    [pushToast, startActionPose, t]
  );

  const handleActivate = (key: string | null, tag?: string) => {
    setActiveZone(key);
    setHotTag(tag ?? null);
  };

  const handleTrigger = (zone: Zone, zoneKey: string) => {
    pauseTourTemporarily(7000);
    setBurstKey(zoneKey);
    setTimeout(() => setBurstKey((cur) => (cur === zoneKey ? null : cur)), 580);

    // Sound effects
    if (zone.sfx === "woof") playWoof();
    if (zone.sfx === "coffee") playPour();
    if (zone.sfx === "typing") playTyping();
    if (zone.sfx === "nintendo") playNintendo();
    if (zone.sfx === "xbox") playXbox();
    if (zone.sfx === "bulb") playBulb();
    if (zone.sfx === "plug") playPlug();
    if (zone.sfx === "boot") playBoot();
    if (zone.sfx === "tiger") playTiger();
    if (zone.sfx === "lock") playLock();

    // Stateful living reactions on eggs/devices
    if (zone.egg === "bulbs") {
      setManualLight(true);
      setNight((prev) => {
        const next = !prev;
        pushToast(
          next ? t("room_hud.toast_bulbs_night") : t("room_hud.toast_bulbs_day"),
          "iot"
        );
        return next;
      });
      return;
    }

    if (zone.egg === "window") {
      toggleNight();
      return;
    }

    if (zone.egg === "machine") {
      triggerCoffee("espresso");
      return;
    }

    if (zone.egg === "redsox") {
      triggerCoffee("coffee");
      return;
    }

    if (zone.id === "fun") {
      startActionPose("switch", 3800);
      onHotspot("fun");
      return;
    }

    if (zone.egg === "schnauzer") {
      startActionPose("toffu", 3800);
      setHeartBurst((n) => n + 1);
      setPetCount((n) => {
        const next = n + 1;
        pushToast(t("room_hud.toast_toffu", { count: next }));
        return next;
      });
      setTimeout(() => setHeartBurst(0), 1600);
      return;
    }

    if (zone.id === "contact") {
      startActionPose("laptop", 2600);
      pushToast(t("room_hud.toast_laptop"));
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => onHotspot("contact"), 1150);
      return;
    }

    if (zone.id === "dev" || zone.id === "server") {
      if (zone.id === "dev") setPose("typing");
      pushToast(`${labels[zone.id]} ↓`);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      const targetId = zone.id;
      scrollTimerRef.current = setTimeout(() => onHotspot(targetId), 420);
      return;
    }

    if (zone.egg === "lock") {
      setLockUnlocked((prev) => {
        const next = !prev;
        pushToast(
          next ? t("room_hud.toast_unlock") : t("room_hud.toast_lock"),
          "iot"
        );
        return next;
      });
      return;
    }

    if (zone.egg === "camera") {
      setCameraFlash(true);
      pushToast(t("room_hud.toast_camera"), "iot");
      if (cameraTimerRef.current) clearTimeout(cameraTimerRef.current);
      cameraTimerRef.current = setTimeout(() => setCameraFlash(false), 2400);
      return;
    }

    if (zone.egg === "plugs" || zone.egg === "humidity") {
      pushToast(t(`eggs.${zone.egg}`), "iot");
      return;
    }

    if (
      zone.egg === "tigre" ||
      zone.egg === "linux" ||
      zone.egg === "hp" ||
      zone.egg === "xbox"
    ) {
      pushToast(t(`eggs.${zone.egg}`));
      return;
    }

    if (zone.id) {
      if (zone.id !== "about" && zone.id !== "me") {
        pushToast(`${labels[zone.id]} ↓`);
      }
      onHotspot(zone.id);
    } else if (zone.cta) {
      onHotspot(zone.cta);
    } else if (zone.link === "/proyectos") {
      pushToast(`${t("eggs.baul")} ↓`);
      onScrollProjects();
    } else {
      setActiveZone(zoneKey);
    }
  };

  // Subtle mouse parallax on desktop fine pointers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (animPaused) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setParallax({ x: -nx * 10, y: -ny * 7 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const zoneLabel = (z: Zone) => {
    if (z.egg) return t(`eggs.${z.egg}`);
    if (z.id === "me") return t("room_hud.hover_me");
    if (z.id === "about") return t("room_hud.hover_about");
    return z.id ? labels[z.id] : undefined;
  };

  const zoneTag = (z: Zone): string => {
    if (z.link === "/proyectos") return t("room_hud.tags.projects");
    if (z.cta === "iot") return t("room_hud.tags.iot");
    if (z.id) return t(`room_hud.tags.${z.id}`);
    return t("room_hud.tags.egg");
  };

  const zoneCta = (z: Zone): string | undefined => {
    if (z.link) return t("eggs.go_projects");
    if (z.cta) return t("eggs.cta");
    if (z.id === "me" || z.id === "about" || z.id === "fun")
      return t("room_hud.click_read");
    if (z.id) return t("room_hud.click_open");
    if (
      z.egg === "bulbs" ||
      z.egg === "window" ||
      z.egg === "machine" ||
      z.egg === "redsox" ||
      z.egg === "schnauzer" ||
      z.egg === "lock" ||
      z.egg === "camera"
    ) {
      return t("room_hud.click_interact");
    }
    return undefined;
  };

  const renderZones = (zones: Zone[], prefix: string) =>
    zones.map((z, i) => {
      const key = `${prefix}-${i}`;
      return (
        <ZoneButton
          key={key}
          zone={z}
          zoneKey={key}
          label={zoneLabel(z)}
          tagLabel={zoneTag(z)}
          floatLabel={
            z.float && (z.id ?? z.egg) ? t(`float.${z.id ?? z.egg}`) : undefined
          }
          ctaHint={zoneCta(z)}
          active={activeZone === key}
          bursting={burstKey === key}
          onActivate={handleActivate}
          onTrigger={handleTrigger}
        />
      );
    });

  const parallaxStyle = animPaused
    ? undefined
    : {
        transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.022)`,
        transition: "transform 260ms ease-out",
      };

  return (
    <div
      className={`relative h-dvh w-full overflow-hidden bg-ink ${
        animPaused ? "room-anim-paused" : ""
      }`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle top/bottom vignette so HUD and header always stay super legible */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-ink/65 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-ink/80 to-transparent"
      />

      {/* DESKTOP LIVING SCENE */}
      <div
        className="absolute top-1/2 left-1/2 hidden aspect-[16/9] w-[max(100vw,177.78dvh)] -translate-x-1/2 -translate-y-1/2 [@media(min-aspect-ratio:4/3)]:block"
      >
        <div className="relative h-full w-full" style={parallaxStyle}>
          {/* Base idle pose */}
          <Image
            src="/room-desktop-4x.jpg"
            alt={t("room_hud.img_alt_desktop")}
            fill
            priority
            unoptimized
            className="object-cover"
          />

          {/* Living Day activity layers (snappy 200ms swap so poses never ghost/double-expose) */}
          {(
            [
              ["christmas", "/room-desktop-christmas.jpg"],
              ["typing", "/room-desktop-typing.jpg"],
              ["coffee", "/room-desktop-coffee.jpg"],
              ["laptop", "/room-desktop-laptop.jpg"],
              ["espresso", "/room-desktop-espresso.jpg"],
              ["switch", "/room-desktop-switch.jpg"],
              ["toffu", "/room-desktop-toffu.jpg"],
            ] as const
          ).map(([key, src]) => {
            const isAction = actionPose === key;
            const isCycle = !night && !actionPose && pose === key;
            const show = isAction || isCycle;
            return (
              <Image
                key={key}
                src={src}
                alt=""
                aria-hidden
                fill
                loading="eager"
                unoptimized
                className={`object-cover transition-opacity duration-200 ${
                  show ? (isAction ? "z-[3] opacity-100" : "z-[1] opacity-100") : "opacity-0"
                }`}
              />
            );
          })}

          {/* Real illustrated Night room (no fake dimming or clipped window boxes) */}
          <Image
            src="/room-desktop-night.jpg"
            alt=""
            aria-hidden
            fill
            loading="eager"
            unoptimized
            className={`object-cover transition-opacity duration-500 ${
              night && !actionPose ? "z-[2] opacity-100" : "opacity-0"
            }`}
          />

          {/* Ambient pixel lights, steam, clouds, stars, RGB wash & Toffu hearts */}
          <RoomAmbient
            variant="desktop"
            night={night}
            rgbMode="subtle"
            hotZone={hotTag}
            coffeeBurst={coffeeBurst}
            heartBurst={heartBurst}
            lockUnlocked={lockUnlocked}
            cameraFlash={cameraFlash}
          />

          {renderZones(DESKTOP_ZONES, "d")}
          <Markers zones={DESKTOP_ZONES} prefix="d" activeZone={activeZone} />
        </div>
      </div>

      {/* MOBILE / NARROW LIVING SCENE */}
      <div className="absolute top-1/2 left-1/2 aspect-[9/16] w-[max(100vw,56.25dvh)] -translate-x-1/2 -translate-y-1/2 [@media(min-aspect-ratio:4/3)]:hidden">
        <Image
          src="/room-mobile-4x.jpg"
          alt={t("room_hud.img_alt_mobile")}
          fill
          priority
          unoptimized
          className="object-cover"
        />

        {/* Living Day activity layers on mobile — same full showcase & click reactions as desktop */}
        {(
          [
            ["christmas", "/room-mobile-christmas.jpg"],
            ["typing", "/room-mobile-typing.jpg"],
            ["coffee", "/room-mobile-coffee.jpg"],
            ["laptop", "/room-mobile-laptop.jpg"],
            ["espresso", "/room-mobile-espresso.jpg"],
            ["switch", "/room-mobile-switch.jpg"],
            ["toffu", "/room-mobile-toffu.jpg"],
          ] as const
        ).map(([key, src]) => {
          const isAction = actionPose === key;
          const isCycle = !night && !actionPose && pose === key;
          const show = isAction || isCycle;
          return (
            <Image
              key={key}
              src={src}
              alt=""
              aria-hidden
              fill
              loading="eager"
              unoptimized
              className={`object-cover transition-opacity duration-200 ${
                show ? (isAction ? "z-[3] opacity-100" : "z-[1] opacity-100") : "opacity-0"
              }`}
            />
          );
        })}

        {/* Real illustrated Night room on mobile */}
        <Image
          src="/room-mobile-night.jpg"
          alt=""
          aria-hidden
          fill
          loading="eager"
          unoptimized
          className={`object-cover transition-opacity duration-500 ${
            night && !actionPose ? "z-[2] opacity-100" : "opacity-0"
          }`}
        />

        <RoomAmbient
          variant="mobile"
          night={night}
          rgbMode="subtle"
          hotZone={hotTag}
          coffeeBurst={coffeeBurst}
          heartBurst={heartBurst}
          lockUnlocked={lockUnlocked}
          cameraFlash={cameraFlash}
        />

        {renderZones(MOBILE_ZONES, "m")}
        <Markers zones={MOBILE_ZONES} prefix="m" activeZone={activeZone} />
      </div>

      {/* Live Caracas clock + weather + AUTO/MANUAL sync pill */}
      <CaracasClock
        weather={weather}
        night={night}
        manualLight={manualLight}
        onClick={handleClockClick}
      />

      {/* Live interaction toast */}
      {toast && (
        <div
          key={toast.key}
          role="status"
          className="room-toast pixel-border-amber absolute top-20 left-1/2 z-30 flex max-w-[90vw] items-center gap-3 bg-ink/95 px-4 py-2 backdrop-blur-sm"
        >
          <span className="font-term text-base text-fg sm:text-lg">
            {toast.text}
          </span>
          {toast.cta && (
            <button
              type="button"
              onClick={() => {
                setToast(null);
                onHotspot(toast.cta!);
              }}
              className="font-pixel shrink-0 bg-amber px-2 py-1 text-[0.42rem] text-ink hover:opacity-90"
            >
              {t("room_hud.view_more")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
