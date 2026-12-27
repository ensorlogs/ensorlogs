import type { HotspotId } from "./hotspots";

export type EggId =
  | "tigre"
  | "window"
  | "linux"
  | "hp"
  | "redsox"
  | "machine"
  | "schnauzer"
  | "xbox"
  | "bulbs"
  | "plugs"
  | "humidity"
  | "lock"
  | "camera"
  | "baul";

export type Zone = {
  id?: HotspotId;
  egg?: EggId;
  /** clicking the egg opens this hotspot modal (e.g. domotics → services) */
  cta?: HotspotId;
  /** clicking navigates to this path (locale-aware) */
  link?: string;
  /** sound effect to play on click */
  sfx?:
    | "woof"
    | "coffee"
    | "typing"
    | "nintendo"
    | "xbox"
    | "bulb"
    | "plug"
    | "boot"
    | "tiger"
    | "lock";
  x: number; // % from left
  y: number; // % from top
  w: number; // % width
  h: number; // % height
  marker?: { x: number; y: number }; // % — pulsing dot
  /** always-visible floating chip above the zone (text from `float.<id>`) */
  float?: boolean;
  /** render the chip inside the zone's top edge instead of above it */
  floatIn?: boolean;
};

/** Zones for room-desktop.jpg (1024×576). */
export const DESKTOP_ZONES: Zone[] = [
  // Primary room landmarks (unified clickable pill + object area, zero competing secondary dots)
  { id: "dev", sfx: "typing", x: 29, y: 40, w: 19, h: 20, float: true }, // Dual Monitors -> Services
  { egg: "baul", link: "/proyectos", sfx: "typing", x: 62, y: 51, w: 11, h: 14, float: true }, // MacBook -> Projects
  { id: "me", x: 46, y: 33, w: 15, h: 37, float: true }, // Ensor -> About & Talks
  { id: "logs", x: 9, y: 22, w: 14, h: 13, float: true }, // Bookshelf (Linux & HP) -> Logs

  // Secondary interactive objects & Easter eggs (100% clickable on hover/tap, zero visual dot clutter)
  { id: "iot", x: 18, y: 9, w: 8, h: 15 },
  { id: "server", sfx: "boot", x: 10, y: 41, w: 9, h: 17 },
  { id: "about", x: 28, y: 15, w: 10, h: 18 },
  { id: "fun", sfx: "nintendo", x: 90, y: 10, w: 9, h: 11 },
  { egg: "camera", cta: "iot", x: 88, y: 24, w: 12, h: 9 },
  { id: "contact", sfx: "typing", x: 88, y: 34, w: 8, h: 9 },
  { egg: "tigre", sfx: "tiger", x: 41, y: 15, w: 9, h: 18 },
  { egg: "window", x: 52, y: 11, w: 22, h: 33 },
  { egg: "schnauzer", sfx: "woof", x: 33, y: 77, w: 13, h: 19 },
  { egg: "redsox", sfx: "coffee", x: 58.5, y: 56, w: 5, h: 9 },
  { egg: "machine", sfx: "coffee", x: 83, y: 45, w: 11, h: 21 },
  { egg: "xbox", sfx: "xbox", x: 92, y: 51, w: 8, h: 14 },

  // Domotics devices
  { egg: "bulbs", cta: "iot", sfx: "bulb", x: 8, y: 9, w: 10, h: 15 },
  { egg: "plugs", cta: "iot", sfx: "plug", x: 0, y: 4, w: 9, h: 13 },
  { egg: "plugs", cta: "iot", sfx: "plug", x: 0, y: 38, w: 10, h: 9 },
  { egg: "humidity", cta: "iot", x: 2, y: 74, w: 7, h: 19 },
  { egg: "humidity", cta: "iot", x: 73, y: 30, w: 5, h: 9 },
  { egg: "lock", cta: "iot", sfx: "lock", x: 79, y: 37, w: 8, h: 13 },
  { egg: "camera", cta: "iot", x: 81, y: 6, w: 7, h: 11 },
  { egg: "baul", link: "/proyectos", x: 12, y: 66, w: 19, h: 27 },
  { egg: "baul", link: "/proyectos", x: 84, y: 64, w: 15, h: 30 },
];

/** Zones for room-mobile.jpg (576×1024). */
export const MOBILE_ZONES: Zone[] = [
  // Primary room landmarks
  { id: "dev", sfx: "typing", x: 21, y: 53, w: 28, h: 10, float: true },
  { egg: "baul", link: "/proyectos", sfx: "typing", x: 68, y: 56, w: 16, h: 8, float: true },
  { id: "me", x: 42, y: 45, w: 27, h: 39, float: true },
  { id: "logs", x: 12, y: 27, w: 19, h: 7, float: true },

  // Secondary interactive objects & Easter eggs
  { id: "iot", x: 22, y: 25, w: 12, h: 7 },
  { id: "server", sfx: "boot", x: 9, y: 42, w: 16, h: 11 },
  { id: "about", x: 34, y: 18, w: 15, h: 10 },
  { id: "fun", sfx: "nintendo", x: 82, y: 19, w: 18, h: 6 },
  { egg: "camera", cta: "iot", x: 82, y: 28, w: 18, h: 6 },
  { id: "contact", sfx: "typing", x: 83, y: 36, w: 12, h: 6 },
  { egg: "tigre", sfx: "tiger", x: 52, y: 18, w: 15, h: 9 },
  { egg: "window", x: 33, y: 28, w: 35, h: 16 },
  { egg: "schnauzer", sfx: "woof", x: 18, y: 77, w: 25, h: 10 },
  { egg: "redsox", sfx: "coffee", x: 63, y: 60, w: 7, h: 5 },
  { egg: "machine", sfx: "coffee", x: 75, y: 43, w: 20, h: 10 },
  { egg: "xbox", sfx: "xbox", x: 89, y: 46, w: 9, h: 8 },

  { egg: "bulbs", cta: "iot", sfx: "bulb", x: 13, y: 15, w: 18, h: 10 },
  { egg: "plugs", cta: "iot", sfx: "plug", x: 1, y: 37, w: 15, h: 6 },
  { egg: "plugs", cta: "iot", sfx: "plug", x: 93, y: 38, w: 7, h: 5 },
  { egg: "humidity", cta: "iot", x: 2, y: 61, w: 10, h: 11 },
  { egg: "humidity", cta: "iot", x: 64, y: 37, w: 7, h: 5 },
  { egg: "lock", cta: "iot", sfx: "lock", x: 74, y: 42, w: 7, h: 7 },
  { egg: "camera", cta: "iot", x: 74, y: 15, w: 9, h: 6 },
  { egg: "baul", link: "/proyectos", x: 7, y: 51, w: 20, h: 12 },
  { egg: "baul", link: "/proyectos", x: 79, y: 56, w: 20, h: 17 },
];
