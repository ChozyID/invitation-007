"use client";

import { motion } from "framer-motion";

export function Reveal({
  children,
  className = "",
  delay = 0,
  from = "bottom",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  from?: "bottom" | "left" | "right";
}) {
  const offset =
    from === "left"
      ? { x: -45, y: 0 }
      : from === "right"
        ? { x: 45, y: 0 }
        : { x: 0, y: 24 };
  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Cincin dial horologi SVG dengan 12 penanda jam & jarum detik */
export function WatchDialRing({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 240 240"
      aria-hidden="true"
      className={className}
      animate={{ rotate: 360 }}
      transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
    >
      <circle
        cx="120"
        cy="120"
        r="112"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeDasharray="2 7"
      />
      <circle
        cx="120"
        cy="120"
        r="96"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.55"
      />
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 120 + Math.cos(angle) * 101;
        const y1 = 120 + Math.sin(angle) * 101;
        const x2 = 120 + Math.cos(angle) * 110;
        const y2 = 120 + Math.sin(angle) * 110;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="1.2"
          />
        );
      })}
    </motion.svg>
  );
}

/** Roda gigi mekanis yang berputar berlawanan arah */
export function EscapementGear({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className={className}
      animate={{ rotate: -360 }}
      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
    >
      <circle
        cx="60"
        cy="60"
        r="44"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="6 6"
      />
      <circle
        cx="60"
        cy="60"
        r="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      {[0, 60, 120].map((deg) => (
        <line
          key={deg}
          x1="60"
          y1="16"
          x2="60"
          y2="104"
          stroke="currentColor"
          strokeWidth="0.7"
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
    </motion.svg>
  );
}

/** Indikator fase bulan SVG yang bersinar lembut */
export function MoonPhase({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 64 36"
      aria-hidden="true"
      className={`text-champagne ${className}`}
      animate={{ opacity: [0.65, 1, 0.65] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M18 30 A14 14 0 1 1 46 30 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="32" cy="18" r="6" fill="currentColor" fillOpacity="0.85" />
      <circle cx="35" cy="16" r="5.5" className="fill-navy" />
    </motion.svg>
  );
}

export function DialHeading({
  mark,
  title,
  subtitle,
}: {
  mark: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="flex flex-col items-center text-center">
      <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.26em] text-champagne">
        <span className="h-1.5 w-1.5 rotate-45 bg-champagne" />
        <span>{mark}</span>
        <span className="h-1.5 w-1.5 rotate-45 bg-champagne" />
      </div>
      <h2 className="mt-4 font-display text-3xl font-normal text-silver md:text-5xl">
        {title}
      </h2>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="mt-4 block h-px w-24 origin-center bg-champagne/60"
      />
      {subtitle && (
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-steel md:text-base">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
