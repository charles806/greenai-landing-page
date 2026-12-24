"use client";

import { useState, type KeyboardEvent as ReactKeyboardEvent } from "react";

import BlurText from "@/components/BlurText";
import { Reveal } from "@/components/animations/reveal";

import { FAQItem } from "./faq/FAQItem";
import { FAQ_ITEMS } from "./faq/faqData";

const FAQ_COPY = {
  heading: "Good to know.",
  description:
    "Straight answers on what Green AI does, which models it supports and what to expect from plans.",
};

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLUListElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const triggers = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        "[data-faq-trigger]",
      ),
    );
    const current = triggers.indexOf(document.activeElement as HTMLButtonElement);
    if (current === -1) return;

    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? triggers.length - 1
          : (current + (event.key === "ArrowDown" ? 1 : -1) + triggers.length) %
            triggers.length;
    triggers[next].focus();
  };

  return (
    <section id="faq" className="relative scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <BlurText
              as="h2"
              text={FAQ_COPY.heading}
              effect="focus"
              animateBy="words"
              direction="bottom"
              staggerFrom="start"
              trigger="view"
              delay={80}
              stepDuration={0.45}
              className="max-w-[14ch] text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-foreground"
            />
          </div>
          <Reveal delay={0.4} className="lg:col-span-4">
            <p className="max-w-[40ch] text-base leading-7 text-muted">
              {FAQ_COPY.description}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12} distance={20} className="mt-12 sm:mt-16">
          <ul
            onKeyDown={handleKeyDown}
            className="divide-y divide-border border-y border-border"
          >
            {FAQ_ITEMS.map((item, index) => (
              <FAQItem
                key={item.id}
                item={item}
                index={index}
                open={openId === item.id}
                onToggle={() =>
                  setOpenId((current) => (current === item.id ? null : item.id))
                }
              />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
