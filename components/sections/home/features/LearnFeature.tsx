import BlurText from "@/components/BlurText";
import { Reveal } from "@/components/animations/reveal";

import { FeatureVisual } from "./FeatureVisual";

const STEPS = ["Ask", "Explore", "Practice", "Explain"];

export function LearnFeature() {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
      <Reveal className="lg:col-span-4" once={false}>
        <BlurText
          as="h3"
          text="AI learning assistant"
          effect="blur"
          animateBy="words"
          direction="bottom"
          staggerFrom="start"
          trigger="view"
          delay={80}
          stepDuration={0.45}
          className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl"
        />
        <p className="mt-3 max-w-[42ch] text-[15px] leading-7 text-muted sm:text-base">
          Explore a new topic at your own pace. Green AI helps you break ideas
          down, ask better questions and build understanding step by step.
        </p>
      </Reveal>

      <Reveal delay={0.12} distance={32} className="lg:col-span-8" once={false}>
        <FeatureVisual label="Learning path" meta="Step 3 of 4">
          <div className="relative">
            <div className="absolute left-0 right-0 top-3 hidden h-px bg-border sm:block" />
            <div className="absolute left-0 top-3 hidden h-px w-[62%] bg-brand sm:block" />

            <ol className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
              {STEPS.map((step, index) => {
                const reached = index < 3;
                return (
                  <li key={step} className="relative">
                    <span
                      className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full border ${
                        reached
                          ? "border-brand bg-brand text-brand-foreground"
                          : "border-border bg-surface"
                      }`}
                    >
                      {reached ? (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-3 w-3"
                        >
                          <path d="m5 12 5 5 9-10" />
                        </svg>
                      ) : (
                        <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                      )}
                    </span>
                    <p
                      className={`mt-3 text-sm font-medium ${
                        reached ? "text-foreground" : "text-muted"
                      }`}
                    >
                      {step}
                    </p>
                    <div className="mt-2 space-y-1.5">
                      <div
                        className={`h-1.5 rounded-full ${
                          reached ? "w-10/12 bg-border" : "w-8/12 bg-border/60"
                        }`}
                      />
                      <div
                        className={`h-1.5 rounded-full ${
                          reached ? "w-6/12 bg-border/70" : "w-5/12 bg-border/40"
                        }`}
                      />
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-7 flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-ink">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Z" />
                <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5Z" />
              </svg>
            </span>
            <div className="flex-1 space-y-1.5">
              <div className="h-1.5 w-2/5 rounded-full bg-foreground/30" />
              <div className="h-1.5 w-3/5 rounded-full bg-border" />
            </div>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Note
            </span>
          </div>
        </FeatureVisual>
      </Reveal>
    </div>
  );
}
