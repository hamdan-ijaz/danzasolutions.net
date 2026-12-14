"use client";

import { motion, useReducedMotion, type Transition } from "framer-motion";
import { type ReactNode } from "react";

type FadeUpProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
};

export default function FadeUp({ children, delay = 0, className, as = "div" }: FadeUpProps) {
  const shouldReduceMotion = useReducedMotion();
  const Component = as === "li" ? motion.li : motion.div;

  const transition: Transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] };

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={transition}
    >
      {children}
    </Component>
  );
}
