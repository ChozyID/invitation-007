"use client";

import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { ChozyCredit } from "@/components/chozy-credit";
import { fadeUpCustom } from "@/lib/motion";

const fadeUp = (delay = 0) => fadeUpCustom(delay, 30, "-40px", 1);

export default function Footer() {
  return (
    <footer className="pt-24 px-8 pb-16 text-center relative overflow-hidden bg-midnight-background">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        viewport={{ once: true }}
        className="w-25 h-[0.5px] bg-linear-to-r from-transparent via-midnight-accent/50 to-transparent mx-auto mb-16"
      />

      <motion.div {...fadeUp(0.1)} className="mb-12">
        <div className="w-16 h-16 border-[0.5px] border-midnight-accent/35 rotate-45 mx-auto flex items-center justify-center">
          <span className="font-cinzel text-base text-midnight-accent/70 -rotate-45">
            {`${wedding.couple.groom.nickname.charAt(0)}&${wedding.couple.bride.nickname.charAt(0)}`}
          </span>
        </div>
      </motion.div>

      <motion.p
        {...fadeUp(0.2)}
        className="font-manrope text-[clamp(0.8rem,2vw,0.9rem)] text-midnight-muted leading-loose max-w-135 mx-auto mb-6 italic whitespace-pre-line"
      >
        {wedding.content.footer.closingMessage}
      </motion.p>

      <motion.p
        {...fadeUp(0.3)}
        className="font-cinzel text-base text-midnight-accent/70 tracking-widest mb-16"
      >
        {wedding.couple.groom.nickname} &amp; {wedding.couple.bride.nickname}
      </motion.p>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.2, ease: "easeInOut", delay: 0.1 }}
        viewport={{ once: true }}
        className="w-15 h-[0.5px] bg-midnight-accent/20 mx-auto mb-10"
      />

      <motion.div {...fadeUp(0.4)}>
        <ChozyCredit className="font-manrope text-midnight-muted/60" />
      </motion.div>

      <div className="h-8" />
    </footer>
  );
}
