"use client";

import { motion, useReducedMotion } from "motion/react";

import { CAPABILITIES, type CapabilityId } from "./demoResponses";

type CapabilitySelectorProps = {
  active: CapabilityId;
  onSelect: (id: CapabilityId) => void;
};

const ICONS: Record<CapabilityId, string> = {
  research:
    "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4.2-4.2",
  write:
    "M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4",
  code:
    "M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14",
  images:
    "M4 5h16v14H4V5Zm0 10 5-5 4 4 3-3 4 4M15.5 9.5h.01",
  learn:
    "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Zm0 15A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5Z",
};

export function CapabilitySelector({ active, onSelect }: CapabilitySelectorProps) {
  const reduce = useReducedMotion();

  return (
    <div
      role="group"
      aria-label="Choose a capability"
      className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
    >
      {CAPABILITIES.map((capability) => {
        const selected = capability.id === active;
        return (
          <button
            key={capability.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(capability.id)}
            className={`relative flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition-colors lg:w-full lg:px-3.5 lg:py-2.5 ${
              selected
                ? "text-foreground"
                : "text-muted hover:bg-background hover:text-foreground"
            }`}
          >
            {selected && (
              <motion.span
                layoutId="how-it-works-capability"
                aria-hidden="true"
                className="absolute inset-0 rounded-xl border border-brand/35 bg-brand-soft"
                transition={
                  reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }
                }
              />
            )}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className={`relative h-4 w-4 shrink-0 ${selected ? "text-brand-ink" : ""}`}
            >
              <path d={ICONS[capability.id]} />
            </svg>
            <span className="relative font-medium">{capability.label}</span>
          </button>
        );
      })}
    </div>
  );
}
