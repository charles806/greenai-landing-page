import BlurText from "@/components/BlurText";
import { Reveal } from "@/components/animations/reveal";

import { FeatureVisual } from "./FeatureVisual";

export function CreateImagesFeature() {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
      <Reveal className="lg:order-2 lg:col-span-5" once={false}>
        <BlurText
          as="h3"
          text="AI image creation"
          effect="zoom"
          animateBy="words"
          direction="bottom"
          staggerFrom="start"
          trigger="view"
          delay={80}
          stepDuration={0.45}
          className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl"
        />
        <p className="mt-3 max-w-[42ch] text-[15px] leading-7 text-muted sm:text-base">
          Turn a description into a visual starting point. Green AI gives you
          an AI-powered creative space to explore imagery, concepts and
          directions for your work.
        </p>
      </Reveal>

      <Reveal
        delay={0.12}
        distance={32}
        className="lg:order-1 lg:col-span-7"
        once={false}
      >
        <FeatureVisual label="Canvas 01" meta="4 directions">
          <div className="grid auto-rows-[104px] grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="relative col-span-2 row-span-2 overflow-hidden rounded-2xl bg-[#03160C]">
              <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-brand" />
              <div className="absolute bottom-8 left-6 h-20 w-20 rounded-full border-[6px] border-brand/40" />
              <div className="absolute left-6 top-6 h-1.5 w-14 rounded-full bg-white/30" />
              <span className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                Concept 01
              </span>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-border bg-brand-soft">
              <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/50" />
              <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/60" />
              <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/70" />
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface-elevated">
              <div className="absolute left-1/2 top-1/2 h-24 w-10 -translate-x-1/2 -translate-y-1/2 rotate-[28deg] rounded-full bg-brand/60" />
              <div className="absolute left-1/2 top-1/2 h-24 w-10 -translate-x-1/2 -translate-y-1/2 -rotate-[28deg] rounded-full bg-brand/30" />
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5">
            <span className="h-1.5 w-32 rounded-full bg-border" />
            <span className="ml-auto inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            </span>
          </div>
        </FeatureVisual>
      </Reveal>
    </div>
  );
}
