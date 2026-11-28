"use client";

import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";
import { wedding } from "@/data/wedding";
import { DialHeading, Reveal } from "@/components/horology";

export function Events() {
  return (
    <section
      id="events"
      className="overflow-hidden bg-navy px-6 py-20 md:py-28"
    >
      <DialHeading
        mark="CHRONOGRAPH"
        title="Waktu & Lokasi"
        subtitle="Kehadiran Anda akan menyempurnakan kebahagiaan malam dan hari kami."
      />

      <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
        {wedding.events.map((event, index) => (
          <Reveal key={event.id} from={index % 2 ? "right" : "left"}>
            <motion.article
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 200, damping: 16 }}
              className="dial-plate flex h-full flex-col justify-between p-7 md:p-9"
            >
              <div>
                <div className="flex items-center justify-between border-b border-champagne/20 pb-3">
                  <span className="font-mono text-xs text-champagne">
                    0{index + 1} / JADWAL
                  </span>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 12,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="inline-block"
                  >
                    <Clock className="h-4 w-4 text-champagne" />
                  </motion.span>
                </div>

                <h3 className="mt-4 font-display text-3xl text-silver">
                  {event.title}
                </h3>
                <p className="mt-1 text-sm text-champagne/90">{event.date}</p>
                <div className="mt-5 space-y-3 border-t border-champagne/15 pt-5 text-sm text-silver/85">
                  <p className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-champagne" />
                    <span>{event.time}</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                    <span>
                      <span className="block font-medium text-silver">
                        {event.venue}
                      </span>
                      <span className="text-steel">{event.address}</span>
                    </span>
                  </p>
                </div>
              </div>
              <a
                href={event.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-champagne-outline mt-7 w-full"
              >
                Buka Google Maps
              </a>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
