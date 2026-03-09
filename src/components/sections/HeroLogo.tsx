"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { motionTokens } from "@/components/motion/tokens";

export function HeroLogo() {
  return (
    <div className="relative mx-auto h-[220px] w-[220px] md:h-[420px] md:w-[420px]">
      {/* glow suave (contido) */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(88,225,237,.16), rgba(31,178,186,.06), transparent 70%)",
        }}
      />

      {/* ring externo – bem sutil */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(from 180deg, rgba(88,225,237,0), rgba(88,225,237,.14), rgba(88,225,237,0))",
          opacity: 0.9,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      />

      {/* ring interno */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
        animate={{ rotate: -360 }}
        transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
      />

      {/* placa central (premium) */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-[26px] border border-white/10 bg-black/35 shadow-glow backdrop-blur"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
        transition={{
          opacity: { duration: 0.8, ease: motionTokens.ease },
          scale: { duration: 0.8, ease: motionTokens.ease },
          y: { duration: 7.5, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        {/* brilho de borda (bem discreto) */}
        <div className="pointer-events-none absolute -inset-1 rounded-[26px] ring-1 ring-domum-cyan/12" />

        {/* logo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Image
            src="/brand/logo.png"
            alt="Domum Tech"
            width={260}
            height={140}
            priority
            className="opacity-95"
          />
        </div>
      </motion.div>
    </div>
  );
}
