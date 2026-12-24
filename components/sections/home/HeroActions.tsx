"use client";

import { useLenis } from "lenis/react";
import type { MouseEvent } from "react";

import { Reveal } from "@/components/animations/reveal";
import { GET_STARTED_URL } from "@/lib/site";

export const HERO_ACTIONS = {
  secondary: "Explore Features",
  primary: "Get Started",
};

export function HeroActions() {
  const lenis = useLenis();

  const scrollToFeatures = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("features");
    if (!target) return;
    event.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: -96 });
    else target.scrollIntoView();
  };

  return (
    <Reveal delay={0.9} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
      <a
        href="#features"
        onClick={scrollToFeatures}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 text-sm font-semibold text-foreground transition-colors hover:border-brand/60"
      >
        {HERO_ACTIONS.secondary}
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
          <path d="M12 5v14M6 13l6 6 6-6" />
        </svg>
      </a>
      <a
        href={GET_STARTED_URL}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-brand-foreground transition-[filter] hover:brightness-110"
      >
        {HERO_ACTIONS.primary}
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
    </Reveal>
  );
}
