"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Activity, Code2, LayoutDashboard } from "lucide-react";

export default function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();

  const floatTransition = (duration: number, delay = 0) =>
    shouldReduceMotion
      ? undefined
      : {
          y: [0, -14, 0],
          transition: { duration, delay, repeat: Infinity, ease: "easeInOut" as const },
        };

  return (
    <div className="relative mx-auto flex h-[420px] w-full max-w-xl items-center justify-center sm:h-[480px] lg:h-[560px]">
      {/* Ambient glow */}
      <div className="glow-violet absolute inset-0 scale-125" aria-hidden="true" />

      {/* Grid backdrop */}
      <div
        className="bg-grid absolute inset-8 rounded-[32px] opacity-60 [mask-image:radial-gradient(circle,black,transparent_75%)]"
        aria-hidden="true"
      />

      {/* Glowing D monogram */}
      <motion.div
        className="relative select-none font-heading text-[220px] font-extrabold leading-none text-transparent sm:text-[260px] lg:text-[320px]"
        style={{
          WebkitTextStroke: "1.5px rgba(139,92,246,0.55)",
          textShadow: "0 0 60px rgba(139,92,246,0.35), 0 0 120px rgba(99,102,241,0.2)",
        }}
        initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      >
        D
      </motion.div>

      {/* Connected nodes */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <line x1="70" y1="120" x2="180" y2="70" stroke="rgba(139,92,246,0.35)" strokeWidth="1" />
        <line x1="330" y1="130" x2="230" y2="80" stroke="rgba(99,102,241,0.3)" strokeWidth="1" />
        <line x1="60" y1="300" x2="150" y2="330" stroke="rgba(56,189,248,0.25)" strokeWidth="1" />
        <circle cx="70" cy="120" r="3" fill="#8B5CF6" />
        <circle cx="330" cy="130" r="3" fill="#6366F1" />
        <circle cx="60" cy="300" r="3" fill="#38BDF8" />
      </svg>

      {/* Floating panel: analytics dashboard */}
      <motion.div
        className="absolute -left-2 top-6 w-44 rounded-2xl border border-white/8 bg-card/90 p-4 shadow-2xl backdrop-blur-md sm:-left-4 sm:w-52"
        animate={floatTransition(6)}
        initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        <div className="mb-3 flex items-center gap-2 text-faint">
          <LayoutDashboard className="size-3.5" />
          <span className="text-[10px] font-medium tracking-wide uppercase">Overview</span>
        </div>
        <div className="flex items-end gap-1.5">
          {[40, 65, 45, 80, 60, 95, 70].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-violet/70 to-indigo/40"
              style={{ height: `${h * 0.5}px` }}
            />
          ))}
        </div>
      </motion.div>

      {/* Floating panel: code snippet */}
      <motion.div
        className="absolute bottom-4 -left-6 w-48 rounded-2xl border border-white/8 bg-card/90 p-4 font-mono text-[10px] shadow-2xl backdrop-blur-md sm:bottom-8 sm:-left-10 sm:w-56"
        animate={floatTransition(7, 0.5)}
        initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.45, duration: 0.7 }}
      >
        <div className="mb-2 flex items-center gap-2 text-faint">
          <Code2 className="size-3.5" />
          <span className="tracking-wide uppercase">build.ts</span>
        </div>
        <div className="space-y-1 text-muted">
          <p><span className="text-violet">const</span> app = build();</p>
          <p><span className="text-sky">await</span> app.deploy();</p>
          <p className="text-success">✓ shipped</p>
        </div>
      </motion.div>

      {/* Floating panel: mobile UI */}
      <motion.div
        className="absolute -right-2 top-10 w-24 rounded-2xl border border-white/10 bg-elevated/90 p-2.5 shadow-2xl backdrop-blur-md sm:-right-4 sm:w-28"
        animate={floatTransition(5.5, 0.2)}
        initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35, duration: 0.7 }}
      >
        <div className="space-y-1.5">
          <div className="h-2 w-3/4 rounded-full bg-white/15" />
          <div className="h-10 rounded-lg gradient-primary opacity-80" />
          <div className="h-2 w-full rounded-full bg-white/10" />
          <div className="h-2 w-2/3 rounded-full bg-white/10" />
        </div>
      </motion.div>

      {/* Floating panel: activity/status */}
      <motion.div
        className="absolute bottom-2 right-0 flex items-center gap-2 rounded-full border border-white/8 bg-card/90 px-3.5 py-2 shadow-2xl backdrop-blur-md sm:bottom-6 sm:right-4"
        animate={floatTransition(6.5, 0.6)}
        initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.55, duration: 0.7 }}
      >
        <Activity className="size-3.5 text-success" />
        <span className="text-[10px] font-medium text-muted">99.98% uptime</span>
      </motion.div>
    </div>
  );
}
