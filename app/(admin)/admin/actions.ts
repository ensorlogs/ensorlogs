"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  createClient,
  isSupabaseConfigured,
  requireAdmin,
} from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/admin";
import { isBrevoConfigured, sendAccessEmail } from "@/lib/brevo";
import { notifySubscribers } from "@/lib/push";
import { isAdminEmail, normalizeEmail } from "@/lib/admin-emails";
import { clientIp, rateLimit } from "@/lib/rate-limit";

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function sendOtp(formData: FormData) {
  if (!isSupabaseConfigured()) redirect("/admin/login");
  const email = normalizeEmail(String(formData.get("email") ?? ""));
  const siteUrl = process.env.SITE_URL ?? "https://ensorlogs.com";
  const ip = clientIp(await headers());

  // OTP spam control — same fake "sent" screen either way so limits can't be probed.
  if (!rateLimit(`otp:ip:${ip}`, 10, 60_000) || !rateLimit(`otp:${email}`, 3, 300_000)) {
    redirect(`/admin/login?sent=1&email=${encodeURIComponent(email)}`);
  }

  // Non-admin emails get the same "sent" screen, so the allowlist can't be probed.
  if (!isAdminEmail(email)) {
    redirect(`/admin/login?sent=1&email=${encodeURIComponent(email)}`);
  }

  if (isBrevoConfigured()) {
    // Branded link sent through our own mailer (Brevo) — like ninamarquina.
    const admin = createServiceClient();
    const { data, error } = await admin.auth.admin.generateLink({
      type: "magiclink",
      email,
    });
    if (error || !data?.properties?.hashed_token) {
      redirect("/admin/login?error=1");
    }
    const link = `${siteUrl}/auth/confirm?token_hash=${data.properties.hashed_token}&type=email`;
    try {
      await sendAccessEmail(email, link, data.properties.email_otp);
    } catch {
      redirect("/admin/login?error=1");
    }
  } else {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false,
        emailRedirectTo: `${siteUrl}/auth/confirm`,
      },
    });
    if (error) redirect("/admin/login?error=1");
  }
  redirect(`/admin/login?sent=1&email=${encodeURIComponent(email)}`);
}

export async function verifyOtp(formData: FormData) {
  if (!isSupabaseConfigured()) redirect("/admin/login");
  const email = normalizeEmail(String(formData.get("email") ?? ""));
  const ip = clientIp(await headers());
  if (!rateLimit(`otpverify:${ip}`, 10, 300_000)) {
    redirect(`/admin/login?sent=1&code_error=1&email=${encodeURIComponent(email)}`);
  }
  const supabase = await createClient();
  const { data, error } = await supabase.auth.verifyOtp({
    email,
    token: String(formData.get("token") ?? "").trim(),
    type: "email",
  });
  if (error || !isAdminEmail(data.user?.email)) {
    if (!error) await supabase.auth.signOut();
    redirect(`/admin/login?sent=1&code_error=1&email=${encodeURIComponent(email)}`);
  }
  redirect("/admin");
}

export async function signOut() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

