"use client";

/**
 * Ambient pixel animations layered over the room illustration.
 * Every element is absolutely positioned in the same % coordinate space as
 * the interactive zones, is pointer-events-none, and animates with
 * transform/opacity steps() so it reads as 8-bit rather than smooth motion.
 * Zones can tag an element (`zone`) so it speeds up on hover/focus/click.
 */

export type AmbientKind =
  | "led" // single blinking LED
  | "leds" // server rack LED cluster
  | "steam" // coffee steam pixels
  | "glow" // soft screen glow
  | "scan" // scanline sweeping a screen
  | "cursor" // terminal block cursor
  | "zzz" // sleeping Z letters
  | "strip" // LED chase strip
  | "hearts"; // burst hearts (visible only while bursting)

export type AmbientEl = {
  kind: AmbientKind;
  /** % position within the scene box */
  x: number;
  y: number;
  /** % size — only for glow / scan / strip */
  w?: number;
  h?: number;
  /** zone id/egg that makes this element "hot" on hover/focus/click */
  zone?: string;
  /** color tone */
  tone?: "amber" | "phosphor" | "alert";
  /** extra animation delay (s) to desync siblings */
  delay?: number;
  /** vertical orientation for strips */
  v?: boolean;
};

/* ---------------------------------- data ---------------------------------- */

export const AMBIENT_DESKTOP: AmbientEl[] = [
  // server rack — blinking LED cluster
  { kind: "leds", x: 12.2, y: 46.5, zone: "server" },
  { kind: "led", x: 16.4, y: 53.5, zone: "server", delay: 0.7 },
  // dual monitors — amber glow + scanline sweep
  { kind: "glow", x: 30.2, y: 41.5, w: 7.8, h: 15, zone: "dev", tone: "phosphor" },
  { kind: "scan", x: 30.2, y: 41.5, w: 7.8, h: 15, zone: "dev" },
  { kind: "glow", x: 38.8, y: 41.5, w: 8.4, h: 15, zone: "dev", delay: 1.1 },
  { kind: "cursor", x: 31.5, y: 44, zone: "dev", tone: "phosphor" },
  // laptop — glow + blinking cursor
  { kind: "glow", x: 63.5, y: 52, w: 8.5, h: 11, zone: "contact", delay: 0.4 },
  { kind: "cursor", x: 65, y: 55, zone: "contact" },
  // coffee machine — rising pixel steam
  { kind: "steam", x: 87.5, y: 55, zone: "machine" },
  // IoT sensors — tiny blinking dots on the RH displays
  { kind: "led", x: 19.9, y: 12.2, zone: "iot", tone: "phosphor", delay: 0.3 },
  { kind: "led", x: 24.1, y: 12.2, zone: "iot", tone: "phosphor", delay: 1.2 },
  // door lock + IP camera + smoke detector — tiny indicator LEDs
  { kind: "led", x: 82.1, y: 40.5, zone: "lock", tone: "phosphor", delay: 0.9 },
  { kind: "led", x: 85.6, y: 8.6, zone: "camera", tone: "alert", delay: 0.5 },
  { kind: "led", x: 50.1, y: 3.8, zone: "iot", delay: 1.6 },
  // wireless phone charger — soft pulse
  { kind: "glow", x: 96.6, y: 50.5, w: 3.2, h: 11, zone: "fun", tone: "phosphor", delay: 2 },
  // Toffu sleeping — floating Z's
  { kind: "zzz", x: 40.5, y: 78, zone: "schnauzer" },
  { kind: "hearts", x: 38, y: 78, zone: "schnauzer" },
  // LED strips — chase dots under shelves + door frame
  { kind: "strip", x: 0.8, y: 38.2, w: 25, zone: "bulbs" },
  { kind: "strip", x: 88.2, y: 20.8, w: 11.4, zone: "fun", delay: 0.4 },
  { kind: "strip", x: 76.1, y: 10.5, h: 25, zone: "lock", delay: 0.8, v: true },
];

export const AMBIENT_MOBILE: AmbientEl[] = [
  { kind: "leds", x: 11, y: 45.5, zone: "server" },
  { kind: "led", x: 22.5, y: 51.5, zone: "server", delay: 0.7 },
  { kind: "glow", x: 17.5, y: 54, w: 13, h: 8, zone: "dev", tone: "phosphor" },
  { kind: "scan", x: 17.5, y: 54, w: 13, h: 8, zone: "dev" },
  { kind: "glow", x: 31.5, y: 54, w: 13.5, h: 8, zone: "dev", delay: 1.1 },
  { kind: "cursor", x: 19.5, y: 55.5, zone: "dev", tone: "phosphor" },
  { kind: "glow", x: 69.5, y: 56.5, w: 13.5, h: 7, zone: "contact", delay: 0.4 },
  { kind: "cursor", x: 71.5, y: 58, zone: "contact" },
  { kind: "steam", x: 84, y: 46, zone: "machine" },
  { kind: "led", x: 27.5, y: 26.2, zone: "iot", tone: "phosphor", delay: 0.3 },
  { kind: "led", x: 36.5, y: 27.5, zone: "iot", tone: "phosphor", delay: 1.2 },
  { kind: "led", x: 77.5, y: 44, zone: "lock", tone: "phosphor", delay: 0.9 },
  { kind: "led", x: 78.5, y: 17, zone: "camera", tone: "alert", delay: 0.5 },
  { kind: "led", x: 50, y: 11, zone: "iot", delay: 1.6 },
  { kind: "glow", x: 92.5, y: 49, w: 5.5, h: 6.5, zone: "fun", tone: "phosphor", delay: 2 },
  { kind: "zzz", x: 33, y: 78, zone: "schnauzer" },
  { kind: "hearts", x: 26, y: 78, zone: "schnauzer" },
  { kind: "strip", x: 1, y: 34.8, w: 50, zone: "bulbs" },
  { kind: "strip", x: 78.5, y: 35.8, w: 19, zone: "fun", delay: 0.4 },
  { kind: "strip", x: 71.2, y: 27.5, h: 13, zone: "lock", delay: 0.8, v: true },
];

