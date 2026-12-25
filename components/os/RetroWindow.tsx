"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";

type RetroWindowProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
};

export default function RetroWindow({
  open,
  onClose,
  title,
  children,
}: RetroWindowProps) {
  const t = useTranslations("a11y");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div
            className="absolute inset-0 bg-[#141418]/55 backdrop-blur-[2px]"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            tabIndex={-1}
            className="landing-light relative w-full max-w-lg border-2 border-[#18181b] bg-[#ffffff] text-[#111114] shadow-[6px_6px_0_0_#18181b] outline-none"
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 10, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          >
            <div className="font-pixel flex items-center justify-between border-b-2 border-[#18181b] bg-[#ffb000] px-3 py-2 text-[0.6rem] tracking-wider text-[#111114] uppercase">
              <span className="truncate">{title}</span>
              <button
                onClick={onClose}
                aria-label={t("close")}
                className="ml-3 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center border-2 border-[#18181b] bg-[#ffffff] text-[#111114] transition-colors hover:bg-[#ece7db]"
              >
                ×
              </button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto bg-[#ffffff] p-5 text-[#111114]">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
