"use client";

import { motion, useReducedMotion } from "motion/react";

export function BringYourOwnModels() {
  const reduce = useReducedMotion();

  return (
    <div className="order-4 md:col-span-2 lg:col-span-3">
      <div className="relative overflow-hidden rounded-2xl bg-foreground px-6 py-8 text-background sm:px-8 sm:py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-xl">
            <p className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-background/60">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
              Bring your own models
            </p>
            <h3 className="mt-4 text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-background">
              Your models. Your workflow.
            </h3>
            <p className="mt-3 max-w-[48ch] text-[15px] leading-7 text-background/70">
              Green AI gives you the flexibility to bring your own models into
              your workspace.
            </p>
          </div>

          <div className="flex items-center gap-4 self-start lg:self-auto">
            <span aria-hidden="true" className="h-px w-10 bg-background/25 sm:w-20" />
            <motion.div
              whileHover={reduce ? undefined : { y: -3 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-dashed border-background/35"
            >
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl border border-dashed border-brand/70"
                animate={reduce ? undefined : { opacity: [0.25, 0.85, 0.25] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden="true"
                  className="h-6 w-6"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </motion.div>
            <div className="hidden sm:block">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-background/60">
                Custom
              </p>
              <p className="mt-1 text-sm text-background/80">Your model</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
