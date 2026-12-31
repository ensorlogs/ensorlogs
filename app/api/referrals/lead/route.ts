import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { createServiceClient } from "@/lib/supabase/admin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { saveLead } from "@/lib/leads";
import {
  formatCodeDisplayName,
  slugifyReferralCode,
} from "@/lib/referrals";

const leadSchema = z.object({
  partnerCode: z.string().trim().max(40).optional().or(z.literal("")),
  partnerName: z.string().trim().max(80).optional().or(z.literal("")),
  partnerPhone: z.string().trim().max(40).optional().or(z.literal("")),
  clientName: z.string().trim().min(1).max(120),
  clientContact: z.string().trim().min(4).max(120),
  service: z.string().trim().min(1).max(40).default("web"),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
  source: z.enum(["landing", "direct_intro"]).default("landing"),
  website: z.string().optional(), // honeypot
});

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!rateLimit(`ref-lead:${ip}`, 10, 60_000)) {
    return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const data = parsed.data;
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  const baseCode = slugifyReferralCode(
    data.partnerCode || data.partnerName || "socio"
  );

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true, partnerCode: baseCode, simulated: true });
  }

  const supabase = createServiceClient();

  // Resolve partner (or auto-create so attribution is never lost)
  let { data: partner } = await supabase
    .from("referral_partners")
    .select("id, code, name, commission_pct")
    .eq("code", baseCode)
    .maybeSingle();

  if (!partner) {
    const { data: createdPartner, error: partnerErr } = await supabase
      .from("referral_partners")
      .insert({
        code: baseCode,
        name: data.partnerName || formatCodeDisplayName(baseCode),
        phone: data.partnerPhone || null,
      })
      .select("id, code, name, commission_pct")
      .single();

    if (partnerErr || !createdPartner) {
      // Handle race condition if another request inserted same code concurrently
      const retry = await supabase
        .from("referral_partners")
        .select("id, code, name, commission_pct")
        .eq("code", baseCode)
        .maybeSingle();
      partner = retry.data;
    } else {
      partner = createdPartner;
    }
  }

  if (!partner) {
    return NextResponse.json({ ok: false, error: "partner_error" }, { status: 500 });
  }

  const { error: leadErr } = await supabase.from("referral_leads").insert({
    partner_id: partner.id,
    partner_code: partner.code,
    client_name: data.clientName,
    client_contact: data.clientContact,
    service: data.service,
    notes: data.notes || null,
    source: data.source,
    commission_pct: partner.commission_pct,
  });

  if (leadErr) {
    console.error("[referrals/lead] insert failed:", leadErr.message);
    return NextResponse.json({ ok: false, error: "db_error" }, { status: 500 });
  }

  // Best-effort copy into regular `contacts` inbox so it's also visible in /admin/leads
  const emailLike = data.clientContact.includes("@")
    ? data.clientContact
    : `ref-${partner.code}@referido.ensorlogs.com`;
  saveLead({
    email: emailLike,
    name: `${data.clientName} (ref: ${partner.name})`,
    service: data.service,
    message: `[Referido por ${partner.name} (@${partner.code}) · ${data.source}]\nContacto: ${data.clientContact}${data.notes ? `\nNotas: ${data.notes}` : ""}`,
    source: "contact",
  }).catch(() => {});

  return NextResponse.json({ ok: true, partnerCode: partner.code });
}
