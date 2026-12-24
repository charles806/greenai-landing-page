"use client";

import { motion, useReducedMotion } from "motion/react";

export function ModelHub() {
  const reduce = useReducedMotion();

  return (
    <div className="order-1 md:col-span-2 lg:order-2 lg:col-span-1">
      <div className="relative flex h-full min-h-[260px] items-center justify-center overflow-hidden rounded-2xl border border-brand/20 bg-background lg:min-h-[260px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side_at_50%_50%,var(--brand-soft),transparent)]"
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute h-[190px] w-[190px] rounded-full border border-brand/20"
          animate={reduce ? undefined : { scale: [1, 1.04, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-brand/15"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute top-0 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute h-[420px] w-[420px] rounded-full border border-border"
          animate={reduce ? undefined : { rotate: -360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-muted bg-surface" />
        </motion.div>

        <motion.div
          whileHover={reduce ? undefined : { scale: 1.04 }}
          transition={{ type: "spring", stiffness: 280, damping: 22 }}
          className="relative flex flex-col items-center gap-3"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-brand/30 bg-surface shadow-[var(--glow)]">
            <svg viewBox="0 0 32 32" aria-hidden="true" className="h-9 w-9">
              <rect width="32" height="32" rx="10" fill="var(--brand)" />
              <path
                d="M9 22c0-7 5.5-12.5 13-12.5h1.5V11c0 7-5.5 12.5-13 12.5H9V22Z"
                fill="var(--brand-foreground)"
              />
              <path
                d="M10.5 21.5 19.5 12.5"
                stroke="var(--brand)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <div className="text-center">
            <p className="text-[15px] font-semibold tracking-[-0.01em] text-foreground">
              Green AI workspace
            </p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              One place
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
