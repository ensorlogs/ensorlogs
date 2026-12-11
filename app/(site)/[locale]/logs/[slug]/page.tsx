import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { getAllSlugs, getLogBySlug } from "@/lib/data";
import type { Locale } from "@/lib/types";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import LogContent from "@/components/logs/LogContent";
import { isShorts, youtubeEmbed, youtubeId, youtubeThumb, youtubeThumbs } from "@/lib/youtube";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return ["es", "en"].flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const log = await getLogBySlug(locale as Locale, slug);
  if (!log) return {};
  const ytId = youtubeId(log.videoUrl);
  const image =
    log.thumbnailUrl ??
    (ytId
      ? youtubeThumb(ytId, isShorts(log.videoUrl))
      : "https://ensorlogs.com/og-cover.jpg");
  const esPath = `/logs/${log.slug}`;
  return {
    title: log.title,
    description: log.excerpt ?? undefined,
    alternates: {
      canonical: locale === "en" ? `/en${esPath}` : esPath,
      languages: { es: esPath, en: `/en${esPath}` },
    },
    openGraph: {
      type: ytId ? "video.other" : "article",
      title: log.title,
      description: log.excerpt ?? undefined,
      images: [{ url: image }],
      publishedTime: log.publishedAt ?? undefined,
    },
    twitter: { card: "summary_large_image", title: log.title },
  };
}

export default async function LogDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const log = await getLogBySlug(locale as Locale, slug);
  if (!log) notFound();

  return <LogView log={log} />;
}

function LogView({
  log,
}: {
  log: NonNullable<Awaited<ReturnType<typeof getLogBySlug>>>;
}) {
  const t = useTranslations("logs");
  const ytId = youtubeId(log.videoUrl);

  const date = log.publishedAt
    ? new Date(log.publishedAt).toLocaleDateString("es-ES", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <article className="mx-auto w-full max-w-5xl px-4 pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: log.title,
            description: log.excerpt ?? undefined,
            image: log.thumbnailUrl ?? "https://ensorlogs.com/og-cover.jpg",
            datePublished: log.publishedAt ?? undefined,
            author: { "@id": "https://ensorlogs.com/#ensor" },
            publisher: { "@id": "https://ensorlogs.com/#services" },
            mainEntityOfPage: `https://ensorlogs.com/logs/${log.slug}`,
          }),
        }}
      />
      {ytId && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "VideoObject",
              name: log.title,
              description: log.excerpt ?? log.title,
              thumbnailUrl:
                log.thumbnailUrl ??
                youtubeThumbs(ytId, isShorts(log.videoUrl)),
              uploadDate: log.publishedAt ?? undefined,
              embedUrl: youtubeEmbed(ytId),
              url: `https://ensorlogs.com/logs/${log.slug}`,
              author: { "@id": "https://ensorlogs.com/#ensor" },
            }),
          }}
        />
      )}
      <Breadcrumbs
        items={[{ label: "logs", href: "/logs" }, { label: log.slug }]}
      />

      <header className="pixel-border mt-4 bg-panel p-5">
        <p className="font-pixel text-[0.5rem] text-phosphor">
          LOG_{String(log.logNumber).padStart(3, "0")}
          {log.type === "story" && (
            <span className="ml-2 text-amber">▶ VIDEO</span>
          )}
        </p>
        <h1 className="font-term mt-2 text-3xl leading-tight text-fg">
          {log.title}
        </h1>
        <p className="font-term mt-3 text-base text-dim">
          {date && (
            <>
              {t("published")}: {date} ·{" "}
            </>
          )}
          {t("category")}: <span className="text-amber">#{log.category}</span>
        </p>
      </header>

      {log.videoUrl && (
        <div className="mx-auto mt-6 max-w-sm">
          <div className="pixel-border bg-ink-2">
            {ytId ? (
              <iframe
                src={youtubeEmbed(ytId)}
                title={log.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="aspect-[9/16] w-full"
              />
            ) : (
              <video
                src={log.videoUrl}
                poster={log.thumbnailUrl ?? undefined}
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="aspect-[9/16] w-full object-contain"
              />
            )}
          </div>
          {ytId && (
            <p className="font-term mt-2 text-center text-base text-dim">
              <a
                href={log.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber underline decoration-dotted underline-offset-4 hover:text-amber-soft"
              >
                {t("watch_youtube")}
              </a>
            </p>
          )}
        </div>
      )}

      <LogContent content={log.content} />
    </article>
  );
}
