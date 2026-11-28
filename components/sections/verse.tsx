"use client";

import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { MoonPhase, Reveal } from "@/components/horology";

export function Verse() {
  return (
    <section className="overflow-hidden bg-navy px-6 py-20 md:py-24">
      <Reveal className="dial-plate relative mx-auto max-w-2xl overflow-hidden px-7 py-10 text-center md:px-12">
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-champagne/10"
          animate={{ x: ["0%", "450%"] }}
          transition={{ duration: 4, repeat: Infinity, repeatDelay: 5 }}
        />
        <MoonPhase className="mx-auto mb-4 h-9 w-16" />
        <p className="font-display text-lg leading-relaxed text-silver/90 italic md:text-xl">
          &ldquo;{wedding.verse.text}&rdquo;
        </p>
        <p className="mt-5 font-mono text-xs text-champagne">
          {wedding.verse.source}
        </p>
      </Reveal>
    </section>
  );
}
