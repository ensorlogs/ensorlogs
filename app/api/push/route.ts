import { NextResponse } from "next/server";
import { z } from "zod";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { createServiceClient } from "@/lib/supabase/admin";
import { isAllowedPushEndpoint } from "@/lib/push-endpoint";

const subSchema = z.object({
  endpoint: z.string().url().max(1000).refine(isAllowedPushEndpoint),
  keys: z.object({
    p256dh: z.string().min(1).max(500),
    auth: z.string().min(1).max(500),
  }),
});

export async function POST(request: Request) {
  if (!rateLimit(`push:${clientIp(request)}`, 10, 60_000)) {
    return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
  let sub: z.infer<typeof subSchema>;
  try {
    sub = subSchema.parse(await request.json());
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const supabase = createServiceClient();
  const { error } = await supabase.from("push_subscriptions").upsert(
    {
      endpoint: sub.endpoint,
      p256dh: sub.keys.p256dh,
      auth: sub.keys.auth,
    },
    { onConflict: "endpoint" }
  );
  if (error) return NextResponse.json({ ok: false }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  if (!rateLimit(`push:${clientIp(request)}`, 10, 60_000)) {
    return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
  const { endpoint } = await request.json().catch(() => ({}));
  if (typeof endpoint !== "string") {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const supabase = createServiceClient();
  await supabase.from("push_subscriptions").delete().eq("endpoint", endpoint);
  return NextResponse.json({ ok: true });
}
