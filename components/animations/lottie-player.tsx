"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";

const DotLottieReact = dynamic(
  () =>
    import("@lottiefiles/dotlottie-react").then(
      (module) => module.DotLottieReact,
    ),
  {
    ssr: false,
    loading: () => <div className="h-full w-full" aria-hidden="true" />,
  },
);

interface LottiePlayerProps {
  src: string;
  label: string;
  className?: string;
  style?: CSSProperties;
  autoplay?: boolean;
  loop?: boolean;
  speed?: number;
}

export function LottiePlayer({
  src,
  label,
  className,
  style,
  autoplay = true,
  loop = true,
  speed = 1,
}: LottiePlayerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={className} style={style} role="img" aria-label={label}>
      <DotLottieReact
        src={src}
        autoplay={autoplay && !shouldReduceMotion}
        loop={loop}
        speed={speed}
        style={{
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  );
}
