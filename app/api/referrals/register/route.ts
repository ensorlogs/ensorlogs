import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { createServiceClient } from "@/lib/supabase/admin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { normalizePhone, slugifyReferralCode } from "@/lib/referrals";

const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(6).max(40),
  email: z
    .string()
    .trim()
    .email()
    .max(200)
    .optional()
    .or(z.literal("")),
  preferredCode: z.string().trim().max(40).optional().or(z.literal("")),
  payoutMethod: z.string().trim().max(60).optional().or(z.literal("")),
  website: z.string().optional(), // honeypot
});

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!rateLimit(`ref-register:${ip}`, 10, 60_000)) {
    return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const data = parsed.data;
  if (data.website) {
    return NextResponse.json({ ok: true, code: "socio", name: data.name });
  }

  const baseCode = slugifyReferralCode(data.preferredCode || data.name);

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      ok: true,
      code: baseCode,
      name: data.name,
      reused: false,
      simulated: true,
    });
  }

  const supabase = createServiceClient();
  const phoneDigits = normalizePhone(data.phone);

  // Check if preferred/base code already exists
  const { data: existing } = await supabase
    .from("referral_partners")
    .select("code, name, phone, active")
    .eq("code", baseCode)
    .maybeSingle();

  if (existing) {
    if (
      phoneDigits.length >= 6 &&
      normalizePhone(existing.phone) === phoneDigits
    ) {
      return NextResponse.json({
        ok: true,
        code: existing.code,
        name: existing.name,
        reused: true,
      });
    }
  }

  // Pick a unique code (baseCode first if free, else random 2-digit suffix up to 5 tries)
  let candidate = baseCode;
  if (existing) {
    let foundFree = false;
    for (let i = 0; i < 5; i++) {
      const suffix = Math.floor(10 + Math.random() * 89);
      const tryCode = `${baseCode.slice(0, 28)}-${suffix}`;
      const { data: taken } = await supabase
        .from("referral_partners")
        .select("id")
        .eq("code", tryCode)
        .maybeSingle();
      if (!taken) {
        candidate = tryCode;
        foundFree = true;
        break;
      }
    }
    if (!foundFree) {
      candidate = `${baseCode.slice(0, 24)}-${Date.now().toString().slice(-4)}`;
    }
  }

  const { data: created, error } = await supabase
    .from("referral_partners")
    .insert({
      code: candidate,
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      payout_method: data.payoutMethod || null,
    })
    .select("code, name")
    .single();

  if (error || !created) {
    console.error("[referrals/register] insert failed:", error?.message);
    return NextResponse.json({ ok: false, error: "db_error" }, { status: 500 });
  }

  return NextResponse.json({
    ok: true,
    code: created.code,
    name: created.name,
    reused: false,
  });
}