/* -------------------------------- rendering ------------------------------- */

const TONE_COLOR: Record<NonNullable<AmbientEl["tone"]>, string> = {
  amber: "#ffb000",
  phosphor: "#4dff88",
  alert: "#ff5f56",
};

function PixelHeart({ color, delay }: { color: string; delay: number }) {
  return (
    <svg
      viewBox="0 0 7 6"
      aria-hidden
      className="ambient-heart"
      style={{ color, animationDelay: `${delay}s` }}
    >
      <path
        fill="currentColor"
        d="M1 0h2v1h1V0h2v2h1v2H6v1H5v1H2V5H1V4H0V2h1z"
      />
    </svg>
  );
}

function AmbientItem({
  el,
  hot,
  burst,
}: {
  el: AmbientEl;
  hot: boolean;
  burst: boolean;
}) {
  const color = TONE_COLOR[el.tone ?? "amber"];
  const cls = `ambient ambient-${el.kind}${hot ? " hot" : ""}${burst ? " burst" : ""}`;
  const pos: React.CSSProperties = {
    left: `${el.x}%`,
    top: `${el.y}%`,
    ...(el.w !== undefined ? { width: `${el.w}%` } : {}),
    ...(el.h !== undefined ? { height: `${el.h}%` } : {}),
  };
  const delay = { animationDelay: `${el.delay ?? 0}s` };

  switch (el.kind) {
    case "led":
      return (
        <span className={cls} style={pos}>
          <i style={{ ...delay, background: color, boxShadow: `0 0 6px 1px ${color}` }} />
        </span>
      );
    case "leds":
      return (
        <span className={cls} style={pos}>
          {[0, 1, 2].map((i) => (
            <i
              key={i}
              style={{
                animationDelay: `${(el.delay ?? 0) + i * 0.55}s`,
                background: i === 1 ? TONE_COLOR.amber : color,
                boxShadow: `0 0 5px 1px ${i === 1 ? TONE_COLOR.amber : color}`,
              }}
            />
          ))}
        </span>
      );
    case "steam":
      return (
        <span className={cls} style={pos}>
          {[0, 1, 2].map((i) => (
            <i key={i} style={{ animationDelay: `${(el.delay ?? 0) + i * 0.7}s` }} />
          ))}
        </span>
      );
    case "glow":
      return (
        <span
          className={cls}
          style={{
            ...pos,
            ...delay,
            background: `radial-gradient(ellipse at center, ${color}33 0%, transparent 70%)`,
          }}
        />
      );
    case "scan":
      return (
        <span className={cls} style={pos}>
          <i style={delay} />
        </span>
      );
    case "cursor":
      return <span className={cls} style={{ ...pos, ...delay, background: color }} />;
    case "zzz":
      return (
        <span className={cls} style={pos}>
          {["z", "Z", "Z"].map((z, i) => (
            <b key={i} style={{ animationDelay: `${i * 1.1}s`, fontSize: `${8 + i * 3}px` }}>
              {z}
            </b>
          ))}
        </span>
      );
    case "strip": {
      const dots = 9;
      return (
        <span className={`${cls} ${el.v ? "v" : ""}`} style={pos}>
          {Array.from({ length: dots }, (_, i) => (
            <i key={i} style={{ animationDelay: `${(el.delay ?? 0) + i * 0.18}s` }} />
          ))}
        </span>
      );
    }
    case "hearts":
      return burst ? (
        <span className={cls} style={pos}>
          {[0, 1, 2].map((i) => (
            <PixelHeart key={i} color={i === 1 ? TONE_COLOR.alert : color} delay={i * 0.25} />
          ))}
        </span>
      ) : null;
  }
}

export default function RoomAmbient({
  items,
  hotKey,
  burstKey,
}: {
  items: AmbientEl[];
  hotKey?: string | null;
  burstKey?: string | null;
}) {
  return (
    <>
      {items.map((el, i) => (
        <AmbientItem
          key={i}
          el={el}
          hot={el.zone !== undefined && el.zone === hotKey}
          burst={el.zone !== undefined && el.zone === burstKey}
        />
      ))}
    </>
  );
}
