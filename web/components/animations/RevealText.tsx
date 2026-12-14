"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";

type RevealTextProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function RevealText({ children, className = "", delay = 0 }: RevealTextProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span className={`relative inline-block overflow-hidden ${className}`}>
      <motion.span
        className="inline-block"
        initial={shouldReduceMotion ? undefined : { y: "110%" }}
        whileInView={shouldReduceMotion ? undefined : { y: "0%" }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
