import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { faq } from "@/data/faq";
import type { Locale } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faq" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "faq" });
  const lang = locale as Locale;

  return (
    <section className="mx-auto w-full max-w-3xl px-4 pb-16 pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((item) => ({
              "@type": "Question",
              name: item.q[lang],
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a[lang],
              },
            })),
          }),
        }}
      />
      <Breadcrumbs items={[{ label: "preguntas" }]} />
      <p className="font-term mt-2 text-dim">{t("kicker")}</p>
      <h1 className="font-pixel mt-2 text-sm text-amber sm:text-base">
        {t("title")}
      </h1>
      <p className="font-term mt-2 max-w-2xl text-xl text-dim">
        {t("subtitle")}
      </p>

      <div className="mt-8 space-y-4">
        {faq.map((item, i) => (
          <details
            key={i}
            className="pixel-border group bg-panel/90"
            {...(i === 0 ? { open: true } : {})}
          >
            <summary className="font-term cursor-pointer list-none p-4 text-xl leading-snug text-fg transition-colors hover:text-amber">
              <span className="font-pixel mr-2 text-[0.55rem] text-phosphor">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.q[lang]}
              <span className="float-right text-amber transition-transform group-open:rotate-90">
                ▸
              </span>
            </summary>
            <p className="font-term border-line border-t px-4 pb-4 pt-3 text-lg leading-relaxed text-fg/85">
              {item.a[lang]}
            </p>
          </details>
        ))}
      </div>

      <div className="pixel-border-amber mt-10 bg-ink/80 p-5 text-center">
        <p className="font-term text-xl text-fg">{t("cta_text")}</p>
        <Link
          href="/?z=contact"
          className="font-pixel mt-3 inline-block bg-amber px-4 py-2.5 text-[0.55rem] text-ink transition-opacity hover:opacity-90"
        >
          {t("cta_button")}
        </Link>
      </div>
    </section>
  );
}
