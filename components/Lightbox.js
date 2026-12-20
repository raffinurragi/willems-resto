"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "./LanguageProvider";

export default function Lightbox({ items, index, onClose, onChange }) {
  const { ui } = useLang();
  const isOpen = index !== null && index >= 0;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % items.length);
      if (e.key === "ArrowLeft") onChange((index - 1 + items.length) % items.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, index, items.length, onClose, onChange]);

  const item = isOpen ? items[index] : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          role="dialog"
          aria-modal="true"
          aria-label={ui.lightbox.dialog}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.lightbox.close}
            className="absolute right-5 top-5 z-10 text-ivory transition-colors hover:text-gold"
          >
            <X size={30} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index - 1 + items.length) % items.length);
            }}
            aria-label={ui.lightbox.prev}
            className="absolute left-3 z-10 p-2 text-ivory transition-colors hover:text-gold md:left-8"
          >
            <ChevronLeft size={38} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index + 1) % items.length);
            }}
            aria-label={ui.lightbox.next}
            className="absolute right-3 z-10 p-2 text-ivory transition-colors hover:text-gold md:right-8"
          >
            <ChevronRight size={38} />
          </button>

          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[80vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={item.src}
              alt={item.altText}
              fill
              sizes="90vw"
              className="object-contain"
              priority
            />
          </motion.div>

          <p className="absolute bottom-6 left-0 right-0 text-center text-xs uppercase tracking-[0.25em] text-mute">
            {item.altText} · {index + 1} / {items.length}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
