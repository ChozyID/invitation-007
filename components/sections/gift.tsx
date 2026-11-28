"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { wedding } from "@/data/wedding";
import { formatAccountNumber } from "@/lib/format";
import { DialHeading } from "@/components/horology";

export function Gift() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopied(accountNumber);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  };

  return (
    <section id="gift" className="overflow-hidden bg-navy px-6 py-20 md:py-28">
      <DialHeading
        mark="TANDA KASIH"
        title="Wedding Gift"
        subtitle="Doa restu Anda adalah hadiah terindah. Namun jika ingin menyampaikan tanda kasih, dapat melalui rekening berikut."
      />

      <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-8 md:grid-cols-2">
        {wedding.gift.banks.map((account, index) => (
          <motion.div
            key={account.accountNumber}
            initial={{ opacity: 0, rotateX: -65 }}
            whileInView={{ opacity: 1, rotateX: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              type: "spring",
              stiffness: 65,
              damping: 13,
              delay: index * 0.18,
            }}
            style={{ transformPerspective: 800, transformOrigin: "top" }}
            className="dial-plate relative overflow-hidden p-7 text-center"
          >
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-champagne/15"
              animate={{ x: ["0%", "450%"] }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                repeatDelay: 4.5,
                ease: "easeInOut",
              }}
            />

            <p className="relative font-mono text-xs text-champagne">
              {account.bank}
            </p>
            <p className="relative mt-3 font-mono text-2xl tracking-wider text-silver">
              {formatAccountNumber(account.accountNumber)}
            </p>
            <p className="relative mt-2 text-sm text-steel">
              a.n. {account.accountName}
            </p>
            <button
              type="button"
              onClick={() => copy(account.accountNumber)}
              className="btn-champagne-outline relative mt-6"
            >
              {copied === account.accountNumber ? (
                <>
                  <Check className="h-4 w-4" /> Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" /> Salin Nomor
                </>
              )}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
