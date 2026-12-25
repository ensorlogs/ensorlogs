"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

type Status = "idle" | "sending" | "success" | "error";

const SERVICES = [
  "ia",
  "agentes",
  "web",
  "apps",
  "crm",
  "revision",
  "n8n",
  "domotica",
  "camaras",
  "marketing",
  "formacion",
] as const;

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

// Turnstile injects its token asynchronously — wait briefly for it
async function waitForTurnstileToken(form: HTMLFormElement) {
  if (!TURNSTILE_SITE_KEY) return;
  for (let i = 0; i < 80; i++) {
    const el = form.querySelector<HTMLInputElement>(
      'input[name="cf-turnstile-response"]'
    );
    if (el?.value) return;
    await new Promise((r) => setTimeout(r, 100));
  }
}

export default function ContactForm() {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<Status>("idle");
  const [selectedType, setSelectedType] = useState<string>("web");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const value = (e as CustomEvent<string>).detail;
      if ((SERVICES as readonly string[]).includes(value)) {
        setSelectedType(value);
      }
    };
    window.addEventListener("ensor:select-service", handler);
    return () => window.removeEventListener("ensor:select-service", handler);
  }, []);
  // render timestamp & mini captcha initialized after mount to avoid SSR hydration mismatch
  const [t0, setT0] = useState("");
  const [cap, setCap] = useState({ a: 3, b: 4 });
  useEffect(() => {
    requestAnimationFrame(() => {
      setT0(Date.now().toString());
      setCap({
        a: 2 + Math.floor(Math.random() * 8),
        b: 2 + Math.floor(Math.random() * 8),
      });
    });
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    await waitForTurnstileToken(form);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: new FormData(form),
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) form.reset();
      else {
        // uncheck so ticking the box again retries the send
        const consent = form.elements.namedItem(
          "consent"
        ) as HTMLInputElement | null;
        if (consent) consent.checked = false;
      }
    } catch {
      setStatus("error");
      const consent = form.elements.namedItem(
        "consent"
      ) as HTMLInputElement | null;
      if (consent) consent.checked = false;
    }
  }

  const inputCls =
    "font-term w-full border-2 border-line bg-ink-2 px-3 py-2 text-lg text-fg outline-none focus:border-amber placeholder:text-dim/60";

  if (status === "success") {
    return (
      <p className="font-term phosphor-glow py-6 text-center text-xl text-phosphor">
        {t("success")}
      </p>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className="font-pixel mb-2 text-[0.5rem] tracking-wider text-dim">
          {t("type")}
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {SERVICES.map((key) => (
            <label key={key} className="cursor-pointer">
              <input
                type="radio"
                name="type"
                value={key}
                checked={selectedType === key}
                onChange={() => setSelectedType(key)}
                className="peer sr-only"
              />
              <span className="font-term peer-checked:border-amber peer-checked:bg-panel peer-checked:text-amber block border-2 border-line bg-ink-2 px-3 py-2.5 text-center text-lg text-fg transition-colors hover:border-line-2">
                {t(`types.${key}`)}
              </span>
            </label>
          ))}
        </div>
        <p className="font-term mt-3 text-base text-dim">
          {t("event_cta")}{" "}
          <Link
            href="/eventos"
            className="text-amber underline decoration-dotted underline-offset-4"
          >
            {t("event_link")}
          </Link>
        </p>
      </fieldset>

      <label className="font-term block text-lg text-dim">
        {t("name")} *
        <input name="name" required className={`${inputCls} mt-1`} />
      </label>
      <label className="font-term block text-lg text-dim">
        {t("email")} *
        <input
          name="email"
          type="email"
          required
          className={`${inputCls} mt-1`}
        />
      </label>
      <label className="font-term block text-lg text-dim sm:col-span-2">
        {t("phone")} *
        <input
          name="phone"
          type="tel"
          required
          inputMode="tel"
          placeholder="+34 600 000 000"
          className={`${inputCls} mt-1`}
        />
      </label>
      {/* honeypot — invisible to humans */}
      <input
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <input name="t0" type="hidden" value={t0} />
      <label className="flex cursor-pointer items-start gap-3 sm:col-span-2">
        <input
          name="consent"
          type="checkbox"
          required
          disabled={status === "sending"}
          onChange={(e) => {
            if (e.target.checked && status !== "sending") {
              formRef.current?.requestSubmit();
            }
          }}
          className="mt-1 h-4 w-4 shrink-0 accent-[#ffb000]"
        />
        <span className="font-term text-base leading-snug text-dim">
          {t("consent")}{" "}
          <Link
            href="/legal#privacidad"
            className="text-amber underline decoration-dotted underline-offset-4"
          >
            {t("consent_link")}
          </Link>
        </span>
      </label>
      {TURNSTILE_SITE_KEY ? (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js"
            strategy="lazyOnload"
          />
          <div
            className="cf-turnstile sm:col-span-2"
            data-sitekey={TURNSTILE_SITE_KEY}
            data-theme="dark"
          />
        </>
      ) : (
        <>
          <input name="ca" type="hidden" value={cap.a} />
          <input name="cb" type="hidden" value={cap.b} />
          <label className="font-term block text-lg text-dim sm:col-span-2">
            {t("captcha")} *
            <span className="border-line bg-ink-2 mt-1 flex items-center gap-3 border-2 px-3 py-2">
              <span className="font-pixel whitespace-nowrap text-[0.55rem] text-phosphor">
                {cap.a} + {cap.b} = ?
              </span>
              <input
                name="captcha"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                required
                autoComplete="off"
                placeholder="?"
                className="font-term w-16 border-2 border-line bg-ink px-2 py-1 text-center text-lg text-fg outline-none focus:border-amber"
              />
            </span>
          </label>
        </>
      )}
      <div className="sm:col-span-2">
        {status === "sending" && (
          <p className="font-term text-lg text-dim">{t("sending")}</p>
        )}
        {status === "error" && (
          <p className="font-term mt-3 text-lg text-alert">{t("error")}</p>
        )}
      </div>
      <p className="font-term text-base text-dim sm:col-span-2">
        {t("whatsapp")}:{" "}
        <a
          href="https://wa.me/584146702915"
          target="_blank"
          rel="noopener noreferrer"
          className="text-phosphor underline decoration-dotted underline-offset-4"
        >
          WhatsApp →
        </a>
      </p>
    </form>
  );
}
