"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { Reveal } from "@/components/animations/reveal";

import { HeroDashboard } from "./HeroDashboard";

// Scroll-linked reveal: sticky pin on desktop, static fallback on mobile and
// reduced motion (CSS overrides the inline transform).
export function HeroDashboardShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.55], [0.84, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 0.55], [7, 0]);
  const y = useTransform(scrollYProgress, [0, 0.55], [28, 0]);

  return (
    <div
      ref={ref}
      className="relative mt-12 h-auto sm:mt-16 md:mt-4 md:h-[230vh] motion-reduce:md:h-auto"
    >
      <div className="flex items-center justify-center px-5 pb-8 sm:px-8 md:sticky md:top-0 md:h-svh md:px-4 md:pb-0 motion-reduce:md:static motion-reduce:md:h-auto motion-reduce:md:pb-8">
        <motion.div
          style={{
            scale,
            rotateX,
            y,
            transformPerspective: 1400,
            transformOrigin: "50% 50%",
          }}
          className="w-full max-w-5xl max-md:transform-none! md:w-[min(92vw,calc((100svh_-_8rem)*1.855))] md:max-w-none motion-reduce:transform-none!"
        >
          <Reveal delay={1} distance={36}>
            <HeroDashboard />
          </Reveal>
        </motion.div>
      </div>
    </div>
  );
}
