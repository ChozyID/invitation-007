"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Closing } from "@/components/sections/closing";
import { Couple } from "@/components/sections/couple";
import { Cover } from "@/components/sections/cover";
import { Events } from "@/components/sections/events";
import { Gallery } from "@/components/sections/gallery";
import { Gift } from "@/components/sections/gift";
import { Hero } from "@/components/sections/hero";
import { Verse } from "@/components/sections/verse";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <Cover isOpen={isOpen} onOpen={() => setIsOpen(true)} />
      <main>
        <Hero />
        <Verse />
        <Couple />
        <Events />
        <Gallery />
        <Gift />
      </main>
      <Closing />
    </MotionConfig>
  );
}
