import BlurText from "@/components/BlurText";
import { Reveal } from "@/components/animations/reveal";

// Edit hero copy here.
export const HERO_COPY = {
  eyebrow: "THE INTELLIGENT WORKSPACE FOR BUILDERS",
  heading: "One AI workspace for research, writing and code.",
  description:
    "Research, write, code, create images and learn in one AI-powered workspace. Green AI handles model selection for you, supports Gemini and OpenAI today, and lets you bring your own models.",
};

export function HeroContent() {
  return (
    <>
      <Reveal distance={12} duration={0.5}>
        <p className="flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-brand-ink sm:text-xs">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
          {HERO_COPY.eyebrow}
        </p>
      </Reveal>

      <BlurText
        as="h1"
        text={HERO_COPY.heading}
        effect="focus"
        animateBy="words"
        direction="bottom"
        staggerFrom="start"
        trigger="view"
        delay={100}
        stepDuration={0.5}
        className="mt-6 max-w-[12ch] text-[clamp(2.75rem,7.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-foreground sm:mt-7"
      />

      <Reveal delay={0.7}>
        <p className="mt-6 max-w-[54ch] text-base leading-7 text-muted sm:text-lg sm:leading-8">
          {HERO_COPY.description}
        </p>
      </Reveal>
    </>
  );
}
