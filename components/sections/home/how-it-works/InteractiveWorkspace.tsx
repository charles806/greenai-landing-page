"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { CapabilitySelector } from "./CapabilitySelector";
import { ConversationView, type Exchange } from "./ConversationView";
import { PromptComposer } from "./PromptComposer";
import {
  CAPABILITY_BY_ID,
  getDemoResponse,
  type CapabilityId,
} from "./demoResponses";

type InteractiveWorkspaceProps = {
  capability: CapabilityId;
  onCapabilityChange: (id: CapabilityId) => void;
  onStageChange?: (stage: 1 | 2 | 3) => void;
};

const TYPING_DELAY = 650;

export function InteractiveWorkspace({
  capability,
  onCapabilityChange,
  onStageChange,
}: InteractiveWorkspaceProps) {
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [pending, setPending] = useState(false);
  const [activeResponseId, setActiveResponseId] = useState<number | null>(null);
  const nextId = useRef(1);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const reportStage = useCallback(
    (stage: 1 | 2 | 3) => onStageChange?.(stage),
    [onStageChange],
  );

  const submit = (prompt: string) => {
    if (pending) return;
    clearTimers();
    const id = nextId.current++;
    const response = getDemoResponse(capability, prompt);
    const exchange: Exchange = { id, capability, prompt, response };
    setExchanges((list) => [...list, exchange]);
    setPending(true);
    setActiveResponseId(null);
    reportStage(2);
    const timer = window.setTimeout(() => {
      setPending(false);
      setActiveResponseId(id);
      reportStage(3);
    }, TYPING_DELAY);
    timers.current.push(timer);
  };

  const reset = () => {
    clearTimers();
    setExchanges([]);
    setPending(false);
    setActiveResponseId(null);
    reportStage(1);
  };

  const handleStreamDone = useCallback(() => setActiveResponseId(null), []);

  const selectCapability = (id: CapabilityId) => {
    onCapabilityChange(id);
    if (exchanges.length === 0 && !pending) reportStage(1);
  };

  const activeCapability = CAPABILITY_BY_ID[capability];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_28px_70px_-32px_rgba(11,20,16,0.35)] dark:shadow-[0_32px_90px_-32px_rgba(0,0,0,0.85)]">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-muted/35" />
            <span className="h-2 w-2 rounded-full bg-muted/35" />
            <span className="h-2 w-2 rounded-full bg-muted/35" />
          </span>
          <span className="truncate font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            Green AI — Workspace
          </span>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:inline-flex">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-brand motion-safe:animate-pulse"
          />
          Interactive preview
        </span>
      </div>

      <div className="grid lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="border-b border-border p-3 sm:p-4 lg:border-r lg:border-b-0">
          <p className="mb-2.5 hidden px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted lg:block">
            Capabilities
          </p>
          <CapabilitySelector active={capability} onSelect={selectCapability} />
          <div className="mt-4 hidden rounded-xl border border-border bg-background p-3 lg:block">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-ink">
              {activeCapability.label}
            </p>
            <p className="mt-1.5 text-xs leading-5 text-muted">
              {activeCapability.summary}
            </p>
          </div>
        </aside>

        <div className="flex min-h-[460px] min-w-0 flex-col sm:min-h-[520px]">
          <ConversationView
            exchanges={exchanges}
            pending={pending}
            activeResponseId={activeResponseId}
            onStreamDone={handleStreamDone}
          />

          <div className="flex items-center justify-between gap-3 border-t border-border bg-background/50 px-4 py-2 sm:px-5">
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {activeCapability.label} · Sample responses, not live AI
            </span>
            <button
              type="button"
              onClick={reset}
              disabled={exchanges.length === 0 && !pending}
              className="shrink-0 cursor-pointer rounded-full border border-border px-3 py-1 text-xs text-muted transition-colors hover:border-brand/50 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
            >
              Reset demo
            </button>
          </div>

          <PromptComposer capability={activeCapability} busy={pending} onSubmit={submit} />
        </div>
      </div>
    </div>
  );
}
