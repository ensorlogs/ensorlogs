"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const LEGAL_LINKS = [
  { key: "aviso", anchor: "aviso" },
  { key: "privacidad", anchor: "privacidad" },
  { key: "cookies", anchor: "cookies" },
  { key: "accesibilidad", anchor: "accesibilidad" },
] as const;

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();

  // Keep the spatial home room 100% full-viewport with zero scroll
  if (pathname === "/") return null;

  return (
    <footer className="border-t-2 border-[#18181b] bg-[#ece7db] text-[#141418]">
      <p className="font-term px-4 pt-3 pb-1 text-center text-sm text-[#3d3c38]">
        <span className="font-bold text-[#111114]">ENSOR.LOGS</span> —{" "}
        {t("footer.tagline")} · {t("footer.built")} ·{" "}
        {t("footer.rights", { year: new Date().getFullYear() })}
      </p>
      <nav className="font-term px-4 pb-3 text-center text-sm">
        {LEGAL_LINKS.map(({ key, anchor }, i) => (
          <span key={key}>
            {i > 0 && <span className="text-[#8a867c]"> · </span>}
            <Link
              href={`/legal#${anchor}`}
              className="text-[#3d3c38] underline decoration-dotted underline-offset-4 hover:text-[#111114]"
            >
              {t(`legal.${key}.title`)}
            </Link>
          </span>
        ))}
      </nav>
    </footer>
  );
}
