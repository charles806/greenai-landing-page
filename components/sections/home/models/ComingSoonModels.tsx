"use client";

import { motion, useReducedMotion } from "motion/react";

import type { ModelEntry } from "./modelData";

export function ComingSoonModels({ models }: { models: ModelEntry[] }) {
  const reduce = useReducedMotion();

  return (
    <div className="order-3 md:col-span-1">
      <div className="mb-4 flex h-6 items-center gap-2">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full border border-muted"
        />
        <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          Coming soon
        </h3>
        <span className="ml-auto font-mono text-[11px] text-muted">
          {models.length} models
        </span>
      </div>

      <ul className="flex flex-col gap-3">
        {models.map((model) => (
          <li key={model.name} className="relative">
            <motion.div
              whileHover={reduce ? undefined : { y: -2 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="flex h-[104px] items-center justify-between gap-4 rounded-2xl border border-dashed border-border bg-background/60 px-5 transition-colors duration-300 hover:border-foreground/25"
            >
              <div className="min-w-0">
                <p className="truncate text-[22px] font-semibold tracking-[-0.03em] text-foreground">
                  {model.name}
                </p>
                <p className="mt-1 text-sm text-muted">{model.provider}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-dashed border-border px-3 py-1.5 text-xs text-muted">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full border border-muted"
                />
                Coming soon
              </span>
            </motion.div>

            {/* Pending trace to the hub: dashed and quiet, not disabled. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 -left-10 hidden h-px w-10 border-t border-dashed border-border lg:block"
            >
              <span className="absolute top-1/2 left-0 h-1.5 w-1.5 -translate-y-1/2 rounded-full border border-muted bg-surface" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
