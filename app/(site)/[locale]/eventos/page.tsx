import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import EventForm from "@/components/contact/EventForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "eventos" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function EventosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "eventos" });

  return (
    <section className="mx-auto w-full max-w-3xl px-4 pb-16 pt-20">
      <Breadcrumbs items={[{ label: "eventos" }]} />
      <p className="font-term mt-2 text-dim">{t("kicker")}</p>
      <h1 className="font-pixel mt-2 text-sm text-amber sm:text-base">
        {t("title")}
      </h1>
      <p className="font-term mt-2 max-w-2xl text-xl text-dim">
        {t("subtitle")}
      </p>

      <ul className="font-term mt-6 space-y-2 text-lg text-fg/85">
        {(["offer1", "offer2", "offer3"] as const).map((k) => (
          <li key={k} className="flex gap-2">
            <span className="text-phosphor">▪</span>
            {t(k)}
          </li>
        ))}
      </ul>

      <p className="font-term mt-6 text-base text-dim">
        <span className="font-pixel text-[0.5rem] tracking-wider text-phosphor">
          {t("spoken_label")}
        </span>
        <br />
        {t("spoken_list")}
      </p>

      <div className="pixel-border mt-8 bg-panel/90 p-5">
        <EventForm />
      </div>
    </section>
  );
}
