"use client";

import { useState } from "react";

/** YouTube thumbnail that walks its candidate list when one 404s. */
export default function YtThumb({
  candidates,
  alt,
  className,
}: {
  candidates: string[];
  alt: string;
  className?: string;
}) {
  const [i, setI] = useState(0);
  const src = candidates[i];
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setI(i + 1)}
      className={className}
    />
  );
}
