"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function GlobalBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Marca fantasma (logo grande) */}
      <motion.div
        className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.21, 0.61, 0.35, 1] }}
      >
        <motion.div
          animate={{ scale: [1, 1.015, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-[560px] w-[980px]"
        >
          <Image
            src="/brand/logo.png"
            alt="Arium"
            fill
            priority
            className="object-contain opacity-[0.07] blur-[0.2px]"
          />
          {/* máscara radial pra ficar “gravado”, não chapado */}
          <div
            className="absolute inset-0"
            style={{
              maskImage:
                "radial-gradient(circle at 50% 50%, black 42%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(circle at 50% 50%, black 42%, transparent 75%)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Grade técnica ultra sutil */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(circle at 50% 40%, black 18%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 40%, black 18%, transparent 70%)",
        }}
      />

      {/* Glow topo (bem contido) */}
      <div
        className="absolute -top-28 left-1/2 h-72 w-[52rem] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(88,225,237,.14), rgba(31,178,186,.06), transparent 68%)",
        }}
      />

      {/* Glow lateral direita (para manter profundidade contínua) */}
      <div
        className="absolute right-[-240px] top-[10%] h-[520px] w-[520px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(88,225,237,.08), rgba(31,178,186,.04), transparent 70%)",
        }}
      />

      {/* Sweep (loop sem “pulo”: entra e sai suavemente antes de reiniciar) */}
      <motion.div
        className="absolute inset-y-0 left-[-55%] w-[55%]"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(88,225,237,.12), transparent)",
          filter: "blur(12px)",
          transform: "skewX(-18deg)",
        }}
        animate={{
          x: ["0%", "320%"],
          opacity: [0, 0.55, 0.55, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "linear",
          times: [0, 0.12, 0.88, 1],
        }}
      />
    </div>
  );
}
