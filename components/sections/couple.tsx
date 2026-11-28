"use client";

import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { DialHeading, Reveal, WatchDialRing } from "@/components/horology";

function SubDialProfile({
  person,
  role,
  from,
}: {
  person: (typeof wedding.couple)["groom"];
  role: string;
  from: "left" | "right";
}) {
  return (
    <Reveal from={from} className="dial-plate p-7 text-center md:p-9">
      <div className="relative mx-auto flex h-56 w-56 items-center justify-center">
        <WatchDialRing className="absolute inset-0 h-full w-full text-champagne/35" />
        <motion.div
          whileHover={{ scale: 1.04 }}
          className="h-44 w-44 overflow-hidden rounded-full border border-champagne/50 p-1"
        >
          <img
            src={person.photo}
            alt={person.fullName}
            className="h-full w-full rounded-full object-cover object-top"
          />
        </motion.div>
      </div>
      <p className="mt-6 font-mono text-[10px] tracking-[0.26em] text-champagne">
        {role}
      </p>
      <h3 className="mt-2 font-display text-2xl text-silver md:text-3xl">
        {person.fullName}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-steel">
        {person.childOrder} dari {person.father} &amp; {person.mother}
      </p>
      <a
        href={`https://instagram.com/${person.instagram.replace("@", "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block font-mono text-xs text-champagne underline-offset-4 hover:underline"
      >
        {person.instagram}
      </a>
    </Reveal>
  );
}

export function Couple() {
  const { groom, bride } = wedding.couple;

  return (
    <section
      id="couple"
      className="overflow-hidden bg-midnight px-6 py-20 md:py-28"
    >
      <DialHeading
        mark="MEMPELAI"
        title="Dua Jiwa"
        subtitle="Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:"
      />
      <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
        <SubDialProfile person={groom} role="MEMPELAI PRIA" from="left" />
        <SubDialProfile person={bride} role="MEMPELAI WANITA" from="right" />
      </div>
    </section>
  );
}
