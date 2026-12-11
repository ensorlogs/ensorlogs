/** Extract a YouTube video id from watch / shorts / youtu.be / embed URLs. */
export function youtubeId(url: string | null | undefined): string | null {
  if (!url) return null;
  const m =
    /(?:youtube\.com\/(?:watch\?[^#]*v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,20})/.exec(
      url
    );
  return m?.[1] ?? null;
}

export function isShorts(url: string | null | undefined): boolean {
  return Boolean(url && /\/shorts\//.test(url));
}

/**
 * Thumbnail candidates in quality order.
 * Shorts get a real 9:16 frame via `oar2`; regular videos use maxresdefault.
 * hqdefault always exists — it's the final fallback.
 */
export function youtubeThumbs(id: string, short = false): string[] {
  const base = `https://i.ytimg.com/vi/${id}`;
  return short
    ? [`${base}/oar2.jpg`, `${base}/maxresdefault.jpg`, `${base}/hqdefault.jpg`]
    : [`${base}/maxresdefault.jpg`, `${base}/hqdefault.jpg`];
}

export function youtubeThumb(id: string, short = false): string {
  return youtubeThumbs(id, short)[0];
}

export function youtubeEmbed(id: string): string {
  // privacy-enhanced host — no tracking cookies until the user plays;
  // muted autoplay + loop makes it behave like a Short/TikTok embed
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&rel=0&modestbranding=1&playsinline=1`;
}
