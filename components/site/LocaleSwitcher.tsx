"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export default function LocaleSwitcher({
  compact = false,
}: {
  compact?: boolean;
}) {
  const t = useTranslations("a11y");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (target: "es" | "en") => {
    if (target === locale) return;
    router.replace(pathname, { locale: target });
  };

  if (compact) {
    const next = locale === "es" ? "en" : "es";
    return (
      <button
        type="button"
        onClick={() => switchTo(next)}
        aria-label={t("switch_locale")}
        title={locale === "es" ? "Switch to English" : "Cambiar a Español"}
        className="pixel-border font-pixel flex cursor-pointer items-center bg-ink/85 px-2.5 py-2.5 text-[0.55rem] text-fg backdrop-blur-sm transition-colors hover:border-amber hover:text-amber"
      >
        <span className="hidden items-center gap-1 sm:inline-flex">
          <span className={locale === "es" ? "text-amber" : "text-dim"}>ES</span>
          <span className="text-line-2">/</span>
          <span className={locale === "en" ? "text-amber" : "text-dim"}>EN</span>
        </span>
        <span className="sm:hidden text-amber">{next.toUpperCase()}</span>
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={t("switch_locale")}
      className="inline-flex border-2 border-line-2 bg-panel"
    >
      {(["es", "en"] as const).map((lang) => {
        const active = locale === lang;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => switchTo(lang)}
            aria-pressed={active}
            className={`font-pixel cursor-pointer px-2 py-1.5 text-[0.52rem] transition-colors ${
              active
                ? "bg-amber text-ink"
                : "text-fg hover:text-amber"
            }`}
          >
            {lang.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