export async function saveLog(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const titleEs = String(formData.get("title_es") ?? "").trim();
  const type = formData.get("type") === "story" ? "story" : "log";
  const published = formData.get("published") === "on";

    // video upload for story-type logs
  let videoUrl = String(formData.get("video_url") ?? "").trim() || null;
  const file = formData.get("video");
  if (file instanceof File && file.size > 0) {
    const ext = file.name.split(".").pop() ?? "mp4";
    const path = `logs/${crypto.randomUUID()}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("stories-media")
      .upload(path, file, { contentType: file.type });
    if (upErr) redirect("/admin/logs?error=1");
    const { data } = supabase.storage.from("stories-media").getPublicUrl(path);
    videoUrl = data.publicUrl;
  }

  // thumbnail upload — falls back to the manual URL (or YouTube's own thumb)
  let thumbnailUrl =
    String(formData.get("thumbnail_url") ?? "").trim() || null;
  const thumbFile = formData.get("thumbnail");
  if (thumbFile instanceof File && thumbFile.size > 0) {
    const ext = thumbFile.name.split(".").pop() ?? "webp";
    const path = `logs/thumbs/${crypto.randomUUID()}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("stories-media")
      .upload(path, thumbFile, { contentType: thumbFile.type });
    if (!upErr) {
      const { data } = supabase.storage
        .from("stories-media")
        .getPublicUrl(path);
      thumbnailUrl = data.publicUrl;
    }
  }

  const row = {
    slug: String(formData.get("slug") ?? "").trim() || slugify(titleEs),
    type,
    title_es: titleEs,
    title_en: String(formData.get("title_en") ?? "").trim() || titleEs,
    excerpt_es: String(formData.get("excerpt_es") ?? "").trim() || null,
    excerpt_en: String(formData.get("excerpt_en") ?? "").trim() || null,
    content_es: String(formData.get("content_es") ?? ""),
    content_en: String(formData.get("content_en") ?? ""),
    category: String(formData.get("category") ?? "general").trim(),
    video_url: type === "story" ? videoUrl : null,
    thumbnail_url: thumbnailUrl,
    platform: String(formData.get("platform") ?? "web").trim(),
    external_link: String(formData.get("external_link") ?? "").trim() || null,
    position: Number(formData.get("position") ?? 0),
    published,
    published_at: published ? new Date().toISOString() : null,
  };

  if (type === "story" && !row.video_url) {
    redirect(`/admin/logs${id ? `/${id}` : "/new"}?error=1`);
  }

  // Was it already published? (to only push on the draft → published transition)
  let wasPublished = false;
  if (id) {
    const { data: prev } = await supabase
      .from("logs")
      .select("published")
      .eq("id", id)
      .maybeSingle();
    wasPublished = Boolean(prev?.published);
  }

  const { error } = id
    ? await supabase.from("logs").update(row).eq("id", id)
    : await supabase.from("logs").insert(row);

  if (error) redirect(`/admin/logs${id ? `/${id}` : "/new"}?error=1`);

  if (published && !wasPublished) {
    const siteUrl = process.env.SITE_URL ?? "https://ensorlogs.com";
    notifySubscribers({
      title: "Nuevo log en Ensor.Logs",
      body: row.title_es,
      url: `${siteUrl}/logs/${row.slug}`,
    }).catch(() => {});
  }

  revalidatePath("/admin/logs");
  revalidatePath("/logs");
  revalidatePath(`/logs/${row.slug}`);
  revalidatePath("/");
  redirect("/admin/logs");
}

export async function duplicateLog(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const { data: src } = await supabase
    .from("logs")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (!src) redirect("/admin/logs?error=1");

  const { data: copy, error } = await supabase
    .from("logs")
    .insert({
      slug: `${src.slug}-copia`,
      type: src.type,
      title_es: `${src.title_es} (copia)`,
      title_en: `${src.title_en} (copy)`,
      excerpt_es: src.excerpt_es,
      excerpt_en: src.excerpt_en,
      content_es: src.content_es,
      content_en: src.content_en,
      category: src.category,
      video_url: src.video_url,
      thumbnail_url: src.thumbnail_url,
      platform: src.platform,
      external_link: src.external_link,
      position: src.position,
      published: false,
      published_at: null,
    })
    .select("id")
    .single();

  if (error || !copy) redirect("/admin/logs?error=1");
  revalidatePath("/admin/logs");
  redirect(`/admin/logs/${copy.id}`);
}

export async function deleteLog(formData: FormData) {
  const supabase = await requireAdmin();
  const { data: gone } = await supabase
    .from("logs")
    .delete()
    .eq("id", String(formData.get("id")))
    .select("slug")
    .maybeSingle();
  revalidatePath("/admin/logs");
  revalidatePath("/logs");
  if (gone?.slug) revalidatePath(`/logs/${gone.slug}`);
  revalidatePath("/");
  redirect("/admin/logs");
}

