"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GalleryLightbox } from "@/components/ui/gallery-lightbox";
import { wedding } from "@/data/wedding";
import { fadeUp } from "@/lib/motion";

interface PhotoFrameProps {
  src: string;
  alt: string;
  aspect: "tall" | "square";
  delay: number;
  onOpen: () => void;
}

function PhotoFrame({ src, alt, aspect, delay, onOpen }: PhotoFrameProps) {
  const heightClass = aspect === "tall" ? "h-80" : "h-56";

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label={`Lihat ${alt}`}
      {...fadeUp(delay)}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`border-[0.5px] border-midnight-accent/35 bg-midnight-surface ${heightClass} block w-full relative overflow-hidden cursor-zoom-in`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-linear-to-br from-midnight-accent/5 to-transparent pointer-events-none" />

      <div className="absolute top-2 left-2 w-3 h-3 border-t-[0.5px] border-l-[0.5px] border-midnight-accent/50" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-[0.5px] border-r-[0.5px] border-midnight-accent/50" />
    </motion.button>
  );
}

export default function Gallery() {
  const images = wedding.gallery.slice(0, 5);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const frame = (index: number, aspect: "tall" | "square", delay: number) => (
    <PhotoFrame
      src={images[index].src}
      alt={images[index].alt}
      aspect={aspect}
      delay={delay}
      onOpen={() => setSelectedIndex(index)}
    />
  );

  return (
    <section className="py-28 px-8 max-w-225 mx-auto border-b border-midnight-accent/12 bg-midnight-background">
      <motion.div {...fadeUp(0)} className="text-center mb-16">
        <p className="font-manrope text-[0.65rem] tracking-[0.4em] text-midnight-muted uppercase mb-4">
          {wedding.content.gallery.subtitle}
        </p>
        <h2 className="font-cinzel text-[clamp(1.6rem,4vw,2.4rem)] text-midnight-primary tracking-widest">
          {wedding.content.gallery.title}
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div className="row-span-2">{frame(0, "tall", 0.05)}</div>
        {frame(1, "square", 0.1)}
        {frame(2, "square", 0.15)}

        <div className="md:col-start-2">{frame(3, "square", 0.2)}</div>
        {frame(4, "square", 0.25)}
      </div>

      <GalleryLightbox
        images={images}
        index={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onNavigate={setSelectedIndex}
      />
    </section>
  );
}
