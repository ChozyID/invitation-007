"use client";

import { wedding } from "@/data/wedding";
import { Reveal, WatchDialRing } from "@/components/horology";
import { ChozyCredit } from "@/components/ui/chozy-credit";

export function Closing() {
  const { groom, bride } = wedding.couple;

  return (
    <footer className="relative overflow-hidden border-t border-champagne/15 bg-midnight px-6 pt-24 pb-28 text-center">
      <WatchDialRing className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 text-champagne/10" />

      <Reveal className="relative z-10 mx-auto max-w-xl">
        <p className="font-mono text-xs tracking-[0.26em] text-champagne">
          TERIMA KASIH
        </p>
        <p className="mt-6 text-sm leading-relaxed text-steel md:text-base">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
        </p>
        <p className="mt-8 font-display text-4xl text-silver italic md:text-5xl">
          {groom.nickname} &amp; {bride.nickname}
        </p>
      </Reveal>

      <div className="relative z-10 mt-20 border-t border-champagne/15 pt-8">
        <ChozyCredit className="text-silver/60" />
      </div>
    </footer>
  );
}
