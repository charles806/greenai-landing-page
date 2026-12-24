"use client";

import { motion, useReducedMotion } from "motion/react";

import type { FaqItemData } from "./faqData";

type FAQItemProps = {
  item: FaqItemData;
  index: number;
  open: boolean;
  onToggle: () => void;
};

type ProviderGroupProps = {
  label: string;
  items: string[];
  tone: "available" | "upcoming";
};

function ProviderGroup({ label, items, tone }: ProviderGroupProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        {label}
      </span>
      {items.map((provider) => (
        <span
          key={provider}
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
            tone === "available"
              ? "border border-brand/35 bg-brand-soft text-foreground"
              : "border border-dashed border-border text-muted"
          }`}
        >
          {tone === "available" && (
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-brand"
            />
          )}
          {provider}
        </span>
      ))}
    </div>
  );
}

export function FAQItem({ item, index, open, onToggle }: FAQItemProps) {
  const reduce = useReducedMotion();
  const number = String(index + 1).padStart(2, "0");
  const triggerId = `faq-trigger-${item.id}`;
  const panelId = `faq-panel-${item.id}`;

  return (
    <li>
      <h3>
        <button
          id={triggerId}
          type="button"
          data-faq-trigger
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full cursor-pointer items-start gap-4 rounded-xl py-5 text-left sm:gap-6 sm:py-6"
        >
          <span
            className={`mt-0.5 w-5 shrink-0 font-mono text-[11px] tabular-nums tracking-[0.14em] transition-colors duration-200 ${
              open
                ? "text-brand-ink"
                : "text-muted group-hover:text-foreground"
            }`}
          >
            {number}
          </span>
          <span
            className={`flex-1 text-[15px] font-medium leading-7 tracking-[-0.015em] transition-colors duration-200 sm:text-[17px] ${
              open
                ? "text-foreground"
                : "text-foreground/80 group-hover:text-foreground"
            }`}
          >
            {item.question}
          </span>
          <span
            aria-hidden="true"
            className={`relative mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:h-8 sm:w-8 ${
              open
                ? "rotate-90 border-brand/45 bg-brand-soft text-brand-ink"
                : "border-border text-muted group-hover:border-brand/50 group-hover:text-foreground"
            }`}
          >
            <span className="absolute h-px w-3 bg-current" />
            <span
              className={`absolute h-3 w-px bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                open ? "scale-y-0" : "scale-y-100"
              }`}
            />
          </span>
        </button>
      </h3>

      {/* Answers stay in the DOM (and SSR HTML) even when collapsed. */}
      <motion.div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!open}
        inert={!open}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{
          height: {
            duration: reduce ? 0 : 0.32,
            ease: [0.22, 1, 0.36, 1],
          },
          opacity: { duration: reduce ? 0 : 0.22, ease: "easeOut" },
        }}
        className="overflow-hidden"
      >
        <div className="pb-6 pl-9 pr-2 sm:pb-7 sm:pl-11 sm:pr-14">
          <p className="max-w-[62ch] text-[15px] leading-7 text-muted">
            {item.answer}
          </p>
          {item.providers && (
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
              <ProviderGroup
                label="Available now"
                items={item.providers.available}
                tone="available"
              />
              <ProviderGroup
                label="Coming soon"
                items={item.providers.upcoming}
                tone="upcoming"
              />
            </div>
          )}
        </div>
      </motion.div>
    </li>
  );
}
