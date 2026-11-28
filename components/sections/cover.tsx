"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Watch } from "lucide-react";
import { wedding } from "@/data/wedding";
import { formatShortDate } from "@/lib/format";
import { useGuestName } from "@/lib/use-guest-name";
import { EscapementGear, WatchDialRing } from "@/components/horology";

const { groom, bride } = wedding.couple;

export function Cover({
  isOpen,
  onOpen,
}: {
  isOpen: boolean;
  onOpen: () => void;
}) {
  const guestName = useGuestName();
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(onOpen, 1000);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="cover"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex h-dvh items-center justify-center overflow-hidden bg-midnight px-5"
        >
          <WatchDialRing className="pointer-events-none absolute h-[520px] w-[520px] text-champagne/20 md:h-[680px] md:w-[680px]" />
          <EscapementGear className="pointer-events-none absolute h-[340px] w-[340px] text-steel/15 md:h-[440px] md:w-[440px]" />

          {/* Penutup jam saku berengsel kiri */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={
              opening
                ? { rotateY: -95, opacity: 0, transition: { duration: 0.9 } }
                : { rotateY: 0, opacity: 1 }
            }
            style={{ transformPerspective: 1200, transformOrigin: "left" }}
            transition={{ type: "spring", stiffness: 70, damping: 14 }}
            className="relative z-10 flex w-[min(88vw,360px)] flex-col items-center rounded-full border-2 border-champagne/50 bg-navy/95 px-7 py-12 text-center shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)]"
          >
            <div className="pointer-events-none absolute inset-3 rounded-full border border-champagne/20" />

            <p className="font-mono text-[10px] tracking-[0.26em] text-champagne">
              {formatShortDate(wedding.date.iso)}
            </p>
            <h1 className="mt-4 font-display text-4xl font-normal text-silver">
              {groom.nickname}
              <span className="mx-2 text-champagne italic">&amp;</span>
              {bride.nickname}
            </h1>

            <div className="my-5 h-px w-24 bg-champagne/25" />

            <p className="text-[11px] text-steel">Kepada Yth.</p>
            <p className="mt-1 max-w-full break-words font-display text-xl text-silver">
              {guestName}
            </p>

            <motion.button
              type="button"
              onClick={handleOpen}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="btn-champagne mt-7 rounded-full px-6"
            >
              <Watch className="h-4 w-4" />
              {opening ? "Membuka..." : "Buka Jam Saku"}
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
