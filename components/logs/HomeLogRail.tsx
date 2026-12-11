import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Log } from "@/lib/types";
import LogTile from "./LogTile";

const SHOWN = 6;

export default function HomeLogRail({ logs }: { logs: Log[] }) {
  const t = useTranslations("logs");
  if (logs.length === 0) return null;

  return (
    <section id="home-logs" className="mx-auto w-full max-w-5xl px-4 py-16">
      <p className="font-term text-phosphor">{t("home_kicker")}</p>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-pixel text-sm text-amber sm:text-base">
          {t("home_title")}
        </h2>
        <Link
          href="/logs"
          className="font-term text-lg text-amber underline decoration-dotted underline-offset-4 hover:text-amber-soft"
        >
          {t("all")} →
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {logs.slice(0, SHOWN).map((log) => (
          <LogTile
            key={log.id}
            log={log}
            videoLabel={t("video")}
            className="log-reveal"
          />
        ))}
      </div>
    </section>
  );
}
