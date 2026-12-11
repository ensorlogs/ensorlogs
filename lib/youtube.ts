/** Extract a YouTube video id from watch / shorts / youtu.be / embed URLs. */
export function youtubeId(url: string | null | undefined): string | null {
  if (!url) return null;
  const m =
    /(?:youtube\.com\/(?:watch\?[^#]*v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,20})/.exec(
      url
    );
  return m?.[1] ?? null;
}

export function youtubeThumb(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function youtubeEmbed(id: string): string {
  // privacy-enhanced host — no tracking cookies until the user plays
  return `https://www.youtube-nocookie.com/embed/${id}`;
}
