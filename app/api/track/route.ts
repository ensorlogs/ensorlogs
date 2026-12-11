import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/admin";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const MAX_LEN = 300;
const clean = (v: unknown) =>
  typeof v === "string" ? v.slice(0, MAX_LEN) || null : null;

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!rateLimit(`track:${ip}`, 60, 60_000)) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const path = clean(body.p);
  if (!path || path.length > MAX_LEN || !path.startsWith("/")) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const { error } = await createServiceClient().from("pageviews").insert({
    path,
    referrer: clean(body.r),
    visitor: clean(body.v),
    device: clean(body.d),
    country: request.headers.get("x-vercel-ip-country"),
  });

  return NextResponse.json({ ok: !error });
}
