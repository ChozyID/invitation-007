"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface GalleryImage {
  src: string;
  alt: string;
}

interface GalleryLightboxProps {
  images: readonly GalleryImage[];
  /** Index of the open image, or `null` when the lightbox is closed. */
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const SWIPE_THRESHOLD = 60;
const noopSubscribe = () => () => {};

/**
 * Fullscreen gallery lightbox: prev/next, keyboard (Esc, ←, →), swipe, counter.
 */
export function GalleryLightbox({
  images,
  index,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  // Portal ke <body> agar `fixed` tidak terkurung parent yang punya transform/blur
  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const isOpen = index !== null;
  const total = images.length;

  const showPrevious = useCallback(() => {
    if (index === null) return;
    onNavigate(index === 0 ? total - 1 : index - 1);
  }, [index, total, onNavigate]);

  const showNext = useCallback(() => {
    if (index === null) return;
    onNavigate(index === total - 1 ? 0 : index + 1);
  }, [index, total, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, showPrevious, showNext]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > SWIPE_THRESHOLD) showPrevious();
    else if (info.offset.x < -SWIPE_THRESHOLD) showNext();
  };

  const image = index !== null ? images[index] : null;

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Galeri foto"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="absolute right-4 top-4 z-50 rounded-full bg-black/50 p-2 text-white/70 transition-colors hover:bg-black/80 hover:text-white md:right-6 md:top-6"
          >
            <X className="h-6 w-6" />
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                aria-label="Foto sebelumnya"
                className="absolute left-2 z-50 rounded-full bg-black/50 p-2 text-white/70 transition-all hover:scale-110 hover:bg-black/80 hover:text-white md:left-8 md:p-3"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrevious();
                }}
              >
                <ChevronLeft className="h-6 w-6 md:h-8 md:w-8" />
              </button>

              <button
                type="button"
                aria-label="Foto berikutnya"
                className="absolute right-2 z-50 rounded-full bg-black/50 p-2 text-white/70 transition-all hover:scale-110 hover:bg-black/80 hover:text-white md:right-8 md:p-3"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
              >
                <ChevronRight className="h-6 w-6 md:h-8 md:w-8" />
              </button>
            </>
          )}

          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            drag={total > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={handleDragEnd}
            className="relative flex h-[80dvh] w-full max-w-5xl touch-pan-y items-center justify-center px-12 md:px-24"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={image.src}
              alt={image.alt}
              draggable={false}
              className="max-h-full max-w-full select-none rounded-sm object-contain drop-shadow-2xl"
            />
          </motion.div>

          <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-sm font-medium tracking-widest text-white/70">
            {index! + 1} / {total}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
