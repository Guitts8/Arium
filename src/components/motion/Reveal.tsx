"use client";

import { motion } from "framer-motion";
import { motionTokens } from "./tokens";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: motionTokens.base, ease: motionTokens.ease, delay }}
    >
      {children}
    </motion.div>
  );
}
