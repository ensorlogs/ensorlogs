"use client";

export type RgbMode = "subtle" | "party" | "off";

type AmbientItem = {
  kind:
    | "led"
    | "rack"
    | "steam"
    | "mug-steam"
    | "glow"
    | "cursor"
    | "zzz"
    | "window";
  x: number;
  y: number;
  w?: number;
  h?: number;
  zone?: string;
  tone?: "amber" | "phosphor" | "alert" | "sky" | "violet";
  delay?: number;
};

const DESKTOP_AMBIENT: AmbientItem[] = [
  // Window (El Ávila & Caracas) — clouds in day, stars/city lights in night
  { kind: "window", x: 52.8, y: 12.8, w: 19.3, h: 28.5, zone: "window" },

  // Server rack LED cluster + switch shimmer
  { kind: "rack", x: 11.4, y: 45.2, w: 4.8, h: 12.5, zone: "server" },
  { kind: "led", x: 12.6, y: 61.5, zone: "server", tone: "sky", delay: 0.4 },
  { kind: "led", x: 13.8, y: 61.5, zone: "server", tone: "phosphor", delay: 1.1 },

  // Dual monitors bounce glow (screens face Ensor, peeking around right edge)
  {
    kind: "glow",
    x: 41.0,
    y: 41.0,
    w: 7.5,
    h: 16.0,
    zone: "dev",
    tone: "sky",
    delay: 0.2,
  },
  // MacBook glow + tiny terminal cursor
  {
    kind: "glow",
    x: 61.8,
    y: 52.0,
    w: 7.8,
    h: 9.8,
    zone: "contact",
    tone: "amber",
    delay: 0.6,
  },
  { kind: "cursor", x: 64.8, y: 55.6, zone: "contact", tone: "phosphor" },

  // Smart bulbs top-left
  { kind: "glow", x: 9.0, y: 10.0, w: 3.4, h: 8.5, zone: "bulbs", tone: "sky" },
  {
    kind: "glow",
    x: 12.5,
    y: 10.0,
    w: 3.4,
    h: 8.5,
    zone: "bulbs",
    tone: "amber",
    delay: 0.9,
  },

  // IoT sensors + smoke detector + camera + door lock
  { kind: "led", x: 19.3, y: 14.3, zone: "iot", tone: "phosphor", delay: 0.3 },
  { kind: "led", x: 23.4, y: 13.0, zone: "iot", tone: "sky", delay: 1.0 },
  { kind: "led", x: 74.9, y: 34.0, zone: "humidity", tone: "sky", delay: 0.7 },
  { kind: "led", x: 50.0, y: 3.8, zone: "iot", tone: "phosphor", delay: 1.5 },
  { kind: "led", x: 83.7, y: 8.8, zone: "camera", tone: "alert", delay: 0.2 },
  { kind: "led", x: 82.8, y: 42.4, zone: "lock", tone: "phosphor", delay: 0.6 },

  // Espresso machine steam & Red Sox mug steam
  { kind: "steam", x: 87.9, y: 56.4, zone: "machine" },
  { kind: "mug-steam", x: 60.2, y: 56.2, zone: "redsox" },

  // Wireless phone charger glow (far right)
  {
    kind: "glow",
    x: 95.8,
    y: 52.0,
    w: 3.6,
    h: 12.0,
    zone: "xbox",
    tone: "violet",
    delay: 1.3,
  },

  // Toffu sleeping Z's
  { kind: "zzz", x: 40.6, y: 78.2, zone: "schnauzer" },
];

const MOBILE_AMBIENT: AmbientItem[] = [
  { kind: "window", x: 34.0, y: 29.2, w: 30.2, h: 14.0, zone: "window" },
  { kind: "rack", x: 11.4, y: 44.5, w: 10.5, h: 6.8, zone: "server" },
  { kind: "glow", x: 26.0, y: 53.0, w: 14.0, h: 8.2, zone: "dev", tone: "sky" },
  { kind: "glow", x: 69.0, y: 56.2, w: 12.5, h: 6.5, zone: "contact", tone: "amber" },
  { kind: "cursor", x: 72.8, y: 58.2, zone: "contact", tone: "phosphor" },
  { kind: "glow", x: 15.0, y: 16.0, w: 5.5, h: 4.5, zone: "bulbs", tone: "sky" },
  { kind: "glow", x: 20.8, y: 16.0, w: 5.5, h: 4.5, zone: "bulbs", tone: "amber" },
  { kind: "led", x: 27.6, y: 26.2, zone: "iot", tone: "phosphor", delay: 0.3 },
  { kind: "led", x: 65.8, y: 39.2, zone: "humidity", tone: "sky", delay: 0.8 },
  { kind: "led", x: 50.0, y: 11.2, zone: "iot", tone: "phosphor", delay: 1.4 },
  { kind: "led", x: 76.5, y: 18.2, zone: "camera", tone: "alert", delay: 0.2 },
  { kind: "led", x: 78.5, y: 44.2, zone: "lock", tone: "phosphor", delay: 0.6 },
  { kind: "steam", x: 85.2, y: 49.0, zone: "machine" },
  { kind: "mug-steam", x: 64.5, y: 59.5, zone: "redsox" },
  { kind: "zzz", x: 32.5, y: 78.2, zone: "schnauzer" },
];

