"use client";

import { Link } from "@/i18n/navigation";
import type { Log } from "@/lib/types";
import { isShorts, youtubeId, youtubeThumbs } from "@/lib/youtube";
import YtThumb from "./YtThumb";

export default function LogTile({
  log,
  videoLabel,
  className = "",
}: {
  log: Log;
  videoLabel: string;
  className?: string;
}) {
  const ytId = youtubeId(log.videoUrl);
  return (
    <Link
      href={`/logs/${log.slug}`}
      className={`pixel-border hover:border-amber group relative block aspect-[9/16] overflow-hidden bg-ink-2 transition-colors ${className}`}
    >
      {ytId ? (
        <>
          <YtThumb
            candidates={
              log.thumbnailUrl
                ? [log.thumbnailUrl]
                : youtubeThumbs(ytId, isShorts(log.videoUrl))
            }
            alt={log.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-pixel absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-amber bg-ink/80 px-3 py-2 text-[0.5rem] text-amber">
            ▶
          </span>
        </>
      ) : log.videoUrl ? (
        <video
          src={log.videoUrl}
          poster={log.thumbnailUrl ?? undefined}
          muted
          playsInline
          loop
          preload="metadata"
          onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
          onMouseLeave={(e) => {
            e.currentTarget.pause();
            e.currentTarget.currentTime = 0;
          }}
          className="h-full w-full object-cover"
        />
      ) : log.thumbnailUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={log.thumbnailUrl}
          alt={log.title}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-center p-4">
          <p className="font-pixel text-[0.5rem] text-phosphor">
            LOG_{String(log.logNumber).padStart(3, "0")}
          </p>
          <p className="font-term mt-3 text-dim">&gt; cat {log.slug}.md</p>
          {log.excerpt && (
            <p className="font-term mt-3 line-clamp-4 text-base leading-relaxed text-fg">
              {log.excerpt}
            </p>
          )}
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b0b0d]/95 via-[#0b0b0d]/70 to-transparent p-3 pt-10">
        <h3 className="font-term text-base leading-tight text-[#f5f3ec] transition-colors group-hover:text-[#ffb000]">
          {log.title}
        </h3>
        <p className="font-term mt-1 flex items-center justify-between text-sm text-[#c7c3ba]">
          <span>#{log.category}</span>
          {log.type === "story" && (
            <span className="border border-[#ffb000] bg-[#0b0b0d]/80 px-1 text-xs text-[#ffb000]">
              ▶ {videoLabel}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
