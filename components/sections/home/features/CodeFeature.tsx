import BlurText from "@/components/BlurText";
import { Reveal } from "@/components/animations/reveal";

import { FeatureVisual } from "./FeatureVisual";

const CODE_ROWS = [
  [
    { w: "w-7", tone: "bg-brand/80" },
    { w: "w-16", tone: "bg-white/45" },
    { w: "w-5", tone: "bg-white/20" },
  ],
  [
    { w: "w-10", tone: "bg-white/35" },
    { w: "w-24", tone: "bg-white/45" },
  ],
  [
    { w: "w-5", tone: "bg-white/20" },
    { w: "w-14", tone: "bg-brand/60" },
    { w: "w-9", tone: "bg-white/30" },
  ],
  [{ w: "w-28", tone: "bg-white/25" }],
  [
    { w: "w-8", tone: "bg-brand/80" },
    { w: "w-12", tone: "bg-white/45" },
    { w: "w-10", tone: "bg-white/20" },
  ],
  [
    { w: "w-12", tone: "bg-white/30" },
    { w: "w-20", tone: "bg-white/45" },
    { w: "w-6", tone: "bg-white/20" },
  ],
  [
    { w: "w-6", tone: "bg-white/20" },
    { w: "w-16", tone: "bg-brand/60" },
  ],
  [{ w: "w-9", tone: "bg-white/20" }],
];

export function CodeFeature() {
  return (
    <div className="flex flex-col gap-6 lg:col-span-7">
      <Reveal once={false}>
        <BlurText
          as="h3"
          text="AI coding assistant"
          effect="tilt"
          animateBy="words"
          direction="bottom"
          staggerFrom="start"
          trigger="view"
          delay={80}
          stepDuration={0.45}
          className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl"
        />
        <p className="mt-3 max-w-[46ch] text-[15px] leading-7 text-muted sm:text-base">
          Go from idea to working software with AI-assisted development. Green
          AI helps you write, understand and improve code inside the same
          workspace.
        </p>
      </Reveal>

      <Reveal delay={0.12} distance={32} once={false}>
        <FeatureVisual label="workspace/app.ts" meta="AI-assisted">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#070B09]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
                TypeScript
              </span>
            </div>

            <div className="space-y-2.5 px-4 py-4 sm:px-5">
              {CODE_ROWS.map((row, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="w-4 shrink-0 text-right font-mono text-[10px] leading-none text-white/25">
                    {index + 1}
                  </span>
                  <div className="flex min-w-0 items-center gap-2">
                    {row.map((token, tokenIndex) => (
                      <span
                        key={tokenIndex}
                        className={`h-1.5 rounded-full ${token.w} ${token.tone}`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 border-t border-white/10 px-4 py-2.5 font-mono text-[11px] text-white/45">
              <span className="text-brand">&rsaquo;</span>
              <span className="truncate">generate tests for this module</span>
              <span className="ml-auto h-3.5 w-1.5 shrink-0 bg-brand motion-safe:animate-pulse" />
            </div>
          </div>
        </FeatureVisual>
      </Reveal>
    </div>
  );
}
