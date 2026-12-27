"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import type {
  CaracasWeatherPayload,
  WeatherConditionKey,
} from "@/app/api/weather/route";

function weatherEmoji(key: WeatherConditionKey, isDay: boolean): string {
  switch (key) {
    case "clear":
      return isDay ? "☀️" : "🌙";
    case "partly_cloudy":
      return isDay ? "⛅" : "☁️";
    case "cloudy":
      return "☁️";
    case "fog":
      return "🌫️";
    case "drizzle":
      return "🌦️";
    case "rain":
      return "🌧️";
    case "storm":
      return "⛈️";
  }
}

export default function CaracasClock({
  weather,
  night,
  manualLight,
  onClick,
}: {
  weather: CaracasWeatherPayload | null;
  night: boolean;
  manualLight: boolean;
  onClick: () => void;
}) {
  const t = useTranslations("room_hud");
  const locale = useLocale();
  const [timeStr, setTimeStr] = useState<string>("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-VE", {
      timeZone: "America/Caracas",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    const tick = () => setTimeStr(fmt.format(new Date()));
    const raf = requestAnimationFrame(tick);
    const id = setInterval(tick, 15_000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(id);
    };
  }, [locale]);

  const icon = weather
    ? weatherEmoji(weather.conditionKey, !night)
    : night
      ? "🌙"
      : "☀️";

  return (
    <button
      type="button"
      onClick={onClick}
      title={manualLight ? t("toast_auto_sync") : t("night")}
      className="pixel-border absolute top-3 left-3 z-20 flex cursor-pointer items-center gap-2 bg-ink/90 px-2.5 py-1.5 text-left backdrop-blur-md transition-colors hover:border-amber sm:top-auto sm:right-4 sm:bottom-3 sm:left-auto"
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
          night
            ? "bg-sky shadow-[0_0_6px_rgba(94,200,255,0.9)]"
            : "bg-phosphor shadow-[0_0_6px_rgba(77,255,136,0.9)]"
        }`}
      />

      <span className="font-pixel text-[0.36rem] tracking-wider text-amber">
        CCS
      </span>

      <span className="font-term text-sm leading-none text-fg">{timeStr}</span>

      {weather?.ok && weather.tempC !== null && (
        <span className="font-term flex items-center gap-0.5 text-sm leading-none text-sky">
          <span aria-hidden className="text-xs">
            {icon}
          </span>
          <span>{weather.tempC}°C</span>
        </span>
      )}
    </button>
  );
}
