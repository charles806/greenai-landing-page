import BlurText from "@/components/BlurText";
import { Reveal } from "@/components/animations/reveal";

import { AvailableModels } from "./models/AvailableModels";
import { BringYourOwnModels } from "./models/BringYourOwnModels";
import { ComingSoonModels } from "./models/ComingSoonModels";
import { ModelHub } from "./models/ModelHub";
import { AVAILABLE_MODELS, COMING_SOON_MODELS } from "./models/modelData";

export function ModelEcosystem() {
  return (
    <section
      id="model-ecosystem"
      className="relative scroll-mt-24 border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal distance={12} duration={0.5}>
              <p className="flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-brand-ink sm:text-xs">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                />
                THE MODEL ECOSYSTEM
              </p>
            </Reveal>
            <BlurText
              as="h2"
              text="One workspace. Multiple models. Your choice."
              effect="focus"
              animateBy="words"
              direction="bottom"
              staggerFrom="start"
              trigger="view"
              delay={80}
              stepDuration={0.45}
              className="mt-5 max-w-[15ch] text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-foreground"
            />
          </div>
          <Reveal delay={0.45} className="lg:col-span-4">
            <p className="max-w-[40ch] text-base leading-7 text-muted">
              Choose the intelligence behind your workflow. Work with supported
              AI models or bring your own models into Green AI.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} distance={32} className="mt-14 sm:mt-18">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface">
            <div
              aria-hidden="true"
              className="ecosystem-grid pointer-events-none absolute inset-0 opacity-70"
            />

            <div className="relative grid gap-x-6 gap-y-8 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_280px_minmax(0,1fr)] lg:gap-x-10 lg:p-8">
              <AvailableModels models={AVAILABLE_MODELS} />
              <ModelHub />
              <ComingSoonModels models={COMING_SOON_MODELS} />
              <BringYourOwnModels />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
