"use client";

import { motion, useReducedMotion } from "motion/react";

export function TypingIndicator() {
  const reduce = useReducedMotion();

  return (
    <div className="flex items-center gap-2.5" role="status">
      <span className="flex items-center gap-1" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-brand"
            animate={reduce ? undefined : { y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.14,
            }}
          />
        ))}
      </span>
      <span className="text-xs text-muted">Green AI is preparing a preview…</span>
    </div>
  );
}
