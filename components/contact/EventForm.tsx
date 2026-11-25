"use client";

import { useState } from "react";
import Script from "next/script";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

type Status = "idle" | "sending" | "success" | "error";

const EV_TYPES = [
  "conferencia",
  "universidad",
  "empresa",
  "meetup",
  "podcast",
] as const;
const EV_FORMATS = ["charla", "taller", "panel", "demo"] as const;
const EV_MODES = ["presencial", "online", "hibrido"] as const;

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const inputCls =
  "font-term w-full border-2 border-line bg-ink-2 px-3 py-2 text-lg text-fg outline-none focus:border-amber placeholder:text-dim/60";

function ChipGroup({
  name,
  options,
  t,
}: {
  name: string;
  options: readonly string[];
  t: (k: string) => string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((key, i) => (
        <label key={key} className="cursor-pointer">
          <input
            type="radio"
            name={name}
            value={key}
            defaultChecked={i === 0}
            className="peer sr-only"
          />
          <span className="font-term peer-checked:border-amber peer-checked:bg-panel peer-checked:text-amber block border-2 border-line bg-ink-2 px-3 py-2 text-lg text-fg transition-colors hover:border-line-2">
            {t(key)}
          </span>
        </label>
      ))}
    </div>
  );
}

export default function EventForm() {
  const t = useTranslations("eventos");
  const [step, setStep] = useState(0);
  const [evName, setEvName] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [t0] = useState(() => Date.now().toString());
  const [cap] = useState(() => ({
    a: 2 + Math.floor(Math.random() * 8),
    b: 2 + Math.floor(Math.random() * 8),
  }));

  const steps = [t("step1"), t("step2"), t("step3")];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: new FormData(form),
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="font-term phosphor-glow py-6 text-center text-xl text-phosphor">
        {t("success")}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      {/* step indicator */}
      <div className="mb-6 flex items-center gap-0">
        {steps.map((label, i) => (
          <div key={label} className="flex flex-1 items-center gap-2">
            <button
              type="button"
              onClick={() => i < step && setStep(i)}
              className={`font-pixel flex h-7 w-7 shrink-0 items-center justify-center border-2 text-[0.55rem] ${
                i === step
                  ? "border-amber bg-amber text-ink"
                  : i < step
                    ? "border-phosphor text-phosphor"
                    : "border-line text-dim"
              }`}
            >
              {i < step ? "✓" : i + 1}
            </button>
            <span
              className={`font-term hidden text-base sm:block ${i === step ? "text-amber" : "text-dim"}`}
            >
              {label}
            </span>
            {i < steps.length - 1 && (
              <span
                className={`h-0.5 flex-1 ${i < step ? "bg-phosphor/50" : "bg-line"}`}
              />
            )}
          </div>
        ))}
      </div>
      <input type="hidden" name="type" value="evento" />

      {/* ── paso 1: el evento ── */}
      <div className={step === 0 ? "space-y-4" : "hidden"}>
        <fieldset>
          <legend className="font-pixel mb-2 text-[0.5rem] tracking-wider text-dim">
            {t("ev_type")}
          </legend>
          <ChipGroup
            name="ev_type"
            options={EV_TYPES}
            t={(k) => t(`ev_types.${k}`)}
          />
        </fieldset>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="font-term block text-lg text-dim">
            {t("ev_name")} *
            <input
              name="ev_name"
              required
              value={evName}
              onChange={(e) => setEvName(e.target.value)}
              placeholder={t("ev_name_hint")}
              className={`${inputCls} mt-1`}
            />
          </label>
          <label className="font-term block text-lg text-dim">
            {t("ev_org")}
            <input name="ev_org" className={`${inputCls} mt-1`} />
          </label>
        </div>
        <label className="font-term block text-lg text-dim">
          {t("ev_link")}
          <input
            name="ev_link"
            type="url"
            placeholder="https://…"
            className={`${inputCls} mt-1`}
          />
        </label>
      </div>

      {/* ── paso 2: la sesión ── */}
      <div className={step === 1 ? "space-y-4" : "hidden"}>
        <fieldset>
          <legend className="font-pixel mb-2 text-[0.5rem] tracking-wider text-dim">
            {t("ev_format")}
          </legend>
          <ChipGroup
            name="ev_format"
            options={EV_FORMATS}
            t={(k) => t(`ev_formats.${k}`)}
          />
        </fieldset>
        <fieldset>
          <legend className="font-pixel mb-2 text-[0.5rem] tracking-wider text-dim">
            {t("ev_mode")}
          </legend>
          <ChipGroup
            name="ev_mode"
            options={EV_MODES}
            t={(k) => t(`ev_modes.${k}`)}
          />
        </fieldset>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="font-term block text-lg text-dim">
            {t("ev_city")}
            <input
              name="ev_city"
              placeholder="Caracas / remoto"
              className={`${inputCls} mt-1`}
            />
          </label>
          <label className="font-term block text-lg text-dim">
            {t("ev_date")}
            <input
              name="ev_date"
              placeholder="marzo 2027"
              className={`${inputCls} mt-1`}
            />
          </label>
          <label className="font-term block text-lg text-dim">
            {t("ev_size")}
            <input
              name="ev_size"
              placeholder="~50 personas"
              className={`${inputCls} mt-1`}
            />
          </label>
        </div>
      </div>

      {/* ── paso 3: contacto ── */}
      <div className={step === 2 ? "space-y-4" : "hidden"}>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="font-term block text-lg text-dim">
            {t("name")} *
            <input
              name="name"
              required={step === 2}
              className={`${inputCls} mt-1`}
            />
          </label>
          <label className="font-term block text-lg text-dim">
            {t("email")} *
            <input
              name="email"
              type="email"
              required={step === 2}
              className={`${inputCls} mt-1`}
            />
          </label>
        </div>
        <label className="font-term block text-lg text-dim">
          {t("phone")} *
          <input
            name="phone"
            type="tel"
            required={step === 2}
            inputMode="tel"
            placeholder="+34 600 000 000"
            className={`${inputCls} mt-1`}
          />
        </label>
        <label className="font-term block text-lg text-dim">
          {t("notes")}
          <textarea
            name="message"
            rows={3}
            required={step === 2}
            placeholder={t("notes_hint")}
            className={`${inputCls} mt-1 resize-y`}
          />
        </label>
        {/* honeypot + time-trap + math captcha */}
        <input
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />
        <input name="t0" type="hidden" value={t0} />
        <label className="flex cursor-pointer items-start gap-3">
          <input
            name="consent"
            type="checkbox"
            required={step === 2}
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
              className="cf-turnstile"
              data-sitekey={TURNSTILE_SITE_KEY}
              data-theme="dark"
            />
          </>
        ) : (
          <>
            <input name="ca" type="hidden" value={cap.a} />
            <input name="cb" type="hidden" value={cap.b} />
            <label className="font-term block text-lg text-dim">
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
      </div>

      {/* ── navegación ── */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <span className="font-term text-base text-dim">
          {t("step_of", { n: step + 1 })}
        </span>
        <div className="flex gap-2">
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="font-pixel pixel-border bg-ink-2 px-4 py-3 text-[0.55rem] text-dim transition-colors hover:text-fg"
            >
              ← {t("back")}
            </button>
          )}
          {step < 2 ? (
            <button
              type="button"
              disabled={step === 0 && !evName.trim()}
              onClick={() => setStep(step + 1)}
              className="font-pixel pixel-border-amber bg-amber px-4 py-3 text-[0.55rem] text-ink transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {t("next")} →
            </button>
          ) : (
            <button
              type="submit"
              disabled={status === "sending"}
              className="font-pixel pixel-border-amber bg-amber px-4 py-3 text-[0.55rem] text-ink transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {status === "sending" ? t("sending") : t("send")}
            </button>
          )}
        </div>
      </div>
      {status === "error" && (
        <p className="font-term mt-3 text-lg text-alert">{t("error")}</p>
      )}
    </form>
  );
}
