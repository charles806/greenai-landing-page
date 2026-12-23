"use client";

import { useState } from "react";
import BlurText, { type BlurTextEffect } from "@/components/BlurText";

interface AnimationPreviewProps {
  text: string;
  effect: BlurTextEffect;
  direction?: "top" | "bottom" | "left" | "right";
  animateBy?: "words" | "letters";
  delay?: number;
}

export function AnimationPreview({
  text,
  effect,
  direction = "top",
  animateBy = "words",
  delay = 100,
}: AnimationPreviewProps) {
  const [playId, setPlayId] = useState(0);

  return (
    <div>
      <div className="min-h-20 flex items-center">
        {playId === 0 ? (
          <p className="text-3xl font-medium">{text}</p>
        ) : (
          <BlurText
            key={playId}
            text={text}
            effect={effect}
            direction={direction}
            animateBy={animateBy}
            trigger="load"
            delay={delay}
            className="text-3xl font-medium"
          />
        )}
      </div>

      <button
        onClick={() => setPlayId((id) => id + 1)}
        className="mt-8 inline-flex items-center gap-2 rounded-full cursor-pointer border border-brand/40 px-5 py-2 text-sm text-brand transition hover:bg-brand hover:text-brand-foreground"
      >
        <span>▶</span>
        {playId === 0 ? "Play animation" : "Replay animation"}
      </button>
    </div>
  );
}
