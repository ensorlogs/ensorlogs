import { NextResponse } from "next/server";
import { z } from "zod";
import { isBrevoConfigured, sendAgreementSignedEmail } from "@/lib/brevo";
import { buildSignedAgreementPdf } from "@/lib/agreement-pdf";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  proposal: z.string().trim().min(1).max(160),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(5).max(40),
  company: z.string().trim().max(160).optional(),
  signature: z.string().max(400_000).optional(), // data:image/png;base64,...
  acceptedAt: z.string().max(60).optional(),
  website: z.string().optional(), // honeypot
});

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!rateLimit(`eis-sign:${ip}`, 5, 60_000)) {
    return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  const p = parsed.data;

  if (p.website) return NextResponse.json({ ok: true }); // honeypot

  const signaturePngBase64 = p.signature?.startsWith("data:image/png;base64,")
    ? p.signature.slice("data:image/png;base64,".length)
    : undefined;

  // Stamp the signature onto the agreement PDF template
  const origin = new URL(request.url).origin;
  let signedPdfBase64: string | undefined;
  try {
    const tplRes = await fetch(
      `${origin}/propuestas/eis/acuerdo-trabajo.pdf`
    );
    if (!tplRes.ok) throw new Error(`template ${tplRes.status}`);
    const tplBytes = new Uint8Array(await tplRes.arrayBuffer());
    const signDate = new Date();
    const signDateLabel = signDate.toLocaleDateString("es-DO", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const signed = await buildSignedAgreementPdf(tplBytes, {
      name: p.name,
      email: p.email,
      phone: p.phone,
      signaturePngBase64,
      signDateLabel,
    });
    signedPdfBase64 = Buffer.from(signed).toString("base64");
  } catch (err) {
    console.error("[eis-sign] pdf stamp failed:", err);
  }

  if (isBrevoConfigured()) {
    try {
      await sendAgreementSignedEmail({
        clientName: p.name,
        clientEmail: p.email,
        clientPhone: p.phone,
        proposal: p.proposal,
        signedPdfBase64,
      });
    } catch (err) {
      console.error("[eis-sign] send failed:", err);
      // still return the PDF so the client can download it
    }
  } else {
    console.info("[eis-sign] Brevo not configured — simulated:", {
      name: p.name,
      email: p.email,
      proposal: p.proposal,
    });
  }

  return NextResponse.json({ ok: true, pdf: signedPdfBase64 });
}
