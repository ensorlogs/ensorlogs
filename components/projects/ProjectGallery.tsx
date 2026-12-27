"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export default function ProjectGallery({
  images,
  projectName,
  locale,
}: {
  images: string[];
  projectName: string;
  locale: "es" | "en";
}) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      else if (e.key === "ArrowRight")
        setActiveIdx((i) => (i === null ? null : (i + 1) % images.length));
      else if (e.key === "ArrowLeft")
        setActiveIdx((i) =>
          i === null ? null : (i - 1 + images.length) % images.length
        );
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIdx, images.length]);

  const prev = () =>
    setActiveIdx((i) =>
      i === null ? null : (i - 1 + images.length) % images.length
    );
  const next = () =>
    setActiveIdx((i) => (i === null ? null : (i + 1) % images.length));

  return (
    <>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {images.map((src, idx) => (
          <button
            key={src}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className="pixel-border group relative block aspect-video w-full cursor-zoom-in overflow-hidden bg-[#f5f3ec] text-left"
          >
            <Image
              src={src}
              alt={`${projectName} — ${locale === "en" ? "screenshot" : "captura"} ${idx + 1}`}
              fill
              unoptimized
              className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="font-pixel pointer-events-none absolute right-2 bottom-2 border border-[#18181b] bg-[#111114]/90 px-2 py-1 text-[0.38rem] text-[#ffb000] opacity-0 transition-opacity duration-150 group-hover:opacity-100">
              {locale === "en" ? "PREVIEW ↗" : "VER CAPTURA"}
            </span>
          </button>
        ))}
      </div>

      {/* Inline Lightbox Preview Popup */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${projectName} preview`}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0b0b0d]/88 p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden border-2 border-[#ffb000] bg-[#111114] shadow-[8px_8px_0_0_#000]"
            >
              {/* Top Bar */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b-2 border-[#2b2b34] bg-[#ffb000] px-4 py-2 text-[#111114]">
                <span className="font-pixel truncate text-[0.48rem]">
                  {projectName} · {String(activeIdx + 1).padStart(2, "0")}/
                  {String(images.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  aria-label={locale === "en" ? "Close preview" : "Cerrar vista previa"}
                  className="font-pixel flex shrink-0 cursor-pointer items-center gap-1.5 border-2 border-[#111114] bg-[#111114] px-2.5 py-1 text-[0.42rem] text-[#ffb000] hover:bg-[#1f2028]"
                >
                  <span>×</span>
                  <span className="hidden sm:inline">
                    {locale === "en" ? "CLOSE [ESC]" : "CERRAR [ESC]"}
                  </span>
                </button>
              </div>

              {/* Full Uncropped Image Stage */}
              <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-[#0b0b0d] p-2 sm:p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images[activeIdx]}
                  alt={`${projectName} — ${activeIdx + 1}`}
                  className="max-h-[70dvh] max-w-full object-contain select-none"
                />

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prev}
                      aria-label={locale === "en" ? "Previous" : "Anterior"}
                      className="font-pixel absolute top-1/2 left-3 -translate-y-1/2 cursor-pointer border-2 border-[#ffb000] bg-[#111114]/90 px-3 py-2.5 text-xs text-[#ffb000] shadow-[3px_3px_0_0_#000] transition-colors hover:bg-[#ffb000] hover:text-[#111114]"
                    >
                      ◀
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label={locale === "en" ? "Next" : "Siguiente"}
                      className="font-pixel absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer border-2 border-[#ffb000] bg-[#111114]/90 px-3 py-2.5 text-xs text-[#ffb000] shadow-[3px_3px_0_0_#000] transition-colors hover:bg-[#ffb000] hover:text-[#111114]"
                    >
                      ▶
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              {images.length > 1 && (
                <div className="flex shrink-0 items-center justify-center gap-2 overflow-x-auto border-t-2 border-[#2b2b34] bg-[#16161c] px-4 py-2.5">
                  {images.map((src, idx) => {
                    const active = idx === activeIdx;
                    return (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`relative h-12 w-20 shrink-0 cursor-pointer overflow-hidden border-2 transition-all ${
                          active
                            ? "border-[#ffb000] opacity-100 shadow-[2px_2px_0_0_#ffb000]"
                            : "border-[#3f3f4d] opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={src}
                          alt=""
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
