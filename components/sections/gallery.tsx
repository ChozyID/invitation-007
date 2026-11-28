"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { DialHeading } from "@/components/horology";
import { GalleryLightbox } from "@/components/ui/gallery-lightbox";

export function Gallery() {
  const images = wedding.gallery;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="overflow-hidden bg-midnight px-6 py-20 md:py-28"
    >
      <DialHeading
        mark="GALERI"
        title="Potret Waktu"
        subtitle="Lima momen pilihan menjelang hari pernikahan."
      />

      {/* Grid 5 foto dalam bezel safir */}
      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-6 md:gap-5">
        {images.map((image, index) => (
          <motion.button
            key={image.src}
            type="button"
            onClick={() => setSelectedIndex(index)}
            aria-label={`Lihat ${image.alt}`}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              type: "spring",
              stiffness: 90,
              damping: 14,
              delay: index * 0.08,
            }}
            whileHover={{ y: -5, scale: 1.02 }}
            className={`sapphire-bezel group relative cursor-zoom-in overflow-hidden border border-champagne/30 bg-navy p-1.5 shadow-xl ${
              index < 2
                ? "col-span-2 aspect-[4/3] md:col-span-3"
                : index === 4
                  ? "col-span-2 aspect-[16/10] md:col-span-2 md:aspect-[4/5]"
                  : "aspect-[4/5] md:col-span-2"
            }`}
          >
            <div className="sapphire-bezel relative h-full w-full overflow-hidden">
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute right-2.5 bottom-2.5 bg-midnight/80 px-2 py-0.5 font-mono text-[10px] text-champagne">
                0{index + 1}
              </span>
            </div>
          </motion.button>
        ))}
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
