"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/types";
import { slugifyReferralCode } from "@/lib/referral-utils";

const WA_NUMBER = "584146702915";
const SITE_ORIGIN = "https://ensorlogs.com";
const STORAGE_KEY = "ensor:ref-partner";

type SavedPartner = {
  code: string;
  name: string;
};

export default function ReferralHub({ locale }: { locale: Locale }) {
  const isEn = locale === "en";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredCode, setPreferredCode] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [partner, setPartner] = useState<SavedPartner | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Collapsible direct-intro form (keeps default screen super clean)
  const [showIntro, setShowIntro] = useState(false);
  const [introClientName, setIntroClientName] = useState("");
  const [introClientContact, setIntroClientContact] = useState("");
  const [introNotes, setIntroNotes] = useState("");
  const [introBusy, setIntroBusy] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedPartner;
        if (parsed?.code && parsed?.name) {
          setPartner(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const previewSlug = slugifyReferralCode(preferredCode || name || "tu-nombre");
  const personalPath = partner ? `/r/${partner.code}` : "";
  const personalUrl = partner
    ? `${SITE_ORIGIN}${isEn ? "/en" : ""}/r/${partner.code}`
    : "";

  const shareText = partner
    ? isEn
      ? `Hey! If you need a website, online store or custom web app, I recommend Ensor. Since I'm referring you, you get a discount on the technical call for analysis & quote. Check out his work here: ${personalUrl}`
      : `¡Hola! Si necesitas una página web, tienda o app a medida, te recomiendo a Ensor. Por ir referido por mí tienes un descuento en la llamada técnica de análisis y presupuesto. Mira cómo trabaja aquí: ${personalUrl}`
    : "";

  const copyText = (text: string, key: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 2000);
  };

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2 || phone.trim().length < 6) {
      setError(
        isEn
          ? "Please enter your name and WhatsApp."
          : "Escribe tu nombre y tu WhatsApp."
      );
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/referrals/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          preferredCode: preferredCode.trim(),
          website: honeypot,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        code?: string;
        name?: string;
      };
      if (!res.ok || !data.ok || !data.code || !data.name) {
        setError(
          isEn
            ? "Could not create your link. Try again."
            : "No se pudo crear tu enlace. Intenta de nuevo."
        );
        return;
      }
      const saved = { code: data.code, name: data.name };
      setPartner(saved);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      } catch {
        // ignore
      }
    } catch {
      setError(
        isEn ? "Connection error. Try again." : "Error de conexión. Intenta de nuevo."
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleDirectIntro(e: React.FormEvent) {
    e.preventDefault();
    if (!introClientName.trim() || introClientContact.trim().length < 4) return;
    setIntroBusy(true);
    try {
      const res = await fetch("/api/referrals/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          partnerCode: partner?.code || "",
          partnerName: partner?.name || name.trim() || "Amigo",
          partnerPhone: phone.trim(),
          clientName: introClientName.trim(),
          clientContact: introClientContact.trim(),
          service: "web",
          notes: introNotes.trim(),
          source: "direct_intro",
          website: honeypot,
        }),
      });
      if (res.ok) setIntroDone(true);
    } finally {
      setIntroBusy(false);
    }
  }

  const inputCls =
    "font-term mt-1 w-full border-2 border-[#18181b] bg-[#f7f4ec] px-3 py-2.5 text-lg text-[#111114] outline-none focus:border-[#b45309] placeholder:text-[#7c7970]";

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Minimal Header Card */}
      <div className="pixel-border-amber bg-[#ffffff] p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden border-2 border-[#18181b] shadow-[3px_3px_0_0_#18181b]">
            <Image
              src="/ensor-avatar.webp"
              alt="Ensor"
              fill
              unoptimized
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-term text-base text-[#15803d]">
              {isEn ? "web & apps · referral link" : "desarrollo web & apps · enlace de referido"}
            </p>
            <h1 className="font-pixel mt-1 text-xs leading-relaxed text-[#111114] sm:text-base">
              {isEn ? "SHARE MY WEB & APP LINK" : "COMPARTE MI ENLACE DE REFERIDO"}
            </h1>
          </div>
        </div>

        <p className="font-term mt-4 text-xl leading-snug text-[#3d3c38]">
          {isEn
            ? "Create your personal link in seconds and send it to anyone who needs a website or custom app. They get a discount on the technical analysis & quote call."
            : "Crea tu enlace personal en segundos y compártelo con quien necesite una web o app a medida. Tu contacto recibe un descuento en la llamada técnica de análisis y presupuesto."}
        </p>

        <div className="mt-6 border-t-2 border-[#e5e0d4] pt-6">
          {partner ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-pixel text-[0.5rem] text-[#15803d]">
                  {isEn
                    ? `✓ LINK READY FOR ${partner.name.toUpperCase()}`
                    : `✓ ENLACE LISTO PARA ${partner.name.toUpperCase()}`}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPartner(null);
                    try {
                      localStorage.removeItem(STORAGE_KEY);
                    } catch {
                      // ignore
                    }
                  }}
                  className="font-term cursor-pointer text-base text-[#5c5952] underline decoration-dotted hover:text-[#111114]"
                >
                  {isEn ? "Change name" : "Cambiar nombre"}
                </button>
              </div>

              {/* Personal Link Box */}
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  readOnly
                  value={personalUrl}
                  className="font-term flex-1 border-2 border-[#18181b] bg-[#f7f4ec] px-3 py-2.5 text-lg text-[#111114]"
                />
                <button
                  type="button"
                  onClick={() => copyText(personalUrl, "url")}
                  className="font-pixel cursor-pointer border-2 border-[#18181b] bg-[#ffb000] px-4 py-2.5 text-[0.46rem] text-[#111114] shadow-[3px_3px_0_0_#18181b]"
                >
                  {copiedKey === "url"
                    ? isEn
                      ? "✓ COPIED"
                      : "✓ COPIADO"
                    : isEn
                      ? "COPY"
                      : "COPIAR"}
                </button>
                <Link
                  href={personalPath}
                  className="font-pixel flex items-center justify-center border-2 border-[#18181b] bg-[#ffffff] px-4 py-2.5 text-[0.46rem] text-[#111114] hover:bg-[#ece7db]"
                >
                  {isEn ? "OPEN ↗" : "VER ↗"}
                </Link>
              </div>

              {/* Ready WhatsApp Message */}
              <div className="border-2 border-[#18181b] bg-[#f7f4ec] p-4">
                <p className="font-term text-lg leading-snug text-[#141418]">
                  {shareText}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-pixel border-2 border-[#18181b] bg-[#16a34a] px-4 py-2.5 text-[0.46rem] text-white shadow-[3px_3px_0_0_#18181b]"
                  >
                    {isEn ? "SHARE ON WHATSAPP →" : "COMPARTIR POR WHATSAPP →"}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(shareText, "msg")}
                    className="font-pixel cursor-pointer border-2 border-[#18181b] bg-[#ffffff] px-4 py-2.5 text-[0.46rem] text-[#111114]"
                  >
                    {copiedKey === "msg"
                      ? isEn
                        ? "✓ COPIED"
                        : "✓ COPIADO"
                      : isEn
                        ? "COPY TEXT"
                        : "COPIAR MENSAJE"}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="font-term block text-base font-bold text-[#111114]">
                  {isEn ? "Your name *" : "Tu nombre *"}
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isEn ? "e.g. Carlos" : "Ej. Carlos"}
                    className={inputCls}
                  />
                </label>
                <label className="font-term block text-base font-bold text-[#111114]">
                  {isEn ? "Your WhatsApp *" : "Tu WhatsApp *"}
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+58 414 0000000"
                    className={inputCls}
                  />
                </label>
              </div>

              <label className="font-term block text-base font-bold text-[#111114]">
                {isEn ? "Custom alias (optional)" : "Alias del enlace (opcional)"}
                <input
                  type="text"
                  value={preferredCode}
                  onChange={(e) => setPreferredCode(e.target.value)}
                  placeholder="carlos"
                  className={inputCls}
                />
                <span className="font-term mt-1 block text-sm font-normal text-[#15803d]">
                  ensorlogs.com{isEn ? "/en" : ""}/r/{previewSlug}
                </span>
              </label>

              {error && (
                <p className="font-term border-2 border-[#dc2626] bg-[#fee2e2] px-3 py-2 text-base text-[#991b1b]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="font-pixel w-full cursor-pointer border-2 border-[#18181b] bg-[#ffb000] px-5 py-3.5 text-[0.52rem] text-[#111114] shadow-[4px_4px_0_0_#18181b] transition-transform hover:-translate-y-0.5 disabled:opacity-50 sm:w-auto"
              >
                {busy
                  ? isEn
                    ? "CREATING…"
                    : "CREANDO…"
                  : isEn
                    ? "CREATE MY LINK →"
                    : "CREAR MI ENLACE →"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Subtle optional direct-intro toggle */}
      <div className="text-center">
        <button
          type="button"
          onClick={() => setShowIntro((v) => !v)}
          className="font-term cursor-pointer text-lg text-[#3d3c38] underline decoration-dotted underline-offset-4 hover:text-[#111114]"
        >
          {showIntro
            ? isEn
              ? "Hide contact form ▴"
              : "Ocultar formulario ▴"
            : isEn
              ? "Prefer to send me a contact directly? ▾"
              : "¿Prefieres pasarme el contacto directo? ▾"}
        </button>
      </div>

      {showIntro && (
        <div className="pixel-border bg-[#ffffff] p-5">
          {introDone ? (
            <div className="space-y-3 text-center">
              <p className="font-pixel text-[0.52rem] text-[#15803d]">
                {isEn ? "✓ SENT!" : "✓ ¡ENVIADO!"}
              </p>
              <p className="font-term text-lg text-[#141418]">
                {isEn
                  ? `Got ${introClientName}'s info. I'll reach out mentioning your referral.`
                  : `Recibido el contacto de ${introClientName}. Le escribo de tu parte.`}
              </p>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                  isEn
                    ? `Hi Ensor, I just shared a referral contact: ${introClientName}.`
                    : `Hola Ensor, te acabo de pasar el contacto referido: ${introClientName}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-pixel inline-block border-2 border-[#18181b] bg-[#16a34a] px-4 py-2.5 text-[0.44rem] text-white"
              >
                {isEn ? "NOTIFY ME ON WHATSAPP →" : "AVISARME POR WHATSAPP →"}
              </a>
            </div>
          ) : (
            <form onSubmit={handleDirectIntro} className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={introClientName}
                  onChange={(e) => setIntroClientName(e.target.value)}
                  placeholder={isEn ? "Contact's name *" : "Nombre del contacto *"}
                  className={inputCls}
                />
                <input
                  type="text"
                  required
                  value={introClientContact}
                  onChange={(e) => setIntroClientContact(e.target.value)}
                  placeholder={isEn ? "WhatsApp or email *" : "WhatsApp o correo *"}
                  className={inputCls}
                />
              </div>
              <input
                type="text"
                value={introNotes}
                onChange={(e) => setIntroNotes(e.target.value)}
                placeholder={isEn ? "Brief note (optional)" : "Qué necesita (opcional)"}
                className={inputCls}
              />
              <button
                type="submit"
                disabled={introBusy}
                className="font-pixel cursor-pointer border-2 border-[#18181b] bg-[#16a34a] px-4 py-2.5 text-[0.46rem] text-white shadow-[3px_3px_0_0_#18181b]"
              >
                {introBusy
                  ? isEn
                    ? "SENDING…"
                    : "ENVIANDO…"
                  : isEn
                    ? "SEND CONTACT →"
                    : "ENVIAR CONTACTO →"}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
