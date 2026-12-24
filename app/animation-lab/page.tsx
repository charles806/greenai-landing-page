import type { Metadata } from "next";

import { AnimationPreview } from "@/components/animations/animation-preview";

// Internal motion testing page; never index.
export const metadata: Metadata = {
  title: "Animation playground",
  robots: { index: false, follow: false },
};

const animations = [
  {
    number: "01",
    name: "Blur",
    text: "Ideas become reality.",
    effect: "focus" as const,
    direction: "bottom" as const,
  },
  {
    number: "02",
    name: "Zoom",
    text: "Build beyond limits.",
    effect: "zoom" as const,
    direction: "top" as const,
    animateBy: "letters" as const,
    delay: 40,
  },
  {
    number: "03",
    name: "Drift",
    text: "Think. Design. Architect.",
    effect: "drift" as const,
    direction: "left" as const,
  },
  {
    number: "04",
    name: "Tilt",
    text: "The future is flexible.",
    effect: "tilt" as const,
    direction: "bottom" as const,
  },
];

export default function AnimationLabPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-24 text-foreground md:px-16">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-brand">
          Green AI / Motion Lab
        </p>

        <h1 className="mb-6 text-5xl font-semibold tracking-tight md:text-7xl">
          Animation playground.
        </h1>

        <p className="max-w-xl text-lg leading-8 text-muted">
          Explore different motion styles. Play each animation independently and
          replay it whenever you want.
        </p>

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          {animations.map((animation) => (
            <section
              key={animation.number}
              className="rounded-2xl border border-border bg-surface p-8"
            >
              <p className="mb-10 text-sm text-muted">
                {animation.number} / {animation.name}
              </p>

              <AnimationPreview
                text={animation.text}
                effect={animation.effect}
                direction={animation.direction}
                animateBy={animation.animateBy}
                delay={animation.delay}
              />
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
