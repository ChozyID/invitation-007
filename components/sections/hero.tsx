"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus } from "lucide-react";
import { wedding } from "@/data/wedding";
import { getGoogleCalendarUrl } from "@/lib/calendar";
import { EscapementGear, Reveal, WatchDialRing } from "@/components/horology";

const { groom, bride } = wedding.couple;
const coupleName = `${groom.nickname} & ${bride.nickname}`;

function getTimeLeft(iso: string) {
  const diff = Math.max(0, new Date(iso).getTime() - Date.now());
  return {
    Hari: Math.floor(diff / 86_400_000),
    Jam: Math.floor((diff / 3_600_000) % 24),
    Menit: Math.floor((diff / 60_000) % 60),
    Detik: Math.floor((diff / 1000) % 60),
  };
}

/** Roda angka mekanis yang menggulir ke angka tujuan */
function DrumDigit({ digit }: { digit: number }) {
  return (
    <span className="relative inline-block h-[1.1em] w-[0.65em] overflow-hidden">
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col"
        animate={{ y: `${-digit * 1.1}em` }}
        transition={{ type: "spring", stiffness: 90, damping: 18 }}
      >
        {Array.from({ length: 10 }, (_, n) => (
          <span key={n} className="block h-[1.1em] leading-[1.1em]">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function Chronograph() {
  const [timeLeft, setTimeLeft] = useState<ReturnType<
    typeof getTimeLeft
  > | null>(null);

  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft(wedding.date.iso));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  const units = timeLeft ?? { Hari: 0, Jam: 0, Menit: 0, Detik: 0 };

  return (
    <div className="mx-auto grid max-w-md grid-cols-4 gap-2.5 sm:gap-4">
      {Object.entries(units).map(([label, value]) => {
        const digits = String(value)
          .padStart(label === "Hari" ? 3 : 2, "0")
          .split("")
          .map(Number);
        return (
          <div key={label} className="dial-plate px-2 py-3 text-center">
            <span className="inline-flex font-mono text-xl text-champagne sm:text-2xl">
              {digits.map((d, i) => (
                <DrumDigit key={i} digit={d} />
              ))}
            </span>
            <span className="mt-1 block font-mono text-[10px] uppercase text-steel">
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-midnight px-5 py-20 text-center"
    >
      <WatchDialRing className="pointer-events-none absolute h-[580px] w-[580px] text-champagne/12 md:h-[780px] md:w-[780px]" />

      <Reveal className="relative z-10 w-full max-w-2xl">
        {/* Potret dalam cincin dial jam berputar */}
        <div className="relative mx-auto flex h-64 w-64 items-center justify-center md:h-72 md:w-72">
          <EscapementGear className="absolute inset-0 h-full w-full text-champagne/40" />
          <div className="h-52 w-52 overflow-hidden rounded-full border border-champagne/50 bg-navy p-1.5 md:h-60 md:w-60">
            <img
              src={wedding.media.cover}
              alt={coupleName}
              className="h-full w-full rounded-full object-cover object-top"
            />
          </div>
        </div>

        <p className="mt-8 font-mono text-xs tracking-[0.26em] text-champagne">
          THE WEDDING OF
        </p>
        <h1 className="mt-3 font-display text-5xl font-normal text-silver md:text-7xl">
          {groom.nickname}
          <span className="mx-3 text-champagne italic">&amp;</span>
          {bride.nickname}
        </h1>
        <p className="mt-4 text-sm text-steel md:text-base">
          {wedding.date.display} · {wedding.location}
        </p>

        <div className="mt-9">
          <Chronograph />
        </div>

        <a
          href={getGoogleCalendarUrl(wedding.events[0], coupleName)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-champagne-outline mt-8"
        >
          <CalendarPlus className="h-4 w-4" />
          Simpan di Kalender
        </a>
      </Reveal>
    </section>
  );
}
