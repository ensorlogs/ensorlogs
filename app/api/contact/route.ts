import { NextResponse } from "next/server";
import { z } from "zod";
import {
  isBrevoConfigured,
  sendContactEmail,
  upsertContact,
} from "@/lib/brevo";
import { saveLead } from "@/lib/leads";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(5).max(40),
  consent: z.literal("on"),
  type: z
    .enum([
      "web",
      "apps",
      "ia",
      "domotica",
      "camaras",
      "marketing",
      "agentes",
      "crm",
      "revision",
      "n8n",
      "formacion",
      "evento",
    ])
    .default("web"),
  message: z.string().trim().max(5000).default(""),
  // evento/ponencia — campos extra opcionales
  ev_type: z.string().trim().max(60).optional(),
  ev_name: z.string().trim().max(160).optional(),
  ev_org: z.string().trim().max(160).optional(),
  ev_link: z.string().trim().max(300).optional(),
  ev_format: z.string().trim().max(60).optional(),
  ev_mode: z.string().trim().max(60).optional(),
  ev_city: z.string().trim().max(120).optional(),
  ev_date: z.string().trim().max(60).optional(),
  ev_size: z.string().trim().max(60).optional(),
  website: z.string().optional(), // honeypot
  t0: z.string().optional(), // time-trap
  ca: z.coerce.number().int().min(0).max(50).optional(),
  cb: z.coerce.number().int().min(0).max(50).optional(),
  captcha: z.coerce.number().int().optional(),
  "cf-turnstile-response": z.string().optional(),
});

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured → math captcha + honeypot cover it
  if (!token) return false;
  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      signal: AbortSignal.timeout(10_000),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token, remoteip: ip }),
    }
  );
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!rateLimit(`contact:${ip}`, 5, 60_000)) {
    return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const parsed = schema.safeParse(
    Object.fromEntries(
      [...form.entries()].filter(([, v]) => typeof v === "string")
    )
  );
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  const payload = parsed.data;

  // Honeypot filled → pretend success, discard silently
  if (payload.website) {
    return NextResponse.json({ ok: true });
  }

  // Time-trap: humans need a few seconds to fill the form
  const t0 = Number(payload.t0);
  if (!Number.isFinite(t0) || Date.now() - t0 < 3000) {
    return NextResponse.json({ ok: true });
  }

  // human check: Turnstile when configured, otherwise the math captcha
  if (process.env.TURNSTILE_SECRET_KEY) {
    if (!(await verifyTurnstile(payload["cf-turnstile-response"] ?? "", ip))) {
      return NextResponse.json(
        { ok: false, error: "captcha" },
        { status: 400 }
      );
    }
  } else if (
    payload.ca === undefined ||
    payload.cb === undefined ||
    payload.captcha !== payload.ca + payload.cb
  ) {
    return NextResponse.json({ ok: false, error: "captcha" }, { status: 400 });
  }

  // Event requests get a structured header so the email is scannable
  const eventBlock =
    payload.type === "evento"
      ? [
          "— EVENTO / PONENCIA —",
          `Tipo: ${payload.ev_type ?? "—"}`,
          `Evento: ${payload.ev_name ?? "—"}`,
          `Organización: ${payload.ev_org ?? "—"}`,
          `Enlace: ${payload.ev_link ?? "—"}`,
          `Formato: ${payload.ev_format ?? "—"} · ${payload.ev_mode ?? "—"}`,
          `Ciudad/Fecha: ${payload.ev_city ?? "—"} / ${payload.ev_date ?? "—"}`,
          `Audiencia: ${payload.ev_size ?? "—"}`,
          "",
        ].join("\n")
      : "";

  const message = `${eventBlock}${payload.message}`;

  if (!isBrevoConfigured()) {
    console.info("[contact] Brevo not configured — simulated send:", {
      name: payload.name,
      email: payload.email,
      type: payload.type,
      message: message.slice(0, 140),
    });
    return NextResponse.json({ ok: true, simulated: true });
  }

  try {
    await sendContactEmail({
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      type: payload.type,
      message,
    });
    // Lead capture is best-effort — never fails the submission
    upsertContact(payload).catch((err) =>
      console.warn("[contact] upsertContact failed:", err)
    );
    saveLead({
      email: payload.email,
      name: payload.name,
      service: payload.type,
      message: `[WhatsApp: ${payload.phone} · consent ✓]\n${message}`,
      source: "contact",
    }).catch(() => {});
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed:", err);
    return NextResponse.json(
      { ok: false, error: "send_failed" },
      { status: 502 }
    );
  }
}
