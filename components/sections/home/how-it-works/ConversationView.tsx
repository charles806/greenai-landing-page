"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

import { SampleResponse } from "./SampleResponse";
import { TypingIndicator } from "./TypingIndicator";
import { CAPABILITY_BY_ID, type CapabilityId, type DemoResponse } from "./demoResponses";

export type Exchange = {
  id: number;
  capability: CapabilityId;
  prompt: string;
  response: DemoResponse;
};

type ConversationViewProps = {
  exchanges: Exchange[];
  pending: boolean;
  activeResponseId: number | null;
  onStreamDone: () => void;
};

const BrandMark = () => (
  <span
    aria-hidden="true"
    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-brand/30 bg-surface"
  >
    <svg viewBox="0 0 32 32" className="h-4 w-4">
      <rect width="32" height="32" rx="10" fill="var(--brand)" />
      <path
        d="M9 22c0-7 5.5-12.5 13-12.5h1.5V11c0 7-5.5 12.5-13 12.5H9V22Z"
        fill="var(--brand-foreground)"
      />
      <path
        d="M10.5 21.5 19.5 12.5"
        stroke="var(--brand)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  </span>
);

export function ConversationView({
  exchanges,
  pending,
  activeResponseId,
  onStreamDone,
}: ConversationViewProps) {
  const reduce = useReducedMotion();
  const endRef = useRef<HTMLDivElement>(null);
  const count = exchanges.length;

  useEffect(() => {
    if (!count && !pending) return;
    endRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "nearest",
    });
  }, [count, pending, reduce]);

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
      <div
        aria-live="polite"
        aria-atomic="false"
        className="flex-1 space-y-5 px-4 py-5 sm:px-5"
      >
        {exchanges.length === 0 && !pending ? (
          <div className="flex h-full min-h-[180px] flex-col items-center justify-center px-4 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-5 w-5 text-brand-ink"
              >
                <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4V6Z" />
                <path d="M8 9h8M8 12.5h5" />
              </svg>
            </span>
            <p className="mt-3 text-sm font-medium text-foreground">
              The workspace is ready
            </p>
            <p className="mt-1 max-w-[32ch] text-sm leading-6 text-muted">
              Choose a capability, write a prompt and send it to see a sample
              response appear here.
            </p>
          </div>
        ) : null}

        <AnimatePresence initial={false}>
          {exchanges.map((exchange) => {
            const capability = CAPABILITY_BY_ID[exchange.capability];
            const streaming = exchange.id === activeResponseId;
            return (
              <motion.div
                key={exchange.id}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-brand-soft px-3.5 py-2.5">
                    <p className="whitespace-pre-wrap text-sm leading-6 text-foreground">
                      {exchange.prompt}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <BrandMark />
                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex items-center gap-2">
                      <span className="text-xs font-medium text-foreground">
                        Green AI
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        {capability.label} preview
                      </span>
                    </div>
                    <div className="rounded-2xl rounded-tl-md border border-border bg-surface px-4 py-4 sm:px-5">
                      <SampleResponse
                        response={exchange.response}
                        streaming={streaming}
                        onDone={streaming ? onStreamDone : undefined}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {pending ? (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            className="flex gap-3"
          >
            <BrandMark />
            <div className="flex items-center rounded-2xl rounded-tl-md border border-border bg-surface px-4 py-3.5">
              <TypingIndicator />
            </div>
          </motion.div>
        ) : null}

        <div ref={endRef} />
      </div>
    </div>
  );
}
