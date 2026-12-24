"use client";

import { motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import type { MouseEvent } from "react";

import BlurText from "@/components/BlurText";
import { Reveal } from "@/components/animations/reveal";
import { GET_STARTED_URL } from "@/lib/site";

const CTA_COPY = {
  heading: "Your next big idea starts here.",
  description:
    "Research, create, learn and build with an intelligent workspace designed to move your ideas forward.",
  primary: "Get Started",
  secondary: "Explore Features",
  capabilities: ["Research", "Write", "Code", "Create Images", "Learn"],
};

const RINGS = [
  { size: 46, duration: 26, dot: false },
  { size: 68, duration: 38, dot: true },
  { size: 92, duration: 54, dot: false },
  { size: 118, duration: 72, dot: true },
] as const;

export function FinalCTA() {
  const reduce = useReducedMotion();
  const lenis = useLenis();

  const scrollToFeatures = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("features");
    if (!target) return;
    event.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: -96 });
    else target.scrollIntoView();
  };

  return (
    <section
      id="get-started"
      className="relative scroll-mt-24 border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-20 text-center sm:rounded-[2.5rem] sm:px-12 sm:py-28 lg:py-32">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_100%,var(--brand-soft),transparent_75%)]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {RINGS.map((ring, index) => (
              <div
                key={ring.size}
                className="absolute bottom-0 left-1/2 aspect-square -translate-x-1/2 translate-y-1/2"
                style={{ width: `${ring.size}%` }}
              >
                <motion.div
                  className="absolute inset-0 rounded-full border border-brand/20"
                  animate={reduce ? undefined : { opacity: [0.55, 1, 0.55] }}
                  transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 1.4,
                  }}
                >
                  {ring.dot && (
                    <motion.span
                      className="absolute inset-0 rounded-full"
                      animate={reduce ? undefined : { rotate: 360 }}
                      transition={{
                        duration: ring.duration,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <span className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand" />
                    </motion.span>
                  )}
                </motion.div>
              </div>
            ))}
          </div>

          <div className="relative mx-auto max-w-3xl">
            <BlurText
              as="h2"
              text={CTA_COPY.heading}
              effect="focus"
              animateBy="words"
              direction="bottom"
              staggerFrom="start"
              trigger="view"
              delay={80}
              stepDuration={0.45}
              className="mx-auto max-w-[14ch] justify-center text-[clamp(2.4rem,6.5vw,4.75rem)] font-semibold leading-[1] tracking-[-0.04em] text-foreground"
            />

            <Reveal delay={0.5} className="mt-6">
              <p className="mx-auto max-w-[46ch] text-base leading-7 text-muted sm:text-lg sm:leading-8">
                {CTA_COPY.description}
              </p>
            </Reveal>

            <Reveal
              delay={0.68}
              className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:items-center"
            >
              <a
                href={GET_STARTED_URL}
                className="group inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-brand px-7 text-[15px] font-semibold text-brand-foreground shadow-[0_18px_40px_-18px_rgba(34,224,122,0.7)] transition-[filter,transform] hover:brightness-110 active:scale-[0.98] motion-reduce:transition-none"
              >
                {CTA_COPY.primary}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                >
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
              <a
                href="#features"
                onClick={scrollToFeatures}
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-border bg-background px-7 text-[15px] font-semibold text-foreground transition-colors hover:border-brand/60"
              >
                {CTA_COPY.secondary}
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
            </Reveal>

            <Reveal delay={0.84} className="mt-12">
              <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                {CTA_COPY.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[11px]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-brand"
                    />
                    {capability}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