const GLOW_COLOR: Record<string, string> = {
  amber: "rgba(255, 176, 0, 0.36)",
  phosphor: "rgba(77, 255, 136, 0.32)",
  sky: "rgba(94, 200, 255, 0.36)",
  alert: "rgba(255, 95, 86, 0.45)",
  violet: "rgba(180, 120, 255, 0.42)",
};

const LED_CLASS: Record<string, string> = {
  amber: "bg-amber shadow-[0_0_8px_2px_rgba(255,176,0,0.85)]",
  phosphor: "bg-phosphor shadow-[0_0_8px_2px_rgba(77,255,136,0.85)]",
  sky: "bg-sky shadow-[0_0_8px_2px_rgba(94,200,255,0.85)]",
  alert: "bg-alert shadow-[0_0_8px_2px_rgba(255,95,86,0.9)]",
  violet: "bg-[#c084fc] shadow-[0_0_8px_2px_rgba(192,132,252,0.85)]",
};

const STARS = [
  { x: 12, y: 18, d: 0.1 },
  { x: 28, y: 12, d: 0.9 },
  { x: 44, y: 24, d: 1.6 },
  { x: 64, y: 14, d: 0.5 },
  { x: 80, y: 22, d: 1.2 },
  { x: 89, y: 10, d: 2.0 },
  { x: 19, y: 31, d: 1.8 },
];

