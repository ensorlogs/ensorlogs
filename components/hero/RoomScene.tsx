"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { DESKTOP_ZONES, MOBILE_ZONES, type Zone } from "./room-zones";
import type { HotspotId } from "./hotspots";
import type { SpatialViewId } from "./SpatialOverlay";
import RoomAmbient from "./RoomAmbient";
import CaracasClock from "./CaracasClock";
import type { CaracasWeatherPayload } from "@/app/api/weather/route";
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

type Pose =
  | "idle"
  | "typing"
  | "coffee"
  | "laptop"
  | "toffu"
  | "espresso"
  | "switch"
  | "phone"
  | "books"
  | "christmas";

type ActionPose =
  | "coffee"
  | "laptop"
  | "toffu"
  | "espresso"
  | "switch"
  | "phone"
  | "books"
  | null;

const VIEW_CAMERA_DESKTOP: Record<
  SpatialViewId,
  { pose: Pose; origin: string; scale: number }
> = {
  // Asymmetric lalban.com framing: gentle <=1.45x camera glide (stays >1730px effective res = zero pixelation!)
  // Frames Ensor + object cleanly on the unobstructed half while content glides in on the opposite half.
  services: { pose: "typing", origin: "0% 54%", scale: 1.44 }, // Ensor + monitors framed right
  projects: { pose: "laptop", origin: "14% 58%", scale: 1.34 }, // Ensor + MacBook framed right
  about: { pose: "idle", origin: "0% 42%", scale: 1.34 }, // Native 4K Ensor + family framed right
  logs: { pose: "books", origin: "18% 45%", scale: 1.34 }, // Ensor + Linux book framed LEFT (content right)
  contact: { pose: "phone", origin: "0% 52%", scale: 1.40 }, // Ensor + smartphone framed right
};

const VIEW_CAMERA_MOBILE: Record<
  SpatialViewId,
  { pose: Pose; origin: string; scale: number }
> = {
  // On mobile, gently frame Ensor in the visible upper third while content scrolls cleanly below
  services: { pose: "typing", origin: "44% 18%", scale: 1.18 },
  projects: { pose: "laptop", origin: "62% 20%", scale: 1.2 },
  about: { pose: "idle", origin: "50% 16%", scale: 1.14 },
  logs: { pose: "books", origin: "32% 16%", scale: 1.2 },
  contact: { pose: "phone", origin: "50% 18%", scale: 1.2 },
};

const DESKTOP_SRC: Record<Pose | "night", string> = {
  idle: "/room-desktop-4x.jpg",
  typing: "/room-desktop-typing.jpg?v=2",
  coffee: "/room-desktop-coffee.jpg?v=2",
  laptop: "/room-desktop-laptop.jpg?v=2",
  espresso: "/room-desktop-espresso.jpg?v=2",
  switch: "/room-desktop-switch.jpg?v=2",
  toffu: "/room-desktop-toffu.jpg?v=2",
  phone: "/room-desktop-phone.jpg?v=2",
  books: "/room-desktop-books.jpg?v=2",
  christmas: "/room-desktop-christmas.jpg?v=2",
  night: "/room-desktop-night.jpg?v=2",
};

const MOBILE_SRC: Record<Pose | "night", string> = {
  idle: "/room-mobile-4x.jpg",
  typing: "/room-mobile-typing.jpg",
  coffee: "/room-mobile-coffee.jpg",
  laptop: "/room-mobile-laptop.jpg",
  espresso: "/room-mobile-espresso.jpg",
  switch: "/room-mobile-switch.jpg",
  toffu: "/room-mobile-toffu.jpg",
  phone: "/room-mobile-phone.jpg",
  books: "/room-mobile-books.jpg",
  christmas: "/room-mobile-christmas.jpg",
  night: "/room-mobile-night.jpg",
};

