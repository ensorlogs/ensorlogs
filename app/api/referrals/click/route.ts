import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { createServiceClient } from "@/lib/supabase/admin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { slugifyReferralCode } from "@/lib/referrals";

const clickSchema = z.object({
  code: z.string().trim().min(2).max(40),
});

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!rateLimit(`ref-click:${ip}`, 30, 60_000)) {
    return NextResponse.json({ ok: true });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: true });
  }

  const parsed = clickSchema.safeParse(body);
  if (!parsed.success || !isSupabaseConfigured()) {
    return NextResponse.json({ ok: true });
  }

  try {
    const supabase = createServiceClient();
    const code = slugifyReferralCode(parsed.data.code);
    await supabase.rpc("increment_referral_click", { p_code: code });
  } catch (err) {
    console.warn("[referrals/click] failed:", err);
  }

  return NextResponse.json({ ok: true });
}