export async function saveProject(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const published = formData.get("published") === "on";

  let image = String(formData.get("image") ?? "").trim() || null;
  const file = formData.get("image_file");
  if (file instanceof File && file.size > 0) {
    const ext = file.name.split(".").pop() ?? "webp";
    const path = `projects/${crypto.randomUUID()}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("stories-media")
      .upload(path, file, { contentType: file.type });
    if (upErr) redirect("/admin/projects?error=1");
    const { data } = supabase.storage.from("stories-media").getPublicUrl(path);
    image = data.publicUrl;
  }

  // gallery: textarea paths (one per line) + any uploaded files appended
  const images = String(formData.get("images") ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const galleryFiles = formData.getAll("gallery_files");
  for (const f of galleryFiles) {
    if (f instanceof File && f.size > 0) {
      const ext = f.name.split(".").pop() ?? "webp";
      const path = `projects/${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from("stories-media")
        .upload(path, f, { contentType: f.type });
      if (upErr) redirect("/admin/projects?error=1");
      const { data } = supabase.storage
        .from("stories-media")
        .getPublicUrl(path);
      images.push(data.publicUrl);
    }
  }

  const row = {
    slug: String(formData.get("slug") ?? "").trim() || slugify(name),
    name,
    tag_es: String(formData.get("tag_es") ?? "").trim() || null,
    tag_en: String(formData.get("tag_en") ?? "").trim() || null,
    summary_es: String(formData.get("summary_es") ?? "").trim() || null,
    summary_en: String(formData.get("summary_en") ?? "").trim() || null,
    context_es: String(formData.get("context_es") ?? "").trim() || null,
    context_en: String(formData.get("context_en") ?? "").trim() || null,
    solution_es: String(formData.get("solution_es") ?? "").trim() || null,
    solution_en: String(formData.get("solution_en") ?? "").trim() || null,
    results_es: String(formData.get("results_es") ?? "").trim() || null,
    results_en: String(formData.get("results_en") ?? "").trim() || null,
    stack: String(formData.get("stack") ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    metric_value: String(formData.get("metric_value") ?? "").trim() || null,
    metric_es: String(formData.get("metric_es") ?? "").trim() || null,
    metric_en: String(formData.get("metric_en") ?? "").trim() || null,
    image,
    images,
    external_url: String(formData.get("external_url") ?? "").trim() || null,
    position: Number(formData.get("position") ?? 0),
    published,
    updated_at: new Date().toISOString(),
  };

  const { error } = id
    ? await supabase.from("projects").update(row).eq("id", id)
    : await supabase.from("projects").insert(row);

  if (error) redirect(`/admin/projects${id ? `/${id}` : "/new"}?error=1`);
  revalidatePath("/admin/projects");
  revalidatePath("/proyectos");
  redirect("/admin/projects");
}

export async function deleteProject(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("projects").delete().eq("id", String(formData.get("id")));
  revalidatePath("/admin/projects");
  revalidatePath("/proyectos");
  redirect("/admin/projects");
}

export async function updateLeadStatus(formData: FormData) {
  const supabase = await requireAdmin();
  const status = String(formData.get("status") ?? "new");
  await supabase
    .from("contacts")
    .update({ status })
    .eq("id", String(formData.get("id")));
  revalidatePath("/admin/leads");
  redirect("/admin/leads");
}

export async function deleteLead(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("contacts").delete().eq("id", String(formData.get("id")));
  revalidatePath("/admin/leads");
  redirect("/admin/leads");
}

const VALID_REF_STATUSES = [
  "new",
  "contacted",
  "quoted",
  "closed",
  "paid",
  "lost",
] as const;

export async function updateReferralLead(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const rawStatus = String(formData.get("status") ?? "new");
  const status = (VALID_REF_STATUSES as readonly string[]).includes(rawStatus)
    ? rawStatus
    : "new";

  const rawDeal = String(formData.get("deal_amount_usd") ?? "").trim();
  const rawPct = String(formData.get("commission_pct") ?? "").trim();
  const dealAmount =
    rawDeal !== "" && Number.isFinite(Number(rawDeal))
      ? Math.max(0, Number(rawDeal))
      : null;
  const commissionPct =
    rawPct !== "" && Number.isFinite(Number(rawPct))
      ? Math.min(50, Math.max(0, Number(rawPct)))
      : 10;
  const commissionAmount =
    dealAmount !== null
      ? Math.round(dealAmount * (commissionPct / 100) * 100) / 100
      : null;

  await supabase
    .from("referral_leads")
    .update({
      status,
      deal_amount_usd: dealAmount,
      commission_pct: commissionPct,
      commission_amount_usd: commissionAmount,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  revalidatePath("/admin/referidos");
  revalidatePath("/admin");
  redirect("/admin/referidos");
}

export async function deleteReferralLead(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase
    .from("referral_leads")
    .delete()
    .eq("id", String(formData.get("id")));
  revalidatePath("/admin/referidos");
  revalidatePath("/admin");
  redirect("/admin/referidos");
}

export async function updateReferralPartner(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const rawPct = String(formData.get("commission_pct") ?? "10").trim();
  const commissionPct = Number.isFinite(Number(rawPct))
    ? Math.min(50, Math.max(0, Number(rawPct)))
    : 10;
  const active = formData.get("active") === "on";

  await supabase
    .from("referral_partners")
    .update({
      commission_pct: commissionPct,
      active,
    })
    .eq("id", id);

  revalidatePath("/admin/referidos");
  revalidatePath("/admin");
  redirect("/admin/referidos");
}

export async function deleteReferralPartner(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase
    .from("referral_partners")
    .delete()
    .eq("id", String(formData.get("id")));
  revalidatePath("/admin/referidos");
  revalidatePath("/admin");
  redirect("/admin/referidos");
}
