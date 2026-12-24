import BlurText from "@/components/BlurText";
import { Reveal } from "@/components/animations/reveal";

import { CodeFeature } from "./features/CodeFeature";
import { CreateImagesFeature } from "./features/CreateImagesFeature";
import { LearnFeature } from "./features/LearnFeature";
import { ModelAvailability } from "./features/ModelAvailability";
import { ResearchFeature } from "./features/ResearchFeature";
import { WriteFeature } from "./features/WriteFeature";

export function Features() {
  return (
    <section
      id="features"
      className="relative scroll-mt-24 border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <BlurText
            as="h2"
            text="Five ways to work in one place."
            effect="focus"
            animateBy="words"
            direction="bottom"
            staggerFrom="start"
            trigger="view"
            delay={80}
            stepDuration={0.45}
            className="max-w-[14ch] text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-foreground lg:col-span-8"
          />
          <Reveal delay={0.45} className="lg:col-span-4">
            <p className="max-w-[40ch] text-base leading-7 text-muted">
              Green AI brings research, writing, coding, image creation and
              learning into a single workspace — with the models you choose and
              the freedom to bring your own.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-16 sm:mt-20 sm:gap-20 lg:gap-28">
          <ResearchFeature />

          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-8">
            <WriteFeature />
            <CodeFeature />
          </div>

          <CreateImagesFeature />

          <LearnFeature />
        </div>

        <ModelAvailability />
      </div>
    </section>
  );
}
