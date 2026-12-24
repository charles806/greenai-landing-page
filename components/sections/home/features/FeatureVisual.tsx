"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface FeatureVisualProps {
  label: string;
  meta?: string;
  children: ReactNode;
  className?: string;
}

// Decorative composition shell: each capability supplies its own abstract visual.
export function FeatureVisual({
  label,
  meta,
  children,
  className = "",
}: FeatureVisualProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className={`relative overflow-hidden rounded-3xl border border-border bg-surface p-5 sm:p-6 ${className}`}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="truncate font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          {label}
        </span>
        {meta ? (
          <span className="shrink-0 font-mono text-[11px] text-muted">
            {meta}
          </span>
        ) : null}
      </div>
      {children}
    </motion.div>
  );
}
