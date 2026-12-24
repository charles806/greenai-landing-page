"use client";

import { motion, useReducedMotion } from "motion/react";

import { formatPlanPrice, type DisplayCurrency } from "@/lib/currency";

import { PLAN_CTA_HREF, type PricingPlan } from "./pricingData";

type PricingPlanCardProps = {
  plan: PricingPlan;
  currency: DisplayCurrency;
  ngnRate: number | null;
};

const SURFACES: Record<
  PricingPlan["id"],
  {
    card: string;
    name: string;
    audience: string;
    price: string;
    description: string;
    cta: string;
    accent: string;
  }
> = {
  free: {
    card: "border-border bg-background",
    name: "text-foreground",
    audience: "text-muted",
    price: "text-foreground",
    description: "text-muted",
    cta: "border border-border bg-surface text-foreground hover:border-brand/60",
    accent: "bg-muted/40",
  },
  plus: {
    card: "border-border bg-surface",
    name: "text-foreground",
    audience: "text-muted",
    price: "text-foreground",
    description: "text-muted",
    cta: "border border-border bg-background text-foreground hover:border-brand/60",
    accent: "bg-muted/40",
  },
  pro: {
    card: "border-brand/50 bg-surface shadow-[0_28px_70px_-34px_rgba(34,224,122,0.45)]",
    name: "text-foreground",
    audience: "text-muted",
    price: "text-foreground",
    description: "text-foreground/80",
    cta: "bg-brand text-brand-foreground hover:brightness-110",
    accent: "bg-brand",
  },
  max: {
    card: "border-transparent bg-foreground text-background",
    name: "text-background",
    audience: "text-background/65",
    price: "text-background",
    description: "text-background/75",
    cta: "border border-background/25 text-background hover:border-brand",
    accent: "bg-background/40",
  },
};

export function PricingPlanCard({ plan, currency, ngnRate }: PricingPlanCardProps) {
  const reduce = useReducedMotion();
  const surface = SURFACES[plan.id];

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 ${surface.card}`}
    >
      {plan.recommended && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--brand-soft),transparent_65%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent"
          />
        </>
      )}

      <div className="relative flex items-center justify-between gap-3">
        <h3 className={`text-lg font-semibold tracking-[-0.02em] ${surface.name}`}>
          {plan.name}
        </h3>
        {plan.recommended ? (
          <span className="inline-flex h-6 items-center gap-1.5 rounded-full border border-brand/40 bg-brand-soft px-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-ink">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
            Recommended
          </span>
        ) : (
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${surface.accent}`}
          />
        )}
      </div>

      <p className={`relative mt-2 min-h-10 text-xs leading-5 ${surface.audience}`}>
        {plan.audience}
      </p>

      <div className="relative mt-7 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
        <span
          className={`text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums ${surface.price}`}
        >
          {formatPlanPrice(plan.priceUsd, currency, ngnRate)}
        </span>
        <span className={`text-sm ${surface.audience}`}>/month</span>
      </div>
      <p
        className={`relative mt-1 font-mono text-[10px] uppercase tracking-[0.14em] ${surface.audience}`}
      >
        {currency === "NGN" ? "Approximate, per month" : "Proposed, per month"}
      </p>

      <p className={`relative mt-5 text-sm leading-6 ${surface.description}`}>
        {plan.description}
      </p>

      <div className="relative mt-auto pt-7">
        <a
          href={PLAN_CTA_HREF}
          className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-[filter,border-color] ${surface.cta}`}
        >
          {plan.cta}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-4 w-4"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>
      </div>
    </motion.article>
  );
}