type RoomSceneProps = {
  onHotspot: (id: HotspotId) => void;
  onScrollProjects: () => void;
  labels: Record<HotspotId, string>;
  zoomView?: SpatialViewId | null;
};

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
      {/* minimal 4-corner pixel reticle on hover/focus */}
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
            isEgg
              ? "bg-phosphor/20 shadow-[0_0_16px_rgba(77,255,136,0.4)]"
              : "bg-amber/20 shadow-[0_0_16px_rgba(255,176,0,0.4)]"
          }`}
        />
      )}

      {/* unified clickable pill + integrated glowing beacon (clicking the label OR the object triggers the action!) */}
      {floatLabel && (
        <span
          className={`font-pixel pointer-events-auto absolute z-10 flex w-max cursor-pointer items-center gap-1.5 whitespace-nowrap border px-2.5 py-1.5 text-[0.4rem] shadow-[0_4px_14px_rgba(0,0,0,0.6)] transition-all duration-150 sm:text-[0.44rem] ${floatHPos} ${
            zone.floatIn ? "top-1.5" : "bottom-full mb-1.5"
          } ${
            active
              ? "-translate-y-0.5 border-amber bg-amber text-ink shadow-[0_0_16px_rgba(255,176,0,0.55)]"
              : "border-amber/70 bg-ink/90 text-fg hover:border-amber hover:bg-amber hover:text-ink"
          }`}
        >
          <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
            {!active && (
              <span className="animate-pulse-dot absolute h-3.5 w-3.5 rounded-full bg-amber/35" />
            )}
            <span
              className={`relative h-1.5 w-1.5 rounded-full ${
                active ? "bg-ink" : "bg-amber shadow-[0_0_6px_rgba(255,176,0,0.9)]"
              }`}
            />
          </span>
          <span>{floatLabel}</span>
        </span>
      )}

      {/* compact Inspector Card tooltip */}
      {label && (
        <span
          className={`pointer-events-none absolute z-30 w-max max-w-[245px] whitespace-normal border border-line-2 border-l-[3px] bg-ink/95 px-3 py-2 text-left shadow-[0_10px_28px_rgba(0,0,0,0.75)] transition-all duration-150 ${hPos} ${vPos} ${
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
              <span className="relative h-2 w-2 rounded-full border border-amber-soft bg-amber" />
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
  zoomView = null,
}: RoomSceneProps) {
  const t = useTranslations();
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const [hotTag, setHotTag] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState<string | null>(null);

  // Detect active viewport orientation so ONLY ONE scene (desktop OR mobile) is ever mounted
  const [isDesktop, setIsDesktop] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-aspect-ratio: 4/3)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Living room state
  const [night, setNight] = useState(false);
  const [manualLight, setManualLight] = useState(false);
  const [holiday, setHoliday] = useState(false);
  const [tourDone, setTourDone] = useState(false);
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

  const actionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cameraTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Restore animation preference
  useEffect(() => {
    const saved = localStorage.getItem("ensor:anim-paused");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (saved === "1" || (saved === null && reduce)) {
      requestAnimationFrame(() => setAnimPaused(true));
    }
  }, []);

  // Sync initial Day/Night & holiday season with real Caracas clock
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const h = getCaracasHour();
      setNight(h < 6 || h >= 18);
      setHoliday(isHolidaySeason());
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // Fetch live El Hatillo weather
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

  // Gently preload ONLY the current viewport's poses + close-ups in background (keeps GPU super light)
  useEffect(() => {
    const map = isDesktop ? DESKTOP_SRC : MOBILE_SRC;
    const urls = [
      ...Object.values(map),
      "/closeup-services.jpg",
      "/closeup-contact.jpg",
    ];
    const id = setTimeout(() => {
      urls.forEach((src) => {
        const img = new window.Image();
        img.decoding = "async";
        img.src = src;
      });
    }, 600);
    return () => clearTimeout(id);
  }, [isDesktop]);

  // Stop background tour permanently if user opens any object view (e.g. from Dock/Header)
  // and return pose to clean native idle once the overlay closes.
  useEffect(() => {
    if (zoomView) {
      setTourDone(true);
      setPose("idle");
    }
  }, [zoomView]);

  // Lightweight single-run showcase tour on entry:
  // Stops permanently the instant the user clicks ANY object, clock, or dock item,
  // returning cleanly to normal interactive mode (Day or Night).
  useEffect(() => {
    if (animPaused || actionPose || tourDone || zoomView) return;

    const realCaracasNight = weather?.ok
      ? !weather.isDay
      : getCaracasHour() < 6 || getCaracasHour() >= 18;

    type TourStep = { pose: Pose; night: boolean; ms: number };
    const steps: TourStep[] = [
      { pose: "idle", night: realCaracasNight, ms: 4200 },
      ...(holiday ? [{ pose: "christmas" as const, night: false, ms: 3000 }] : []),
      { pose: "typing", night: false, ms: 2400 },
      { pose: "coffee", night: false, ms: 2600 },
      { pose: "laptop", night: false, ms: 2600 },
      { pose: "espresso", night: false, ms: 2800 },
      { pose: "switch", night: false, ms: 2600 },
      { pose: "toffu", night: false, ms: 2600 },
      ...(!realCaracasNight
        ? [{ pose: "idle" as const, night: true, ms: 3600 }]
        : []),
    ];

    let idx = 0;
    let timer: ReturnType<typeof setTimeout>;

    const runStep = () => {
      idx += 1;
      if (idx >= steps.length) {
        if (!manualLight) setNight(realCaracasNight);
        setPose("idle");
        setTourDone(true);
        return;
      }
      const next = steps[idx];
      if (!manualLight) setNight(next.night);
      setPose(next.pose);
      timer = setTimeout(runStep, next.ms);
    };

    timer = setTimeout(runStep, steps[0].ms);
    return () => clearTimeout(timer);
  }, [animPaused, actionPose, holiday, manualLight, tourDone, weather, zoomView]);

  useEffect(() => {
    return () => {
      if (actionTimerRef.current) clearTimeout(actionTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (cameraTimerRef.current) clearTimeout(cameraTimerRef.current);
    };
  }, []);

  const stopTourNow = useCallback(() => {
    if (!tourDone) {
      setTourDone(true);
      setPose("idle");
    }
  }, [tourDone]);

  const pushToast = useCallback((text: string, cta?: HotspotId) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ key: Date.now(), text, cta });
    toastTimerRef.current = setTimeout(() => setToast(null), 3000);
  }, []);

  const toggleNight = useCallback(() => {
    stopTourNow();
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
  }, [pushToast, stopTourNow, t, weather]);

  const handleClockClick = useCallback(() => {
    stopTourNow();
    if (manualLight) {
      setManualLight(false);
      const isDayNow =
        weather?.ok ? weather.isDay : getCaracasHour() >= 6 && getCaracasHour() < 18;
      setNight(!isDayNow);
      pushToast(t("room_hud.toast_auto_sync"));
    } else {
      toggleNight();
    }
  }, [manualLight, weather, pushToast, stopTourNow, t, toggleNight]);

  const startActionPose = useCallback(
    (nextPose: Exclude<ActionPose, null>, ms: number) => {
      stopTourNow();
      setActionPose(nextPose);
      setPose(nextPose);
      if (actionTimerRef.current) clearTimeout(actionTimerRef.current);
      actionTimerRef.current = setTimeout(() => {
        setActionPose(null);
        setCoffeeBurst(false);
        setPose("idle");
      }, ms);
    },
    [stopTourNow]
  );

  const triggerCoffee = useCallback(
    (kind: "coffee" | "espresso") => {
      setCoffeeBurst(true);
      startActionPose(kind, 3800);
      pushToast(t("room_hud.toast_coffee"));
    },
    [pushToast, startActionPose, t]
  );

  const handleActivate = (key: string | null, tag?: string) => {
    setActiveZone(key);
    setHotTag(tag ?? null);
  };

  const handleTrigger = (zone: Zone, zoneKey: string) => {
    // Immediately stop background tour on ANY click so user owns the room (Day or Night)
    stopTourNow();

    setBurstKey(zoneKey);
    setTimeout(() => setBurstKey((cur) => (cur === zoneKey ? null : cur)), 520);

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
      startActionPose("switch", 3600);
      onHotspot("fun");
      return;
    }

    if (zone.egg === "schnauzer") {
      startActionPose("toffu", 3600);
      setHeartBurst((n) => n + 1);
      setPetCount((n) => {
        const next = n + 1;
        pushToast(t("room_hud.toast_toffu", { count: next }));
        return next;
      });
      setTimeout(() => setHeartBurst(0), 1500);
      return;
    }

    if (zone.id === "contact") {
      onHotspot("contact");
      return;
    }

    if (zone.id === "logs") {
      onHotspot("logs");
      return;
    }

    if (zone.id === "dev" || zone.id === "server") {
      onHotspot(zone.id);
      return;
    }

    if (zone.link === "/proyectos") {
      onScrollProjects();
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
      cameraTimerRef.current = setTimeout(() => setCameraFlash(false), 2200);
      return;
    }

    if (zone.egg === "plugs" || zone.egg === "humidity") {
      pushToast(t(`eggs.${zone.egg}`), "iot");
      return;
    }

    if (zone.egg === "tigre" || zone.egg === "xbox") {
      pushToast(t(`eggs.${zone.egg}`));
      return;
    }

    if (zone.id) {
      onHotspot(zone.id);
    } else if (zone.cta) {
      onHotspot(zone.cta);
    } else {
      setActiveZone(zoneKey);
    }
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

  // Determine the SINGLE active crisp image (zero stacked layers = zero ghosting & 25x less VRAM!)
  const cam = zoomView
    ? isDesktop
      ? VIEW_CAMERA_DESKTOP[zoomView]
      : VIEW_CAMERA_MOBILE[zoomView]
    : null;

  const activeKey: Pose | "night" = cam
    ? cam.pose
    : actionPose
      ? actionPose
      : night
        ? "night"
        : pose;

  const isNightShown = activeKey === "night";
  const activeSrc = isDesktop ? DESKTOP_SRC[activeKey] : MOBILE_SRC[activeKey];
  const zones = isDesktop ? DESKTOP_ZONES : MOBILE_ZONES;
  const prefix = isDesktop ? "d" : "m";

  const cameraStyle = cam
    ? {
        transformOrigin: cam.origin,
        transform: `scale(${cam.scale})`,
        transition: "transform 720ms cubic-bezier(0.22, 1, 0.36, 1)",
      }
    : {
        transformOrigin: "50% 50%",
        transform: "scale(1)",
        transition: "transform 620ms cubic-bezier(0.22, 1, 0.36, 1)",
      };

  return (
    <div
      className={`relative h-dvh w-full overflow-hidden bg-ink ${
        animPaused ? "room-anim-paused" : ""
      }`}
    >
      {/* Subtle top/bottom vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-ink/60 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-ink/75 to-transparent"
      />

      {/* SINGLE ACTIVE LIVING SCENE (crisp 1:1 at rest, smooth <=1.44x asymmetric glide on click) */}
      <div
        className={
          isDesktop
            ? "absolute top-1/2 left-1/2 aspect-[16/9] w-[max(100vw,177.78dvh)] -translate-x-1/2 -translate-y-1/2"
            : "absolute top-1/2 left-1/2 aspect-[9/16] w-[max(100vw,56.25dvh)] -translate-x-1/2 -translate-y-1/2"
        }
      >
        <div
          className="relative h-full w-full will-change-transform"
          style={cameraStyle}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeSrc}
            alt={
              isDesktop
                ? t("room_hud.img_alt_desktop")
                : t("room_hud.img_alt_mobile")
            }
            decoding="sync"
            className="h-full w-full object-cover select-none"
          />

          {/* Lightweight ambient LEDs, steam, stars & Toffu hearts */}
          <RoomAmbient
            variant={isDesktop ? "desktop" : "mobile"}
            night={isNightShown}
            rgbMode="subtle"
            hotZone={hotTag}
            coffeeBurst={coffeeBurst}
            heartBurst={heartBurst}
            lockUnlocked={lockUnlocked}
            cameraFlash={cameraFlash}
          />

          {/* Interactive zones & markers (hidden while an object window is open in front) */}
          <div
            className={`transition-opacity duration-150 ${
              zoomView ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            {zones.map((z, i) => {
              const key = `${prefix}-${i}`;
              return (
                <ZoneButton
                  key={key}
                  zone={z}
                  zoneKey={key}
                  label={zoneLabel(z)}
                  tagLabel={zoneTag(z)}
                  floatLabel={
                    z.float
                      ? t(`float.${z.id ?? z.egg}` as "float.dev")
                      : undefined
                  }
                  ctaHint={zoneCta(z)}
                  active={activeZone === key}
                  bursting={burstKey === key}
                  onActivate={handleActivate}
                  onTrigger={handleTrigger}
                />
              );
            })}
            <Markers zones={zones} prefix={prefix} activeZone={activeZone} />
          </div>
        </div>
      </div>

      {/* Live Caracas clock + weather + AUTO/MANUAL sync pill */}
      {!zoomView && (
        <CaracasClock
          weather={weather}
          night={night}
          manualLight={manualLight}
          onClick={handleClockClick}
        />
      )}

      {/* Live interaction toast */}
      {toast && !zoomView && (
        <div
          key={toast.key}
          role="status"
          className="room-toast pixel-border-amber absolute top-20 left-1/2 z-30 flex max-w-[90vw] items-center gap-3 bg-ink/95 px-4 py-2"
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
