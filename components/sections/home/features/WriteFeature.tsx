import BlurText from "@/components/BlurText";
import { Reveal } from "@/components/animations/reveal";

import { FeatureVisual } from "./FeatureVisual";

export function WriteFeature() {
  return (
    <div className="flex flex-col gap-6 lg:col-span-5">
      <Reveal distance={32} once={false}>
        <FeatureVisual label="Draft 02" meta="Editing">
          <div className="relative">
            <div className="rounded-2xl border border-border bg-background p-5 pb-8 sm:p-6 sm:pb-10">
              <div className="flex items-center justify-between gap-3">
                <div className="h-2.5 w-24 rounded-full bg-foreground/80" />
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Paragraph
                </span>
              </div>

              <div className="mt-5 space-y-2.5">
                <div className="h-1.5 w-full rounded-full bg-border" />
                <div className="h-1.5 w-11/12 rounded-full bg-border" />
                <div className="h-1.5 w-4/5 rounded-full bg-border" />
              </div>

              <div className="mt-4 rounded-xl bg-brand-soft p-3.5">
                <div className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <div className="flex-1 space-y-2">
                    <div className="h-1.5 w-10/12 rounded-full bg-brand/50" />
                    <div className="h-1.5 w-7/12 rounded-full bg-brand/30" />
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="h-1.5 w-full rounded-full bg-border" />
                <div className="h-1.5 w-3/5 rounded-full bg-border" />
              </div>
            </div>

            <div className="absolute -bottom-4 right-4 flex items-center gap-2 rounded-full border border-brand/30 bg-surface px-3 py-1.5 shadow-[0_10px_28px_-14px_rgba(0,0,0,0.45)]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 text-brand-ink"
              >
                <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
              </svg>
              <span className="text-xs font-medium text-foreground">
                Tighten this line
              </span>
            </div>
          </div>
        </FeatureVisual>
      </Reveal>

      <Reveal delay={0.12} once={false}>
        <BlurText
          as="h3"
          text="AI writing assistant"
          effect="drift"
          animateBy="words"
          direction="left"
          staggerFrom="start"
          trigger="view"
          delay={80}
          stepDuration={0.45}
          className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl"
        />
        <p className="mt-3 max-w-[42ch] text-[15px] leading-7 text-muted sm:text-base">
          Draft, refine and reshape your writing with AI. Green AI works
          alongside you to create new copy and improve what is already on the
          page.
        </p>
      </Reveal>
    </div>
  );
}