export default function RoomAmbient({
  variant,
  night,
  rgbMode,
  hotZone,
  coffeeBurst,
  heartBurst,
  lockUnlocked,
  cameraFlash,
}: {
  variant: "desktop" | "mobile";
  night: boolean;
  rgbMode: RgbMode;
  hotZone: string | null;
  coffeeBurst: boolean;
  heartBurst: number;
  lockUnlocked: boolean;
  cameraFlash: boolean;
}) {
  const items = variant === "desktop" ? DESKTOP_AMBIENT : MOBILE_AMBIENT;
  const washOpacity =
    rgbMode === "off"
      ? 0
      : rgbMode === "party"
        ? night
          ? 0.55
          : 0.34
        : night
          ? 0.28
          : 0.08;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Soft diffuse RGB atmospheric edge wash (zero misaligned hard lines) */}
      <div
        aria-hidden
        className={`absolute inset-0 mix-blend-screen transition-opacity duration-700 ${
          rgbMode === "party" ? "room-ambient-hue" : ""
        }`}
        style={{ opacity: washOpacity }}
      >
        <div
          className="absolute -top-[10%] -left-[8%] h-[42%] w-[38%] rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(0,245,255,0.65) 0%, rgba(192,132,252,0.28) 45%, transparent 72%)",
          }}
        />
        <div
          className="absolute -top-[10%] -right-[8%] h-[42%] w-[38%] rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(77,255,136,0.52) 0%, rgba(0,245,255,0.24) 45%, transparent 72%)",
          }}
        />
        <div
          className="absolute top-[12%] right-[14%] h-[32%] w-[24%] rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255,60,172,0.42) 0%, transparent 72%)",
          }}
        />
      </div>

      {items.map((el, i) => {
        const isHot = Boolean(hotZone && el.zone && hotZone.includes(el.zone));
        const styleBase = { left: `${el.x}%`, top: `${el.y}%` };

        if (el.kind === "window") {
          return (
            <div
              key={i}
              className="absolute overflow-hidden"
              style={{ ...styleBase, width: `${el.w}%`, height: `${el.h}%` }}
            >
              {!night ? (
                <>
                  <span
                    className="room-cloud absolute top-[14%] h-[11%] w-[24%] rounded-full bg-white/55 blur-[1px]"
                    style={{ animationDelay: "0s" }}
                  />
                  <span
                    className="room-cloud absolute top-[30%] h-[8%] w-[18%] rounded-full bg-white/45 blur-[1px]"
                    style={{ animationDelay: "-11s", animationDuration: "32s" }}
                  />
                </>
              ) : (
                <>
                  {STARS.map((s, si) => (
                    <span
                      key={si}
                      className="room-star absolute h-[3px] w-[3px] bg-[#fff4c2] shadow-[0_0_5px_#fff4c2]"
                      style={{
                        left: `${s.x}%`,
                        top: `${s.y}%`,
                        animationDelay: `${s.d}s`,
                      }}
                    />
                  ))}
                  <span
                    className="room-led absolute bottom-[12%] left-[22%] h-[3px] w-[3px] bg-amber/90"
                    style={{ animationDuration: "2.4s" }}
                  />
                  <span
                    className="room-led absolute bottom-[18%] left-[58%] h-[3px] w-[3px] bg-sky/90"
                    style={{ animationDuration: "3.1s", animationDelay: "0.8s" }}
                  />
                  <span
                    className="room-led absolute bottom-[14%] left-[78%] h-[3px] w-[3px] bg-amber-soft/90"
                    style={{ animationDuration: "2.1s", animationDelay: "0.4s" }}
                  />
                </>
              )}
            </div>
          );
        }

        if (el.kind === "rack") {
          return (
            <div
              key={i}
              className="absolute flex flex-col justify-between py-[6%]"
              style={{ ...styleBase, width: `${el.w}%`, height: `${el.h}%` }}
            >
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="flex items-center gap-[18%]">
                  <span
                    className={`room-led h-[4px] w-[4px] rounded-[1px] ${
                      row % 2 === 0 ? LED_CLASS.phosphor : LED_CLASS.amber
                    }`}
                    style={{
                      animationDelay: `${row * 0.35}s`,
                      animationDuration: isHot ? "0.35s" : `${1.1 + row * 0.25}s`,
                    }}
                  />
                  <span
                    className={`room-led h-[4px] w-[4px] rounded-[1px] ${LED_CLASS.phosphor}`}
                    style={{
                      animationDelay: `${0.5 + row * 0.22}s`,
                      animationDuration: isHot ? "0.45s" : `${1.5 + row * 0.2}s`,
                    }}
                  />
                </div>
              ))}
            </div>
          );
        }

        if (el.kind === "led") {
          let tone = el.tone ?? "phosphor";
          if (el.zone === "lock") {
            tone = lockUnlocked ? "amber" : "phosphor";
          }
          const speed =
            el.zone === "camera" && cameraFlash
              ? "0.22s"
              : isHot
                ? "0.4s"
                : "1.6s";
          return (
            <span
              key={i}
              className={`room-led absolute h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full ${LED_CLASS[tone]}`}
              style={{
                ...styleBase,
                animationDelay: `${el.delay ?? 0}s`,
                animationDuration: speed,
              }}
            />
          );
        }

        if (el.kind === "glow") {
          const baseColor = GLOW_COLOR[el.tone ?? "amber"];
          const opacityMult = night ? 0.95 : isHot ? 0.78 : 0.32;
          return (
            <div
              key={i}
              className="room-glow absolute rounded-full blur-md transition-opacity duration-500"
              style={{
                ...styleBase,
                width: `${el.w}%`,
                height: `${el.h}%`,
                background: `radial-gradient(ellipse at center, ${baseColor} 0%, transparent 72%)`,
                opacity: opacityMult,
                animationDelay: `${el.delay ?? 0}s`,
                animationDuration: isHot ? "1.1s" : "2.8s",
              }}
            />
          );
        }

        if (el.kind === "cursor") {
          return (
            <span
              key={i}
              className={`animate-blink absolute h-[6px] w-[4px] ${
                el.tone === "phosphor" ? "bg-phosphor" : "bg-amber"
              }`}
              style={styleBase}
            />
          );
        }

        if (el.kind === "steam") {
          const puffs = coffeeBurst ? [0, 1, 2, 3] : [0, 1, 2];
          return (
            <div key={i} className="absolute" style={styleBase}>
              {puffs.map((p) => (
                <span
                  key={p}
                  className={`absolute block rounded-[1px] bg-white/80 ${
                    coffeeBurst
                      ? "room-steam-hot h-[6px] w-[6px]"
                      : "room-steam h-[4px] w-[4px]"
                  }`}
                  style={{
                    left: `${(p - 1) * 5}px`,
                    animationDelay: `${p * (coffeeBurst ? 0.25 : 0.75)}s`,
                  }}
                />
              ))}
            </div>
          );
        }

        if (el.kind === "mug-steam") {
          return (
            <div key={i} className="absolute" style={styleBase}>
              {[0, 1].map((p) => (
                <span
                  key={p}
                  className="room-steam absolute block h-[3px] w-[3px] bg-white/65"
                  style={{
                    left: `${p * 5}px`,
                    animationDelay: `${p * 1.1}s`,
                    animationDuration: "2.8s",
                  }}
                />
              ))}
            </div>
          );
        }

        if (el.kind === "zzz") {
          return (
            <div key={i} className="absolute" style={styleBase}>
              {heartBurst === 0 &&
                [0, 1, 2].map((n) => (
                  <span
                    key={n}
                    className="room-zzz font-pixel absolute text-[0.55rem] text-sky drop-shadow-[0_0_4px_rgba(94,200,255,0.7)]"
                    style={{ animationDelay: `${n * 1.05}s` }}
                  >
                    z
                  </span>
                ))}
            </div>
          );
        }

        return null;
      })}

      {/* Toffu petted heart burst */}
      {heartBurst > 0 && (
        <div
          key={heartBurst}
          className="absolute"
          style={{
            left: variant === "desktop" ? "39.5%" : "30%",
            top: variant === "desktop" ? "78%" : "77%",
          }}
        >
          {[-18, -6, 6, 18].map((hx, idx) => (
            <span
              key={idx}
              className="room-heart absolute text-lg leading-none"
              style={
                {
                  "--hx": `${hx}px`,
                  animationDelay: `${idx * 0.08}s`,
                } as React.CSSProperties
              }
            >
              ❤️
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
