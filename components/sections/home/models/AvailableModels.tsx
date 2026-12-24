"use client";

import { motion, useReducedMotion } from "motion/react";

import type { ModelEntry } from "./modelData";

export function AvailableModels({ models }: { models: ModelEntry[] }) {
  const reduce = useReducedMotion();

  return (
    <div className="order-2 md:col-span-1 lg:order-1">
      <div className="mb-4 flex h-6 items-center gap-2">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
        <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-foreground">
          Available now
        </h3>
        <span className="ml-auto font-mono text-[11px] text-muted">
          {models.length} models
        </span>
      </div>

      <ul className="flex flex-col gap-3">
        {models.map((model, index) => (
          <li key={model.name} className="relative">
            <motion.div
              whileHover={reduce ? undefined : { y: -2 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="flex h-[104px] items-center justify-between gap-4 rounded-2xl border border-border bg-background px-5 transition-colors duration-300 hover:border-brand/45"
            >
              <div className="min-w-0">
                <p className="truncate text-[22px] font-semibold tracking-[-0.03em] text-foreground">
                  {model.name}
                </p>
                <p className="mt-1 text-sm text-muted">{model.provider}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-brand/35 bg-brand-soft px-3 py-1.5 text-xs font-medium text-foreground">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
                Available
              </span>
            </motion.div>

            {/* Trace to the central hub at desktop widths. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 -right-10 hidden h-px w-10 bg-brand/40 lg:block"
            >
              <span className="absolute top-1/2 right-0 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-brand" />
              {reduce ? null : (
                <motion.span
                  className="absolute top-1/2 left-0 h-1 w-1 -translate-y-1/2 rounded-full bg-brand"
                  initial={{ x: 0, opacity: 0 }}
                  animate={{ x: 40, opacity: [0, 1, 0] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    delay: index * 0.7,
                    ease: "easeInOut",
                  }}
                />
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
