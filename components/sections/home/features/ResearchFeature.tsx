import BlurText from "@/components/BlurText";
import { Reveal } from "@/components/animations/reveal";

import { FeatureVisual } from "./FeatureVisual";

export function ResearchFeature() {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
      <Reveal className="lg:col-span-5" once={false}>
        <BlurText
          as="h3"
          text="AI research assistant"
          effect="focus"
          animateBy="words"
          direction="bottom"
          staggerFrom="start"
          trigger="view"
          delay={80}
          stepDuration={0.45}
          className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl"
        />
        <p className="mt-3 max-w-[42ch] text-[15px] leading-7 text-muted sm:text-base">
          Ask a question and follow it wherever it leads. Green AI gives you a
          workspace for AI-assisted research — explore information, compare what
          you find and keep the thread of a topic together.
        </p>
      </Reveal>

      <Reveal delay={0.12} distance={32} className="lg:col-span-7" once={false}>
        <FeatureVisual label="Inquiry board" meta="3 sources linked">
          <div className="grid gap-5 sm:grid-cols-5">
            <div className="flex min-h-[168px] flex-col justify-between rounded-2xl border border-border bg-background p-4 sm:col-span-2">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Question
                </span>
                <div className="mt-3 space-y-2">
                  <div className="h-2 w-11/12 rounded-full bg-foreground/70" />
                  <div className="h-2 w-8/12 rounded-full bg-foreground/40" />
                  <div className="h-2 w-10/12 rounded-full bg-brand/50" />
                </div>
              </div>
              <div className="mt-6 flex items-center gap-2.5">
                <span className="h-6 w-6 rounded-full border border-brand/40 bg-brand-soft" />
                <div className="space-y-1.5">
                  <div className="h-1.5 w-20 rounded-full bg-border" />
                  <div className="h-1.5 w-12 rounded-full bg-border" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:col-span-3 sm:border-l sm:border-dashed sm:border-border sm:pl-5">
              <div className="grid grid-cols-2 gap-3">
                {["Source 01", "Source 02"].map((source) => (
                  <div
                    key={source}
                    className="rounded-xl border border-border bg-background p-3"
                  >
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                      {source}
                    </span>
                    <div className="mt-2.5 space-y-1.5">
                      <div className="h-1.5 w-full rounded-full bg-border" />
                      <div className="h-1.5 w-7/12 rounded-full bg-border" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex-1 rounded-2xl border border-border bg-background p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Synthesis
                  </span>
                  <span className="font-mono text-[10px] text-muted">2 refs</span>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-1.5 w-full rounded-full bg-border" />
                  <div className="h-1.5 w-10/12 rounded-full bg-border" />
                  <div className="h-1.5 w-7/12 rounded-full bg-border" />
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {["Ref 01", "Ref 02"].map((ref) => (
                    <span
                      key={ref}
                      className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] text-muted"
                    >
                      {ref}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FeatureVisual>
      </Reveal>
    </div>
  );
}
