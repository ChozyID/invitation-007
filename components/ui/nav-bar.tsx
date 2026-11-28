"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  ClipboardCheck,
  Gift,
  House,
  Images,
  MessageCircleHeart,
  Music,
  Pause,
  UsersRound,
} from "lucide-react";

/** ID section standar semua template (dipakai sebagai `id` pada elemen section) */
export type NavSection =
  "home" | "couple" | "events" | "gallery" | "gift" | "rsvp" | "greetings";

const ITEMS: Record<NavSection, { label: string; icon: typeof House }> = {
  home: { label: "Beranda", icon: House },
  couple: { label: "Mempelai", icon: UsersRound },
  events: { label: "Acara", icon: CalendarDays },
  gallery: { label: "Galeri", icon: Images },
  gift: { label: "Hadiah", icon: Gift },
  rsvp: { label: "RSVP", icon: ClipboardCheck },
  greetings: { label: "Ucapan", icon: MessageCircleHeart },
};

interface NavBarProps {
  /** Tampil setelah cover dibuka */
  visible: boolean;
  /** Section yang ada di template ini; definisikan sebagai konstanta di luar komponen */
  sections: readonly NavSection[];
  /** Tombol musik (hanya tier 2 & 3) */
  music?: { isPlaying: boolean; onToggle: () => void };
  /** Warna bar mengikuti palet template, mis. "bg-lake-deep/90 text-paper" */
  className?: string;
  /** Warna penanda ikon aktif, mis. "bg-white/20" */
  activeClassName?: string;
  /** Posisi horizontal bar; ubah hanya untuk layout khusus (mis. layar terbelah) */
  placementClassName?: string;
}

const noopSubscribe = () => () => {};

/**
 * Bar navigasi bawah standar semua template Chozy: ikon section + musik.
 * Dirender via portal ke <body> agar `fixed` tidak terkurung parent
 * yang punya transform/filter (bug Safari).
 */
export function NavBar({
  visible,
  sections,
  music,
  className = "bg-black/80 text-white",
  activeClassName = "bg-white/20",
  placementClassName = "inset-x-0",
}: NavBarProps) {
  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [active, setActive] = useState<NavSection>(sections[0]);
  // Selama gulir dari klik berlangsung, deteksi otomatis ditahan
  const isLocked = useRef(false);

  const scrollToSection = (id: NavSection) => {
    isLocked.current = true;
    setTimeout(() => {
      isLocked.current = false;
    }, 1200);
    setActive(id);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Tandai ikon section yang sedang berada di tengah layar
  useEffect(() => {
    if (!visible) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (isLocked.current) return;
        const hit = entries.filter((entry) => entry.isIntersecting).pop();
        if (hit) setActive(hit.target.id as NavSection);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [visible, sections]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Navigasi undangan"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 18,
            delay: 0.3,
          }}
          className={`pointer-events-none fixed z-[90] flex justify-center px-3 ${placementClassName}`}
          style={{ bottom: "calc(env(safe-area-inset-bottom) + 0.75rem)" }}
        >
          <div
            className={`pointer-events-auto flex items-center rounded-full px-1.5 py-1.5 shadow-[0_12px_30px_-10px_rgb(0_0_0/0.45)] backdrop-blur-md sm:px-2 ${className}`}
          >
            {sections.map((id) => {
              const { label, icon: Icon } = ITEMS[id];
              const isActive = active === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollToSection(id)}
                  aria-label={label}
                  aria-current={isActive ? "true" : undefined}
                  title={label}
                  className="relative flex h-9 w-9 items-center justify-center rounded-full sm:h-11 sm:w-11"
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-bar-active"
                      className={`absolute inset-0.5 rounded-full ${activeClassName}`}
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                  <Icon className="relative h-[18px] w-[18px]" />
                </button>
              );
            })}

            {music && (
              <>
                <span
                  aria-hidden="true"
                  className="mx-1 h-6 w-px bg-current opacity-25"
                />
                <button
                  type="button"
                  onClick={music.onToggle}
                  aria-label={music.isPlaying ? "Jeda musik" : "Putar musik"}
                  title={music.isPlaying ? "Jeda musik" : "Putar musik"}
                  className="relative flex h-9 w-9 items-center justify-center rounded-full sm:h-11 sm:w-11"
                >
                  {/* Piringan berputar saat musik diputar */}
                  <motion.span
                    aria-hidden="true"
                    animate={music.isPlaying ? { rotate: 360 } : { rotate: 0 }}
                    transition={
                      music.isPlaying
                        ? { duration: 4, repeat: Infinity, ease: "linear" }
                        : { duration: 0.3 }
                    }
                    className="absolute inset-1 rounded-full border border-dashed border-current opacity-40"
                  />
                  {music.isPlaying ? (
                    <Pause className="relative h-4 w-4" />
                  ) : (
                    <Music className="relative h-4 w-4" />
                  )}
                </button>
              </>
            )}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>,
    document.body,
  );
}
