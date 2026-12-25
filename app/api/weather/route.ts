import { NextResponse } from "next/server";

export type WeatherConditionKey =
  | "clear"
  | "partly_cloudy"
  | "cloudy"
  | "fog"
  | "drizzle"
  | "rain"
  | "storm";

export type CaracasWeatherPayload = {
  ok: boolean;
  city: "Caracas";
  tempC: number | null;
  humidity: number | null;
  code: number | null;
  isDay: boolean;
  conditionKey: WeatherConditionKey;
};

function isCaracasDayByClock(): boolean {
  const hourStr = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Caracas",
    hour: "numeric",
    hourCycle: "h23",
  }).format(new Date());
  const hour = Number(hourStr);
  return hour >= 6 && hour < 18;
}

function mapWmoCode(code: number): WeatherConditionKey {
  if (code === 0) return "clear";
  if (code === 1 || code === 2) return "partly_cloudy";
  if (code === 3) return "cloudy";
  if (code === 45 || code === 48) return "fog";
  if (code >= 51 && code <= 57) return "drizzle";
  if (code >= 61 && code <= 67) return "rain";
  if (code >= 80 && code <= 82) return "rain";
  if (code >= 95) return "storm";
  return "partly_cloudy";
}

export async function GET() {
  const fallbackIsDay = isCaracasDayByClock();
  const headers = {
    "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
  };

  try {
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=10.4244&longitude=-66.8256&current=temperature_2m,relative_humidity_2m,weather_code,is_day&timezone=America%2FCaracas";
    const res = await fetch(url, {
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(`open-meteo ${res.status}`);
    const data = (await res.json()) as {
      current?: {
        temperature_2m?: number;
        relative_humidity_2m?: number;
        weather_code?: number;
        is_day?: number;
      };
    };
    const cur = data.current;
    if (!cur || typeof cur.temperature_2m !== "number") {
      throw new Error("invalid weather payload");
    }

    const code = typeof cur.weather_code === "number" ? cur.weather_code : 0;
    const payload: CaracasWeatherPayload = {
      ok: true,
      city: "Caracas",
      tempC: Math.round(cur.temperature_2m),
      humidity:
        typeof cur.relative_humidity_2m === "number"
          ? Math.round(cur.relative_humidity_2m)
          : null,
      code,
      isDay: typeof cur.is_day === "number" ? cur.is_day === 1 : fallbackIsDay,
      conditionKey: mapWmoCode(code),
    };
    return NextResponse.json(payload, { headers });
  } catch {
    const fallback: CaracasWeatherPayload = {
      ok: false,
      city: "Caracas",
      tempC: null,
      humidity: null,
      code: null,
      isDay: fallbackIsDay,
      conditionKey: "clear",
    };
    return NextResponse.json(fallback, { headers });
  }
}
